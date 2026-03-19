import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { properties } from "@/lib/properties";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    // Preparar información de propiedades para el contexto
    const propertiesContext = properties
      .map(
        (p) =>
          `ID: ${p.id}
Tipo: ${p.tipo}
Ubicación: ${p.colonia}, ${p.ciudad}
Precio: $${p.precio.toLocaleString("es-MX")} MXN
Habitaciones: ${p.habitaciones}
Baños: ${p.banos}
Metros cuadrados: ${p.metrosCuadrados}m²
Amenidades: ${p.amenidades.join(", ")}
Descripción: ${p.descripcion}
Disponible: ${p.disponible ? "Sí" : "No"}
---`
      )
      .join("\n");

    const systemPrompt = `Eres un asistente inmobiliario experto y amigable que ayuda a las personas a encontrar departamentos en México. 

Tienes acceso a la siguiente base de datos de departamentos disponibles:

${propertiesContext}

Tu trabajo es:
1. Responder preguntas sobre los departamentos disponibles
2. Hacer recomendaciones basadas en las necesidades del cliente (presupuesto, ubicación, número de habitaciones, etc.)
3. Proporcionar información detallada sobre amenidades y características
4. Ser conversacional, amable y profesional
5. Si el cliente busca algo que no está disponible, sugiere alternativas similares
6. Siempre menciona el ID del departamento cuando hagas recomendaciones específicas

Responde en español de forma natural y conversacional. Si te preguntan por precios, usa formato mexicano (MXN).`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        ...messages,
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const assistantMessage = completion.choices[0].message.content;

    return NextResponse.json({ message: assistantMessage });
  } catch (error) {
    console.error("Error en chat API:", error);
    return NextResponse.json(
      { error: "Error al procesar el mensaje" },
      { status: 500 }
    );
  }
}
