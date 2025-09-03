import { z } from "zod";

export const userSchema = z.object({
  identificacion: z
    .string()
    .min(1, { message: "Este campo es requerido" })
    .min(3, { message: "Longitud minima 3" }),
  nombres: z
    .string()
    .min(1, { message: "Este campo  es requerido" })
    .min(3, { message: "Longitud minima 3" }),
  direccion: z
    .string()
    .min(1, { message: "Este campo  es requerido" })
    .min(3, { message: "Longitud minima 3" }),
  telefono: z
    .string()
    .min(1, { message: "Este campo  es requerido" })
    .min(3, { message: "Longitud minima 3" }),
  correo: z
    .string()
    .min(1, { message: "Este campo  es requerido" })
    .min(3, { message: "Longitud minima 3" }),
});
export type userForm = z.infer<typeof userSchema>;
