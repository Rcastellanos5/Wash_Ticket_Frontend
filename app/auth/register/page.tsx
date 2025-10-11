import type { Metadata } from "next"
import RegisterForm from "@/app/components/auth/Registerform"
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
        
           <RegisterForm/>
        </>//Se llama el componete
    )
}