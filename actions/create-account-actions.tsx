"use server"

import { ErrorResponseSchenma, RegisterSchema, succesSchema } from "@/src/schemas"
import { success } from "zod";

//Tipo de estado de la accion
export type ActionStateType = {
    //Array de errores
    errors: string[]
    //Mensaje de exito
    success: string
};
//precState: estado previo del formulario
 export async function register( prevState: ActionStateType, formData: FormData) {
    // Simulate a server-side action
    // You can perform database operations or other server-side logic here
    const registerdata = {
        email: formData.get("email") ,
        name: formData.get("name"),
        password: formData.get("password"),
        confirmPassword: formData.get("password_confirmation")
    }
    //valida los datos con zod
    const register= RegisterSchema.safeParse(registerdata)


    
   //Si hay errores de validacion as
    if (!register.success) {
            const errors= register.error.issues.map( error =>error.message)
            return {
                errors,
                success:prevState.success
            }
        
   }

    //Registra el usuario 
    const url=`${process.env.API_URL}/auth/create-account` 
    //Hace la peticion al backend
    const req= await fetch(url,{
    //se especifica el metodo post
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        //se envian los datos en formato json
        body: JSON.stringify({
            name: register.data.name,
            password: register.data.password,
            email: register.data.email,
           
   
        })
    })
    //se obtiene la respuesta en formato json
    const json= await req.json()
    //Si el estado de la respuesta es 409 hay un error de conflicto (usuario ya existe)
    if (req.status === 409){
        //Llama el esquema de error
        const {error}=ErrorResponseSchenma.parse(json)
       //Retorna el estado del formulario con el error
        return{
            errors:[error],
            success: ''
        }
    }
    
    //Llama el esquema de exito
    const success= succesSchema.parse(json)
    //Retorna el estado del formulario
    return{
        errors: [], 
        success
    }
    
}
