import type { Metadata } from "next"
import ForgotPasswordForm from "@/app/components/auth/ForgotPassword"
<<<<<<< HEAD
import Link from "next/link"
=======
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
export const metadata:Metadata={
    title:"washshift-Recuperar contraseña"
}
export default function ForgotPassword(){
    return(
        <>
        <h1 className="font-black text-6xl text-purple-950">
         ¿Olvidaste tu contraseña? 
        </h1>
<<<<<<< HEAD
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
=======
        <p className="text-3xl font-bold">aquí puedes <span className="text-amber-500">restablecerla</span></p>
        <ForgotPasswordForm/>       
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
        </>
    )

}