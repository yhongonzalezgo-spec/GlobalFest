// ========== INICIALIZACIÓN ==========

document.addEventListener("DOMContentLoaded", function () {
	// Inicializar funcionalidades comunes
	inicializarMenuHamburguesa();
	resaltarEnlaceActivo();

	// Inicializar funcionalidades específicas
	const paginaActual = obtenerPaginaActual();

	if (paginaActual === "index") {
		inicializarContadorRegresivo();
	} else if (paginaActual === "artistas") {
		inicializarFiltrosArtistas();
	}
});

// ========== OBTENER PÁGINA ACTUAL ==========

function obtenerPaginaActual() {
	const path = window.location.pathname;
	const nombreArchivo = path.substring(path.lastIndexOf("/") + 1);

	if (nombreArchivo.includes("artistas")) {
		return "artistas";
	} else if (nombreArchivo.includes("viaje")) {
		return "viaje";
	} else {
		return "index";
	}
}

// ========== MENÚ HAMBURGUESA ==========

function inicializarMenuHamburguesa() {
	const menuToggle = document.getElementById("menu-toggle");
	const navLinks = document.querySelector(".nav-links");

	// Toggle del menú al hacer clic en el botón
	menuToggle.addEventListener("click", function () {
		navLinks.classList.toggle("active");
		menuToggle.classList.toggle("active");

		// Actualizar aria-label para accesibilidad
		const isActive = navLinks.classList.contains("active");
		menuToggle.setAttribute(
			"aria-label",
			isActive ? "Cerrar menú" : "Abrir menú"
		);
	});

	// Cerrar el menú al hacer clic en cualquier enlace
	const enlaces = navLinks.querySelectorAll("a");
	enlaces.forEach((enlace) => {
		enlace.addEventListener("click", function () {
			navLinks.classList.remove("active");
			menuToggle.classList.remove("active");
			menuToggle.setAttribute("aria-label", "Abrir menú");
		});
	});

	// Cerrar el menú al hacer clic fuera de él
	document.addEventListener("click", function (event) {
		const isClickInsideNav = navLinks.contains(event.target);
		const isClickOnToggle = menuToggle.contains(event.target);

		if (
			!isClickInsideNav &&
			!isClickOnToggle &&
			navLinks.classList.contains("active")
		) {
			navLinks.classList.remove("active");
			menuToggle.classList.remove("active");
			menuToggle.setAttribute("aria-label", "Abrir menú");
		}
	});
}

// ========== RESALTAR ENLACE ACTIVO ==========

function resaltarEnlaceActivo() {
	const navLinks = document.querySelectorAll(".nav-links a");
	const paginaActual = obtenerPaginaActual();

	navLinks.forEach((link) => {
		const linkPage = link.getAttribute("data-page");

		if (linkPage === paginaActual) {
			link.classList.add("active");
		} else {
			link.classList.remove("active");
		}
	});
}

// ========== CONTADOR REGRESIVO ==========

function inicializarContadorRegresivo() {
	// Fecha del festival: 20 de julio de 2026 a las 18:00
	const fechaFestival = new Date("2026-07-20T18:00:00").getTime();

	const daysElement = document.getElementById("days");
	const hoursElement = document.getElementById("hours");
	const minutesElement = document.getElementById("minutes");
	const secondsElement = document.getElementById("seconds");
	const countdownContainer = document.getElementById("countdown");

	function actualizarContador() {
		// Obtener fecha y hora actual
		const ahora = new Date().getTime();

		// Calcular la diferencia
		const diferencia = fechaFestival - ahora;

		// Si el festival ya comenzó
		if (diferencia < 0) {
			countdownContainer.innerHTML =
				'<p class="festival-iniciado">¡El festival ha comenzado! 🎉</p>';
			clearInterval(intervalo);
			return;
		}

		// Calcular tiempo restante
		// Convertir la diferencia en días, horas, minutos y segundos
		const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
		const horas = Math.floor(
			(diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
		);
		const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
		const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

		// Actualizar con formato de dos dígitos
		daysElement.textContent = formatearNumero(dias);
		hoursElement.textContent = formatearNumero(horas);
		minutesElement.textContent = formatearNumero(minutos);
		secondsElement.textContent = formatearNumero(segundos);
	}

	//Formatea un número para que siempre tenga dos dígitos
	function formatearNumero(num) {
		return num < 10 ? "0" + num : num.toString();
	}

	// Actualizar inmediatamente
	actualizarContador();

	// Actualizar cada segundo
	const intervalo = setInterval(actualizarContador, 1000);
}

// ========== FILTROS DE ARTISTAS ==========

function inicializarFiltrosArtistas() {
	const botonesFiltrо = document.querySelectorAll(".filter-btn");
	const tarjetasArtistas = document.querySelectorAll(".artista-card");

	// Filtra las tarjetas de artistas según la categoría seleccionada

	function filtrarArtistas(categoria) {
		tarjetasArtistas.forEach((tarjeta) => {
			const categoriaArtista = tarjeta.getAttribute("data-category");

			if (categoria === "todos" || categoriaArtista === categoria) {
				// Mostrar tarjeta
				tarjeta.style.display = "flex";
				// Animación de entrada
				tarjeta.style.animation = "fadeIn 0.5s ease";
			} else {
				// Ocultar tarjeta
				tarjeta.style.display = "none";
			}
		});
	}

	// Actualiza el botón activo
	function actualizarBotonActivo(botonActivo) {
		botonesFiltrо.forEach((boton) => {
			boton.classList.remove("active");
		});
		botonActivo.classList.add("active");
	}

	// Agregar event listeners a cada botón de los filtros
	botonesFiltrо.forEach((boton) => {
		boton.addEventListener("click", function () {
			const categoria = this.getAttribute("data-category");

			// Actualizar botón activo
			actualizarBotonActivo(this);

			// Filtrar artistas
			filtrarArtistas(categoria);
		});
	});

	// Agregar animación CSS para fadeIn
	if (!document.getElementById("filtros-animacion")) {
		const style = document.createElement("style");
		style.id = "filtros-animacion";
		style.textContent = `
            @keyframes fadeIn {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
		document.head.appendChild(style);
	}
}
