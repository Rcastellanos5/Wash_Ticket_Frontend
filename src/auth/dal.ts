import "server-only"
import {cache} from "react"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import * as Schemas from "../schemas"
import { UserSchema } from "../schemas/"

export const verifySession =cache(async()=>{
    console.log("Schemas completo:",Schemas)
    const token=cookies().get("WASH_TICKET_TOKEN")?.value
    if(!token){
        redirect("/auth/login")
    }
    const url=`${process.env.API_URL}/auth/user`
    const req=await fetch(url, {
        headers:{
            Authorization:`Bearer ${token}`
        }
    })
    const session = await req.json()
    const result= UserSchema.safeParse(session)

    if(!result.success){
        redirect("/auth/login")

    }
    return{
        user: result.data,
        isAuth: true
    }

})