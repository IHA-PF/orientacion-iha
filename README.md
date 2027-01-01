# Orientación legal IHA

Sitio público de IHA Soluciones Legales: orientación gratuita sobre vivienda y alojamiento en Colombia, en español, inglés, francés y portugués, y servicios con abogada a precio publicado.

Editado por IHA GROUP S.A.S. (nombre comercial: IHA Soluciones Legales) · NIT 900.365.039-8 · Medellín, Colombia.

Publicado con GitHub Pages en https://ihasolucioneslegales.com.co/. **Todo lo que llega a `main` se publica**: trabaje en una rama y revise antes de unir.

## Alcance

Solo vivienda y alojamiento: huéspedes, arrendatarios, anfitriones y profesionales. Los demás temas llevan a la página de un asesor (`/es/otras-plataformas-digitales/` y sus tres versiones).

## Qué hay en cada parte

| Archivo o carpeta | Qué contiene |
| --- | --- |
| `index.html` | La portada en español, legible sin JavaScript, y la entrada a la aplicación |
| `iha-app.js` | La aplicación: portada, plazos, simulador de 2027, cuestionarios, ficha de resultado, vía express, semáforo, carta de reclamo. Los textos están aquí en español |
| `tr-en.js`, `tr-fr.js`, `tr-pt.js` | Traducciones de la aplicación, una por renglón. La clave es el texto español exacto |
| `iha-sistema.css` | **El aspecto de todo el sitio** (enero de 2027): colores, letra, cabecera, encabezados, botones, lectura, pie y vistas de la aplicación |
| `iha-app.css`, `iha-home.css` | Estructura de la aplicación y estilos de la portada. La paleta de la aplicación está al final de `iha-home.css` |
| `iha-casa.js` | El dibujo de la casa holográfica: con movimiento en la portada, quieto en las demás páginas. Sin librerías |
| `iha-busca-todo.js` | Buscador de todo el sitio (lupa de la cabecera o Ctrl+K). Se carga al abrirlo |
| `iha-routes.js` | Direcciones antiguas (`#caso-…`, `#guia`) hacia su página actual |
| `es/`, `en/`, `fr/`, `pt/` | La guía: 23 fichas por lengua, servicios, precios, plan, pruebas, preguntas y novedades |
| `iha-guia.js`, `iha-buscar.js`, `iha-guia.css` | Buscador de la guía. `iha-buscar.js` (raíces de palabras y sinónimos) lo usa también la portada |
| `iha-guia-es.js` y sus tres versiones | Índice del buscador. Lo escribe `scripts/indice-guia.mjs`: no se edita a mano |
| `cuestionarios-v1.json` | Los cuestionarios en datos, para que el portal IHA 360 lea los mensajes. Lo escribe `scripts/cuestionarios.mjs` |
| `iha-global-legacy.*`, `iha-guesty-theme.css`, `iha-store.css` | Estructura común de las páginas de la guía y temas anteriores. Los colores nuevos no van aquí |
| `iha-navigation.*`, `iha-brand-system.js` | Cabecera, menú, idioma y botón de WhatsApp de todas las páginas |
| `iha-intake.*`, `iha-prices.*`, `iha-service-*` | «Prepare su caso», precios y páginas de servicio |
| `orientador/` | Orientador legal por zona |
| `chat-kb.json`, `llms.txt`, `sitemap.xml` | Textos del asistente, resumen para buscadores con IA y mapa del sitio |
| `count.js` | Contador de visitas GoatCounter (licencia ISC), alojado con el sitio |

## Cambiar algo

**Un texto de la aplicación.** Cámbielo en `iha-app.js` y cambie la misma clave en los tres `tr-*.js`. La revisión avisa si falta una traducción.

**Una ficha.** Edite las cuatro versiones, ponga la fecha en «Actualizado el…» y en `dateModified`, y ejecute `node scripts/indice-guia.mjs`.

**Una pregunta, una opción o un tema del cuestionario.** Ejecute `node scripts/cuestionarios.mjs` y copie `cuestionarios-v1.json` al portal (`lib/site-orientation.json`).

**Un precio.** Está en `iha-app.js` (`offers`), en la página de precios y en la página del servicio, en las cuatro lenguas. Cámbielos en la misma entrega.

**Un script dentro de `index.html`.** Su huella SHA-256 va en la política de seguridad de la misma página. La revisión dice cuál falta.

**La portada.** Después de tocar sus textos o su orden en `iha-app.js`, ejecute `node scripts/portada-estatica.mjs`: vuelve a escribir en `index.html` la versión que se lee antes de que cargue la aplicación.

**El aspecto.** `iha-sistema.css` y `iha-home.css` viven en la primera capa de estilos (`@layer iha-2027`, declarada en `iha-guesty-theme.css`). Con `!important`, esa capa manda sobre todas las demás: cada regla nueva lo lleva. Los colores salen de las variables del comienzo; la luz cálida (`--ventana`) se reserva para lo elegido y para la acción principal.

**La parte de la casa que se enciende.** En las páginas, `data-casa` en `<body>` (`reserva`, `deposito`, `anuncio`, `huesped`, `edificio`, `zona`, `impuestos`); en la aplicación, la lista `PARTES` de `iha-app.js`.

Los archivos se enlazan sin `?v=`: GitHub Pages los renueva en diez minutos.

## Revisar antes de publicar

```
node scripts/revisar.mjs --sin-navegador   # enlaces, idiomas, normas citadas, índices: unos segundos
node scripts/revisar.mjs                   # además recorre el sitio en computador y teléfono; necesita «playwright»
```

La misma orden corre en GitHub Actions (`.github/workflows/revision-del-sitio.yml`) en cada solicitud de cambio. Después de publicar, compara el dominio con `main`.

## Avisos con fecha

La portada muestra la renovación del RNT solo de enero a marzo. En el orientador, los avisos con `aviso:{hasta:…}` desaparecen al pasar su fecha. Las fichas de impuestos, zona y novedades llevan valores de 2026 y 2027: revíselas cada enero, junto con `UVT_2027`, las tarifas y las fechas del simulador en `iha-app.js`.

## Datos y seguridad

- El sitio no usa cookies y no guarda respuestas: la ficha se arma en el navegador y solo sale si la persona la envía por WhatsApp o correo. La excepción es la inscripción a las alertas, que se guarda con autorización.
- Los plazos y el simulador se calculan en el navegador: las fechas y los valores que la persona escribe no salen de su equipo. El archivo de calendario también se arma allí.
- La búsqueda ocurre en el navegador. Si no hay resultado se cuenta el hecho, nunca lo que la persona escribió.
- El mensaje que se envía a IHA termina con una línea en clave (`IHA-FICHA-V1` o `IHA-INTAKE-V1`). Solo lleva las opciones elegidas de una lista, sin nombre, contacto ni texto libre.
- Las visitas se cuentan de forma anónima con GoatCounter, sin cookies y sin guardar la dirección IP.
- Cada página declara su política de seguridad: solo se ejecutan los scripts del sitio y solo se contacta al contador de visitas. No se cargan fotos de otros dominios.
- Los términos y la política de datos están en la aplicación (`#terminos`, `#privacidad`) y en `/es/politica-de-datos/`.
