// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
// import.meta.env.VITE_SUPABASE_ANON_KEY;


// ******
console.log("URL de Supabase:", supabaseUrl);
console.log("Key de Supabase:", supabaseAnonKey);


export const supabase = createClient(supabaseUrl, supabaseAnonKey);