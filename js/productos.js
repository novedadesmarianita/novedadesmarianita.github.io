// Catálogo de Novedades Marianita — Navidad 2026.
// Para agregar un producto: copiar un bloque, poner su foto/video en media/ y subir.
// Los precios van tal cual los da Marianita (no redondear).

// Número de WhatsApp para pedidos, con código de país y sin "+" ni espacios (ej. "593991234567").
// Si queda vacío, el botón abre WhatsApp para que el cliente elija a quién enviar.
window.WHATSAPP = "593964127940";

window.CATEGORIAS = [
  { id: "luz-musica", nombre: "Con luz y música", titulo: "Adornos con luz y música" },
  { id: "arbol", nombre: "Luces y árbol", titulo: "Luces y adornos para el árbol" },
  { id: "mascotas", nombre: "Mascotas", titulo: "Para tus mascotas" },
];

window.PRODUCTOS = [
  {
    id: "poste-polo-norte",
    categoria: "luz-musica",
    nombre: "Poste del Polo Norte",
    descripcion: "Letreros luminosos y globo lanza nieve",
    detalle:
      "Un poste de cuento: globo de nieve con Papá Noel en la cima, el letrero «Welcome to the North Pole» iluminado y flechas de luz hacia el taller de Santa, la aldea de los duendes y el establo de los renos.",
    precio: 118,
    video: "media/poste-polo-norte.mp4",
    imagen: "media/poste-polo-norte.webp",
    destacado: true,
  },
  {
    id: "villa-arbol",
    categoria: "luz-musica",
    nombre: "Árbol mágico con tren",
    descripcion: "Luces, tren en movimiento y música",
    detalle:
      "Un árbol navideño que guarda una villa por dentro: el tren sube y baja por su vía en espiral mientras Papá Noel y sus renos esperan abajo, con luces de colores y melodías navideñas.",
    precio: 65,
    video: "media/villa-arbol.mp4",
    imagen: "media/villa-arbol.webp",
    musica: true,
  },
  {
    id: "villa-corona",
    categoria: "luz-musica",
    nombre: "Corona navideña encantada",
    descripcion: "Trineo giratorio, luces y música",
    detalle:
      "Una corona con gran lazo rojo y aro de luces de colores. Dentro, una casita iluminada con su arbolito y, en lo alto, el trineo de Papá Noel volando en círculos al ritmo de la música.",
    precio: 65,
    video: "media/villa-corona.mp4",
    imagen: "media/villa-corona.webp",
    musica: true,
  },
  {
    id: "radio-navideno",
    categoria: "luz-musica",
    nombre: "Radio navideño",
    descripcion: "Árbol giratorio, luces y música",
    detalle:
      "Con forma de radio antiguo, guarda una sala navideña: la chimenea encendida, Papá Noel leyendo en su sillón y un arbolito que gira, todo enmarcado por una guirnalda de luces.",
    precio: 60,
    video: "media/radio-navideno.mp4",
    imagen: "media/radio-navideno.webp",
    musica: true,
  },
  {
    id: "villa-navidena",
    categoria: "luz-musica",
    nombre: "Villa navideña con trineo",
    descripcion: "Árbol giratorio, trineo en movimiento, luces y música",
    detalle:
      "Una villa nevada donde Papá Noel decora el árbol que gira, mientras su trineo con renos da la vuelta entrando y saliendo de los túneles iluminados.",
    precio: 45,
    video: "media/villa-navidena.mp4",
    imagen: "media/villa-navidena.webp",
    musica: true,
  },
  {
    id: "bota-lechero",
    categoria: "luz-musica",
    nombre: "Bota navideña del lechero",
    descripcion: "Lechero en movimiento, luces y música",
    detalle:
      "Una casita con forma de bota nevada, llena de regalos en la parte de arriba. La puerta de la lechería «Fresh Milk» se abre y el lechero sale con su caja de botellas, entre pinitos, luces de colores y música navideña.",
    precio: 45,
    video: "media/bota-lechero.mp4",
    imagen: "media/bota-lechero.webp",
    musica: true,
  },
  {
    id: "bombillos-vino",
    categoria: "arbol",
    nombre: "Juego de 6 bombillos vino",
    descripcion: "Terciopelo color vino, 3 diseños",
    detalle:
      "Seis esferas de terciopelo color vino en tres diseños: acanaladas, lisas y con arabescos de escarcha dorada. Vienen con su gancho dorado, listas para colgar en el árbol.",
    precio: 8,
    imagen: "media/bombillos-vino.webp",
    foto: true,
  },
  {
    id: "luces-led-50m",
    categoria: "arbol",
    nombre: "Luces LED de 50 m",
    descripcion: "Luz blanca, en carrete, con control de efectos",
    detalle:
      "Una serie de luces LED de 50 metros, de luz blanca brillante, enrollada en su carrete para que no se enrede. Trae su controlador para cambiar el efecto: fija o intermitente. Alcanza para el árbol, ventanas, balcones o el jardín.",
    precio: 18,
    video: "media/luces-led-50m.mp4",
    imagen: "media/luces-led-50m.webp",
  },
  {
    id: "bebedero-fuente",
    categoria: "mascotas",
    nombre: "Bebedero fuente para mascotas",
    descripcion: "Agua fresca en movimiento, con filtro",
    detalle:
      "Fuente de agua con tanque transparente y filtro: el agua circula y cae por el grifo, así tu gato o perrito siempre tiene agua fresca y en movimiento, que los anima a tomar más. Funciona con cable.",
    precio: 12,
    video: "media/bebedero-fuente.mp4",
    imagen: "media/bebedero-fuente.webp",
    portada: "media/bebedero-fuente-foto.webp",
    fotos: ["media/bebedero-fuente-foto.webp"],
  },
];
