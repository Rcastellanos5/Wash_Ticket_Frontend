import type { Metadata } from "next"
import ForgotPasswordForm from "@/app/components/auth/ForgotPassword"
import Link from "next/link"
export const metadata:Metadata={
    title:"washshift-Recuperar contraseña"
}
export default function ForgotPassword(){
    return(
        <>
        <h1 className="font-black text-6xl text-purple-950">
         ¿Olvidaste tu contraseña? 
        </h1>
        {/*Texto descriptivo*/}
        <p className="text-3xl font-bold">aquí puedes <span className="text-amber-500">restablecerla</span></p>
        <ForgotPasswordForm/>    
        {/*Navegacion entre las paginas de autenticacion*/}
        <nav className="mt-8 flex flex-col space-y-4 justify-center">
            <Link
            href="login"
            className="text-center text-gray-500">
            ¿Ya tienes una cuenta? Inicia sesión
            </Link>
            <Link
            href="register"
            className="text-center text-gray-500">
            ¿No tienes una cuenta? Registrate
            </Link>
        </nav>   
        </>
    )

}