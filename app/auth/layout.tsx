import Logo from "@/ui/logo";
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <div className="lg:grid lg:grid-cols-2 lg:min-h-screen">
        {/*Este es para los dispositivos moviles */}
        <div className="bg-purple-950 flex justify-center bg-auth">
            <div className="w-96 py-10 lg:py-20" >
            <Logo/>
            
            </div>
            
            
        </div>
        <div className="p-10 lg:py-28">
            <div className="max-w-3xl mx-auto">
            {/*Es donde se inyecta el contenido de las paginas*/}
            {children}
            </div>
        </div>
    </div>


   
    </>

    
  );
}