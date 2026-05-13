"use client";

import { useState } from "react";
import { sendMessage as sendMessageApi } from "@/src/services/api";

type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
};

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await sendMessageApi(trimmed);
      const botMessage: Message = {
        id: crypto.randomUUID(),
        sender: "bot",
        text: response.reply,
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch (err: any) {
      setError(err?.message || "No se pudo obtener respuesta");
    } finally {
      setIsLoading(false);
    }
  };

  return { messages, isLoading, error, sendMessage };
};

export type { Message };
