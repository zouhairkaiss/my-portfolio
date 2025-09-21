import { createClient } from '@supabase/supabase-js';

// هادي المفتاح و URL مباشرة
const supabaseUrl = 'https://gzpftwyjxaysokiudfnt.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd6cGZ0d3lqeGF5c29raXVkZm50Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTgzNzYyNTUsImV4cCI6MjA3Mzk1MjI1NX0.6XQIaL48nY3kt0ZQWvWT2kHk6v4yImalU7gpC60Q6Us';

export const supabase = createClient(supabaseUrl, supabaseKey);
