import type { Metadata } from "next"
import LoginForm from "@/app/components/auth/LoginForm"
import Link from "next/link"
export const metadata:Metadata={
    title:"washshift-Iniciar sesión"
}

export default function LoginPage(){
    return(
        <>
            <h1 className="font-black text-6xl text-purple-950">
                Inicia Sesion
            </h1>
            <p className="text-3xl font-bold">y agenda tu primer lavado<span className="text-amber-500"> en segundos.</span></p>
            <LoginForm/> 
                <nav className="mt-8 flex flex-col space-y-4 justify-center">
                    <Link 
                    href="/auth/register"
                    className="text-center text-gray-500">
                    No tienes una cuenta? Registrate
                    </Link>
                    <Link
                    href="/auth/forgotpassword"
                    className="text-center text-gray-500">
                    Olvidaste tu contraseña?
                    </Link>
                </nav>
        </>

    )
}