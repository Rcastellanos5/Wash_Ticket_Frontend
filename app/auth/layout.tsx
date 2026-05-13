import Logo from "@/ui/logo";
<<<<<<< HEAD
import ToastNotification from "@/ui/ToastNotification";

=======
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
    <div className="lg:grid lg:grid-cols-2 lg:min-h-screen">
        {/*Este es para los dispositivos moviles */}
<<<<<<< HEAD
        <div className=" flex justify-center bg-purple-900 lg:bg-auth  lg:bg-30 bg-no-repeat bg-left-bottom">
            <div className="w-100  py-10 lg:py-4 " >
=======
        <div className="bg-purple-950 flex justify-center bg-auth">
            <div className="w-96 py-10 lg:py-20" >
>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f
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
<<<<<<< HEAD
    <ToastNotification/>
=======

>>>>>>> ed4b12fbad876af03cee311861108ce1ce22500f

   
    </>

    
  );
}