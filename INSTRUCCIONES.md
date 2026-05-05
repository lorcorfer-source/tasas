# 🏛️ Pago Fraccionamiento SS — Guía Vercel

## Archivos del proyecto
```
sumup-vercel/
├── index.html          ← Página principal con IA + SumUp
├── vercel.json         ← Configuración Vercel
└── api/
    └── create-checkout.js  ← Función segura SumUp (serverless)
```

## ✅ Pasos para publicar (5 minutos)

### 1. Crea cuenta en Vercel (gratis)
→ https://vercel.com/signup (puedes entrar con Google)

### 2. Sube el proyecto
- Ve a https://vercel.com/new
- Haz clic en **"Browse"** o arrastra la carpeta **sumup-vercel**
- También puedes subir a GitHub primero y conectarlo

### 3. Añade tu API Key de SumUp
- En Vercel → tu proyecto → **Settings → Environment Variables**
- Añade:
  - **Name:** `SUMUP_API_KEY`
  - **Value:** tu API key de SumUp
  - **Environments:** Production, Preview, Development (marca los 3)
- Haz clic en **Save** y luego **Redeploy**

### 4. ¡Listo!
- Vercel te da una URL tipo: `https://sumup-vercel.vercel.app`
- Abre la URL y el formulario de tarjeta SumUp aparecerá embebido

## 🔗 Enlazar desde el PDF
Una vez tengas la URL de Vercel, dísela a Claude
y la pondrá en el botón "PAGAR AHORA" del PDF.

## ⚠️ Nunca compartas tu API Key de SumUp en el chat
Solo va en las variables de entorno de Vercel.
