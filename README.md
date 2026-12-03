# Meliora® - E-Commerce de Velas Decorativas & Deco Artesanal

Sitio web de e-commerce interactivo desarrollado como **Entrega Final** del curso de Desarrollo Web. Representa la tienda online oficial de **Meliora®**, marca dedicada a velas de cera de soja ecológica, bouquets florales en cera y piezas artesanales en resina bajo una estética nórdica minimalista.

## Propósito del Proyecto

Ofrecer una tienda online dinámica, accesible y completamente responsiva donde los usuarios puedan:
- Explorar el catálogo de productos cargado dinámicamente mediante `fetch`.
- Agregar productos a un carrito de compras interactivo con persistencia en `localStorage`.
- Editar cantidades, eliminar artículos, visualizar subtotales y el total actualizado en tiempo real, y simular la confirmación de una compra.
- Consultar reseñas verificadas y conocer el proceso artesanal mediante contenido multimedia.
- Enviar consultas personalizadas a través de un formulario validado con JavaScript e integrado con Formspree.

## Tecnologías y Consignas Implementadas

- **HTML5 Semántico:** Estructurado con `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` y `<footer>`.
- **Bootstrap 5 & CSS3 (`styles.css`):** Diseño responsivo integrando componentes de Bootstrap (Offcanvas para el carrito, Toasts, alertas y formularios) junto con paleta pastel nórdica en variables CSS, Google Fonts (*Cormorant Garamond* y *Plus Jakarta Sans*), fondos con `linear-gradient` e imagen, **Flexbox** en la sección de productos, **CSS Grid** en reseñas y **Media Queries** en contacto y navegación.
- **JavaScript (`script.js`):**
  - Consumo de datos JSON mediante `fetch` con `async/await` y renderizado dinámico de tarjetas en el DOM.
  - Carrito de compras completo con contador en tiempo real, edición de cantidades, eliminación individual, vaciado, simulación de compra y persistencia en `localStorage`.
  - Validación del formulario de contacto (campos obligatorios, longitud mínima y formato de correo) con mensajes dinámicos en el DOM y envío asincrónico a Formspree.
- **Multimedia:** Imágenes optimizadas, reproductor `<video>` HTML5 y mapa interactivo con `<iframe>`.
- **SEO & Accesibilidad:** Metaetiquetas descriptivas y Open Graph en `<head>`, enlace de salto al contenido principal, foco visible para navegación por teclado, atributos `alt` descriptivos y regiones `aria-live`.

## Demo en Vivo

🔗 [Ver sitio web en GitHub Pages](https://TU-USUARIO.github.io/meliora-web/)
