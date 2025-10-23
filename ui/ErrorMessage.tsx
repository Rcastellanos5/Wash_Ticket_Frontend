//Funcion para mostrar mensajes de error
export default function ErrorMessage({children}: {children?: React.ReactNode}) {
    return(
        <p className="text-center my-4 bg-red-700 text-white font-bold p-3 uppercase text-sm">
            {children}
        </p>
    )
}