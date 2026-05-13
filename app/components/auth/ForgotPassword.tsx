<<<<<<< HEAD
"use client"

import { ForgotPasword } from "@/actions/forgot-password-action"

import { useEffect } from "react"
import { useFormState } from "react-dom"
import { toast } from "react-toastify"

export default function ForgotPasswordForm() {
    const [state, dispatch]=useFormState(ForgotPasword,{
        errors:[],
        success:""
    })
      useEffect(() => {
        if(state.errors){
            state.errors.forEach(error=>{
                toast.error(error)
            })
        }
        if(state.success){
            toast.success(state.success)
        }
        
    }, [state])
=======


export default function ForgotPasswordForm() {
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
    return (
        <form 
            className=" mt-14 space-y-5"
            noValidate
<<<<<<< HEAD
            action={dispatch}
=======
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
        >
            <div className="flex flex-col gap-2 mb-10">
                <label
                className="font-bold text-2xl"
                >Email</label>
        
                <input
                    type="email"
                    placeholder="Email de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg"
                    name="email"
                />
            </div>
        
            <input 
                type="submit"
                value='Enviar Instrucciones'
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-black  text-xl cursor-pointer "
            />
        </form>
    )
}