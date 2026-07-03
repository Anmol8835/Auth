const { createClient } = require("@supabase/supabase-js");
const env = require("dotenv");

env.config();

// Create Supabase client
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_ANON_KEY
);

// Test connection function (optional)
const testConnection = async () => {
    try {
        const { data, error } = await supabase.from('users').select('count').limit(1);
        if (error) {
            console.error("Supabase connection error:", error.message);
        } else {
            console.log("Supabase connected successfully");
        }
    } catch (err) {
        console.error("Supabase connection error:", err);
    }
};

module.exports = { supabase, testConnection };