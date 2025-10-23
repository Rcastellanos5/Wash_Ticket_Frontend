"use client"

import { register } from "@/actions/create-account-actions"
import ErrorMessage from "@/ui/ErrorMessage"
import SuccessMessage from "@/ui/SuccesMessage"
import { useEffect, useRef } from "react"
import { useFormState } from "react-dom"

export default function RegisterForm(){
    /*
    state: estado del formulario
    dispatch: funcion para manejar el envio del formulario
    useFormState: hook para manejar el estado del formulario
    */
    const [state, dispatch] =useFormState(register,{
        errors:[], 
        success:""
    })
    //crea una referencia al formulario y resetea el formulario si el registro es exitoso
    const ref=useRef<HTMLFormElement>(null)
    useEffect(() => {
        //Si el estado de exito es verdadero, resetea el formulario
        if(state.success){
            ref.current?.reset()
        }
    }, [state])
    //Componente de registro
    return (
        
    <form
    ref={ref}
        className="mt-14 space-y-5"
        noValidate
        action={dispatch}//Se conecta el formulatrio con la accion de registro
    
        /* 
        Se muestra un mensaje de error por cada error que exista en el estado del formulario
        */
    > 
        
        {state.errors.map(error=> <ErrorMessage>{error}</ErrorMessage>)}
        {state.success && <SuccessMessage>{state.success}</SuccessMessage>}
        <div className="flex flex-col gap-2">
            <label
                className="font-bold text-2xl"
                htmlFor="email"
            >Email</label>
            <input
                id="email"
                type="email"
                placeholder="Email de Registro"
                className="w-full border border-gray-300 p-3 rounded-lg"
                name="email"
            />
        </div>

        <div className="flex flex-col gap-2">
            <label
                className="font-bold text-2xl"
            >Nombre</label>
            <input
                type="name"
                placeholder="Nombre de Registro"
                className="w-full border border-gray-300 p-3 rounded-lg"
                name="name"
            />
        </div>

        <div className="flex flex-col gap-2">
            <label
                className="font-bold text-2xl"
            >Password</label>
            <input
                type="password"
                placeholder="Password de Registro"
                className="w-full border border-gray-300 p-3 rounded-lg"
                name="password"
            />
        </div>

        <div className="flex flex-col gap-2">
            <label
                className="font-bold text-2xl"
            >Repetir Password</label>
            <input
                id="password_confirmation"
                type="password"
                placeholder="Repite Password de Registro"
                className="w-full border border-gray-300 p-3 rounded-lg"
                name="password_confirmation"
            />
        </div>

        <input
            type="submit"
            value='Registrarme'
            className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-black  text-xl cursor-pointer block"
        />
    </form>
    )
}