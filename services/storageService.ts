import { User, TimeLog, UserRole } from '../types';
import { supabase } from './supabase';

export const storageService = {
  init: async () => {
    // Initial check: if no users exist, we might want to alert or seed via Admin UI
    // In Supabase mode, the admin should be created via SQL Editor or a first-time setup
    console.log("Supabase storage service initialized");
  },

  getUsers: async (): Promise<User[]> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('full_name');
    
    if (error) {
      console.error("Error fetching users:", error);
      return [];
    }
    
    return data.map(d => ({
      id: d.id,
      username: d.username,
      fullName: d.full_name,
      pin: d.pin,
      role: d.role as UserRole,
      hourlyRate: d.hourly_rate,
      avatarUrl: d.avatar_url
    }));
  },

  saveUser: async (user: User) => {
    const { error } = await supabase
      .from('profiles')
      .upsert({
        id: user.id,
        username: user.username,
        full_name: user.fullName,
        pin: user.pin,
        role: user.role,
        hourly_rate: user.hourlyRate,
        avatar_url: user.avatarUrl
      });
    
    if (error) throw error;
  },

  deleteUser: async (userId: string) => {
    const { error } = await supabase
      .from('profiles')
      .delete()
      .eq('id', userId);
    
    if (error) throw error;
  },

  getLogs: async (userId?: string): Promise<TimeLog[]> => {
    let query = supabase.from('time_logs').select('*');
    
    if (userId) {
      query = query.eq('user_id', userId);
    }
    
    const { data, error } = await query.order('start_time', { ascending: false });
    
    if (error) {
      console.error("Error fetching logs:", error);
      return [];
    }
    
    return data.map(d => ({
      id: d.id,
      userId: d.user_id,
      startTime: d.start_time,
      endTime: d.end_time,
      note: d.note
    }));
  },

  saveLog: async (log: TimeLog) => {
    const { error } = await supabase
      .from('time_logs')
      .upsert({
        id: log.id,
        user_id: log.userId,
        start_time: log.startTime,
        end_time: log.endTime,
        note: log.note
      });
    
    if (error) throw error;
  }
};