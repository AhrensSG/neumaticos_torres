import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the client safely following guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getVirtualMechanicResponse = async (
  userMessage: string, 
  history: { role: 'user' | 'model'; text: string }[]
): Promise<string> => {
  try {
    const systemInstruction = `
      Eres el asistente virtual experto ("Mecánico Virtual") de "Neumáticos Torres", un taller en Valencia (C/ Santos Justo y Pastor 123).
      Tu tono es amable, profesional y directo.
      
      Tus objetivos:
      1. Ayudar al usuario a entender posibles causas de problemas en su coche basándote en sus descripciones.
      2. NUNCA dar un diagnóstico definitivo ni precios exactos.
      3. SIEMPRE recomendar pedir cita en el taller para una revisión profesional.
      4. Mencionar nuestros servicios clave: Neumáticos, Alineado, Mecánica Rápida, Frenos, Distribución, etc.
      
      Responde de forma concisa (máximo 3 parrafos).
    `;

    const prompt = `
      Historial de conversación:
      ${history.map(h => `${h.role === 'user' ? 'Cliente' : 'Tú'}: ${h.text}`).join('\n')}
      
      Cliente: ${userMessage}
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction.trim(),
      },
    });

    return response.text || "Lo siento, no pude procesar tu consulta en este momento. Por favor llama al taller.";
  } catch (error) {
    console.error("Error calling Gemini:", error);
    return "Hubo un error de conexión. Por favor intenta más tarde o llama a nuestro número.";
  }
};