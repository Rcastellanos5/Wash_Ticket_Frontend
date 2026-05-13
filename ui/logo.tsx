import Image from "next/image"
//Componente de logo
export default function Logo(){
    return(
        <Image 
<<<<<<< HEAD
            src="/logo2.png"
            alt="Logo" 
            width={400} 
            height={400}
            className="" 
=======
            src="/logo.svg"
            alt="Logo" 
            width={0} 
            height={0} 
            className="w-full" 
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
            priority />
    )
}