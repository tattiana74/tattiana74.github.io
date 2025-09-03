import { z } from "zod";


export const loginSchema = z.object({
    identificacion: z
    .string()
    .min(1,{message: "Este campo es requerido"})
    .min(3, {message:"Longitud minima 3"}),
    password: z
    .string()
    .min(1,{message:"Este campo  es requerido"})
    .min(3, {message:"Longitud minima 3"}),

});
export type userForm = z.infer <typeof loginSchema>;