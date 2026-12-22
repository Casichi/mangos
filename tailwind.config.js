/** @type {import('tailwindcss').Config} */
export default {
  // Archivos que Tailwind revisa para generar solo las clases utilizadas
  content: ["./index.html", "./src/**/*.{js,ts}"],
  theme: {
    extend: {
      colors: {
        cream: "#FFF7E6", // fondo principal
        paper: "#FFFCF5", // tarjetas y superficies
        mango: "#FFC83D", // amarillo mango
        orange: "#FF7A2F", // naranja suave (botones)
        leaf: "#123F2C", // verde hoja oscuro (texto y secciones)
        peach: "#FFE8D2", // durazno suave (sección de pedido)
        wa: "#1FA855", // verde WhatsApp
      },
      fontFamily: {
        sans: ['"DM Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
