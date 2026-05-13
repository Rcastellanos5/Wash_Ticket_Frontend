"use server"
import { cookies } from "next/headers"

import { redirect } from "next/navigation"
import { ErrorResponseSchema, LoginSchema } from "@/src/schemas"
type ActionStateType = {
    errors: string[]
}

export async function authenticate(prevState: ActionStateType, formData: FormData) {

    const loginCredential = {
        email: formData.get("email"),
        password: formData.get("password")
    }
    
    // Valida los datos con zod
    //safeParse devuelve un objeto con la propiedad success que indica si la validacion fue exitosa o no
    const auth= LoginSchema.safeParse(loginCredential)
    if (!auth.success) {
        return {
            //Se mapean los errores para obtener solo los mensajes
            errors: auth.error.issues.map( issue => issue.message),
        }
        
    }//Hace la peticion al backend
    const url=`${process.env.API_URL}/auth/login`
    //Hace la peticion al backend
    const req= await fetch (url,{
        //se especifica el metodo post
        method:"POST",
        //header para indicar que se envia json
        headers:{
            "Content-Type":"application/json"   
        }, 
        //se envian los datos en formato json
        body: JSON.stringify({
            email: auth.data.email,
            password: auth.data.password
        })
    })
    const json= await req.json()
    if (!req.ok){
        const {error}=ErrorResponseSchema.parse(json)
        return{
            errors:[error]
        }
    }
    //Setea la cookie de autenticacion
    cookies().set({
        name:"WASH_TICKET_TOKEN",
        value: json,
        httpOnly:true,
        path:"/",
    })
    redirect("/admin")
    
}