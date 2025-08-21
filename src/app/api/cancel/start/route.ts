import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { generateDeterministicVariant, mockUser, validateOrigin } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    // CSRF Protection
    const origin = request.headers.get('origin');
    if (!validateOrigin(origin)) {
      return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
    }

    const userId = mockUser.id; // In production, get from auth session

    // Check if user already has a cancellation in progress
    const { data: existingCancellation } = await supabaseAdmin
      .from('cancellations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    let downsellVariant: 'A' | 'B';

    if (existingCancellation) {
      // Reuse existing variant
      downsellVariant = existingCancellation.downsell_variant as 'A' | 'B';
    } else {
      // Generate new deterministic variant
      downsellVariant = generateDeterministicVariant(userId);
      
      // Get user's subscription
      const { data: subscription } = await supabaseAdmin
        .from('subscriptions')
        .select('*')
        .eq('user_id', userId)
        .eq('status', 'active')
        .single();

      if (!subscription) {
        return NextResponse.json({ error: 'No active subscription found' }, { status: 404 });
      }

      // Mark subscription as pending cancellation
      await supabaseAdmin
        .from('subscriptions')
        .update({ 
          status: 'pending_cancellation',
          pending_cancellation: true,
          updated_at: new Date().toISOString()
        })
        .eq('id', subscription.id);

      // Create cancellation record
      await supabaseAdmin
        .from('cancellations')
        .insert({
          user_id: userId,
          subscription_id: subscription.id,
          downsell_variant: downsellVariant,
          accepted_downsell: false
        });
    }

    return NextResponse.json({ 
      success: true, 
      downsellVariant,
      step: 'reason' 
    });

  } catch (error) {
    console.error('Error starting cancellation:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
