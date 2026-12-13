/* ==================================================================
   CONFIGURACIÓN DEL NEGOCIO — PLANTILLA GENÉRICA DE KEYZX
   Este es el ÚNICO archivo de contenido que se edita por cliente.
   (Los colores están en css/entrada.css)
   Todo lo que ves aquí es de EJEMPLO: reemplázalo por los datos reales
   del restaurante. Lo marcado con CONFIRMAR se revisa con el dueño.
   ================================================================== */

const datosDelNegocio = {
    nombre: "Keyzx",
    etiqueta: "Carta digital · Pedidos por WhatsApp",           // línea pequeña sobre el título de la portada
    lema: "Tu carta, tus pedidos y tus reservas en un solo lugar.",
    descripcion: "Keyzx: mira la carta, haz tu pedido y reserva tu mesa por WhatsApp, en un minuto.",
    horarios: "Lunes a domingo de 12:00 PM a 10:00 PM",         // CONFIRMAR con el dueño
    direccion: "Av. Larco 345, Miraflores, Lima, Perú",         // cambia por la dirección real
    telefonos: ["918824868"],                                   // cada número va solo; la web pone la barra "/"
    whatsapp: 51918824868,                                      // 51 + número, sin espacios ni +
    metodosPago: "Yape, Plin, efectivo y tarjetas",             // CONFIRMAR con el dueño
    moneda: "S/",
    mapa: "",                                                   // vacío = el mapa busca la dirección solo; o pega el enlace "Incorporar un mapa" de Google
    redes: { facebook: "", instagram: "" },                    // enlaces completos; vacío = no se muestra

    // Reservas: primera y última hora que se pueden pedir (vacío = cualquier hora)
    horarioReservas: { desde: "12:00", hasta: "21:00" },

    // IMÁGENES: todas viven en la carpeta recursos/.
    // Si dejas una vacía ("") o el archivo no existe, esa parte usa un fondo de color y no se rompe nada.
    imagenes: {
        logo: "recursos/logo.svg",                // círculo del logo (cabecera, portada e ícono de la pestaña)
        portadaInicio: "",                        // foto grande de la portada del inicio, ej: "recursos/portada.jpg"
        portadaCarta: "",                         // cabecera de la página de la carta
        portadaReservas: "",                      // cabecera de reservas
        local: ""                                 // foto vertical del local (Quiénes somos)
    },

    nosotros: {
        titulo: "Quiénes somos",
        parrafos: [
            "Somos un restaurante que cuida cada detalle: platos preparados al momento, ingredientes frescos y una atención cercana.",
            "Atendemos almuerzos y cenas en familia, reuniones de trabajo y celebraciones. Si planeas un evento, reserva con anticipación."
        ]
    },

    // Tres ideas en la portada (título, texto y foto opcional), se numeran solas
    destacados: [
        { titulo: "Para compartir en familia", img: "", texto: "Platos pensados para disfrutar en una buena mesa." },
        { titulo: "Celebraciones y eventos",   img: "", texto: "Cumpleaños, aniversarios y reuniones de trabajo." },
        { titulo: "Pide desde casa",           img: "", texto: "Arma tu pedido en la web y envíalo por WhatsApp." }
    ]
};

/* ==================================================================
   LA CARTA (EJEMPLO)
   - Cada bloque es una SECCIÓN. Para agregar una, copia un bloque
     completo { categoria: "...", items: [ ... ] } y pégalo debajo.
   - Cada plato: nombre, desc (opcional), precio y img (opcional).
   - Si un plato tiene opciones (tamaños, guarnición), usa "variantes" en vez de "precio":
       variantes: [ { etiqueta: "Personal", precio: 24 },
                    { etiqueta: "Familiar", precio: 46 } ]
   - No hace falta poner ids: se generan solos.
   ================================================================== */

const cartaDelNegocio = [
    {
        categoria: "Entradas",
        descripcion: "Para abrir el apetito.",
        items: [
            { nombre: "Ensalada de la casa", desc: "Lechuga fresca, tomate, palta y aderezo de la casa.", precio: 16 },
            { nombre: "Papa a la huancaína", desc: "Papa sancochada con crema de ají amarillo.", precio: 14 },
            { nombre: "Tequeños", desc: "Rellenos de queso, con salsa de palta.", precio: 18 },
            { nombre: "Causa de pollo", desc: "Papa amarilla sazonada con pollo y palta.", precio: 17 }
        ]
    },
    {
        categoria: "Platos de fondo",
        descripcion: "Servidos con acompañamiento.",
        items: [
            { nombre: "Lomo saltado", desc: "Lomo fino salteado con cebolla, tomate y papas fritas, con arroz.", precio: 32 },
            { nombre: "Ají de gallina", desc: "Pollo deshilachado en crema de ají amarillo, con arroz.", precio: 26 },
            { nombre: "Tallarines a la huancaína", desc: "Pasta en crema de ají amarillo, con lomo saltado.",
              variantes: [ { etiqueta: "Personal", precio: 28 }, { etiqueta: "Familiar", precio: 52 } ] },
            { nombre: "Pollo a la plancha", desc: "Pechuga a la plancha con ensalada y papas doradas.", precio: 24 }
        ]
    },
    {
        categoria: "Parrillas",
        items: [
            { nombre: "Anticuchos", desc: "Brochetas de corazón de res con papa y choclo.", precio: 25 },
            { nombre: "Parrilla personal", desc: "Res, pollo y chorizo, con papas y ensalada.", precio: 38 },
            { nombre: "Parrilla familiar", desc: "Surtido de carnes para compartir, con guarniciones.", precio: 98 }
        ]
    },
    {
        categoria: "Postres",
        items: [
            { nombre: "Suspiro a la limeña", desc: "Manjar blanco con merengue al oporto.", precio: 12 },
            { nombre: "Torta de chocolate", desc: "Porción con salsa de chocolate.", precio: 14 },
            { nombre: "Helado artesanal", desc: "Dos bolas a elegir.", precio: 10 }
        ]
    },
    {
        categoria: "Bebidas",
        items: [
            { nombre: "Chicha morada", desc: "Jarra de chicha morada natural.",
              variantes: [ { etiqueta: "Vaso", precio: 6 }, { etiqueta: "Jarra", precio: 18 } ] },
            { nombre: "Limonada frozen", precio: 10 },
            { nombre: "Gaseosa personal", desc: "Consulta los sabores disponibles.", precio: 5 },
            { nombre: "Agua mineral", precio: 4 }
        ]
    }
];

/* ==================================================================
   RESERVAS Y MENSAJES DE WHATSAPP
   ================================================================== */

const TIPOS_RESERVA = [
    { nombre: "Almuerzo o cena en familia", minimo: 1, aviso: "" },
    { nombre: "Cumpleaños", minimo: 6, aviso: "Para cumpleaños, reserva con 2 días de anticipación." },
    { nombre: "Aniversario o cena en pareja", minimo: 2, aviso: "" },
    { nombre: "Reunión de trabajo", minimo: 4, aviso: "Indica en comentarios si necesitas factura." },
    { nombre: "Evento especial", minimo: 15, aviso: "Para eventos te contactaremos para coordinar menú y precio." }   // AJUSTA los mínimos con el dueño
];

// El mensaje arranca con una línea de demostración. Para un cliente real, quita la primera línea de cada saludo.
const MENSAJES = {
    pedidoSaludoDelivery: "Así se vería tu pedido!\n\nHola, quisiera hacer un pedido para delivery:",
    pedidoSaludoRecojo: "Así se vería tu pedido!\n\nHola, quisiera hacer un pedido para recoger en el local:",
    pedidoCierre: "Gracias.",
    reservaSaludo: "Así se vería tu reserva!\n\nHola, quisiera hacer una reservación:"
};
