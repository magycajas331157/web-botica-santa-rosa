# Pide tu Kit Verano Protegido

Página web de una sola página para Botica Santa Rosa. Está hecha únicamente con HTML, CSS y JavaScript, sin servidor ni librerías externas.

## Cómo abrirla

1. Descarga los cuatro archivos en una misma carpeta.
2. Abre `index.html` con un navegador web.
3. Para publicar la página, sube los cuatro archivos juntos a cualquier servicio de alojamiento estático.

No necesita instalación ni compilación.

## Cómo cambiar los precios y el contenido

Abre `script.js`. Al inicio encontrarás el objeto `CONFIG`, que reúne los datos editables:

```js
const CONFIG = {
  kitPrice: 79.90,
  kitContents: [
    "Bloqueador FPS 50 x 200 ml",
    "Suero de rehidratación oral x 500 ml",
    "Repelente spray x 120 ml",
    "Gel de aloe vera x 200 g"
  ],
  separatePrice: 86.30,
  shipping: {
    "Santiago de Surco": { price: 5, freeFrom: 120 },
    "Barranco": { price: 8 },
    "Chorrillos": { price: 8 },
    "San Borja": { price: 8 }
  },
  whatsappNumber: "0992924966"
};
```

- **Precio del kit:** cambia `kitPrice`.
- **Contenido:** edita los textos dentro de `kitContents`.
- **Precio por separado:** cambia `separatePrice`. El ahorro se calcula automáticamente.
- **Envíos:** cambia `price` para cada distrito.
- **Envío gratis en Santiago de Surco:** cambia `freeFrom` (el umbral del subtotal).
- **WhatsApp:** cambia `whatsappNumber`.

Después de guardar `script.js`, actualiza o vuelve a abrir la página en el navegador.

### Importante sobre WhatsApp

El enlace `wa.me` requiere que el número esté en formato internacional: código de país seguido del número, sin `+`, espacios ni guiones. El valor inicial se ha dejado exactamente como fue proporcionado (`0992924966`). Antes de publicar, confirma el código de país y actualiza `whatsappNumber` en `script.js` si corresponde.

## Reglas de cálculo

- Subtotal = cantidad × precio del kit.
- Recojo en tienda: envío S/ 0.
- Santiago de Surco: S/ 5; gratis cuando el subtotal alcanza S/ 120.
- Barranco, Chorrillos y San Borja: S/ 8.
- Total = subtotal + envío.

La página no solicita nombre, teléfono ni dirección, no guarda datos y no procesa pagos.
