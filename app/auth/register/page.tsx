import type { Metadata } from "next"
import RegisterForm from "@/app/components/auth/Registerform"
import Link from "next/link"
//Se le asigana nombre a la pagina
export const metadata :Metadata={
    title:"washshift - Crear Cuenta"

}
//Pagina de registro
export default function RegisterPage(){
   
    return(
        //Esto se ejecuta desde el servidor
        <>
        
            <h1 className="font-black text-6xl text-purple-950">Crea una cuenta </h1>
            <p className="text-3xl font-bold">y agenda tu primer lavado<span className="text-amber-500"> en segundos.</span></p>
            {/*/Se llama el componete del formulario*/}
           <RegisterForm/>
           <nav className="mt-8 flex flex-col space-y-4 justify-center">
            {/*Redirecciona a la pagina de login*/}
                <Link
                    
                    href="/auth/login"
                    className="text-center text-gray-500">
                    Ya tienes una cuenta? Inicia sesión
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