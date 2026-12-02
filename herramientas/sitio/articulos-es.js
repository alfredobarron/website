// Artículos de alfredobarron.com (docs/MARKETING.md §5): uno al mes, en
// español y en inglés (articulos-en.js, emparejado por `clave`); cada uno
// responde una pregunta que hace un prospecto antes de contratar. Misma regla que el resto del sitio: solo datos públicos y
// comprobables, sin cifras internas ni precios que no se hayan decidido publicar.
//
// Cada artículo: `clave` (también es su dirección, /articulos/<clave>/), `fecha`
// (AAAA-MM-DD; `actualizado` si se corrige después), `respuesta` (el párrafo que
// contesta la pregunta de entrada), `cuerpo` (bloques) y `casos` (claves de
// CASOS en datos-es.js). El más nuevo va primero.
// Bloques del cuerpo: ['h2', texto] · ['p', html] · ['ul', [html…]] ·
// ['ol', [html…]] · ['tabla', { cabeza: [...], filas: [[...]] }]

const { SERVICIOS, PROYECTOS } = require('./datos-es')

const liga = (ruta, texto) => `<a href="${ruta}">${texto}</a>`

const articulos = [
    {
        clave: 'como-publicar-una-app-en-app-store-y-google-play',
        fecha: '2026-12-02',
        titulo: 'Cómo publicar una app en App Store y Google Play | Alfredo Barrón',
        descripcion: 'Los pasos para publicar una app en las dos tiendas, cuánto cuestan las cuentas, cuánto tarda la revisión y por qué rechazan una app, con casos reales.',
        og: 'articulo-como-publicar-una-app',
        h1: 'Cómo publicar una app en App Store y Google Play: pasos, tiempos y costos',
        respuesta: 'Para publicar una app necesitas una cuenta de desarrollador en cada tienda (Apple cobra 99 dólares al año y Google 25 dólares una sola vez), una ficha con textos, capturas y aviso de privacidad, y pasar una revisión. Google suele aprobar en uno a seis días; Apple, la primera vez, puede tardar varias semanas si pide información. Cuenta con un mes entre el primer envío y tener las dos apps publicadas.',
        mensaje: 'Hola Alfredo, leí tu artículo sobre cómo publicar una app y quiero platicar de la mía.',
        cuerpo: [
            ['h2', 'Antes de empezar: las cuentas'],
            ['p', 'Cada tienda pide su propia cuenta de desarrollador, y es la cuenta, no el programador, la que queda como dueña de la app frente a los usuarios. Lo más importante de este artículo está aquí: <strong>abre las cuentas a nombre de tu empresa</strong>, no a nombre de quien te desarrolla la app. Si mañana cambias de proveedor, la app y sus reseñas se quedan contigo.'],
            ['tabla', {
                cabeza: ['', 'App Store (Apple)', 'Google Play'],
                filas: [
                    ['Costo de la cuenta', '99 dólares al año', '25 dólares, un solo pago'],
                    ['Cuenta de empresa', 'Pide el número D-U-N-S de la empresa', 'Pide el número D-U-N-S de la empresa'],
                    ['Si dejas de pagar', 'La app sale de la tienda', 'No aplica'],
                    ['Antes de publicar', 'Pruebas con TestFlight (opcional)', 'Las cuentas personales nuevas deben hacer una prueba cerrada: 12 personas durante 14 días'],
                ],
            }],
            ['p', 'El D-U-N-S es un número gratuito que identifica a la empresa; tramitarlo puede tardar una o dos semanas, así que conviene pedirlo desde que empieza el desarrollo y no al final.'],

            ['h2', 'Los pasos para publicar'],
            ['ol', [
                '<strong>Generar la versión de tienda.</strong> Con React Native y Expo, las dos apps salen del mismo código y se construyen y envían con un comando. El identificador de la app (por ejemplo, mx.privada.clients) no se puede cambiar después sin crear una ficha nueva y perder las descargas y reseñas: hay que decidirlo bien desde el principio.',
                '<strong>Preparar la ficha.</strong> Nombre, descripción, ícono, capturas de pantalla en los tamaños que pide cada tienda y, en Google Play, una imagen de portada. El nombre tiene que estar libre: «Presente», una app de mi producto para escuelas, ya existía en el App Store y la ficha quedó como «Presente Familias».',
                '<strong>Declarar qué datos usa la app.</strong> Las dos tiendas piden un cuestionario de privacidad (en Apple, «App Privacy»; en Google, «Seguridad de los datos») y la liga a un aviso de privacidad. Lo que declares debe coincidir con lo que la app hace de verdad, incluidas las librerías que agregaste.',
                '<strong>Dar acceso al revisor.</strong> Si la app pide iniciar sesión, las dos tiendas exigen una cuenta de prueba que funcione, con datos de ejemplo.',
                '<strong>Responder la clasificación por edad</strong> y el público al que va dirigida.',
                '<strong>Enviar a revisión y publicar.</strong> Al aprobarse, puedes publicar en ese momento o dejarla lista para una fecha.',
            ]],

            ['h2', 'Cuánto tarda la revisión'],
            ['p', 'Estos son tiempos reales de mis propias apps, del envío a la aprobación:'],
            ['tabla', {
                cabeza: ['', 'Google Play', 'App Store'],
                filas: [
                    ['Privada, agosto de 2026', 'De 2 a 6 días', '19 días, con una solicitud de información de por medio'],
                    ['Presente, noviembre de 2026', 'El mismo día', 'Apple pidió más información al día siguiente'],
                ],
            }],
            ['p', 'Apple revisa la mayoría de las apps en uno o dos días, pero la primera versión de una app nueva es la que más preguntas recibe. Cada vez que te piden algo, el reloj vuelve a empezar cuando respondes. Por eso no conviene anunciar una fecha de lanzamiento hasta tener las dos aprobaciones.'],

            ['h2', 'Por qué rechazan una app'],
            ['p', 'Casi nunca es por la app en sí. En mis proyectos, todos los rechazos fueron por la información que acompaña al envío:'],
            ['ul', [
                '<strong>Falta un dato de contacto.</strong> Apple detuvo la revisión de las dos apps de Privada porque el bloque de contacto para el revisor estaba vacío, aunque la cuenta de prueba sí estaba. Además, llenarlo no basta: hay que responder el mensaje o volver a enviar, o la revisión no avanza.',
                '<strong>Apple quiere entender la app.</strong> Con Presente pidió un video de la app en un iPhone físico, para qué sirve y a quién va dirigida, cómo se entra y qué servicios externos usa. Pasa sobre todo con apps que parecen hechas para una sola organización.',
                '<strong>Un permiso que la app no declaraba.</strong> Google rechazó una actualización de Privada porque una librería de analítica agregaba el permiso del identificador de publicidad, y la ficha decía que no se usaba. Se resolvió bloqueando ese permiso en la app.',
                '<strong>Permisos delicados.</strong> La ubicación en segundo plano, la cámara o los contactos piden una justificación, y a veces un video. En Tráeme se quitó el seguimiento en segundo plano del repartidor porque no era indispensable y alargaba la revisión.',
            ]],

            ['h2', 'La cuenta de prueba importa más de lo que parece'],
            ['p', 'Los revisores sí usan la app, y no solo en la primera revisión. El de Google entró a Privada con la cuenta de prueba y usó el control de acceso como lo haría un residente; en Tráeme, el revisor entraba cada pocas semanas con una cuenta de administrador y llegó a calificar un pedido. Mis recomendaciones:'],
            ['ul', [
                'Una cuenta solo para las tiendas, con los permisos mínimos y datos de ejemplo, nunca la de un usuario real ni la del dueño.',
                'Que su contraseña no cambie: si caduca, el revisor no puede entrar y la app se rechaza.',
                'Que su información se vea siempre en orden. A una cuenta de prueba de Privada le cayó un cargo y quedó en mora; el revisor habría visto la app bloqueada.',
            ]],

            ['h2', 'Después de publicar'],
            ['p', 'Una app publicada no se queda quieta. Hay dos formas de actualizarla:'],
            ['ul', [
                '<strong>Actualización inmediata (OTA).</strong> Si el cambio es solo de pantallas o de lógica, con Expo se publica en minutos, sin pasar por la revisión, y les llega a los usuarios la siguiente vez que abren la app.',
                '<strong>Versión nueva en la tienda.</strong> Si cambian permisos, el ícono, librerías nativas o la versión de Expo, hay que generar otra versión y pasar de nuevo por la revisión.',
            ]],
            ['p', 'Además, las tiendas cambian sus reglas cada año: nuevas versiones mínimas del sistema, nuevos cuestionarios, nuevos tamaños de imagen. Mantener una app incluye revisar la ficha de vez en cuando, no solo el código.'],
            ['p', `Si estás por publicar tu primera app o una se atoró en la revisión, puedo ayudarte con el proceso completo. Es parte de lo que hago en el ${liga(SERVICIOS.apps, 'desarrollo de apps móviles')}.`],
        ],
        preguntas: [
            ['¿Cuánto cuesta publicar una app en las dos tiendas?', 'Las cuentas cuestan 99 dólares al año en Apple y 25 dólares una sola vez en Google. Publicar no tiene otro costo; las tiendas cobran una comisión solo si la app vende contenido digital dentro de ella.'],
            ['¿Puedo publicar la app con la cuenta de mi desarrollador?', 'Se puede, pero no conviene: la app queda a nombre de quien es dueño de la cuenta, y pasarla a otra cuenta es un trámite que no siempre se puede hacer. Abre las cuentas a nombre de tu empresa y dale acceso a tu desarrollador.'],
            ['¿Qué pasa si Apple o Google rechazan mi app?', 'Te dicen el motivo y la regla que aplica. Casi siempre se resuelve contestando con la información que piden o corrigiendo la ficha, y se vuelve a enviar. No hay límite de envíos.'],
        ],
        casos: ['privadaApp', 'traemeApp'],
        cierre: 'Cuéntame en qué punto está tu app',
    },
    {
        clave: 'software-a-la-medida-o-comercial',
        fecha: '2026-11-19',
        titulo: 'Software a la medida o comercial: cómo decidir | Alfredo Barrón',
        descripcion: 'Cuándo conviene comprar un programa ya hecho y cuándo mandar a hacer el tuyo: las señales, una tabla comparativa y cinco preguntas para decidir.',
        og: 'articulo-software-a-la-medida-o-comercial',
        h1: 'Software a la medida o software comercial: cómo decidir',
        respuesta: 'Conviene un software comercial cuando tu proceso es igual al de muchas otras empresas, como la contabilidad o la nómina. Conviene uno a la medida cuando el proceso es propio de tu negocio, ningún programa lo resuelve bien y lo que hoy pagas en licencias o en trabajo a mano ya pesa más que construirlo.',
        mensaje: 'Hola Alfredo, leí tu artículo sobre software a la medida o comercial y quiero platicar de mi caso.',
        cuerpo: [
            ['h2', 'Qué es cada uno'],
            ['p', 'Un <strong>software comercial</strong> es un programa que ya existe y que se vende igual a todos: pagas una licencia o una mensualidad, lo configuras y empiezas a usarlo. Un <strong>software a la medida</strong> se construye para una sola empresa, a partir de cómo trabaja, y la empresa es dueña del código.'],
            ['p', 'Ninguno es mejor por sí mismo. La pregunta útil no es cuál es mejor, sino qué tan parecido es tu proceso al de los demás.'],

            ['h2', 'Cuándo conviene uno comercial'],
            ['p', 'Si miles de empresas hacen lo mismo que tú y de la misma forma, alguien ya construyó un buen programa para eso y lo mantiene con el dinero de todos sus clientes. Es difícil competir contra eso con un desarrollo propio. Conviene cuando:'],
            ['ul', [
                'El proceso es estándar o lo marca la ley: contabilidad, nómina, facturación.',
                'Lo necesitas funcionando esta semana, no en unos meses.',
                'Tu equipo es chico y el costo por usuario todavía es bajo.',
                'Puedes ajustar tu forma de trabajar al programa sin perder nada importante.',
            ]],
            ['p', `Yo mismo vendo uno. ${liga(PROYECTOS.privada, 'Privada')} es un software para fraccionamientos: control de acceso, cuotas y avisos. Si administras un fraccionamiento, mandar a hacer un sistema desde cero casi nunca tiene sentido, porque el problema es el mismo en todos y ya está resuelto.`],

            ['h2', 'Cuándo conviene uno a la medida'],
            ['p', 'Un sistema propio se justifica cuando el proceso es parte de lo que te distingue, o cuando ningún programa lo cubre sin forzarlo. Las señales más comunes:'],
            ['ul', [
                'La operación vive en hojas de Excel que solo una persona entiende.',
                'Tu equipo captura el mismo dato en dos o tres lugares.',
                'Pagas licencias por usuario de un programa del que usas una parte pequeña.',
                'Necesitas que varios sistemas se hablen entre sí y ninguno lo permite.',
                'Ya probaste dos o tres programas y en todos terminaste trabajando «por fuera».',
            ]],
            ['p', `Un ejemplo: ${liga(PROYECTOS.autovision, 'Auto Vision')} reúne a muchas tiendas de autopartes usadas. Cada pieza es única, lleva fotos, el auto al que le queda y su lugar en la bodega, y además se publica en MercadoLibre. Ningún programa de inventario comercial hace esa combinación, así que se construyó uno.`],

            ['h2', 'Las diferencias, lado a lado'],
            ['tabla', {
                cabeza: ['', 'Comercial', 'A la medida'],
                filas: [
                    ['Para empezar', 'Días', 'De dos a cuatro meses para una primera versión'],
                    ['Costo al inicio', 'Bajo', 'Alto: pagas la construcción'],
                    ['Costo con el tiempo', 'Mensualidad por usuario, que sube al crecer', 'Mantenimiento y servidores; no depende del número de usuarios'],
                    ['Se adapta a ti', 'Hasta donde el programa lo permita', 'Se construye sobre tu proceso'],
                    ['Conexión con otros sistemas', 'Las que el proveedor ofrezca', 'Las que necesites'],
                    ['El código y los datos', 'Los datos son tuyos; el programa, del proveedor', 'Los dos son tuyos'],
                    ['Si el proveedor cambia o cierra', 'Te toca migrar', 'Otro equipo puede continuar el código'],
                ],
            }],

            ['h2', 'Cinco preguntas para decidir'],
            ['ol', [
                '<strong>¿Mi proceso es igual al de mis competidores?</strong> Si la respuesta es sí, busca primero un programa comercial.',
                '<strong>¿Qué tanto tendría que cambiar mi forma de trabajar?</strong> Si es poco, adáptate. Si lo que tendrías que cambiar es justo lo que te da ventaja, no.',
                '<strong>¿Cuánto pago hoy en licencias y en horas de trabajo a mano?</strong> Súmalo a tres años: esa es la cifra contra la que se compara un desarrollo.',
                '<strong>¿Con qué otros sistemas tiene que conectarse?</strong> Muchas decisiones se resuelven aquí: lo comercial falla en la conexión, no en la función.',
                '<strong>¿Quién lo va a mantener?</strong> Un sistema propio necesita a alguien responsable después del lanzamiento. Pregúntalo antes de firmar.',
            ]],

            ['h2', 'La opción que casi nadie considera'],
            ['p', 'No tienes que elegir uno solo. Muchas veces lo mejor es usar un programa comercial para lo estándar y construir únicamente la pieza que falta: la que conecta dos sistemas, el panel que junta la información o la app que usa tu gente en la calle. Es más barato que un sistema completo y resuelve justo lo que te duele.'],

            ['h2', 'Dos errores comunes'],
            ['p', '<strong>Mandar a hacer lo que ya existe.</strong> Un sistema propio de facturación o de nómina cuesta mucho y siempre va a ir detrás de los cambios fiscales.'],
            ['p', '<strong>Vivir años adaptando la empresa al programa.</strong> Cuando hay más hojas de Excel alrededor del sistema que trabajo dentro de él, el programa ya no te está sirviendo.'],
            ['p', `Si no tienes claro de qué lado estás, eso se resuelve en una llamada. Y si un programa comercial ya hace lo que necesitas, te lo digo: es parte de lo que reviso antes de cotizar un ${liga(SERVICIOS.software, 'software a la medida')}.`],
        ],
        preguntas: [
            ['¿Qué es más barato, un software a la medida o uno comercial?', 'Al inicio, casi siempre el comercial. Con el tiempo depende del número de usuarios: la mensualidad por usuario crece con tu equipo, mientras que un sistema propio cuesta lo mismo con diez usuarios que con cien. Por eso conviene comparar el costo a tres años y no solo el primer mes.'],
            ['¿Puedo empezar con un programa comercial y cambiar después?', 'Sí, y muchas veces es lo más sensato. Usar un programa comercial uno o dos años te deja claro qué necesitas de verdad. Lo importante es confirmar desde el principio que puedes exportar tus datos.'],
            ['¿De quién es el código de un software a la medida?', 'De la empresa que lo paga, si así queda en el contrato. Pídelo por escrito, junto con el acceso al repositorio y a los servidores.'],
        ],
        casos: ['autovision', 'privada'],
        cierre: 'Cuéntame qué proceso estás evaluando',
    },
]

for (const a of articulos) a.ruta = `/articulos/${a.clave}/`

const indice = {
    ruta: '/articulos/',
    titulo: 'Artículos sobre software para empresas | Alfredo Barrón',
    descripcion: 'Respuestas a lo que se pregunta un dueño de negocio antes de contratar un desarrollo: cuánto cuesta, cuándo conviene y qué preguntar.',
    h1: 'Artículos',
    respuesta: 'Respuestas a lo que se pregunta un dueño de negocio antes de contratar un desarrollo, con ejemplos de los proyectos que he construido.',
}

module.exports = { articulos, indice }
