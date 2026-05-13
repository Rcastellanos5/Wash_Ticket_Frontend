"use client";

import { useEffect, useRef } from "react";
import { useChat } from "@/src/hooks/useChat";
import ChatInput from "./ChatInput";
import ChatMessage from "./ChatMessage";

export default function ChatWindow() {
  const { messages, isLoading, error, sendMessage } = useChat();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  return (
    <section className="mx-auto mt-12 max-w-3xl rounded-xl border border-gray-200 bg-white p-4 shadow-md">
      <h2 className="text-xl font-bold text-purple-950">Asistente AutoBrillo</h2>
      <p className="mb-4 text-sm text-gray-500">
        Pregunta por turnos disponibles o recomendaciones de productos.
      </p>

      <div
        ref={scrollRef}
        className="mb-3 flex h-72 flex-col gap-2 overflow-y-auto rounded-lg bg-gray-50 p-3"
      >
        {messages.length === 0 && (
          <p className="text-sm text-gray-500">
            Ejemplo: "¿Tienen turnos para hoy?" o "¿Qué me recomiendas para proteger la pintura?"
          </p>
        )}
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {isLoading && <p className="text-sm text-gray-500">Escribiendo...</p>}
      </div>

      {error && <p className="mb-2 text-sm text-red-600">{error}</p>}
      <ChatInput onSend={sendMessage} disabled={isLoading} />
    </section>
  );
}
