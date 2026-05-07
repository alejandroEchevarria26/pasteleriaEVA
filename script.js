// Catálogo Unificado de Productos
const servicios = [
    // Alfajores Artesanales
    {
        nombre: "Alfajores de Chocolate",
        precio: 1500,
        imagen: "img/torta11.jpeg",
        descripcion: "Exquisitos alfajores cubiertos con el mejor chocolate artesanal y mucho manjar.",
        porciones: "Por unidad / Caja 6-12",
        personas: "1-6",
        eventos: ["Regalos", "Eventos Corporativos", "Cumpleaños Pequeños"]
    },
    {
        nombre: "Cuchuflí Artesanal",
        precio: 800,
        imagen: "img/torta9.jpeg",
        descripcion: "Crujientes tubos rellenos con abundante manjar casero.",
        porciones: "Por unidad / Paquetes",
        personas: "1-4",
        eventos: ["Regalos", "Degustación", "Eventos Corporativos"]
    },
    {
        nombre: "Alfajor de Oreo",
        precio: 1800,
        imagen: "img/torta4.jpeg",
        descripcion: "La combinación perfecta de galleta Oreo, manjar y cobertura de chocolate blanco.",
        porciones: "Especialidad",
        personas: "1-3",
        eventos: ["Regalos Premium", "Cumpleaños", "Aniversarios"]
    },
    {
        nombre: "Alfajor de Brownie",
        precio: 2000,
        imagen: "img/torta5.jpeg",
        descripcion: "Tapas de brownie húmedo rellenas de manjar. ¡Una explosión de sabor!",
        porciones: "Especialidad",
        personas: "1-3",
        eventos: ["Regalos Premium", "Cumpleaños Elegantes", "Eventos Especiales"]
    },
    {
        nombre: "Alfajor de Mermelada",
        precio: 1500,
        imagen: "img/torta6.jpeg",
        descripcion: "Opción frutal con mermelada artesanal de la temporada y masa suave.",
        porciones: "Por unidad",
        personas: "1",
        eventos: ["Regalos", "Merienda", "Postres Individuales"]
    },
    {
        nombre: "Alfajor Tradicional",
        precio: 1200,
        imagen: "img/torta7.jpeg",
        descripcion: "El clásico de maicena con mucho coco y el secreto de la abuela.",
        porciones: "Clásico",
        personas: "1",
        eventos: ["Regalos", "Cumpleaños", "Eventos Tradicionales"]
    },
    // Tortas y Productos Especiales
    {
        nombre: "Torta Temática Fútbol",
        precio: 25000,
        imagen: "img/futboll.jpeg",
        descripcion: "Impactante torta de dos pisos con goteo de chocolate y decoración temática. Perfecta para fanáticos.",
        porciones: "20-25 personas",
        personas: "20-25",
        eventos: ["Cumpleaños Grandes", "Eventos Deportivos", "Reuniones Familiares"]
    },
    {
        nombre: "Torta Celeste Elegante",
        precio: 18000,
        imagen: "img/torta10.jpeg",
        descripcion: "Fina terminación en crema con detalles celestes y perlas. Ideal para bautizos o baby showers.",
        porciones: "15-20 personas",
        personas: "15-20",
        eventos: ["Bautizos", "Baby Showers", "Cumpleaños Infantiles"]
    },
    {
        nombre: "Caja Regalo Alfajores",
        precio: 8500,
        imagen: "img/alfacaja.jpeg",
        descripcion: "Hermosa caja de 6 alfajores artesanales con glaseado decorativo y diseño elegante.",
        porciones: "Caja 6 unidades",
        personas: "6",
        eventos: ["Regalos Corporativos", "Cumpleaños", "Eventos Especiales"]
    },
    {
        nombre: "Torta Rosada Cumpleaños",
        precio: 15000,
        imagen: "img/torta8.jpeg",
        descripcion: "Deliciosa torta decorada con rosetones en degradé rosado. Un clásico que nunca falla.",
        porciones: "12-15 personas",
        personas: "12-15",
        eventos: ["Cumpleaños Femeninos", "Baby Showers", "Eventos Elegantes"]
    },
    {
        nombre: "Ramo de Cupcakes",
        precio: 15000,
        imagen: "img/ramokut.jpeg",
        descripcion: "Original ramo comestible con cupcakes decorados como flores reales. ¡Un regalo único!",
        porciones: "7 unidades",
        personas: "7",
        eventos: ["Regalos Premium", "Cumpleaños Femeninos", "Aniversarios"]
    },
    {
        nombre: "Verrines (Postres en Vaso)",
        precio: 2500,
        imagen: "img/tortamatrimonio.jpeg",
        descripcion: "Variedad de postres individuales en vaso para candy bar y eventos especiales.",
        porciones: "Por unidad",
        personas: "1",
        eventos: ["Candy Bar", "Matrimonios", "Eventos Corporativos"]
    }
];

// Reseñas de Clientes
const resenas = [
    {
        nombre: "María González",
        fecha: "Hace 2 días",
        comentario: "Los alfajores de brownie son de otro mundo. Se nota que son caseros.",
        estrellas: 5
    },
    {
        nombre: "Juan Pablo Soto",
        fecha: "Hace 1 semana",
        comentario: "Compré una caja de cuchuflís para un regalo y quedaron encantados. ¡Muy frescos!",
        estrellas: 5
    },
    {
        nombre: "Carla R.",
        fecha: "Hace 2 semanas",
        comentario: "El alfajor de Oreo es mi debilidad. Excelente atención por WhatsApp.",
        estrellas: 4
    }
];

// Función para cargar el catálogo de productos
function cargarCatalogo() {
    const contenedor = document.getElementById("contenedorServicios");
    if (!contenedor) return;

    contenedor.innerHTML = "";

    servicios.forEach((servicio, index) => {
        const eventosHtml = servicio.eventos.map(e => `<span class="evento-badge">${e}</span>`).join('');
        const card = `
            <div class="product-card fade-in-up" onclick="abrirModal(${index})" style="cursor: pointer;">
                <div class="product-image" style="background-image: url('${servicio.imagen}'); background-size: cover; background-position: center; height: 280px;"></div>
                <div class="product-content">
                    <h3 class="product-title">${servicio.nombre}</h3>
                    <div class="product-price">$${servicio.precio.toLocaleString('es-CL')}</div>
                    <p class="product-description">${servicio.descripcion}</p>
                    <div style="display: flex; gap: 8px; margin: 10px 0; flex-wrap: wrap;">
                        <span style="background: #f0f0f0; padding: 5px 12px; border-radius: 20px; font-size: 0.8rem; color: #666;">
                            <i class="fas fa-users"></i> ${servicio.personas} personas
                        </span>
                        <span style="background: #f0f0f0; padding: 5px 12px; border-radius: 20px; font-size: 0.8rem; color: #666;">
                            <i class="fas fa-tag"></i> ${servicio.porciones}
                        </span>
                    </div>
                    <button class="cta-button" style="width: 100%; border: none; cursor: pointer; margin-top: 10px;"
                            onclick="event.stopPropagation(); autoCompletarPedido('${servicio.nombre}')">
                        Cotizar por WhatsApp
                    </button>
                </div>
            </div>
        `;
        contenedor.innerHTML += card;
    });
}

// Función para abrir modal con detalles del producto
function abrirModal(index) {
    const servicio = servicios[index];
    const eventosHtml = servicio.eventos.map(e => `<span class="evento-badge-modal">${e}</span>`).join('');
    
    const modalHtml = `
        <div id="productModal" class="modal-overlay" onclick="cerrarModal(event)">
            <div class="modal-content" onclick="event.stopPropagation()">
                <button class="modal-close" onclick="cerrarModal()"><i class="fas fa-times"></i></button>
                
                <div class="modal-image-container">
                    <img src="${servicio.imagen}" alt="${servicio.nombre}" class="modal-image">
                </div>
                
                <div class="modal-details">
                    <h2 class="modal-title">${servicio.nombre}</h2>
                    
                    <div class="modal-price">$${servicio.precio.toLocaleString('es-CL')}</div>
                    
                    <p class="modal-description">${servicio.descripcion}</p>
                    
                    <div class="modal-info-grid">
                        <div class="modal-info-item">
                            <i class="fas fa-users"></i>
                            <div>
                                <p class="modal-info-label">Cantidad de Personas</p>
                                <p class="modal-info-value">${servicio.personas}</p>
                            </div>
                        </div>
                        <div class="modal-info-item">
                            <i class="fas fa-box"></i>
                            <div>
                                <p class="modal-info-label">Porciones</p>
                                <p class="modal-info-value">${servicio.porciones}</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="modal-eventos">
                        <p class="modal-eventos-label"><i class="fas fa-calendar-alt"></i> Ideal para:</p>
                        <div class="eventos-container">
                            ${eventosHtml}
                        </div>
                    </div>
                    
                    <button class="cta-button" style="width: 100%; border: none; cursor: pointer; margin-top: 20px; font-size: 1rem; padding: 12px;"
                            onclick="autoCompletarPedido('${servicio.nombre}'); cerrarModal();">
                        <i class="fab fa-whatsapp"></i> Cotizar por WhatsApp
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Remover modal anterior si existe
    const modalAnterior = document.getElementById('productModal');
    if (modalAnterior) {
        modalAnterior.remove();
    }
    
    // Crear elemento temporal para insertar el modal
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = modalHtml;
    document.body.appendChild(tempDiv.firstElementChild);
    
    // Agregar clase al body para difuminar fondo
    document.body.classList.add('modal-open');
}

// Función para cerrar modal
function cerrarModal(event) {
    if (event && event.target.id !== 'productModal') {
        return;
    }
    
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.add('modal-closing');
        setTimeout(() => {
            modal.remove();
            document.body.classList.remove('modal-open');
        }, 300);
    }
}

// Función para cargar las reseñas
function cargarResenas() {
    const contenedorResenas = document.getElementById("contenedorResenas");
    if (!contenedorResenas) return;

    contenedorResenas.innerHTML = "";
    resenas.forEach(r => {
        let estrellasHtml = '<i class="fas fa-star"></i>'.repeat(r.estrellas);
        contenedorResenas.innerHTML += `
            <div class="review-card fade-in-up">
                <div class="stars">${estrellasHtml}</div>
                <p class="review-text">"${r.comentario}"</p>
                <div class="review-author">
                    <div class="author-info">
                        <h4>${r.nombre}</h4>
                        <span>${r.fecha}</span>
                    </div>
                </div>
            </div>
        `;
    });
}

// Función para autocompletar el formulario al hacer clic en un producto
function autoCompletarPedido(nombreProducto) {
    const select = document.getElementById('producto');
    const seccionPedido = document.getElementById('pedido');
    const detalles = document.getElementById('detalles');

    if (select) {
        select.value = "Producto de Catálogo";
        detalles.value = "Hola Tortas Kelita, me gustaría cotizar: " + nombreProducto;
        seccionPedido.scrollIntoView({ behavior: 'smooth' });
    }
}

// Manejo del envío del formulario a WhatsApp
const orderForm = document.getElementById('orderForm');

if (orderForm) {
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validar que se acepten términos
        const terminos = document.getElementById('terminos').checked;
        if (!terminos) {
            alert('Por favor, acepta los términos y condiciones');
            return;
        }

        // Recopilar todos los datos del formulario
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const ciudad = document.getElementById('ciudad').value.trim();
        const evento = document.getElementById('evento').value;
        const producto = document.getElementById('producto').value;
        const porciones = document.getElementById('porciones').value || "No especificado";
        const fecha = document.getElementById('fecha').value;
        const sabor = document.getElementById('sabor').value;
        const presupuesto = document.getElementById('presupuesto').value || "A consultar";
        const detalles = document.getElementById('detalles').value || "Sin observaciones";

        // Validar campos requeridos
        if (!nombre || !email || !telefono || !ciudad) {
            alert('Por favor completa todos los campos requeridos');
            return;
        }

        // Reemplaza con tu número real (incluye código de país, ej: 569 para Chile)
        const miNumero = "569XXXXXXXX";

        // Mensaje profesional y bien estructurado
        const mensaje = encodeURIComponent(
            `*━━━━━━━━━━━━━━━━━━━━━━━━━━━━*\n` +
            `*🎂 NUEVA SOLICITUD - TORTAS KELITA*\n` +
            `*━━━━━━━━━━━━━━━━━━━━━━━━━━━━*\n\n` +
            `*👤 DATOS PERSONALES*\n` +
            `├ Nombre: ${nombre}\n` +
            `├ Email: ${email}\n` +
            `├ WhatsApp: ${telefono}\n` +
            `└ Ciudad: ${ciudad}\n\n` +
            `*🎉 DETALLES DEL EVENTO*\n` +
            `├ Tipo de Evento: ${evento}\n` +
            `└ Fecha Deseada: ${fecha}\n\n` +
            `*🍰 PRODUCTO SELECCIONADO*\n` +
            `├ Tipo: ${producto}\n` +
            `├ Porciones: ${porciones}\n` +
            `├ Sabor: ${sabor}\n` +
            `└ Presupuesto: ${presupuesto}\n\n` +
            `*📝 OBSERVACIONES ESPECIALES*\n` +
            `${detalles}\n\n` +
            `*━━━━━━━━━━━━━━━━━━━━━━━━━━━━*\n` +
            `_Solicitud enviada desde el sitio web_\n` +
            `_${new Date().toLocaleDateString('es-CL')}_`
        );

        const url = `https://wa.me/${miNumero}?text=${mensaje}`;
        window.open(url, '_blank');
    });
}

// Inicialización y animaciones al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    cargarCatalogo();
    cargarResenas();

    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-up').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });

    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            cerrarModal();
        }
    });
});