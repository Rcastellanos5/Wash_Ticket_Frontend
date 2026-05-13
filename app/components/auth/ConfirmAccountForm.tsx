"use client";
import { confirmAccount } from "@/actions/confirm-account-action";
import ErrorMessage from "@/ui/ErrorMessage";
import SuccessMessage from "@/ui/SuccesMessage";
import { PinInput, PinInputField } from "@chakra-ui/pin-input"; 
import { error } from "console";
import { on } from "events";
import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { useFormState } from "react-dom";
import { toast } from "react-toastify";
/**
 * Componente: ConfirmAccountForm
 * 
 * Este componente permite al usuario ingresar el código (token) de verificación
 * enviado por correo electrónico para confirmar su cuenta.
 * 
 * Utiliza el componente `PinInput` de Chakra UI para una interfaz moderna,
 * y `useFormState` para gestionar el estado del formulario en un entorno de servidor (Next.js 13+).
 */
export default function ConfirmAccountForm(){

    const router=useRouter()
    /** Estado booleano que indica si el usuario ha completado la introducción del token */
    const [isComplete, setIsComplete]=useState(false)
    /** Estado que almacena el valor actual del token ingresado por el usuario */
    const [token, setToken]=useState("") 
    /**
   * Vincula la acción del servidor `confirmAccount` con el token ingresado.
   * Esto permite que, cuando el formulario se envíe, el servidor reciba el token como parámetro.
   */
    const confirmAccountWhitToken = confirmAccount.bind(null, token)
    
  /**
   * Hook de React que gestiona el estado del formulario junto con la acción del servidor.
   * - `state` contiene los resultados (como errores o mensajes).
   * - `dispatch` ejecuta la acción del formulario.
   */
    const [state, dispatch]=useFormState(confirmAccountWhitToken, {
        errors:[], 
        success:""
    })
      /**
   * useEffect: Detecta cuando el usuario ha completado el ingreso del token.
   * Si `isComplete` es true, ejecuta automáticamente `dispatch()`
   * para enviar el token al servidor y confirmar la cuenta.
   */
    useEffect(()=>{
        if(isComplete){
            dispatch()
        }
    },[isComplete])

    useEffect(()=>{
        if(state.errors){
            state.errors.forEach(error=>{
                toast.error(error)
            })
        }
        console.log(state.success)
        if(state.success){
            toast.success(state.success,{                
                onClose:()=>{
                 router.push("/auth/login")  
                }
            })
        }
    },[state])
     /**
   * handleChange: Actualiza el estado `token` con el valor ingresado por el usuario.
   * Este valor se va completando a medida que el usuario escribe en los campos del PIN.
   */
    const handleChange=(token:string)=>{
        //Cada vez que el usuario cambia el valor del token, se actualiza el estado
        setIsComplete(false)
        setToken(token)
        
    } 
    const handleComplete=()=>{
        //Accion a realizar cuando el usuario ha completado el ingreso del token
        setIsComplete(true)
        
    }

    return(
        <>
        
        <div className="flex justify-center gap-5 my-10">
            {/* Campos para ingresar el token*/}

            <PinInput 
            //valor del token
                value={token}
                //Funcion que maneja el cambio de valor
                onChange={handleChange}
                onComplete={handleComplete}
            
            >
                <PinInputField className="h-10 w-10 border  border-gray-300 shadow rounded-lg text-center placeholder-white "/>
                <PinInputField className="h-10 w-10 border  border-gray-300 shadow rounded-lg text-center placeholder-white "/>
                <PinInputField className="h-10 w-10 border  border-gray-300 shadow rounded-lg text-center placeholder-white "/>
                <PinInputField className="h-10 w-10 border  border-gray-300 shadow rounded-lg text-center placeholder-white "/>
                <PinInputField className="h-10 w-10 border  border-gray-300 shadow rounded-lg text-center placeholder-white "/>
                <PinInputField className="h-10 w-10 border border-gray-300 shadow rounded-lg text-center placeholder-white "/>
            </PinInput> 
        </div> 
        </>
    )
}