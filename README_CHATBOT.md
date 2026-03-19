# Chatbot Inmobiliario con IA

## 🚀 Configuración

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar API Key de OpenAI

Crea un archivo `.env.local` en la raíz del proyecto:

```env
OPENAI_API_KEY=tu_api_key_de_openai
```

Obtén tu API key en: https://platform.openai.com/api-keys

### 3. Ejecutar el proyecto

```bash
npm run dev
```

### 4. Acceder al chatbot

Visita: http://localhost:3000/chat

## 📋 Características

- **12 departamentos de ejemplo** con datos realistas en diversas ciudades de México
- **IA conversacional** usando GPT-4o-mini de OpenAI
- **Búsqueda inteligente** por precio, ubicación, habitaciones, amenidades
- **Interfaz moderna** con Tailwind CSS
- **Respuestas en tiempo real**

## 💬 Ejemplos de preguntas

- "Busco un departamento de 2 habitaciones en la CDMX"
- "¿Qué departamentos tienen alberca?"
- "Tengo presupuesto de 5 millones, ¿qué me recomiendas?"
- "Quiero algo en Polanco"
- "¿Cuál es el departamento más barato disponible?"

## 📂 Archivos creados

- `/app/chat/page.tsx` - Interfaz del chatbot
- `/app/api/chat/route.ts` - API endpoint con OpenAI
- `/lib/properties.ts` - Base de datos de departamentos
- `.env.local.example` - Ejemplo de variables de entorno
