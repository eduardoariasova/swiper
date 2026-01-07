# 🌀 Swiper en React – Slider y carrusel tipo Tinder con SwiperJS

Este repositorio es un **proyecto práctico** para acompañar mi contenido del canal de YouTube, donde muestro **cómo crear Swipers (sliders/carruseles) en React** usando **SwiperJS**, incluyendo:

- ✅ Un **swiper sencillo** con paginación (dots)
- ✅ Un **swiper tipo Tinder** con efecto de tarjetas (**Effect Cards**)

---

## 🔗 Post y video

- 📖 Post: https://eduardoarias.co/swiper-en-react-slider-y-carrusel-tipo-tinder-con-swiperjs/
- 🎥 Video: https://youtu.be/8-gZL8Z2BfQç
- mis redes: https://eduardoarias.co/links

---

## ✨ ¿Qué hace este proyecto?

En el código encontrarás un componente `Home` que renderiza **dos ejemplos**:

### 1) Swiper sencillo (con Pagination)

- Muestra slides con imagen, título, texto y botón
- Incluye paginación clickable
- Ideal para banners, carruseles de productos o secciones informativas

### 2) Swiper tipo Tinder (Effect Cards)

- Cards apiladas con interacción tipo “deslizar”
- Cada card tiene imagen, texto y botón
- Perfecto para experiencias tipo “descubrir”, “match”, “explorar”, etc.

---

## 🧩 Librerías / tecnologías usadas

- React
- SwiperJS (`swiper/react` y `swiper/modules`)
- React Router (para navegación con `navigate()`)

---

## ⚙️ Instalación

1. Instala dependencias:

```bash
npm install
```

2. Instala Swiper:

```bash
npm install swiper
```

3. Ejecuta el proyecto:

```bash
npm run dev
```

*(o `npm start` si tu proyecto usa CRA)*

---

## 🗂️ Estructura clave del ejemplo

- `Home.jsx` contiene:
  - Un arreglo `slides` (swiper sencillo)
  - Un arreglo `slidesTinder` (swiper tipo tinder)
  - Uso de módulos:
    - `Pagination`
    - `EffectCards`
  - Importación de estilos:
    - `swiper/css`
    - `swiper/css/pagination`
    - `swiper/css/effect-cards`

---

## 📌 Nota

Este repositorio es un **boceto educativo** para aprender y replicar la implementación en proyectos reales.
No está pensado como librería ni como producto final.

---

🚀 **Autor:** Eduardo Arias
