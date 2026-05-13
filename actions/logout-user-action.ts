"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
export async function logout(){
    console.log("Desde logout")
    cookies().delete('WASH_TICKET_TOKEN')
    redirect("/auth/login")

}