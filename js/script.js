// ============================================
// DATOS MOCK - NOTICIAS
// ============================================
const noticias = [
    {
        id: 1,
        titulo: "Argentina gana torneo de voleibol femenino",
        resumen: "La selección argentina se llevó la victoria en la final del torneo internacional de voleibol.",
        deporte: "voleibol",
        fecha: "2024-01-15",
        icono: "🏐"
    },
    {
        id: 2,
        titulo: "Brasil campéon mundial de voleibol masculino",
        resumen: "Brasil domina la competencia y se corona campeón mundial de voleibol masculino.",
        deporte: "voleibol",
        fecha: "2024-01-14",
        icono: "🏐"
    },
    {
        id: 3,
        titulo: "Messi rompe nuevo récord de goles",
        resumen: "La leyenda del fútbol Lionel Messi alcanza una nueva marca histórica en su carrera.",
        deporte: "futbol",
        fecha: "2024-01-13",
        icono: "⚽"
    },
    {
        id: 4,
        titulo: "Lakers vence a Celtics en NBA",
        resumen: "Los Lakers consiguen una importante victoria contra los Celtics en la NBA.",
        deporte: "basquetbol",
        fecha: "2024-01-12",
        icono: "🏀"
    },
    {
        id: 5,
        titulo: "Djokovic avanza en torneo de tenis",
        resumen: "El campeón Novak Djokovic avanza a las semifinales del torneo internacional.",
        deporte: "tenis",
        fecha: "2024-01-11",
        icono: "🎾"
    },
    {
        id: 6,
        titulo: "Perú lidera en voleibol sudamericano",
        resumen: "La selección peruana lidera el torneo sudamericano de voleibol con tres victorias consecutivas.",
        deporte: "voleibol",
        fecha: "2024-01-10",
        icono: "🏐"
    }
];

// ============================================
// DATOS MOCK - EQUIPOS
// ============================================
const equipos = [
    {
        id: 1,
        nombre: "Argentina Voleibol",
        deporte: "voleibol",
        logo: "🏐",
        ciudad: "Buenos Aires",
        titulos: 5,
        victorias: 24,
        derrotas: 3
    },
    {
        id: 2,
        nombre: "Brasil Voleibol",
        deporte: "voleibol",
        logo: "🏐",
        ciudad: "São Paulo",
        titulos: 8,
        victorias: 28,
        derrotas: 2
    },
    {
        id: 3,
        nombre: "Perú Voleibol",
        deporte: "voleibol",
        logo: "🏐",
        ciudad: "Lima",
        titulos: 3,
        victorias: 22,
        derrotas: 5
    },
    {
        id: 4,
        nombre: "Real Madrid",
        deporte: "futbol",
        logo: "⚽",
        ciudad: "Madrid",
        titulos: 14,
        victorias: 25,
        derrotas: 2
    },
    {
        id: 5,
        nombre: "Lakers",
        deporte: "basquetbol",
        logo: "🏀",
        ciudad: "Los Angeles",
        titulos: 17,
        victorias: 20,
        derrotas: 8
    },
    {
        id: 6,
        nombre: "Federer Team",
        deporte: "tenis",
        logo: "🎾",
        ciudad: "Basilea",
        titulos: 20,
        victorias: 1200,
        derrotas: 300
    }
];

// ============================================
// DATOS MOCK - ESTADÍSTICAS
// ============================================
const estadisticas = [
    {
        id: 1,
        titulo: "Máximo anotador - Voleibol",
        valor: "428",
        deporte: "voleibol",
        descripcion: "Puntos anotados esta temporada",
        icono: "📈",
        porcentaje: 85
    },
    {
        id: 2,
        titulo: "Victorias consecutivas",
        valor: "12",
        deporte: "voleibol",
        descripcion: "Argentina en torneo actual",
        icono: "🏆",
        porcentaje: 100
    },
    {
        id: 3,
        titulo: "Promedio de puntos",
        valor: "32.5",
        deporte: "futbol",
        descripcion: "Por partido en la liga",
        icono: "⚽",
        porcentaje: 92
    },
    {
        id: 4,
        titulo: "Efectividad en canasta",
        valor: "48%",
        deporte: "basquetbol",
        descripcion: "Promedio de Lakers",
        icono: "🏀",
        porcentaje: 48
    },
    {
        id: 5,
        titulo: "Aces en la temporada",
        valor: "156",
        deporte: "voleibol",
        descripcion: "Puntos directos de saque",
        icono: "⚡",
        porcentaje: 78
    },
    {
        id: 6,
        titulo: "Break points ganados",
        valor: "67%",
        deporte: "tenis",
        descripcion: "Efectividad en break points",
        icono: "🎾",
        porcentaje: 67
    }
];

// ============================================
// DATOS MOCK - CALENDARIO
// ============================================
const calendario = [
    {
        id: 1,
        titulo: "Argentina vs Brasil - Voleibol Femenino",
        deporte: "voleibol",
        fecha: new Date(2024, 0, 25),
        hora: "19:00",
        estadio: "Arena Nacional"
    },
    {
        id: 2,
        titulo: "Perú vs Colombia - Voleibol Masculino",
        deporte: "voleibol",
        fecha: new Date(2024, 0, 26),
        hora: "20:00",
        estadio: "Estadio Metropolitano"
    },
    {
        id: 3,
        titulo: "Real Madrid vs Barcelona - Fútbol",
        deporte: "futbol",
        fecha: new Date(2024, 0, 28),
        hora: "21:00",
        estadio: "Santiago Bernabéu"
    },
    {
        id: 4,
        titulo: "Lakers vs Celtics - NBA",
        deporte: "basquetbol",
        fecha: new Date(2024, 0, 30),
        hora: "22:30",
        estadio: "Crypto.com Arena"
    },
    {
        id: 5,
        titulo: "Djokovic vs Alcaraz - Tenis",
        deporte: "tenis",
        fecha: new Date(2024, 1, 2),
        hora: "15:00",
        estadio: "Australian Open"
    },
    {
        id: 6,
        titulo: "Torneo Sudamericano de Voleibol",
        deporte: "voleibol",
        fecha: new Date(2024, 1, 5),
        hora: "10:00",
        estadio: "Lima Convention Center"
    }
];

// ============================================
// DATOS MOCK - RANKINGS
// ============================================
const rankings = [
    {
        deporte: "voleibol",
        titulo: "Ranking Voleibol Femenino",
        equipos: [
            { posicion: 1, nombre: "Brasil", puntos: 2850 },
            { posicion: 2, nombre: "Argentina", puntos: 2720 },
            { posicion: 3, nombre: "Japón", puntos: 2580 },
            { posicion: 4, nombre: "Perú", puntos: 2450 },
            { posicion: 5, nombre: "USA", puntos: 2320 }
        ]
    },
    {
        deporte: "futbol",
        titulo: "Ranking de Clubs - UEFA",
        equipos: [
            { posicion: 1, nombre: "Real Madrid", puntos: 19500 },
            { posicion: 2, nombre: "Manchester City", puntos: 18900 },
            { posicion: 3, nombre: "Bayern Munich", puntos: 18200 },
            { posicion: 4, nombre: "Inter Milan", puntos: 17800 },
            { posicion: 5, nombre: "Barcelona", puntos: 17100 }
        ]
    },
    {
        deporte: "basquetbol",
        titulo: "Ranking NBA",
        equipos: [
            { posicion: 1, nombre: "Lakers", puntos: 3200 },
            { posicion: 2, nombre: "Celtics", puntos: 3150 },
            { posicion: 3, nombre: "Nuggets", puntos: 3050 },
            { posicion: 4, nombre: "Heat", puntos: 2900 },
            { posicion: 5, nombre: "Suns", puntos: 2850 }
        ]
    }
];

// ============================================
// FUNCIONES PRINCIPALES
// ============================================

// Inicializar la página
document.addEventListener('DOMContentLoaded', () => {
    cargarNoticias('todos');
    cargarEquipos('todos');
    cargarEstadisticas('todos');
    cargarCalendario();
    cargarRankings();
    configurarFiltros();
    configurarHamburger();
});

// ============================================
// FUNCIONES - NOTICIAS
// ============================================
function cargarNoticias(deporte) {
    const container = document.getElementById('noticiasContainer');
    container.innerHTML = '';

    let noticiasFiltradas = noticias;
    if (deporte !== 'todos') {
        noticiasFiltradas = noticias.filter(n => n.deporte === deporte);
    }

    noticiasFiltradas.forEach((noticia, index) => {
        const card = document.createElement('div');
        card.className = 'noticia-card';
        card.style.animation = `slideInUp 0.5s ease ${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="noticia-imagen">${noticia.icono}</div>
            <div class="noticia-contenido">
                <span class="noticia-sport">${noticia.deporte.toUpperCase()}</span>
                <h3 class="noticia-title">${noticia.titulo}</h3>
                <p class="noticia-date">${formatearFecha(noticia.fecha)}</p>
                <p class="noticia-resumen">${noticia.resumen}</p>
            </div>
        `;
        
        card.addEventListener('click', () => mostrarDetalleNoticia(noticia));
        container.appendChild(card);
    });
}

// ============================================
// FUNCIONES - EQUIPOS
// ============================================
function cargarEquipos(deporte) {
    const container = document.getElementById('equiposContainer');
    container.innerHTML = '';

    let equiposFiltrados = equipos;
    if (deporte !== 'todos') {
        equiposFiltrados = equipos.filter(e => e.deporte === deporte);
    }

    equiposFiltrados.forEach((equipo, index) => {
        const card = document.createElement('div');
        card.className = 'equipo-card';
        card.style.animation = `slideInUp 0.5s ease ${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="equipo-logo">${equipo.logo}</div>
            <h3 class="equipo-nombre">${equipo.nombre}</h3>
            <div class="equipo-detalles">
                <p>📍 ${equipo.ciudad}</p>
                <p>🏆 ${equipo.titulos} Títulos</p>
            </div>
            <div class="equipo-stats">
                <div class="stat">
                    <div class="stat-numero">${equipo.victorias}</div>
                    <div class="stat-label">Victorias</div>
                </div>
                <div class="stat">
                    <div class="stat-numero">${equipo.derrotas}</div>
                    <div class="stat-label">Derrotas</div>
                </div>
                <div class="stat">
                    <div class="stat-numero">${((equipo.victorias / (equipo.victorias + equipo.derrotas)) * 100).toFixed(0)}%</div>
                    <div class="stat-label">Ganancia</div>
                </div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// ============================================
// FUNCIONES - ESTADÍSTICAS
// ============================================
function cargarEstadisticas(deporte) {
    const container = document.getElementById('estadisticasContainer');
    container.innerHTML = '';

    let estadisticasFiltradas = estadisticas;
    if (deporte !== 'todos') {
        estadisticasFiltradas = estadisticas.filter(e => e.deporte === deporte);
    }

    estadisticasFiltradas.forEach((stat, index) => {
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.style.animation = `slideInUp 0.5s ease ${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="stat-header">
                <div class="stat-titulo">${stat.titulo}</div>
                <div class="stat-icono">${stat.icono}</div>
            </div>
            <div class="stat-valor">${stat.valor}</div>
            <div class="stat-descripcion">${stat.descripcion}</div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${stat.porcentaje}%"></div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// ============================================
// FUNCIONES - CALENDARIO
// ============================================
function cargarCalendario() {
    const container = document.getElementById('calendarioContainer');
    container.innerHTML = '';

    // Ordenar eventos por fecha
    const eventosOrdenados = [...calendario].sort((a, b) => a.fecha - b.fecha);

    eventosOrdenados.forEach((evento, index) => {
        const card = document.createElement('div');
        card.className = 'evento-card';
        card.style.animation = `slideInUp 0.5s ease ${index * 0.1}s`;
        
        const dia = evento.fecha.getDate();
        const mes = evento.fecha.toLocaleDateString('es-ES', { month: 'short' }).toUpperCase();
        
        card.innerHTML = `
            <div class="evento-fecha">
                <div class="evento-dia">${dia}</div>
                <div class="evento-mes">${mes}</div>
            </div>
            <div class="evento-contenido">
                <h3 class="evento-titulo">${evento.titulo}</h3>
                <div class="evento-detalles">📍 ${evento.estadio}</div>
                <div class="evento-hora">🕐 ${evento.hora}</div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// ============================================
// FUNCIONES - RANKINGS
// ============================================
function cargarRankings() {
    const container = document.getElementById('rankingsContainer');
    container.innerHTML = '';

    rankings.forEach((ranking, index) => {
        const rankingDiv = document.createElement('div');
        rankingDiv.className = 'ranking-table';
        rankingDiv.style.animation = `slideInUp 0.5s ease ${index * 0.15}s`;
        
        let contenido = `<div class="ranking-titulo">${ranking.titulo}</div><ul class="ranking-lista">`;
        
        ranking.equipos.forEach((equipo) => {
            contenido += `
                <li class="ranking-item">
                    <div class="ranking-posicion">${equipo.posicion}</div>
                    <div class="ranking-nombre">${equipo.nombre}</div>
                    <div class="ranking-puntos">${equipo.puntos}</div>
                </li>
            `;
        });
        
        contenido += '</ul>';
        rankingDiv.innerHTML = contenido;
        container.appendChild(rankingDiv);
    });
}

// ============================================
// FUNCIONES - FILTROS
// ============================================
function configurarFiltros() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover clase active de todos
            filterBtns.forEach(b => b.classList.remove('active'));
            // Agregar a este botón
            btn.classList.add('active');
            
            const deporte = btn.getAttribute('data-sport');
            
            // Cargar datos filtrados
            cargarNoticias(deporte);
            cargarEquipos(deporte);
            cargarEstadisticas(deporte);
        });
    });
}

// ============================================
// FUNCIONES - MENÚ HAMBURGUESA
// ============================================
function configurarHamburger() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }
}

// ============================================
// FUNCIONES - UTILIDADES
// ============================================
function formatearFecha(fechaStr) {
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString('es-ES', opciones);
}

function mostrarDetalleNoticia(noticia) {
    // Aquí puedes agregar una modal o navegación a una página de detalle
    console.log('Noticia seleccionada:', noticia);
    alert(`${noticia.titulo}\n\n${noticia.resumen}`);
}

// ============================================
// FUNCIONES - SCROLL SMOOTH
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// FUNCIONES - API INTEGRATION (EJEMPLO)
// ============================================
/*
// EJEMPLO: Para integrar una API real, puedes usar fetch()

async function obtenerNoticiasDesdeAPI() {
    try {
        const response = await fetch('https://api-deportes.com/noticias');
        const data = await response.json();
        console.log('Noticias desde API:', data);
        // Aquí procesas y muestras los datos
    } catch (error) {
        console.error('Error al obtener noticias:', error);
    }
}

// Llamar cuando necesites
// obtenerNoticiasDesdeAPI();
*/