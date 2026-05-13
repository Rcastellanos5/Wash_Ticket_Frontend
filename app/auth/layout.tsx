import Logo from "@/ui/logo";
import ToastNotification from "@/ui/ToastNotification";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <div className="lg:grid lg:grid-cols-2 lg:min-h-screen">
        {/*Este es para los dispositivos moviles */}
        <div className=" flex justify-center bg-purple-900 lg:bg-auth  lg:bg-30 bg-no-repeat bg-left-bottom">
            <div className="w-100  py-10 lg:py-4 " >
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
    <ToastNotification/>

   
    </>

    
  );
}