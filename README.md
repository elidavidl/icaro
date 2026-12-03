# ICARO — web en GitHub Pages

## 1. Publicarla (una sola vez)
1. En GitHub crea un repositorio público llamado **icaro**.
2. Botón **Add file → Upload files** y arrastra TODO el contenido de esta carpeta (no la carpeta, su contenido). **Commit changes**.
3. **Settings → Pages → Branch: main / (root) → Save**.
4. En 1–2 minutos tu web estará en `https://TU-USUARIO.github.io/icaro/`

> Si el repositorio tiene otro nombre, cambia `baseurl` en `_config.yml` por `"/ese-nombre"`.
> Si usas dominio propio (ej. icaro.pe), pon `baseurl: ""`.

## 2. Qué archivo editar para cada cosa

| Quiero cambiar…                         | Archivo                         |
|-----------------------------------------|---------------------------------|
| WhatsApp, redes, textos del hero, anuncios, fecha del contador | `_config.yml` |
| Agregar / quitar / cambiar precio de polos | `_data/productos.yml`        |
| Colecciones                             | `_data/colecciones.yml`         |
| Preguntas frecuentes                    | `_data/faq.yml`                 |
| Medidas de tallas                       | `_data/tallas.yml`              |
| Reseñas (solo reales)                   | `_data/resenas.yml`             |
| Orden de las secciones / ocultar una    | `index.html`                    |
| Diseño o texto de UNA sección           | `_includes/nombre-seccion.html` |
| Colores y fuentes de toda la web        | `assets/css/icaro.css` (bloque `:root`) |

Para editar desde GitHub: abre el archivo → ícono del lápiz → cambia → **Commit changes**.

## 3. Dónde van tus fotos y videos
Sube las imágenes con estos nombres (o cambia la ruta en el archivo correspondiente).
Mientras falte una, la web muestra un recuadro "TU FOTO AQUÍ".

```
assets/img/hero.jpg                     ← portada (horizontal, mín. 1600 px de ancho)
assets/img/mujer.jpg                    ← bloque línea mujer (vertical)
assets/img/fe.jpg                       ← fondo de la colección Fe
assets/img/categorias/hombre.jpg | mujer.jpg | fe.jpg | temporada.jpg   (verticales 3:4)
assets/img/colecciones/sombras.jpg | fe.jpg | bestias.jpg | navidad.jpg | mujer.jpg  (4:5)
assets/img/productos/<id>-frente.jpg y <id>-espalda.jpg                 (4:5)
assets/video/hero.mp4                   ← opcional, video de portada
```

**Consejos de peso (para que cargue rápido en celular):**
- Fotos en JPG o WEBP, máximo ~300 KB cada una (usa squoosh.app para comprimir).
- Video de portada: MP4, sin audio, 8–15 segundos, máximo ~8 MB. Actívalo en `_config.yml → hero → video`.
- GitHub no acepta archivos de más de 100 MB.

## 4. Cómo funcionan los pedidos
El cliente elige talla → **Agregar al carrito** → escribe su nombre y distrito → **Pedir por WhatsApp**.
Se abre WhatsApp con el pedido completo listo para enviarte. Tú confirmas y coordinas la entrega.

## 5. Antes de lanzar
- [ ] Tu número real en `whatsapp` (`_config.yml`)
- [ ] Enlaces reales de Instagram, TikTok y Facebook
- [ ] Fecha real de cierre del drop
- [ ] Precios y medidas reales
- [ ] Beneficios y preguntas frecuentes: deja solo lo que de verdad cumples
- [ ] Reseñas: solo activarlas (`mostrar_resenas: true`) con reseñas reales
