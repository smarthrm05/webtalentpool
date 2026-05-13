import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://tqkbqkrozhzstitthgph.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjAxMTVjM2ZhLTdjYzQtNDMwMy05MjY2LWEzZDQyMjIzYjgwOSJ9.eyJwcm9qZWN0SWQiOiJ0cWticWtyb3poenN0aXR0aGdwaCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzc4NTYwMjUzLCJleHAiOjIwOTM5MjAyNTMsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.rgMcoCPgiVmp05XreaUldORX00BVrp-tCaAFlq-1zNk';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };