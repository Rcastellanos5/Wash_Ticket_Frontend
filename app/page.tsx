import Logo from "@/ui/logo";
import Link from "next/link";
import ChatWindow from "./components/chat/ChatWindow";

export default function Home() {
  return (
    <>
      <header className="bg-purple-950">
        <div className="max-w-3xl mx-auto flex flex-col lg:flex-row items-center">
          <div className="w-96 lg:w-[400px]">
            <Logo />
          </div>
          <nav className="flex flex-col lg:flex-row lg:justify-end gap-5 w-full">
            <Link
              href="/auth/login"
              className="font-bold text-white hover:text-amber-500 uppercase text-sm text-center"
            >
              Iniciar Sesión
            </Link>
            <Link
              href="/auth/register"
              className="font-bold text-white hover:text-amber-500 uppercase text-sm text-center"
            >
              Registrarme
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-2 space-y-3 mt-20">
        <h1 className="font-black text-4xl lg:text-6xl text-purple-950">
          WashTicket
        </h1>
        <p className="text-3xl font-bold">
          Tu <span className="text-amber-500">lavado</span> de confianza
        </p>
        <p className="text-lg">
          Simplifica el cuidado de tu vehículo con <b>WashTicket</b>, la
          plataforma que te conecta con los mejores servicios de lavado. Agenda,
          paga y lleva el control de tus lavadas desde un solo lugar. Olvídate
          de las filas y disfruta de un servicio rápido, seguro y profesional.
        </p>

        <h2 className="font-black text-4xl text-purple-950">
          Ventajas de WashTicket
        </h2>

        <ol className="grid grid-cols-1 gap-5 items-start">
          <li className="p-5 shadow-lg text-lg">
            <span className="text-purple-950 font-black">
              Reserva en segundos:{" "}
            </span>
            Elige el tipo de lavado, fecha y hora que más te convengan desde la
            comodidad de tu celular.
          </li>
          <li className="p-5 shadow-lg text-lg">
            <span className="text-purple-950 font-black">
              Control total de tus servicios:{" "}
            </span>
            Lleva un registro de tus lavadas, pagos y promociones de forma
            sencilla y organizada.
          </li>
          <li className="p-5 shadow-lg text-lg">
            <span className="text-purple-950 font-black">
              Calidad garantizada:{" "}
            </span>
            Trabajamos con centros de lavado certificados que aseguran un
            resultado impecable para tu vehículo.
          </li>
          <li className="p-5 shadow-lg text-lg">
            <span className="text-purple-950 font-black">
              Acceso desde cualquier lugar:{" "}
            </span>
            Gestiona tus servicios desde cualquier dispositivo, estés donde
            estés.
          </li>
          <li className="p-5 shadow-lg text-lg">
            <span className="text-purple-950 font-black">
              Seguridad y confianza:{" "}
            </span>
            Protegemos tus datos y transacciones con altos estándares de
            seguridad, para que tu experiencia sea 100% confiable.
          </li>
        </ol>
      </main>

      <nav className="flex flex-col lg:flex-row lg:justify-between gap-5 mt-10 pb-20 max-w-3xl mx-auto">
        <Link
          href="/auth/register"
          className="text-gray-500 text-sm uppercase text-center"
        >
          ¿No tienes cuenta? Regístrate en WashTicket
        </Link>
        <Link
          href="/auth/login"
          className="text-gray-500 text-sm uppercase text-center"
        >
          ¿Ya eres cliente? Inicia sesión
        </Link>
      </nav>
      <ChatWindow />
    </>
  );
}
