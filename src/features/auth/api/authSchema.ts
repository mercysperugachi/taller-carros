import { z } from 'zod';

// Esquema base para Login
export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "El correo es obligatorio")
    .email("Formato de correo inválido")
    .endsWith("@epn.edu.ec", "Solo se permiten cuentas con correo institucional (@epn.edu.ec)"),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
});

// Esquema para Registro (hereda email y password, y agrega la carrera)
export const registerSchema = loginSchema.extend({
  carrera: z
    .string()
    .min(3, "Por favor ingresa tu carrera para habilitar las recomendaciones"),
});

// Extraemos los tipos de TypeScript automáticamente de los esquemas de Zod
export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;