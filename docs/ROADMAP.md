# Roadmap — website (alfredobarron.com)

La historia del sitio: lo hecho y lo decidido, con su porqué. Lo abierto vive en
[PENDIENTES.md](PENDIENTES.md).

## 2026-12-02 · Capturas de la web nueva de Tráeme y su año de fundación

`traeme-web-escritorio` y `traeme-web-movil` se volvieron a tomar con `node capturas.js
traeme-web` cuando salió a producción la web nueva de traeme.app. Salen en el caso de Tráeme y
en la pestaña «Entregas a domicilio» del inicio (en los dos idiomas). La captura de la app
sigue siendo el recorte de Google Play hasta que salgan las apps nuevas.

- **Tráeme se fundó en 2018, no en 2019**: corregido en el caso, la ficha, el «desde» del inicio,
  la trayectoria de «Sobre mí» y `llms.txt`, en los dos idiomas.
- **Las cifras no chocan**: las de traeme.app (más de 70 mil pedidos, más de 250 tiendas) son solo
  de Parral; las del caso (más de 100 mil pedidos, más de 500 tiendas) suman las dos ciudades.

## 2026-12-02 · Primera revisión mensual de Search Console

Punto de partida para comparar cada mes ([MARKETING.md](MARKETING.md) §2). Búsqueda web,
2026-09-03 a 2026-11-30: **9 clics, 350 impresiones, CTR 2.6 %, posición media 10**; 23 páginas
indexadas (las 4 sin indexar son 3 redirecciones de variantes y 1 alterna con su canónica).

- **Casi todo son nombres propios**: «alfredo barron» (40 impresiones, posición 4.3, 2 clics),
  «universidad construrama» (36, 8.2), «autovision»/«auto vision» (28, 7), «reportr», «tráeme».
  Quien busca el nombre de un proyecto quiere entrar a esa plataforma, no contratar: por eso los
  casos de Universidad Construrama y Auto Vision tienen unas 50 impresiones y 0 clics. **No se
  cambian sus títulos.**
- **Ya hay consultas de servicio, aún lejos**: «desarrollo de aplicaciones ios y android»
  (posición 44 a 64), «sistema de fraccionamientos» (35), «custom software development
  aguascalientes» (71 a 77), «consultoría arquitectura plataforma» (71). Ninguna en el rango de 8
  a 20 que pide ampliar una página.
- **Hecho**: se reenvió el sitemap (Google lo había leído el 2026-11-29, con 23 de las 27
  páginas) y se pidió indexar los dos artículos de las tiendas, que estaban «Descubierta:
  actualmente sin indexar».

## 2026-12-02 · Los artículos también en LinkedIn y Medium

- **LinkedIn**: publicado el post del artículo de las tiendas (dos párrafos y la liga).
- **Medium**: se decidió importar ahí la versión en inglés de cada artículo, con la canónica al
  sitio ([MARKETING.md](MARKETING.md) §5). «Custom software or off-the-shelf software» quedó
  publicado el 2026-12-02 (canónica revisada: apunta a `/en/articles/…`) y «How to publish an app
  on the App Store and Google Play» quedó programado para el 2026-12-05.

## 2026-12-02 · Artículos en inglés, el de diciembre y la 404 en los dos idiomas

Con esto todo el sitio existe en español y en inglés, salvo `reportr/privacidad.html`, que se va
con Reportr a Privada.

- **Artículo de diciembre**: «Cómo publicar una app en App Store y Google Play: pasos, tiempos y
  costos», el tercero de la lista de [MARKETING.md](MARKETING.md) §5. Usa tiempos y rechazos reales
  de Privada, Presente y Tráeme (sacados de sus `docs/`): Google aprobó en 0 a 6 días; Apple tardó
  19 días con Privada y le pidió información a Presente. Lo que no estaba en los docs (las cuotas
  de 99 y 25 dólares, el D-U-N-S y la prueba cerrada de 12 personas por 14 días) son reglas
  públicas de las tiendas.
- **Artículos en inglés**: `herramientas/sitio/articulos-en.js`, emparejado por `clave` con
  `articulos-es.js` como los servicios y los casos. Dirección `/en/articles/<slug>/` con el `slug`
  en inglés. `construir.js` se detiene si un artículo en español no tiene su versión en inglés.
  De ahí salen el `hreflang`, el cambio de idioma a la misma página, el sitemap (el índice y cada
  artículo en pareja), `llms.txt` (sección «In English») y la sección «Articles» del inicio en
  inglés con los tres más nuevos. El pie en inglés liga a `/en/articles/`.
- **Rótulos de artículo por idioma** (fecha, «min de lectura», «Los proyectos que menciona»): en
  `T[idioma].articulo` de `plantilla.js`.
- **404**: GitHub Pages sirve un solo `404.html`, así que lleva los dos idiomas, español arriba e
  inglés abajo (`noExiste` de `datos-en.js`), cada uno con su botón.
- **`og.js`** acepta nombres para generar solo esas láminas (`node og.js articulo-x articulo-x-en`).

## 2026-11-19 · Sección de artículos y el primero

El sitio ya tiene artículos en `/articulos/` (solo en español), como pedía
[MARKETING.md](MARKETING.md) §5.

- **El primero**: «Software a la medida o software comercial: cómo decidir». Se eligió el segundo
  de la lista porque el primero (cuánto cuesta una app) necesita rangos de precio que no se han
  decidido publicar.
- **Cómo se arma**: los artículos viven en `herramientas/sitio/articulos-es.js`, cada uno con su
  respuesta de entrada, un cuerpo en bloques (subtítulo, párrafo, lista, lista numerada, tabla),
  preguntas frecuentes y los casos que menciona. `construir.js` genera cada página con datos
  estructurados `BlogPosting`, el índice, la lista de los tres más nuevos en el inicio, su
  entrada en `sitemap.xml` (con la fecha del artículo) y en `llms.txt`; `og.js`, su imagen.
- **Dónde se ligan**: en el inicio (después de «Sobre mí») y en el pie. No van en el menú de
  arriba: con un enlace más, la barra ya no cabe entre 880 y 1040 px de ancho.

## 2026-11-19 · Firma de correo y plantilla de cotización

Las dos aplicaciones de la marca que faltaban ([MARCA.md](MARCA.md) §8); se cierra el pendiente
«Aplicaciones de la marca».

- **Firma**: `herramientas/firma.js` escribe `docs/marca/formatos/firma-correo.html` con la firma
  en español y en inglés y un botón que la copia con formato para pegarla en Gmail. El logo se
  carga desde el sitio (`img/marca/firma-logo.png`), así que solo se ve en los correos una vez
  publicado.
- **La firma se rehízo el mismo día, sin colores propios.** La primera llevaba el logo pino
  sobre transparente (`img/marca/firma-logo.png`) y los textos en pino y gris con subrayado jade.
  En Apple Mail en modo oscuro el correo entero salía sobre un cuadro blanco y se pensó que era
  por los colores. Ahora el texto y las ligas toman el color de cada cliente y
  el logo va en blanco sobre un bloque pino (`img/marca/firma-alfredo-barron.png`), que se ve
  sobre claro y sobre oscuro. El logo anterior se conserva porque lo cargan los correos ya
  enviados.
- **El cuadro blanco de Apple Mail no se quitó**, y no depende de los colores: el correo de
  prueba ya sin ningún color (revisado en su código fuente) siguió saliendo sobre blanco. Mail
  solo aplica el modo oscuro automático a correos casi de texto plano, y una imagen basta para
  quitárselo (guías de Litmus y Uplers; no hay documentación de Apple). Declarar soporte de modo
  oscuro va en el encabezado del mensaje, que escribe Gmail. La única firma que saldría en oscuro
  es una sin logo.
- **Dos tropiezos de ese día**: el logo «no se veía» en iCloud porque Mail bloquea el contenido
  remoto hasta dar «Cargar contenido», no por el logo; y la primera firma pegada en Gmail
  apuntaba a `localhost`, porque se copió de una vista previa en la que Claude había cambiado la
  imagen. Por eso la página muestra aparte la firma en claro y en oscuro con la copia local, y la
  que se copia nunca se toca.
- **Cotización**: `herramientas/cotizacion.js` arma un PDF tamaño carta desde un `.json` (cliente,
  proyecto, A y B, alcance, etapas con precio y semanas, mantenimiento mensual, lo que no incluye
  y condiciones) y calcula subtotal, IVA, total, duración y vigencia.
- **Decidido**: las cotizaciones reales viven en `~/Datos-clientes/website/cotizaciones/` y no en
  el repo, porque llevan datos de clientes; en el repo solo va el ejemplo, con una empresa
  inventada. Las condiciones y los precios del ejemplo son de muestra: se ajustan en cada `.json`.

## 2026-11-19 · Correo con el dominio

El sitio muestra `hola@alfredobarron.com` en lugar del Gmail: en el contacto de cada página, en el
pie, en los datos estructurados y en `llms.txt` (es la constante `CORREO` de `plantilla.js`). Con
esto se cierra el pendiente «Correo con el dominio».

- **Cómo funciona**: forwardemail.net reenvía a Gmail y desde Gmail se responde con «Enviar como»
  por SES. El detalle (DNS, usuario IAM) está en `~/Dev/ops/OPERACION.md` §alfredobarron.com.
- **Lo que no cambió**: `reportr/privacidad.html` conserva el Gmail como contacto; va con su
  pendiente de pasarlo a la marca o a un dominio de Reportr.

## 2026-11-19 · Servicios y casos en inglés

El sitio pasa de 12 a 21 páginas: los cuatro servicios y los cinco casos ya existen en inglés,
además del inicio. Con esto se cierra el pendiente «Páginas en inglés».

- **Rutas**: `/en/custom-software-development/`, `/en/mobile-app-development/`, `/en/web-design/`,
  `/en/software-consulting/` y `/en/work/<proyecto>/`, con nombres en inglés para que se busquen
  solas.
- **Cómo se emparejan**: cada página lleva la misma `clave` en `datos-es.js` y `datos-en.js`. De
  ahí salen el `hreflang` de las dos versiones, sus entradas en `sitemap.xml` y la liga de cambio
  de idioma, que ahora lleva a la misma página en el otro idioma y no al inicio.
- **El inicio en inglés** ya liga a sus propias páginas de servicio y de caso (antes mandaba al
  sitio de cada proyecto) y suma Reportr y la pregunta de si trabajo solo o con un equipo.
- **Rótulos fijos** («Ficha del proyecto», «Lo que construí», «Preguntas frecuentes»…): salieron
  de `secciones.js` a `T[idioma].pagina` en `plantilla.js`.
- **Imágenes para compartir**: una por página en inglés (`img/og/*-en.png`), con `og.js`.
- **`llms.txt`**: sección «In English» con las nueve páginas.
- **Lo que queda en español**: la página 404 y `reportr/privacidad.html`.

## 2026-11-19 · Cifras en el caso de Tráeme

El caso de Tráeme lleva un bloque «En cifras» antes de la ficha: más de 100 mil pedidos
entregados, más de 500 tiendas registradas, 19 mil usuarios registrados y más de 300 repartidores.

- **De dónde salen**: la base de producción, consultada el 2026-11-19, tiene 73,099 pedidos
  entregados desde 2021, 485 tiendas, 19,392 usuarios y 307 repartidores con al menos una entrega.
  Los pedidos de 2019 y 2020 están en una base de respaldo, y con ellos se pasa de 100 mil
  (decisión de Alfredo); las tiendas se dejan en «más de 500» porque se llega pronto y así
  coinciden con traeme.app.
- **Lo que se dejó fuera**: la calificación de los clientes (4.79 de 5, pero solo en 989 pedidos),
  las cifras por año (bajan desde 2021) y el tiempo de entrega (el promedio mezcla pedidos
  agendados).
- **Cómo se arma**: `paginaProyecto` pinta «En cifras» solo si el proyecto trae `cifras`, con la
  misma lista de la ficha; los bloques alternan fondo contando desde el final, para que el último
  quede en blanco antes del contacto.

## 2026-11-13 · Marca v1 y sitio nuevo

Publicado en `master` el 2026-11-13 (commit `e44491c`).

Se rehízo el sitio completo sobre una marca nueva ([MARCA.md](MARCA.md)), con el método que se
siguió en Privada: primero la idea y la identidad, después las páginas.

- **Por qué**: el sitio era una sola página negra con verde neón, letra de terminal y arte ASCII,
  que hablaba a programadores y no a quien contrata; no había páginas que posicionar por servicio
  ni casos que leer.
- **La idea**: «De A a B», del proceso que hoy se hace a mano al sistema funcionando. Sale del
  monograma «ab», que se conservó y se vectorizó del PNG original.
- **Identidad**: verde pino sobre papel claro con un solo acento jade; Funnel Display y Funnel
  Sans; una sola animación (la línea que se traza de A a B).
- **Páginas** (antes 2, ahora 12): inicio en español e inglés, cuatro servicios (software a la
  medida, apps móviles, páginas web, consultoría), cinco casos (Universidad Construrama, Auto
  Vision, Tráeme, Privada y Reportr) y 404. Con esto se cierran los pendientes «una página por servicio»,
  «casos de éxito» y «agregar Reportr al portafolio».
- **Cómo se arma**: generador en Node (`herramientas/`) que escribe el HTML ya construido; CSS a
  mano. Se quitaron Tailwind, Font Awesome y las fuentes anteriores. GitHub Pages sigue sirviendo
  los archivos tal cual.
- **Orden de los proyectos** (decisión de Alfredo, 2026-11-13): Universidad Construrama, Auto
  Vision, Tráeme y Privada. En el inicio las tarjetas llevan la captura del sitio de cada uno;
  Reportr va en «También he construido», en el lugar de las invitaciones de Privada, que se
  quitaron. Las páginas de apps y de sitios web llevan además una galería de capturas.
- **Decisiones de Alfredo sobre los textos** (2026-11-13): no se promete que el código, los
  servidores y las cuentas quedan a nombre del cliente; Reportr es un encargo; Auto Vision se
  cuenta desde 2018 (el primer repo), con MercadoLibre y sus muchas tiendas; Tráeme ya no opera
  en Tenosique; Master Muñoz y AS Comediantes se quedan en la lista de clientes; «Quién
  construye tu software» lleva foto y la trayectoria del sitio anterior, más Doble Dígito
  (arquitecto de software, desde noviembre de 2025). Las demás promesas (llamada sin costo,
  precio fijo por etapas, dos a cuatro meses, mantenimiento mensual, acuerdo de
  confidencialidad, especialistas de confianza) quedaron confirmadas.
- **Galerías cortas**: Alfredo pidió pocas capturas por caso. Privada lleva cuatro, una por
  pieza (sitio, panel, app de residentes y app de caseta); el panel se captura con la cuenta de
  la Privada Demo desde `herramientas/capturas.js`, en modo oscuro. Reportr lleva tres y liga a
  Google Play. La página de apps se quedó sin galería aparte: no convenció y las tarjetas de
  caso ya muestran las apps.
- **Analítica**: Google Analytics 4 (`G-H03GCQWQ13`) en todas las páginas; `js/sitio.js` se
  carga también en servicios y casos para contar ahí los clics de contacto.
- **Imágenes para los perfiles**: portada de LinkedIn, portada y fotos del Perfil de Empresa de
  Google, logo cuadrado y foto, en `docs/marca/redes/` (`herramientas/redes.js`).
- **SEO y GEO**: datos estructurados por página, sitemap de 12 URL, `llms.txt`, `robots.txt` con
  los rastreadores de IA y una respuesta directa al inicio de cada servicio
  ([MARKETING.md](MARKETING.md)).
- **Se quitó**: las cifras sin respaldo («3 premios», «+10 clientes», «+23 proyectos», «+100
  módulos»), las barras de habilidades, el carrusel infinito de logos, la sección de artículos de
  Medium (en inglés, el último de marzo de 2024) y el ícono `icon-consulting-white.svg`, que
  seguía pendiente de cambiarse.
- **Regla de contenido**: de cada proyecto solo se publica lo que ya es público en su sitio o en
  las tiendas; nada de cifras internas ni nombres de clientes de Privada.

## 2026-11-13 · Perfiles externos al día con la marca

Con el sitio nuevo publicado, se actualizaron los perfiles con los textos y las imágenes de
[MARKETING.md](MARKETING.md) §4, para que digan lo mismo que el sitio.

- **GitHub**: nombre con acento, bio corta, empresa «Tráeme», sitio y `website` fijado junto a
  `smoke` y `laravel-scaffold`. Se creó el repo `alfredobarron/alfredobarron` con el README de
  perfil. Verificado por la API de GitHub; el avatar lo subió Alfredo.
- **LinkedIn, GitLab, Medium, Perfil de Empresa de Google y ChatGPT Business**: los actualizó
  Alfredo a mano (confirmado por él el 2026-11-13; no se revisaron desde fuera). En Google se
  incluyen la información, las fotos y la petición de las primeras reseñas. Para ChatGPT Business
  se generó una portada de 1200 × 400 (`chatgpt-portada-1200x400.png`).
- **Trayectoria** (decisión de Alfredo, 2026-11-13): Gericare es «Líder de tecnología», Vialux
  «Líder de desarrollo full stack» y el Tec de Monterrey «Desarrollador full stack sénior»; el
  sitio y LinkedIn llevan los mismos cargos, años y descripciones. El proyecto de Mora Car Care
  en Estados Unidos no va en la experiencia porque fue un cliente, no un empleo.
- **Firma de correo**: el texto está en MARKETING.md §4; la versión en HTML sigue en
  [PENDIENTES.md](PENDIENTES.md) («Aplicaciones de la marca»).

## 2026-11-13 · Comprobaciones después de publicar

- **Producción**: responden las 12 páginas, el 404 muestra su página propia y cargan
  `sitemap.xml`, `llms.txt`, `robots.txt` y el favicon (revisado con `curl` contra
  <https://alfredobarron.com>).
- **Vista previa al compartir, datos estructurados y Search Console**: los hizo Alfredo
  (Facebook Sharing Debugger, LinkedIn Post Inspector, WhatsApp, Rich Results Test, reenvío del
  sitemap y petición de indexación). Facebook guardaba la imagen del sitio anterior
  (`apple-icon-180x180.png`, «imagen demasiado pequeña»): se arregla con «Volver a extraer», no
  en el código. El aviso de que falta `fb:app_id` se ignora: solo sirve para Facebook Insights.
- **Analítica**: Alfredo marcó `contacto` como evento clave en Google Analytics y lo comprobó en
  Tiempo real.
- **Ligas externas en otra pestaña** (commit `30bd018`): la plantilla agrega
  `target="_blank" rel="noopener"` a toda liga que sale del sitio (WhatsApp, sitios de clientes,
  perfiles), porque en computadora `wa.me` reemplazaba la página con su pantalla intermedia.

## 2026-11-06 a 2026-11-07

- Se creó `docs/PENDIENTES.md` (movido desde `~/Dev/ops/PENDIENTES.md`) y se excluyó `docs/` de
  GitHub Pages.
- Se quitaron del repo las copias completas de Font Awesome: con ~4,350 archivos, Pages fallaba
  por tiempo de espera.

## 2026-10-07 · SEO de base

Versiones en español e inglés con `hreflang`, datos estructurados, botón de WhatsApp, imágenes
para compartir y alta en Search Console con el sitemap.
