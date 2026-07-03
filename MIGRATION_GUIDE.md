# Mongoose to Supabase Migration Guide

Your authentication backend has been successfully migrated from Mongoose to Supabase!

## Steps to Complete Setup

### 1. Create Users Table in Supabase

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Copy and paste the SQL from `supabase-setup.sql` and run it

This will create:
- A `users` table with all necessary fields
- Indexes for faster email lookups
- Automatic timestamp updates

### 2. Update Environment Variables

1. Open `.env` file in the backend directory
2. Get your Supabase credentials:
   - Go to Supabase Dashboard → Project Settings → API
   - Copy **Project URL** and **anon/public key**

3. Update `.env`:
```env
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_ANON_KEY="your-anon-key-here"
key="badass1234567890"
```

### 3. Test the Migration

Start your backend server:
```bash
npm start
# or
node index.js
```

You should see:
```
Supabase connected successfully
Server is running on PORT 8000
```

### 4. Test Authentication Endpoints

#### Register a new user:
```bash
curl -X POST http://localhost:8000/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "role": "user"
  }'
```

#### Login:
```bash
curl -X POST http://localhost:8000/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }' \
  -c cookies.txt
```

#### Check Auth:
```bash
curl -X GET http://localhost:8000/checkAuth \
  -b cookies.txt
```

## What Changed?

### Files Modified:
1. **database/db.js** - Now creates Supabase client instead of MongoDB connection
2. **model/User.js** - Converted from Mongoose schema to Supabase query helpers
3. **index.js** - Updated all endpoints to use Supabase
4. **.env** - Added Supabase credentials, removed MongoDB URL

### Key Differences:
- MongoDB's `_id` → Supabase's `id` (UUID)
- Mongoose models → Direct Supabase queries
- All endpoints work the same way from the frontend perspective

### Dependencies:
- **Added**: `@supabase/supabase-js`
- **Removed**: `mongoose`

## Troubleshooting

### Connection Error
- Verify SUPABASE_URL and SUPABASE_ANON_KEY in `.env`
- Make sure the users table exists in Supabase

### Insert Error
- Check that the users table was created successfully
- Verify email uniqueness constraint is working

### Authentication Not Working
- Ensure JWT key is set in `.env`
- Check that cookies are being sent with credentials

## Next Steps

1. Test all endpoints with your frontend
2. Migrate any existing users from MongoDB to Supabase (if needed)
3. Update any references to `_id` in your frontend to `id`
4. Consider enabling Row Level Security (RLS) in Supabase for added security

## Using the Same Supabase Project for Multiple Features

Since you asked about using the same Supabase project for both authentication and compiler:
- **Recommended**: Use the same project - users can authenticate once and access both features
- You can have multiple tables (users, compiler_code, etc.) in one project
- Easier to manage and more cost-effective
- Better integration between features
