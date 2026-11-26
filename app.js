// NÚMERO OFICIAL DE WHATSAPP
const WHATSAPP_NUMBER = "18293407096";

let productos = [];
let carrito = [];
let categoriaActiva = "todas";

// Cargar productos al iniciar
document.addEventListener("DOMContentLoaded", async () => {
  await cargarProductos();
  recuperarCarritoLocalStorage();
  actualizarUI();
});

// Obtener productos desde productos.json
async function cargarProductos() {
  try {
    const res = await fetch("productos.json");
    productos = await res.json();
    renderizarProductos(productos);
  } catch (error) {
    console.error("Error al cargar productos:", error);
    // Fallback en caso de fetch local directo sin server
    mostrarErrorCarga();
  }
}

// Renderizar la lista de productos
function renderizarProductos(lista) {
  const grid = document.getElementById("productsGrid");
  const noResults = document.getElementById("noResults");
  const countLabel = document.getElementById("resultsCount");

  grid.innerHTML = "";

  if (lista.length === 0) {
    grid.classList.add("hidden");
    noResults.classList.remove("hidden");
    countLabel.textContent = "No se encontraron productos";
    return;
  }

  grid.classList.remove("hidden");
  noResults.classList.add("hidden");
  countLabel.textContent = `Mostrando ${lista.length} productos disponibles`;

  lista.forEach((prod, index) => {
    const card = document.createElement("div");
    card.setAttribute("data-aos", "fade-up");
    card.setAttribute("data-aos-delay", `${(index % 4) * 80}`);
    card.className = "bg-[#181c24] border border-white/10 rounded-3xl overflow-hidden card-hover-effect flex flex-col group relative";

    // Formatear tag
    let badgeHtml = "";
    if (prod.etiqueta) {
      badgeHtml = `
        <span class="absolute top-3 left-3 bg-brand-red/90 backdrop-blur-md text-white text-[11px] font-black uppercase px-2.5 py-1 rounded-full shadow-lg">
          ${prod.etiqueta}
        </span>
      `;
    }

    // Badge categoría
    let catText = "";
    switch(prod.categoria) {
      case "comida": catText = "🍔 Comida Rápida"; break;
      case "bebidas": catText = "🥤 Bebida"; break;
      case "combo": catText = "🍟 Combo"; break;
      case "combo_triple": catText = "👑 Combo Triple"; break;
      default: catText = prod.categoria;
    }

    card.innerHTML = `
      <!-- Imagen con click para ver detalle / pedir -->
      <div class="relative h-48 overflow-hidden bg-neutral-900 cursor-pointer" onclick="abrirDetalleProducto(${prod.id})">
        <img 
          src="${prod.imagen}" 
          alt="${prod.nombre}" 
          loading="lazy"
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onerror="this.src='https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80'"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-[#181c24] via-transparent to-transparent opacity-80"></div>
        ${badgeHtml}
        <span class="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-slate-300 text-[11px] font-semibold px-2 py-0.5 rounded-full border border-white/10">
          ${catText}
        </span>
      </div>

      <!-- Contenido Card -->
      <div class="p-5 flex flex-col flex-grow justify-between">
        <div>
          <h3 class="font-heading font-black text-white text-lg group-hover:text-brand-yellow transition-colors cursor-pointer" onclick="abrirDetalleProducto(${prod.id})">
            ${prod.nombre}
          </h3>
          <p class="text-slate-400 text-xs mt-2 leading-relaxed line-clamp-2">
            ${prod.descripcion}
          </p>
        </div>

        <div class="mt-5 pt-3 border-t border-white/5 flex items-center justify-between gap-2">
          <div>
            <span class="text-[10px] text-slate-400 uppercase font-semibold block">Precio</span>
            <span class="text-xl font-black text-white font-heading">$${prod.precio}</span>
          </div>

          <!-- Acciones: Pedir Directo por WhatsApp o Agregar al Carrito -->
          <div class="flex items-center gap-2">
            <!-- Botón WhatsApp Directo -->
            <button 
              onclick="pedirDirectoPorId(${prod.id})" 
              title="Pedir este producto por WhatsApp"
              class="w-10 h-10 rounded-xl bg-brand-green/20 hover:bg-brand-green text-brand-green hover:text-black border border-brand-green/40 flex items-center justify-center transition-all duration-200 active:scale-95"
            >
              <i class="fab fa-whatsapp text-lg"></i>
            </button>

            <!-- Botón Agregar a Carrito -->
            <button 
              onclick="agregarAlCarrito(${prod.id})" 
              title="Agregar al carrito"
              class="px-3.5 h-10 rounded-xl bg-brand-yellow hover:bg-yellow-400 text-black font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-brand-yellow/20 transition-all duration-200 active:scale-95"
            >
              <i class="fas fa-plus"></i>
              <span class="hidden sm:inline">Agregar</span>
            </button>
          </div>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

// Abrir modal con detalles del producto
function abrirDetalleProducto(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  const modal = document.getElementById("productDetailModal");
  const content = document.getElementById("productDetailContent");

  content.innerHTML = `
    <div class="relative h-56 bg-neutral-900">
      <img src="${prod.imagen}" alt="${prod.nombre}" class="w-full h-full object-cover">
      <button onclick="cerrarDetalleProducto()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition">
        <i class="fas fa-times text-sm"></i>
      </button>
    </div>
    <div class="p-6">
      <div class="flex items-center justify-between gap-2">
        <h3 class="font-heading font-black text-white text-xl">${prod.nombre}</h3>
        <span class="text-2xl font-black text-brand-yellow font-heading">$${prod.precio}</span>
      </div>
      <p class="text-slate-300 text-sm mt-3 leading-relaxed">${prod.descripcion}</p>

      <div class="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
        <button onclick="pedirDirectoPorId(${prod.id}); cerrarDetalleProducto();" class="flex-1 py-3 bg-brand-green hover:bg-emerald-500 text-black font-extrabold rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg shadow-brand-green/20 transition">
          <i class="fab fa-whatsapp text-lg"></i>
          <span>Pedir Ahora por WhatsApp</span>
        </button>
        <button onclick="agregarAlCarrito(${prod.id}); cerrarDetalleProducto();" class="py-3 px-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl flex items-center justify-center gap-2 text-sm transition">
          <i class="fas fa-cart-plus"></i>
          <span>Al Carrito</span>
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("opacity-0", "pointer-events-none");
}

function cerrarDetalleProducto() {
  const modal = document.getElementById("productDetailModal");
  modal.classList.add("opacity-0", "pointer-events-none");
}

// Filtros por Categoría
function filtrarCategoria(cat) {
  categoriaActiva = cat;

  // Actualizar estilos botones
  document.querySelectorAll(".cat-btn").forEach(btn => {
    if (btn.getAttribute("data-cat") === cat) {
      btn.className = "cat-btn active px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 bg-brand-yellow text-black whitespace-nowrap shadow-md";
    } else {
      btn.className = "cat-btn px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 bg-[#1c2027] hover:bg-[#252b36] text-slate-300 hover:text-white border border-white/5 whitespace-nowrap";
    }
  });

  aplicarFiltros();
}

// Búsqueda en tiempo real
function buscarProductos() {
  aplicarFiltros();
}

function aplicarFiltros() {
  const searchTxt = document.getElementById("searchInput").value.toLowerCase().trim();

  let filtrados = productos;

  if (categoriaActiva !== "todas") {
    filtrados = filtrados.filter(p => p.categoria === categoriaActiva);
  }

  if (searchTxt !== "") {
    filtrados = filtrados.filter(p => 
      p.nombre.toLowerCase().includes(searchTxt) || 
      p.descripcion.toLowerCase().includes(searchTxt)
    );
  }

  renderizarProductos(filtrados);
}

function resetFiltros() {
  document.getElementById("searchInput").value = "";
  filtrarCategoria("todas");
}

// ==========================================
// PEDIDO DIRECTO POR WHATSAPP AL DAR CLICK
// ==========================================
function pedirDirectoPorId(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  // Elegir emoji según categoría
  let emojiCat = "🍔";
  if (prod.categoria === "bebidas") emojiCat = "🥤";
  else if (prod.categoria === "combo") emojiCat = "🍟";
  else if (prod.categoria === "combo_triple") emojiCat = "👑";

  const texto = 
`👋 ¡Hola! Vengo de su catálogo web y deseo ordenar:

${emojiCat} *${prod.nombre.toUpperCase()}*
━━━━━━━━━━━━━━━━━━━━
💵 *Precio:* $${prod.precio}
📝 *Descripción:* ${prod.descripcion}
━━━━━━━━━━━━━━━━━━━━
🛵 ¿Tienen disponibilidad para envío inmediato a domicilio? 
¡Quedo atento a su respuesta!`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}

// ==========================================
// GESTIÓN DEL CARRITO DE COMPRAS
// ==========================================
function agregarAlCarrito(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;

  const existente = carrito.find(item => item.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      id: prod.id,
      nombre: prod.nombre,
      precio: prod.precio,
      imagen: prod.imagen,
      cantidad: 1
    });
  }

  guardarCarritoLocalStorage();
  actualizarUI();
  mostrarToast(`¡${prod.nombre} añadido al pedido!`);
}

function cambiarCantidad(id, delta) {
  const item = carrito.find(i => i.id === id);
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter(i => i.id !== id);
  }

  guardarCarritoLocalStorage();
  actualizarUI();
  renderizarCarritoModal();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(i => i.id !== id);
  guardarCarritoLocalStorage();
  actualizarUI();
  renderizarCarritoModal();
}

function actualizarUI() {
  const count = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const total = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);

  // Badge en cabecera
  document.getElementById("cartCountBadge").textContent = count;

  // Floating Bar
  const floatingBar = document.getElementById("floatingCartBar");
  if (count > 0) {
    floatingBar.classList.remove("translate-y-32", "opacity-0", "pointer-events-none");
    document.getElementById("floatingCartItemsCount").textContent = count;
    document.getElementById("floatingCartTotal").textContent = `$${total.toLocaleString()}`;
  } else {
    floatingBar.classList.add("translate-y-32", "opacity-0", "pointer-events-none");
  }

  // Modal Total
  document.getElementById("modalCartTotal").textContent = `$${total.toLocaleString()}`;
}

// ==========================================
// MODAL DE CARRITO
// ==========================================
function toggleCartModal() {
  const modal = document.getElementById("cartModal");
  const isOpen = !modal.classList.contains("opacity-0");

  if (isOpen) {
    modal.classList.add("opacity-0", "pointer-events-none");
  } else {
    renderizarCarritoModal();
    modal.classList.remove("opacity-0", "pointer-events-none");
  }
}

function renderizarCarritoModal() {
  const list = document.getElementById("cartItemsList");
  list.innerHTML = "";

  if (carrito.length === 0) {
    list.innerHTML = `
      <div class="text-center py-8 text-slate-400">
        <i class="fas fa-shopping-basket text-4xl mb-2 text-slate-600"></i>
        <p class="text-sm font-semibold">Tu carrito está vacío</p>
        <p class="text-xs text-slate-500 mt-1">Elige tus platos favoritos del catálogo.</p>
      </div>
    `;
    return;
  }

  carrito.forEach(item => {
    const row = document.createElement("div");
    row.className = "flex items-center justify-between gap-3 bg-[#1c212b] p-3 rounded-2xl border border-white/5";
    row.innerHTML = `
      <img src="${item.imagen}" alt="${item.nombre}" class="w-12 h-12 rounded-xl object-cover">
      <div class="flex-grow min-w-0">
        <h4 class="text-white text-xs font-bold truncate">${item.nombre}</h4>
        <span class="text-brand-yellow font-extrabold text-xs">$${item.precio * item.cantidad}</span>
      </div>
      <div class="flex items-center gap-2 bg-[#14171f] px-2 py-1 rounded-xl border border-white/5">
        <button onclick="cambiarCantidad(${item.id}, -1)" class="w-6 h-6 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-black flex items-center justify-center">-</button>
        <span class="text-xs font-bold text-white px-1">${item.cantidad}</span>
        <button onclick="cambiarCantidad(${item.id}, 1)" class="w-6 h-6 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 text-xs font-black flex items-center justify-center">+</button>
      </div>
      <button onclick="eliminarDelCarrito(${item.id})" class="text-slate-500 hover:text-red-400 p-1 transition">
        <i class="fas fa-trash-alt text-xs"></i>
      </button>
    `;
    list.appendChild(row);
  });
}

// Enviar todo el pedido armado a WhatsApp
function enviarPedidoCompletoPorWhatsApp() {
  if (carrito.length === 0) {
    alert("Por favor añade al menos un producto a tu pedido.");
    return;
  }

  const nombre = document.getElementById("orderNombre").value.trim() || "Cliente";
  const tipo = document.getElementById("orderTipo").value;
  const direccion = document.getElementById("orderDireccion").value.trim() || "Por coordinar en el chat";

  let total = 0;
  let lineas = "";

  carrito.forEach((item, idx) => {
    const subtotal = item.precio * item.cantidad;
    total += subtotal;
    lineas += `  ${idx + 1}. *${item.cantidad}x* ${item.nombre}  👉  *$${subtotal.toLocaleString()}*\n`;
  });

  const iconoTipo = tipo === "Delivery" ? "🛵 Delivery a domicilio" : "🏬 Retiro en local";

  const mensaje = 
`🍔 *¡NUEVO PEDIDO - FASTBURGER EXPRESS!*
━━━━━━━━━━━━━━━━━━━━
👤 *Cliente:* ${nombre}
📍 *Modalidad:* ${iconoTipo}
🏠 *Dirección/Ref:* ${direccion}

📋 *DETALLE DEL PEDIDO:*
${lineas}
━━━━━━━━━━━━━━━━━━━━
💰 *TOTAL A PAGAR:* *$${total.toLocaleString()}*
━━━━━━━━━━━━━━━━━━━━
⚡ Por favor confírmenme si recibieron este pedido y el tiempo estimado de entrega. ¡Muchas gracias!`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
  window.open(url, "_blank");
}

// Toast de notificación
function mostrarToast(msg) {
  const toast = document.getElementById("toastNotification");
  const msgEl = document.getElementById("toastMessage");
  msgEl.textContent = msg;

  toast.classList.remove("translate-y-[-100px]", "opacity-0", "pointer-events-none");
  setTimeout(() => {
    toast.classList.add("translate-y-[-100px]", "opacity-0", "pointer-events-none");
  }, 2300);
}

// Persistencia en LocalStorage
function guardarCarritoLocalStorage() {
  localStorage.setItem("fastfood_cart", JSON.stringify(carrito));
}

function recuperarCarritoLocalStorage() {
  const guardado = localStorage.getItem("fastfood_cart");
  if (guardado) {
    try {
      carrito = JSON.parse(guardado);
    } catch(e) {
      carrito = [];
    }
  }
}

// En caso de que se abra directo desde archivo local sin servidor y fetch falle
function mostrarErrorCarga() {
  document.getElementById("resultsCount").textContent = "Cargando catálogo offline...";
}
