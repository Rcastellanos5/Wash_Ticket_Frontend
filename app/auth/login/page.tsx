import type { Metadata } from "next"
import LoginForm from "@/app/components/auth/LoginForm"
<<<<<<< HEAD
import Link from "next/link"
=======
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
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
<<<<<<< HEAD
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
=======
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
        </>

    )
}