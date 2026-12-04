// Catálogo de Novedades Marianita — Navidad 2026.
// Para agregar un producto: copiar un bloque, poner su foto/video en media/ y subir.
// Los precios van tal cual los da Marianita (no redondear).

// Número de WhatsApp para pedidos, con código de país y sin "+" ni espacios (ej. "593991234567").
// Si queda vacío, el botón abre WhatsApp para que el cliente elija a quién enviar.
window.WHATSAPP = "593964127940";

window.CATEGORIAS = [
  { id: "luz-musica", nombre: "Con luz y música", titulo: "Adornos con luz y música" },
  { id: "arbol", nombre: "Luces y árbol", titulo: "Luces y adornos para el árbol" },
  { id: "regalos", nombre: "Regalos", titulo: "Ideas para regalar" },
  { id: "decoracion", nombre: "Decoración", titulo: "Para decorar tu casa" },
  { id: "hogar", nombre: "Hogar", titulo: "Para el hogar" },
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
    fotos: ["media/bombillos-vino-caja.webp"],
  },
  {
    id: "bombillos-26",
    categoria: "arbol",
    nombre: "Juego de 26 bombillos navideños",
    descripcion: "Esferas rojas con escarcha, en caja de regalo",
    detalle:
      "Juego de 26 esferas rojas con escarcha brillante y su gancho dorado, listas para colgar en el árbol. Vienen en una caja hexagonal transparente con copos de nieve, tapa dorada con estrellas y lazo dorado: también sirven para regalar.",
    precio: 5,
    imagen: "media/bombillos-26.webp",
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
    id: "luces-led-20m",
    categoria: "arbol",
    nombre: "Luces LED de 20 m",
    descripcion: "300 luces blancas, cable verde, con controlador",
    detalle:
      "Serie de 300 luces LED de 20 metros, de luz blanca brillante, en cable verde que se pierde entre las ramas del árbol. Viene en su caja con su controlador. Ideal para el árbol, el nacimiento o una ventana.",
    precio: 7,
    video: "media/luces-led-20m.mp4",
    imagen: "media/luces-led-20m.webp",
  },
  {
    id: "luces-solares-10m",
    categoria: "arbol",
    nombre: "Luces navideñas con energía solar 10 m",
    descripcion: "Luces de colores que se cargan con el sol",
    detalle:
      "Serie de luces LED de colores de 10 metros, en cable verde, con su panel solar: se cargan con el sol durante el día, sin enchufe ni pilas. Ideales para el jardín, el balcón, las plantas o la fachada. Vienen en su caja.",
    precio: 6,
    video: "media/luces-solares-10m.mp4",
    imagen: "media/luces-solares-10m.webp",
  },
  {
    id: "regalos-pie-arbol",
    categoria: "arbol",
    nombre: "Juego de regalos para pie de árbol",
    descripcion: "3 cajas de regalo rojas con lazo dorado, con luz",
    detalle:
      "Juego de tres cajas de regalo decorativas en tres tamaños, de malla roja con brillo y cinta y lazo dorados. Vienen con luz, para ponerlas al pie del árbol o en la entrada de la casa y darle un toque navideño.",
    precio: 28,
    video: "media/regalos-pie-arbol.mp4",
    imagen: "media/regalos-pie-arbol.webp",
  },
  {
    id: "tren-arbol",
    categoria: "arbol",
    nombre: "Tren móvil para árbol de Navidad",
    descripcion: "Locomotora, vagón y trineo con Papá Noel, con rieles",
    detalle:
      "Trencito navideño para armar al pie del árbol: locomotora roja y verde con detalles dorados, un vagón \"Merry Christmas\" y un trineo con Papá Noel, más dos arbolitos y los rieles curvos para formar el circuito. Según la caja, tiene luz y sonido y funciona a pilas. Viene en su caja de regalo; para niños desde 3 años.",
    precio: 25,
    imagen: "media/tren-arbol.webp",
    fotos: ["media/tren-arbol-caja.webp"],
  },
  {
    id: "afeitadora-recargable",
    categoria: "regalos",
    nombre: "Afeitadora eléctrica recargable",
    descripcion: "3 en 1: afeitadora, cortapelo y recortador de nariz",
    detalle:
      "Afeitadora eléctrica recargable Sonar en color azul, con tres cabezales intercambiables: afeitadora, cortapelo y recortador de vello de nariz. Viene en su caja con el cable para cargarla y un frasquito de aceite para las cuchillas. Un buen regalo para papá, el esposo o el hijo.",
    precio: 15,
    imagen: "media/afeitadora-recargable.webp",
  },
  {
    id: "fuente-chocolate",
    categoria: "regalos",
    nombre: "Fuente de chocolate",
    descripcion: "Tres niveles, para fondue en casa",
    detalle:
      "Fuente de chocolate eléctrica de tres niveles, en color chocolate con bandeja metálica y dos botones de encendido al frente. El chocolate derretido sube y cae en cascada: perfecta para mojar frutas, galletas o marshmallows en las reuniones de Navidad, cumpleaños o para los niños.",
    precio: 18,
    imagen: "media/fuente-chocolate.webp",
  },
  {
    id: "pulseras-navidenas",
    categoria: "regalos",
    nombre: "Pulseras navideñas",
    descripcion: "Pulsera dorada con dijes navideños, en su cajita",
    detalle:
      "Pulsera dorada con cuentas de colores rojo, verde y ámbar y dijes navideños: estrellas, copos de nieve y un renito. Viene en su cajita de regalo navideña con ventana, lista para entregar. Hay varios modelos.",
    precio: 6,
    imagen: "media/pulseras-navidenas.webp",
  },
  {
    id: "cascabeles-puerta",
    categoria: "decoracion",
    nombre: "Cascabeles navideños para puerta",
    descripcion: "Tres cascabeles rojo y blanco, con lazo y ramitas",
    detalle:
      "Colgante para la puerta con un aro forrado en cordón rojo y blanco, lazo a rayas, ramitas de pino nevado y piñas. De él cuelgan tres cascabeles calados con estrellas, dos rojos y uno blanco, que suenan cada vez que se abre la puerta.",
    precio: 12,
    imagen: "media/cascabeles-puerta.webp",
  },
  {
    id: "caja-regalo-hombre",
    categoria: "regalos",
    nombre: "Caja de obsequios para hombre",
    descripcion: "Reloj, billetera, correa, gafas, llavero y esfero",
    detalle:
      "Un regalo completo en su caja negra con detalles dorados: reloj de pulsera con correa café, billetera, correa, gafas de sol tipo aviador, llavero y esfero, todo en tonos café y acomodado en su base. Listo para regalar en Navidad, cumpleaños o el Día del Padre.",
    precio: 20,
    imagen: "media/caja-regalo-hombre.webp",
  },
  {
    id: "cojines-navidenos",
    categoria: "decoracion",
    nombre: "Juego de cuatro cojines navideños",
    descripcion: "Tonos dorados y crema, con muñeco de nieve y venadito",
    detalle:
      "Cuatro cojines estampados en tonos dorados, crema y café, con escenas navideñas: un muñeco de nieve con gorro y bufanda tejidos, un venadito, regalos, bolas doradas y piñas con nieve. Perfectos para vestir de Navidad el sofá o la cama.",
    precio: 28,
    imagen: "media/cojines-navidenos.webp",
  },
  {
    id: "delantales-navidenos",
    categoria: "decoracion",
    nombre: "Delantales navideños",
    descripcion: "Varios diseños: Papá Noel, muñeco de nieve, pingüino y más",
    detalle:
      "Delantales con estampados navideños a todo color: Papá Noel, muñeco de nieve, pingüino con regalo, duende con gorro de árbol y letras navideñas. Vienen nuevos en su funda. Ideales para cocinar en las fiestas o para regalar.",
    precio: 5,
    imagen: "media/delantales-navidenos.webp",
  },
  {
    id: "individuales-navidenos",
    categoria: "decoracion",
    nombre: "Individuales navideños de 12 piezas",
    descripcion: "6 individuales y 6 portavasos",
    detalle:
      "Juego de 12 piezas para la mesa navideña: 6 individuales y 6 portavasos con la misma imagen de Papá Noel y un renito sobre cupcakes, con el árbol y luces de fondo. Viene nuevo en su empaque. Para vestir la mesa de la cena de Navidad.",
    precio: 4,
    imagen: "media/individuales-navidenos.webp",
  },
  {
    id: "porta-cubiertos",
    categoria: "decoracion",
    nombre: "Porta cubiertos navideños, 6 unidades",
    descripcion: "Gorritos de Papá Noel para los cubiertos",
    detalle:
      "Seis porta cubiertos con forma de gorrito de Papá Noel, rojos con borde blanco y pompón, bordados con copos de nieve, arbolitos, Papá Noel y \"Ho Ho Ho\". Se pone la cuchara, el tenedor y el cuchillo adentro y la mesa navideña queda lista. Vienen en su funda.",
    precio: 5,
    imagen: "media/porta-cubiertos.webp",
  },
  {
    id: "cobertor-botella",
    categoria: "decoracion",
    nombre: "Cobertor de botella navideño",
    descripcion: "Funda roja con renito, para vestir la botella",
    detalle:
      "Funda de tela roja con lunares blancos y un renito con un letrero de \"Warm Wishes\" y franjas de colores abajo. Se pone sobre la botella de vino o de champán para la mesa navideña o para entregarla de regalo.",
    precio: 3,
    imagen: "media/cobertor-botella.webp",
  },
  {
    id: "sabanas-navidenas",
    categoria: "decoracion",
    nombre: "Sábanas navideñas 2 plazas",
    descripcion: "Piel de durazno, con 2 fundas de almohada",
    detalle:
      "Juego de sábanas de 2 plazas en tela piel de durazno, con estampado navideño a todo color: Papá Noel, renos y muñecos de nieve. Según la etiqueta mide 1,83 × 2,33 m y trae 2 fundas de almohada de 50 × 75 cm. Hecho en Ecuador. Viene en su funda, y hay más de un diseño.",
    precio: 20,
    imagen: "media/sabanas-navidenas.webp",
  },
  {
    id: "desenredante-lavadora",
    categoria: "hogar",
    nombre: "Desenredante de ropa para lavadora con filtro",
    descripcion: "Flota en la lavadora y atrapa pelusas",
    detalle:
      "Bolita flotante con forma de flor y una malla que hace de filtro: se echa en la lavadora junto con la ropa, ayuda a que las prendas no se enreden y la malla atrapa pelusas y pelos. Viene en rosado o lila, en su funda.",
    precio: 2,
    imagen: "media/desenredante-lavadora.webp",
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
