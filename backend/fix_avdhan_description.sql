-- Fix Avdhan description - Remove garbled text
-- Run this SQL in Supabase SQL Editor

UPDATE avdhan 
SET description = '' 
WHERE title = 'Mahabrahm Mykhana Avdhaan';

-- Verify the update
SELECT id, title, description, audio_url 
FROM avdhan 
WHERE title = 'Mahabrahm Mykhana Avdhaan';

