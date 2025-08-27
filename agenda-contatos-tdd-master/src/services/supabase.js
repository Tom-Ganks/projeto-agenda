import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://fvalacbmubcqjicseves.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ2YWxhY2JtdWJjcWppY3NldmVzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDc3ODQwNjYsImV4cCI6MjA2MzM2MDA2Nn0.EhmiEL8Dze-TMo7IV6VXV6bG1CntJY9l1u_5iBuZel8';
export const supabase = createClient(supabaseUrl, supabaseKey);