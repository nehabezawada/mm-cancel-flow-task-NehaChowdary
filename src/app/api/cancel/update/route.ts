import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { cancelReasonSchema, mockUser, sanitizeInput, validateOrigin } from '@/lib/utils';

export async function POST(request: NextRequest) {
  try {
    // CSRF Protection
    const origin = request.headers.get('origin');
    if (!validateOrigin(origin)) {
      return NextResponse.json({ error: 'Invalid origin' }, { status: 403 });
    }

    const body = await request.json();
    const validation = cancelReasonSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ 
        error: 'Invalid input', 
        details: validation.error.errors 
      }, { status: 400 });
    }

    const { reason, otherReason } = validation.data;
    const userId = mockUser.id;

    // Sanitize inputs
    const sanitizedReason = sanitizeInput(reason);
    const sanitizedOtherReason = otherReason ? sanitizeInput(otherReason) : '';

    // Get the latest cancellation record
    const { data: cancellation } = await supabaseAdmin
      .from('cancellations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();

    if (!cancellation) {
      return NextResponse.json({ error: 'No cancellation in progress' }, { status: 404 });
    }

    // Update cancellation with reason
    const finalReason = reason === 'other' ? sanitizedOtherReason : sanitizedReason;
    
    await supabaseAdmin
      .from('cancellations')
      .update({ 
        reason: finalReason,
        updated_at: new Date().toISOString()
      })
      .eq('id', cancellation.id);

    // Determine next step based on variant
    const nextStep = cancellation.downsell_variant === 'B' ? 'downsell' : 'confirm';

    return NextResponse.json({ 
      success: true, 
      step: nextStep,
      downsellVariant: cancellation.downsell_variant 
    });

  } catch (error) {
    console.error('Error updating cancellation:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
