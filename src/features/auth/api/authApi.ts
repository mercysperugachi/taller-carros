import { supabase } from '../../../shared/api/supabase';


export const authApi = {
  // Inicio de sesión con JWT gestionado por Supabase
  async signIn(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw new Error(error.message);
    return data;
  },

  // Registro con restricción de dominio institucional
  async signUp(email: string, password: string) {
    if (!email.endsWith('@epn.edu.ec')) {
      throw new Error("Solo se permiten cuentas con correo institucional (@epn.edu.ec).");
    }
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);
    return data;
  },

  // Cierre de sesión
  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
  }
};