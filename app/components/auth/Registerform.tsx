"use client"
<<<<<<< HEAD

import { register } from "@/actions/create-account-actions"
import ErrorMessage from "@/ui/ErrorMessage"
import SuccessMessage from "@/ui/SuccesMessage"
import { useEffect, useRef, useState } from "react"
import { useFormState } from "react-dom"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Eye, EyeOff } from "lucide-react"
import { toast } from "react-toastify"

export default function RegisterForm() {

    const [state, dispatch] = useFormState(register, {
        errors: [],
        success: ""
    })
    const router=useRouter()
    const ref = useRef<HTMLFormElement>(null)
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    // Mostrar notificaciones según el resultado
    useEffect(() => {
        if (state.success) {
            toast.success(state.success,{
               onClose:()=>{
                 router.push("/auth/confirm-account")  
                }  
            })
            ref.current?.reset()
            
            
        }

        if (state.errors.length > 0) {
            state.errors.forEach(error => {
                toast.error(error,)

            })
        }
    }, [state])

    return (
        <form
            ref={ref}
            className="mt-14 space-y-5"
            noValidate
            action={dispatch}
        >
           

            <div className="flex flex-col gap-2">
                <label className="font-bold text-2xl" htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    placeholder="Email de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-600 outline-none transition-all"
                    name="email"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label className="font-bold text-2xl">Nombre</label>
                <input
                    type="text"
                    placeholder="Nombre de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-600 outline-none transition-all"
                    name="name"
                />
            </div>
            <div className="flex flex-col gap-2">
            <label className="font-bold text-2xl" htmlFor="role">Rol</label>
            <select
                id="role"
                name="role"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-600 outline-none transition-all"
                defaultValue=""
            >
                <option value="" disabled>Seleccione un rol</option>
                <option value="user">Usuario</option>
                <option value="admin">Administrador</option>
                <option value="seller">Vendedor</option>
            </select>
            </div>

            {/* Campo de contraseña */}
            <div className="flex flex-col gap-2 relative">
                <label className="font-bold text-2xl">Password</label>
                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Password de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg pr-12 focus:ring-2 focus:ring-purple-600 outline-none transition-all"
                    name="password"
                />
                <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    whileHover={{ scale: 1.1 }}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-12 text-gray-500 hover:text-purple-700 transition-colors"
                >
                    {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </motion.button>
            </div>

            {/* Campo repetir contraseña */}
            <div className="flex flex-col gap-2 relative">
                <label className="font-bold text-2xl">Repetir Password</label>
                <input
                    id="password_confirmation"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Repite Password de Registro"
                    className="w-full border border-gray-300 p-3 rounded-lg pr-12 focus:ring-2 focus:ring-purple-600 outline-none transition-all"
                    name="password_confirmation"
                />
                <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    whileHover={{ scale: 1.1 }}
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-12 text-gray-500 hover:text-purple-700 transition-colors"
                >
                    {showConfirmPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </motion.button>
            </div>

            <input
                type="submit"
                value='Registrarme'
                className="bg-purple-950 hover:bg-purple-800 w-full p-3 rounded-lg text-white font-black text-xl cursor-pointer block transition-all duration-200 hover:scale-[1.02]"
            />
        </form>
    )
}
=======
export default function RegisterForm(){
   //Componente de registro
    return (
         <form
    className="mt-14 space-y-5"
    noValidate
>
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
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
