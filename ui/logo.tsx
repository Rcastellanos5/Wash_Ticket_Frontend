import Image from "next/image"
//Componente de logo
export default function Logo(){
    return(
        <Image 
            src="/logo2.png"
            alt="Logo" 
            width={400} 
            height={600}
            className="" 
            priority />
    )
}