const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";

export const sendMessage = async (message: string) => {
  const response = await fetch(`${API_URL}/chat/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.error || "No fue posible enviar el mensaje");
  }

  return data as { reply: string };
};
