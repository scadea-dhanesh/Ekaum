# Fix Avdhan Description - Instructions

## Problem
The description field is showing garbled text: `???? ?? - ???? ? ??`

## Solution

### Option 1: Run SQL in Supabase Dashboard (Recommended)

1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/odzpwqclczerzxpkcsnx
2. Navigate to **SQL Editor**
3. Run this SQL:

```sql
UPDATE avdhan 
SET description = '' 
WHERE title = 'Mahabrahm Mykhana Avdhaan';
```

4. Verify the update:

```sql
SELECT id, title, description, audio_url 
FROM avdhan 
WHERE title = 'Mahabrahm Mykhana Avdhaan';
```

### Option 2: Use the SQL file

The SQL script is saved in `backend/fix_avdhan_description.sql`

### Option 3: Restart Backend and Use API

1. Make sure backend server is running
2. Get a valid auth token (login via API)
3. Use the new PUT endpoint: `PUT /api/admin/avdhan/:id`

## After Fix

Once the description is cleared:
- The app will show: **Mahabrahm Mykhana Avdhaan** (title)
- Description will be empty (no garbled text)
- Audio will work correctly

## Hot Reload

After updating the database:
1. Pull to refresh in the app, OR
2. Restart the app to see the changes

