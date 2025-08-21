import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { cancelUpdateSchema, mockUser, validateOrigin } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    // CSRF Protection
    const origin = request.headers.get('origin');
    if (!validateOrigin(origin)) {
      return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
    }

    const body = await request.json();
    const validation = cancelUpdateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ 
        error: 'Invalid input', 
        details: validation.error.errors 
      }, { status: 400 });
    }

    const { acceptedDownsell } = validation.data;
    const userId = mockUser.id;

    // Get the latest cancellation record
    const { data: cancellation } = await supabaseAdmin
      .from('cancellations')
      .select('*, subscriptions(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (!cancellation) {
      return NextResponse.json({ error: 'No cancellation in progress' }, { status: 404 });
    }

    // Update cancellation with downsell decision
    await supabaseAdmin
      .from('cancellations')
      .update({ 
        accepted_downsell: acceptedDownsell,
        updated_at: new Date().toISOString()
      })
      .eq('id', cancellation.id);

    // Update subscription based on decision
    if (acceptedDownsell) {
      // User accepted downsell - keep subscription active but update price
      const subscription = cancellation.subscriptions;
      const discountedPrice = Math.max(subscription.monthly_price - 1000, 0);
      
      await supabaseAdmin
        .from('subscriptions')
        .update({ 
          status: 'active',
          pending_cancellation: false,
          monthly_price: discountedPrice,
          updated_at: new Date().toISOString()
        })
        .eq('id', subscription.id);
    } else {
      // User declined downsell - proceed with cancellation
      await supabaseAdmin
        .from('subscriptions')
        .update({ 
          status: 'cancelled',
          pending_cancellation: false,
          updated_at: new Date().toISOString()
        })
        .eq('id', cancellation.subscription_id);
    }

    return NextResponse.json({ 
      success: true, 
      acceptedDownsell,
      step: 'success'
    });

  } catch (error) {
    console.error('Error finalizing cancellation:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
