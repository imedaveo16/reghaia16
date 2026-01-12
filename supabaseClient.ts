
import { createClient } from '@supabase/supabase-js';

// Using type assertion to handle Vite's ImportMeta which includes env at runtime
const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || 'https://tcrgmeajhxkysnniknse.supabase.co';
const supabaseKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRjcmdtZWFqaHhreXNubmlrbnNlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc3NzYzNjYsImV4cCI6MjA4MzM1MjM2Nn0.QtZaobhjpKLtzYy1-pbH8EsUvgRzI2pY_gpUb4PjDO0';

export const supabase = createClient(supabaseUrl, supabaseKey);
