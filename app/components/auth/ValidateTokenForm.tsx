
import { validateToken } from "@/actions/Validate-Token-Action";
import { PinInput, PinInputField } from "@chakra-ui/pin-input";
import { error } from "console";
import { toast } from "react-toastify"
import { useEffect, useState } from "react";
import { useFormState } from "react-dom";

export default function ValidateTokenForm() {
  const [token, setToken]=useState('')
  const [isComplete, setIsComplete]=useState(false)
  const validateTokenInput = validateToken.bind(null, token)
  const [state, dispatch]=useFormState(validateTokenInput,{
    errors:[],
    success:''
  })
   useEffect(()=>{
    if(isComplete){
      dispatch()
    }

  }, [isComplete])

  useEffect(()=>{
    if(state.errors){
      state.errors.forEach(error=>{
        toast.error(error)
      })

    }
  }, [state])
  const handleChange = (token: string) => {
    setIsComplete(false)
    setToken(token)
  }
 

  const handleComplete = () => {
    setIsComplete(true)
  
  }

  return (
    <div className="flex justify-center gap-5 my-10">
      <PinInput
        value={token}
        onChange={handleChange}
        onComplete={handleComplete}
      >
        <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
        <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
        <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
        <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
        <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
        <PinInputField className="h-10 w-10 text-center border border-gray-300 shadow rounded-lg placeholder-white" />
      </PinInput>
    </div>
  )
}