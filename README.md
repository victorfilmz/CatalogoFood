# 🍔 Catálogo en Línea de Comida Rápida con Pedidos a WhatsApp

Menú digital y catálogo interactivo diseñado para restaurantes de comida rápida. Permite a los clientes explorar productos, filtrar por categorías, buscar en tiempo real y enviar su pedido directamente al WhatsApp oficial **+1 (829) 340-7096**.

---

## 🌟 Características

- **20 Productos incluidos:**
  - 🍔 **Comida Rápida:** Hamburguesas clásicas, Bacon lover, Crispy Chicken, Monster Burger, Hot Dogs, Salchipapas, Alitas BBQ y Papas con Cheddar.
  - 🥤 **Bebidas:** Coca-Cola Original, Coca-Cola Zero, Sprite, Batido de Fresa, Malteada de Oreo y Limonada Frozen.
  - 🍟 **Combos:** Combo Clásico Burger, Combo Crispy Chicken Box, Combo Dúo Burger Pareja.
  - 👑 **Combo Triple:** Combo Triple Smash Deluxe, Combo Triple Amigos (3 burgers + 3 papas + 3 bebidas) y Combo Triple Carnívoro Supremo.
- **Acceso directo a WhatsApp:** Cada tarjeta tiene el botón de WhatsApp directo con el producto pre-cargado, y también puedes hacer click sobre el producto para ver su detalle.
- **Carrito de Compras Flotante:** Permite seleccionar varios productos con cantidades y enviar un único resumen completo con nombre del cliente, modalidad (Delivery o Retiro en local) y dirección.
- **100% Responsive:** Diseñado con Tailwind CSS mobile-first, optimizado para teléfonos y computadoras.
- **Sin backend complejo:** Funciona como sitio web estático compatible con **GitHub Pages** al 100%.

---

## 🚀 Cómo publicarlo GRATIS en GitHub Pages

1. **Crea un nuevo repositorio en GitHub:**
   - Ve a [GitHub](https://github.com/new) y crea un repositorio (ejemplo: `catalogo-comida-rapida`).
   - Puedes dejarlo **Público**.

2. **Sube los archivos a GitHub desde tu terminal:**
   ```bash
   git init
   git add .
   git commit -m "Primer commit: Catalogo de comida rapida con WhatsApp"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```

3. **Activar GitHub Pages:**
   - En tu repositorio de GitHub, entra a **Settings** (Configuración) > **Pages** (en el menú lateral izquierdo).
   - En **Source** (Origen), selecciona `Deploy from a branch`.
   - En **Branch**, elige `main` y la carpeta `/ (root)`.
   - Haz clic en **Save** (Guardar).

¡En un par de minutos tu catálogo estará en línea en una URL como:
`https://TU_USUARIO.github.io/TU_REPOSITORIO/`!

---

## ⚙️ Personalización

- **Número de WhatsApp:** Configurado en `app.js` en la primera línea:
  ```javascript
  const WHATSAPP_NUMBER = "18293407096";
  ```
- **Modificar o agregar productos:** Simplemente edita el archivo `productos.json`. Puedes cambiar precios, descripciones, nombres y URLs de imágenes.
