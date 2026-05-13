"use server"

import { ErrorResponseSchema, ForgotPasswordSchema, succesSchema } from "../src/schemas"



type ActionStateType={
    errors: string[]
    success: string
}
export async function ForgotPasword(prevState:ActionStateType, formData:FormData){
    console.log("Olvido la contraseña")
    const forgotpassword=ForgotPasswordSchema.safeParse({
        email:formData.get("email")
    })
    if (!forgotpassword.success){
        return{
            errors: forgotpassword.error.issues.map(issues=> issues.message),
            success:''
        }
    }
    const url=`${process.env.API_URL}/auth/forgot-password`
    const req=await fetch (url, {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            email:forgotpassword.data.email
        })
    })
    const json=await req.json()
    if(!req.ok){
        const {error}=ErrorResponseSchema.parse(json )
        return{
            errors:[error],
            success:''
        }

    }
    const success=succesSchema.parse(json)
    return{
        errors:[],
        success
    }
}