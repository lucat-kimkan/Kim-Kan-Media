import { createClient } from '@supabase/supabase-js';

// URL và Key bạn đã cung cấp
const supabaseUrl = 'https://iljrlxegcpskntwbpibc.supabase.co';
const supabaseAnonKey = 'sb_publishable_G8jiN_NLLG8fvHuhpdw9gw_GGSRl1MN';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);