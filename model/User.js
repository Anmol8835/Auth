const { supabase } = require("../database/db");

// User helper functions for Supabase
const User = {
    // Find user by email
    findOne: async (query) => {
        const { email } = query;
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single();

        if (error && error.code !== 'PGRST116') { // PGRST116 is "not found" error
            throw error;
        }
        return data;
    },

    // Find user by ID
    findById: async (id) => {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', id)
            .single();

        if (error && error.code !== 'PGRST116') {
            throw error;
        }
        return data;
    },

    // Create new user
    create: async (userData) => {
        const { data, error } = await supabase
            .from('users')
            .insert([userData])
            .select()
            .single();

        if (error) {
            throw error;
        }
        return data;
    },

    // Update user
    update: async (id, updates) => {
        const { data, error } = await supabase
            .from('users')
            .update(updates)
            .eq('id', id)
            .select()
            .single();

        if (error) {
            throw error;
        }
        return data;
    },

    // Delete user
    delete: async (id) => {
        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', id);

        if (error) {
            throw error;
        }
        return true;
    }
};

module.exports = User;