// Inicializar mapa (ajusta coordenadas a tu zona real)
var map = L.map('map').setView([6.45, -75.9], 11);

// 🔹 Evitar que aparezca el marcador azul por defecto
L.Marker.prototype.options.icon = L.icon({
  iconUrl: '',       // sin imagen
  iconSize: [0, 0],  // tamaño invisible
  iconAnchor: [0, 0],
  popupAnchor: [0, 0]
});

var colores = [
  'red', 'blue', 'green', 'orange', 'purple',
  'brown', 'pink', 'teal', 'yellow', 'gray'
];

// Capa base de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Función para crear iconos personalizados
function crearIcono(rutaIcono) {
  return L.icon({
    iconUrl: rutaIcono,
    iconSize: [50, 50], // tamaño del icono
    iconAnchor: [20, 40], // punto de anclaje
    popupAnchor: [0, -35] // posición del popup respecto al icono
  });
}

// Lista de puntos con coordenadas, iconos y popups
var puntos = [
  {
    nombre: "Sabana",
    coords: [6.4611, -75.9125],
    icono: crearIcono('image/ico/cafe.png'),
    contenido: `
      <div class="popup-content">
        <h3>Sabana</h3>
        <p>Sabanas, vereda de donde salen nuestros primeros lates de café</p>
        <img src="image/Sabanas.jpg" alt="Sabana"/>
      </div>`
  },
  {
    nombre: "Cholo",
    coords: [6.4689, -75.9101],
    icono: crearIcono('image/ico/granos-de-cafe.png'),
    contenido: `
      <div class="popup-content">
        <h3>Cholo</h3>
        <p>Producción local Carlos (Cholo), joven caficultor de toda la vida</p>
        <img src="image/Cholo.jpeg" alt="Cholo"/>
      </div>`
  },
  {
    nombre: "Caliche",
    coords: [6.4678, -75.9142],
    icono: crearIcono('image/ico/cafeto.png'),
    contenido: `
      <div class="popup-content">
        <h3>Caliche</h3>
        <p>Carlos (Caliche), productor de café con más de 40 años de experiencia).</p>
        <img src="image/Caliche.jpeg" alt="Caliche"/>
      </div>`
  },
  {
    nombre: "Mortiño",
    coords: [6.4717, -75.9198],
    icono: crearIcono('image/ico/granjero.png'),
    contenido: `
      <div class="popup-content">
        <h3>Mortiño</h3>
        <p>Producción de mortiño en pequeña escala.</p>
        <img src="image/Mortiño.jpeg" alt="Mortiño"/>
      </div>`
  },
  {
    nombre: "La Tolda",
    coords: [6.4761, -75.8997],
    icono: crearIcono('image/ico/palo_cafe.png'),
    contenido: `
      <div class="popup-content">
        <h3>La Tolda</h3>
        <p>Vereda la Tolda.</p>
        <img src="imagenes/placeholder.jpg" alt="La Tolda"/>
      </div>`
  },
  {
    nombre: "Pedregal",
    coords: [6.5017, -75.8819],
    icono: crearIcono('image/ico/planta-cafe.png'),
    contenido: `
      <div class="popup-content">
        <h3>Pedregal</h3>
        <p>Familia Quiroz, productores de café.</p>
        <img src="image/pedregal.jpg" alt="Pedregal"/>
      </div>`
  },
  {
    nombre: "Abuela Jhonier",
    coords: [6.5047, -75.8967],
    icono: crearIcono('image/ico/abuela.png'),
    contenido: `
      <div class="popup-content">
        <h3>Abuela Jhonier</h3>
        <p>Cultivos familiares.</p>
        img src="image/Abuela.jpg" alt="Abuela Jhonier"/>
      </div>`
  },

  // ------- NUEVOS PUNTOS -------
  {
    nombre: "Café Travesía",
    coords: [6.4056, -75.9822],
    icono: crearIcono('image/ico/cafeT.png'),
    contenido: `
      <div class="popup-content">
        <h3>Café Travesía</h3>
        <p>Trilladora y tostadora de Caicedo</p>
        <video controls>
          <source src="video/TravesiaT.mp4" type="video/mp4">
        </video>
      </div>`
  },
  {
    nombre: "Jhon David Molina",
    coords: [6.4369, -75.9536],
    icono: crearIcono('image/ico/planta-de-cafe.png'),
    contenido: `
      <div class="popup-content">
        <h3>Jhon David Molina</h3>
        <p>Ubicación de Jhon David Molina.</p>
        <img src="imagenes/placeholder.jpg" alt="Jhon David Molina"/>
      </div>`
  },
  {
    nombre: "Tía Fernandina",
    coords: [6.4470, -75.9056],
    icono: crearIcono('image/ico/cosecha.png'),
    contenido: `
      <div class="popup-content">
        <h3>Tía Fernandina</h3>
        <p>Ubicación de Tía Fernandina.</p>
        <img src="imagenes/placeholder.jpg" alt="Tía Fernandina"/>
      </div>`
  },
  {
    nombre: "Tío Miguel",
    coords: [6.4569, -75.9100],
    icono: crearIcono('image/ico/tio.png'),
    contenido: `
      <div class="popup-content">
        <h3>Tío Miguel</h3>
        <p>Ubicación de Tío Miguel.</p>
        <img src="image/TioM.jpg" alt="Tío Miguel"/>
      </div>`
  },
  {
    nombre: "Tía Eneina",
    coords: [6.4572, -75.9037],
    icono: crearIcono('image/ico/tia.png'),
    contenido: `
      <div class="popup-content">
        <h3>Tía Eneina</h3>
        <p>Ubicación de Tía Eneina.</p>
        <img src="imagenes/placeholder.jpg" alt="Tía Eneina"/>
      </div>`
  },
  {
    nombre: "Carlos Enrique",
    coords: [6.4561, -75.9221],
    icono: crearIcono('image/ico/cafe.png'),
    contenido: `
      <div class="popup-content">
        <h3>Carlos Enrique</h3>
        <p>Ubicación de Carlos Enrique.</p>
        <img src="image/Carlos.jpg" alt="Carlos Enrique"/>
      </div>`
  },
  {
    nombre: "Cristian Popularia",
    coords: [6.2886, -75.5522],
    icono: crearIcono('image/ico/bolsa-cafe.png'),
    contenido: `
      <div class="popup-content">
        <h3>Cristian Popularia</h3>
        <p>Popularia Café - Cristian.</p>
        <div class="carousel" id="carousel-Cris">
      <div class="carousel-item active">
        <img src="image/Cris.jpg" alt="Cris 1"/>
      </div>
      <div class="carousel-item">
        <img src="image/Popularia.jpg" alt="Cris 2"/>
      </div>
      <div class="carousel-item">
        <video controls>
          <source src="video/Cris-Popularia.mp4" type="video/mp4">
        </video>
      </div>
      <div class="carousel-controls">
        <button onclick="prevSlide('carousel-Cris')">⟨</button>
        <button onclick="nextSlide('carousel-Cris')">⟩</button>
      </div>
    </div>
      </div>`
  },
  {
    nombre: "Any Popularia",
    coords: [6.2870, -75.5492],
    icono: crearIcono('image/ico/taza.png'),
    contenido: `
      <div class="popup-content">
        <h3>Any Popularia</h3>
        <p>Popularia Café - Any.</p>
        <img src="image/Any.jpg" alt="Any Popularia"/>
      </div>`
  },
  {
    nombre: "Uva de la Esperanza",
    coords: [6.2872, -75.5447],
    icono: crearIcono('image/ico/taza.png'),
    contenido: `
      <div class="popup-content">
        <h3>Uva de la Esperanza</h3>
        <p>Zona de producción de uva.</p>
        <img src="imagenes/placeholder.jpg" alt="Uva de la Esperanza"/>
      </div>`
  },
  {
    nombre: "El Megáfono",
    coords: [6.2925, -75.5460],
    icono: crearIcono('image/ico/taza.png'),
    contenido: `
      <div class="popup-content">
        <h3>El Megáfono</h3>
        <p>Centro cultural El Megáfono.</p>
        <img src="image/Tienda-Megafono.jpg" alt="El Megáfono"/>
      </div>`
  },
  {
    nombre: "Centro empresarial y del emprendimiento",
    coords: [6.2931, -75.5422],
    icono: crearIcono('image/ico/taza.png'),
    contenido: `
      <div class="popup-content">
        <h3>Centro empresarial y del emprendimiento</h3>
        <p>Apoyo a emprendedores.</p>
        <img src="imagenes/placeholder.jpg" alt="Centro empresarial"/>
      </div>`
  },
  {
    nombre: "Convivamos",
    coords: [6.2864, -75.5486],
    icono: crearIcono('image/ico/taza.png'),
    contenido: `
      <div class="popup-content">
        <h3>Convivamos</h3>
        <p>Fundación Convivamos.</p>
        <img src="imagenes/placeholder.jpg" alt="Convivamos"/>
      </div>`
  }
];

// Crear marcadores con icono y título flotante
puntos.forEach(p => {
  let marker = L.marker(p.coords, { icon: p.icono })
    .addTo(map)
    .bindPopup(p.contenido);

  // Título siempre visible arriba del icono
  marker.bindTooltip(p.nombre, {
    permanent: true,
    direction: 'top',
    offset: [0, -40],
    className: 'titulo-flotante '
  });
});

// ---- RUTAS ENTRE PUNTOS ----
// ---- UNIR PUNTOS DIRECTAMENTE CON LÍNEAS ----
for (let i = 0; i < puntos.length - 1; i++) {
  L.polyline(
    [puntos[i].coords, puntos[i+1].coords],
    { color: colores[i % colores.length], weight: 4, opacity: 0.8 }
  ).addTo(map);
}



function showSlide(carouselId, index) {
  let carousel = document.getElementById(carouselId);
  if (!carousel) return;
  let items = carousel.querySelectorAll(".carousel-item");
  items.forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });
  carousel.dataset.index = index;
}

function nextSlide(carouselId) {
  let carousel = document.getElementById(carouselId);
  let items = carousel.querySelectorAll(".carousel-item");
  let index = parseInt(carousel.dataset.index || "0");
  index = (index + 1) % items.length;
  showSlide(carouselId, index);
}

function prevSlide(carouselId) {
  let carousel = document.getElementById(carouselId);
  let items = carousel.querySelectorAll(".carousel-item");
  let index = parseInt(carousel.dataset.index || "0");
  index = (index - 1 + items.length) % items.length;
  showSlide(carouselId, index);
}
