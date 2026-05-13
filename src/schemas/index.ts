//se importa zod para la validacion de datos

import {z} from "zod"

export const RegisterSchema = z.object({
    //definicion de las reglas de validacion para cada campo
    email: z.string()
        .min(1, {message:"El email es obligatorio"})
        .email({message:"El email no es valido"}),
    name: z.string()
        .min(1, {message:"El nombre no puede estar vacio"}),
    password: z.string()
        .min(8,{message: "El password debe tener al menos 8 caracteres"}),
    confirmPassword: z.string(),})
.refine((data) => data.password === data.confirmPassword, {
    message: "El password y la confirmacion no coinciden",
    path: ['password_confirmation']

})
export const LoginSchema = z.object({
        email: z.string()
                .min(1, {message: 'El Email es Obligatorio'})
                .email( {message: 'Email no válido'}),
        password: z.string()
                .min(1, {message: 'El Password no puede ir vacio'})
})
export const TokenSchema = z.string({message:"Token no valido"})
            .length(6, {message:"El token debe tener 6 caracteres"})  

export const ForgotPasswordSchema = z.object({
        email: z.string()   
                .min(1, {message: 'El Email es Obligatorio'})
                .email( {message: 'Email no válido'}),
    })

//Esquema para el mensaje de exito
export const succesSchema= z.string().min(1, {message:"Valor no valido  "})
//Esquema para el mensaje de error
export const ErrorResponseSchema= z.object({
    error:z.string().min(1, {message:"Valor no valido  "})  
})

export const UserSchema= z.object({
        id: z.number(),
        name: z.string(),
        email: z.string().email()
})
export type User=z.infer<typeof UserSchema>
