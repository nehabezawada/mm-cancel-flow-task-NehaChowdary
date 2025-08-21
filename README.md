# Migrate Mate - Subscription Cancellation Flow

A fully functional subscription cancellation flow with deterministic A/B testing, built with Next.js, TypeScript, Tailwind CSS, and Supabase.

## 🚀 Features

### Core Functionality
- **Progressive Flow**: Multi-step cancellation journey with reason selection, downsell offer (variant B), and confirmation
- **Deterministic A/B Testing**: 50/50 split using cryptographically secure RNG based on user ID
- **Data Persistence**: Complete audit trail of cancellation attempts and outcomes
- **Security**: Row-Level Security (RLS), input validation, CSRF protection, XSS prevention

### A/B Testing Logic
- **Variant A**: Direct cancellation (no downsell)
- **Variant B**: $10 discount offer ($25→$15, $29→$19)
- **Deterministic**: Same user always gets same variant
- **Persistent**: Variant stored in database and reused

## 🛠 Tech Stack

- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL) with RLS
- **Validation**: Zod schema validation
- **Security**: CSRF protection, input sanitization

## 📋 Prerequisites

- Node.js 18+
- Docker Desktop (for Supabase local development)
- Supabase CLI

## 🚀 Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up local database**
   ```bash
   npm run db:setup
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Access the application**
   - Main app: http://localhost:3000
   - Cancellation flow: http://localhost:3000/cancel
   - Supabase Studio: http://localhost:54323

## 🏗 Architecture

### Database Schema

```sql
-- Users table (existing)
users (
  id UUID PRIMARY KEY,
  email TEXT UNIQUE,
  created_at TIMESTAMP
)

-- Subscriptions table (enhanced)
subscriptions (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  monthly_price INTEGER, -- Price in cents
  status TEXT CHECK (status IN ('active', 'pending_cancellation', 'cancelled')),
  pending_cancellation BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Cancellations table (new)
cancellations (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  subscription_id UUID REFERENCES subscriptions(id),
  downsell_variant TEXT CHECK (downsell_variant IN ('A', 'B')),
  reason TEXT,
  accepted_downsell BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP
)
```

### API Endpoints

1. **POST /api/cancel/start**
   - Initializes cancellation process
   - Assigns A/B variant deterministically
   - Creates cancellation record
   - Marks subscription as pending_cancellation

2. **POST /api/cancel/update**
   - Updates cancellation with user's reason
   - Validates and sanitizes input
   - Determines next step based on variant

3. **POST /api/cancel/finalize**
   - Processes downsell decision
   - Updates subscription status and price
   - Finalizes cancellation record

### Component Structure

```
src/
├── app/
│   ├── api/cancel/
│   │   ├── start/route.ts
│   │   ├── update/route.ts
│   │   └── finalize/route.ts
│   ├── cancel/page.tsx
│   └── page.tsx
├── components/cancel/
│   ├── CancelLayout.tsx
│   ├── ReasonForm.tsx
│   ├── DownsellOffer.tsx
│   └── SuccessScreen.tsx
└── lib/
    ├── supabase.ts
    └── utils.ts
```

## 🔒 Security Implementation

### Row-Level Security (RLS)
- Users can only access their own data
- Policies enforce user isolation
- Service role key used for admin operations

### Input Validation
- Zod schemas for all API inputs
- Reason length limited to 500 characters
- Required field validation

### CSRF/XSS Protection
- Origin validation for API requests
- Input sanitization (removes < and >)
- Content-Type headers enforced

### Data Sanitization
```typescript
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove < and > to prevent XSS
    .trim();
}
```

## 🧪 A/B Testing Implementation

### Deterministic Variant Assignment
```typescript
export function generateDeterministicVariant(userId: string): 'A' | 'B' {
  const hash = crypto.createHash('sha256').update(userId).digest('hex');
  const hashNumber = parseInt(hash.substring(0, 8), 16);
  return hashNumber % 2 === 0 ? 'A' : 'B';
}
```

### Variant Persistence
- Variant assigned on first cancellation attempt
- Stored in `cancellations.downsell_variant`
- Reused on subsequent visits
- Never re-randomized for same user

## 📱 User Flow

### Variant A (No Downsell)
1. User clicks "Cancel Subscription"
2. Reason selection form
3. Direct cancellation confirmation
4. Success screen

### Variant B (With Downsell)
1. User clicks "Cancel Subscription"
2. Reason selection form
3. $10 discount offer
4. Accept → Discount applied, subscription continues
5. Decline → Cancellation proceeds
6. Success screen

## 🧪 Testing

### Manual Testing Checklist

#### Variant A Flow
- [ ] Click "Cancel Migrate Mate" from profile
- [ ] Select cancellation reason
- [ ] Verify direct cancellation (no downsell)
- [ ] Check success screen
- [ ] Verify database records

#### Variant B Flow
- [ ] Click "Cancel Migrate Mate" from profile
- [ ] Select cancellation reason
- [ ] Verify downsell offer appears
- [ ] Test "Accept Offer" path
- [ ] Test "Cancel Anyway" path
- [ ] Verify database updates

#### Security Tests
- [ ] Test with invalid origin (should fail)
- [ ] Test with malformed input (should validate)
- [ ] Test XSS attempts (should sanitize)
- [ ] Verify RLS policies work

### Automated Testing (Optional)
```bash
# Install Playwright
npm install -D @playwright/test

# Run tests
npx playwright test
```

## 🔧 Environment Variables

Create `.env.local` for local development:
```env
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## 📊 Database Queries

### Check A/B Distribution
```sql
SELECT 
  downsell_variant,
  COUNT(*) as count,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 2) as percentage
FROM cancellations 
GROUP BY downsell_variant;
```

### Cancellation Analytics
```sql
SELECT 
  downsell_variant,
  accepted_downsell,
  COUNT(*) as count
FROM cancellations 
GROUP BY downsell_variant, accepted_downsell
ORDER BY downsell_variant, accepted_downsell;
```

## 🚀 Production Deployment

1. **Set up Supabase project**
   - Create new project
   - Run migrations
   - Configure RLS policies

2. **Environment variables**
   - Set production Supabase credentials
   - Configure allowed origins

3. **Deploy to Vercel/Netlify**
   ```bash
   npm run build
   ```

## 📝 Notes

- **Mock User**: Uses hardcoded user ID for development
- **Payment Processing**: Stubbed - no actual payment integration
- **Email Notifications**: Not implemented
- **Analytics**: Basic database tracking only

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Implement changes
4. Add tests
5. Submit pull request

## 📄 License

This project is for evaluation purposes only.
