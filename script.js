// Inicializar mapa (ajusta coordenadas a tu zona real)
var map = L.map('map').setView([6.45, -75.9], 13);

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
          <h3>Sabanas</h3>
          <p>Corregimiento Sabanas - Familia de Cristian</p>
          <div class="carousel" id="carousel-sabana">
          <div class="carousel-item active">
            <img src="image/Sabanas.jpg" alt="Sabanas"/>
          </div>
          <div class="carousel-item">
            <img src="image/Sabanas1.png" alt="Sabanas 2"/>
          </div>
      
          <div class="carousel-controls">
            <button onclick="prevSlide('carousel-sabana')">⟨</button>
            <button onclick="nextSlide('carousel-sabana')">⟩</button>
          </div>
        </div>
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
        <img src="image/Tolda.jpeg" alt="La Tolda"/>
      </div>`
  },
  {
    nombre: "Pedregal",
    coords: [6.5017, -75.8819],
    icono: crearIcono('image/ico/cafePalo.png'),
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
        <p>Abuela de Jhonier Caficultora de toda la vida</p>
        <img src="image/Abuela.jpeg" alt="Abuela Jhonier"/>
      </div>`
  },

  // ------- NUEVOS PUNTOS -------
  {
    nombre: "Café Travesía",
    coords: [6.4056, -75.9822],
    icono: crearIcono('image/ico/cafeT.png'),
    contenido: `
        <div class="popup-content">
          <h3>Café Travesia</h3>
          <p>Tostadora de café Caicedo</p>
          <div class="carousel" id="carousel-Cafe">
          <div class="carousel-item active">
            <img src="image/Travesia.jpg" alt="travesia"/>
          </div>
          <div class="carousel-item">
            <img src="image/muestracafe.jpeg" alt="travesia"/>
          </div>
          <div class="carousel-item">
            <video controls>
              <source src="video/TravesiaT.mp4" type="video/mp4">
            </video>
          </div>
          <div class="carousel-controls">
            <button onclick="prevSlide('carousel-Cafe')">⟨</button>
            <button onclick="nextSlide('carousel-Cafe')">⟩</button>
          </div>
        </div>
      </div>`
  },
  {
    nombre: "Jhon David Molina",
    coords: [6.4369, -75.9536],
    icono: crearIcono('image/ico/planta-de-cafe.png'),
     contenido: `
        <div class="popup-content">
          <h3>Juan David Molina</h3>
          <p>Productor de café de especialidad Caicedo</p>
          <div class="carousel" id="carousel-david">
          <div class="carousel-item active">
            <img src="image/david.jpeg" alt="David"/>
          </div>
          <div class="carousel-item">
            <img src="image/David1.jpg" alt="David"/>
          </div>
          
          <div class="carousel-controls">
            <button onclick="prevSlide('carousel-david')">⟨</button>
            <button onclick="nextSlide('carousel-david')">⟩</button>
          </div>
        </div>
      </div>`
  },
  {
    nombre: "Tía Fernandina",
    coords: [6.4470, -75.9056],
    icono: crearIcono('image/ico/cosecha.png'),
    contenido: `
        <div class="popup-content">
          <h3>Tía Fernandina</h3>
          <p>Tía Fernandina - Cafilcutora vereda Moraditas</p>
          <div class="carousel" id="carousel-Cris">
          <div class="carousel-item active">
            <img src="image/Tiaf1.png" alt="Tia Fernandina 1"/>
          </div>
          <div class="carousel-item">
            <img src="image/Tiaf2.png" alt="Tia Fernandina 2"/>
          </div>
          <div class="carousel-item">
             <img src="image/Tiaf3.png" alt="Tia Fernandina 3"/>
          </div>
            <div class="carousel-item">
             <img src="image/Tiaf4.png" alt="Tia Fernandina 4"/>
          </div>
          </div>
          <div class="carousel-item">
             <img src="image/TiaH.png" alt="Tia Fernandina 4"/>
          </div>
          <div class="carousel-item">
             <img src="image/Tiaf5.png" alt="Tia Fernandina 5"/>
          </div>

          <div class="carousel-controls">
            <button onclick="prevSlide('carousel-Cris')">⟨</button>
            <button onclick="nextSlide('carousel-Cris')">⟩</button>
          </div>
        </div>
      </div>`
  },
  {
    nombre: "Tío Miguel",
    coords: [6.4569, -75.9100],
    icono: crearIcono('image/ico/tio.png'),
    contenido: `
        <div class="popup-content">
          <h3>Tío Miguel</h3>
          <p>Tío Miguel Caficultor de toda la vida</p>
          <div class="carousel" id="carousel-mi">
          <div class="carousel-item active">
            <img src="image/TioM.jpeg" alt="Tia m"/>
          </div>
          <div class="carousel-item">
            <img src="image/tiomi.jpeg" alt="Tia m"/>
          </div>


          <div class="carousel-controls">
            <button onclick="prevSlide('carousel-m')">⟨</button>
            <button onclick="nextSlide('carousel-m')">⟩</button>
          </div>
        </div>
      </div>`
  },
  {
    nombre: "Tía Eneina",
    coords: [6.4572, -75.9037],
    icono: crearIcono('image/ico/tia.png'),
    contenido: `
      <div class="popup-content">
        <h3>Tía Eneina</h3>
        <p>Tía Eneina caficultora artesanal.</p>
        <img src="image/tiaE.jpeg" alt="Tía Eneina"/>
      </div>`
  },
  {
    nombre: "Carlos Enrique",
    coords: [6.4561, -75.9221],
    icono: crearIcono('image/ico/cultivo.png'),
    contenido: `
      <div class="popup-content">
        <h3>Carlos Enrique caficultor con mas de 60 años de experiencia</h3>
        <p>Ubicación de Carlos Enrique.</p>
        <img src="image/Carlos.jpeg" alt="Carlos Enrique"/>
      </div>`
  },
  {
    nombre: "Cristian Popularia",
    coords: [6.2886, -75.5525],
    icono: crearIcono('image/ico/cafe-turco1.png'),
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
    coords: [6.2880, -75.5491],
    icono: crearIcono('image/ico/barista.png'),
    contenido: `
        <div class="popup-content">
          <h3>Any Lorena Popularia</h3>
          <p>Popularia Café - Any.</p>
          <div class="carousel" id="carousel-Any">
          <div class="carousel-item active">
            <img src="image/anyl.jpeg" alt="Any 2"/>
          </div>
          <div class="carousel-item">
            <img src="image/Any.jpg" alt="Any"/>
          </div>

          <div class="carousel-controls">
            <button onclick="prevSlide('carousel-Any')">⟨</button>
            <button onclick="nextSlide('carousel-Any')">⟩</button>
          </div>
        </div>
      </div>`
  },
  {
    nombre: "Uva de la Esperanza",
    coords: [6.2872, -75.5447],
    icono: crearIcono('image/ico/compartir.png'),
    contenido: `
      <div class="popup-content">
        <h3>Uva de la Esperanza</h3>
        <p>Talleres de métodos de preparación de café, mujeres de la tercera edad</p>
        <img src="image/AsistentesUva.jpeg" alt="Uva de la Esperanza"/>
      </div>`
  },
  {
    nombre: "El Megáfono",
    coords: [6.2925, -75.5460],
    icono: crearIcono('image/ico/cafeamor.png'),
    contenido: `
      <div class="popup-content">
        <h3>El Megáfono</h3>
        <p>Corporación El Megáfono.</p>
        <img src="image/Tienda-Megafono.jpg" alt="El Megáfono"/>
      </div>`
  },
  {
    nombre: "Centro del emprendimiento y empleo Popular Uno",
    coords: [6.2931, -75.5422],
    icono: crearIcono('image/ico/planta.png'),
    contenido: `
      <div class="popup-content">
        <h3>Centro del emprendimiento y empleo Popular Unoo</h3>
        <p>Apoyo a emprendedores.</p>
        <img src="image/CEE.PNG" alt="Centro empresarial"/>
      </div>`
  },
  {
    nombre: "Convivamos",
    coords: [6.2864, -75.5486],
    icono: crearIcono('image/ico/taza.png'),
    contenido: `
      <div class="popup-content">
        <h3>Convivamos</h3>
        <p>Corporación Convivamos.</p>
        <img src="image/convivamos.webp" alt="Convivamos"/>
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

// Carrusel multimedia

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


// ---- RUTAS ENTRE PUNTOS CON GEOAPIFY ----
const geoapifyApiKey = "c41893ae6d6d459598b4bb6dec328471"; // tu API Key

async function obtenerRuta(origen, destino, color) {
  const url = `https://api.geoapify.com/v1/routing?waypoints=${origen[0]},${origen[1]}|${destino[0]},${destino[1]}&mode=drive&apiKey=${geoapifyApiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data && data.features && data.features.length > 0) {
      // Geoapify devuelve coordenadas en [lon, lat], hay que invertir a [lat, lon]
      const routeCoords = data.features[0].geometry.coordinates[0].map(c => [c[1], c[0]]);

      // Dibujar la ruta en el mapa
      L.polyline(routeCoords, { color: color, weight: 4, opacity: 0.8 }).addTo(map);
    } else {
      console.warn("No se encontró ruta entre:", origen, destino);
    }
  } catch (err) {
    console.error("Error obteniendo ruta:", err);
  }
}

// Dibujar rutas entre todos los puntos
for (let i = 0; i < puntos.length - 1; i++) {
  obtenerRuta(puntos[i].coords, puntos[i + 1].coords, colores[i % colores.length]);
}

