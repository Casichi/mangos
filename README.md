# Mangos frescos — Landing page (Vite + Tailwind CSS)

Landing page de una sola página para vender mangos frescos del productor. Migrada de un HTML con Tailwind por CDN a un proyecto **Vite** con Tailwind compilado (PostCSS).

## Comandos

```bash
npm install       # instala dependencias (solo la primera vez)
npm run dev       # servidor de desarrollo con recarga en vivo -> http://127.0.0.1:5173
npm run build     # genera la versión de producción en /dist
npm run preview   # sirve /dist localmente -> http://127.0.0.1:4173
```

## Estructura

```text
.
├── index.html              # Marcado de la página (sin CSS ni JS incrustados)
├── src/
│   ├── main.js             # Lógica: CONFIG -> DOM, menú móvil, scrollspy, formulario -> WhatsApp
│   ├── config.js           # CONFIG: negocio, ciudad, teléfono, horarios y precios
│   └── style.css           # Tailwind (@tailwind) + estilos propios
├── tailwind.config.js      # Colores y fuentes de la marca
├── postcss.config.js       # tailwindcss + autoprefixer
├── vite.config.js          # base relativa, puertos y carpeta de salida
└── dist/                   # Build de producción (se genera con npm run build)
```

## Personalizar

Edita **`src/config.js`**:

```js
export const CONFIG = {
  businessName: "[Nombre de tu negocio]",
  city: "[Tu ciudad]",
  phone: "5215512345678", // país + número, sin "+" ni espacios
  hoursWeek: "Lun a sáb · 8:00 a 19:00",
  hoursSunday: "Dom · 9:00 a 14:00",
  prices: {
    ataulfo: { kg: 45, box: 400 },
    manila: { kg: 38, box: 350 },
    kent: { kg: 42, box: 390 },
  },
};
```

- Los precios, el título, los enlaces de WhatsApp, los mensajes (`{negocio}` y `{ciudad}`), los horarios y la etiqueta “Desde $… / kg” se actualizan solos.
- Las fotos son URLs de Unsplash dentro de `index.html`; cámbialas por las tuyas cuando quieras.
- En producción (`dist/`) las rutas son relativas (`base: "./"`), así que puedes subir la carpeta `dist/` a cualquier hosting o subcarpeta.
- El archivo de producción pesa ~100 KB (HTML + CSS + JS), sin depender del CDN de Tailwind.
