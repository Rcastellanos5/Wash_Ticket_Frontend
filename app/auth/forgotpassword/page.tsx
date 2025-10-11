import type { Metadata } from "next"
import ForgotPasswordForm from "@/app/components/auth/ForgotPassword"
export const metadata:Metadata={
    title:"washshift-Recuperar contraseña"
}
export default function ForgotPassword(){
    return(
        <>
        <h1 className="font-black text-6xl text-purple-950">
         ¿Olvidaste tu contraseña? 
        </h1>
        <p className="text-3xl font-bold">aquí puedes <span className="text-amber-500">restablecerla</span></p>
        <ForgotPasswordForm/>       
        </>
    )

}