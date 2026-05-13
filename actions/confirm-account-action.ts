"use server"

import { TokenSchema } from "@/src/schemas";
import { succesSchema } from "@/src/schemas";
import { ErrorResponseSchema } from "@/src/schemas";
import { success } from "zod";
// Este tipo define la estructura del estado que la acción devolverá al frontend.
type ActionStateType = {
    errors: string[],
    success: string
    
};

export async function confirmAccount(token: string, precState: ActionStateType){ 
     
    // 1Validación del token usando Zod
    const confirmToken=TokenSchema.safeParse(token);
    // Si el token no cumple con el esquema definido
    if (!confirmToken.success){
         // Se devuelven los mensajes de error de validación
        errors: confirmToken.error.issues.map( issue => issue.message)
        success: ''
    
    } 
    // 2Hacer la petición al backend para confirmar la cuenta // Se toma desde las variables de entorno configuradas en `.env.local 
    const url=`${process.env.API_URL}/auth/confirm-account` 
    //Hace la peticion al backend
    const req= await fetch(url,{
    //se especifica el metodo post
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        //se envian los datos en formato json
        body: JSON.stringify({
            token: confirmToken.data
        })
    })
    const json= await req.json()
    // Manejo de errores: si el backend devuelve una respuesta no exitosa
    if (!req.ok){
        // Se valida la estructura de error recibida con Zod
        const {error}=ErrorResponseSchema.parse(json)
        return{
            errors:[error],
            success: ''

        }
    }
    // Si la petición fue exitosa, se valida la respuesta exitosa con el esquema correspondiente
    const success=succesSchema.parse(json)
    // Finalmente, se devuelve el estado con éxito y sin errores
    return{
        errors:[],
        success: "Cuenta confirmada correctamente"
    }
    
}