import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://bdfhhyyoknrelffuymux.supabase.co'
const supabaseKey = 'sb_publishable_8yMEDpmN0YKSOhKeQETM4A_B3Sdt5Ay'

export const supabase = createClient(supabaseUrl, supabaseKey)