import type { Metadata } from "next"
import LoginForm from "@/app/components/auth/LoginForm"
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
        </>

    )
}