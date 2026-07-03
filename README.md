## 🏆 Sports News - Página de Deportes

Una página moderna y responsiva de noticias y resultados de deportes con enfoque en **voleibol**, que también incluye información sobre fútbol, básquetbol y tenis.

### ✨ Características

- 📱 **Diseño Responsivo**: Totalmente adaptable a dispositivos móviles, tablets y escritorio
- 🎨 **Interfaz Moderna**: Gradientes, animaciones y efectos visuales atractivos
- 🏐 **Voleibol Prioritario**: Contenido especializado en voleibol con opciones para otros deportes
- 📰 **Noticias Dinámicas**: Filtrado por deporte con carga dinámica
- ⚡ **Equipos Destacados**: Información completa de equipos con estadísticas
- 📊 **Estadísticas**: Métricas detalladas de rendimiento
- 📅 **Calendario de Eventos**: Próximos partidos y torneos ordenados por fecha
- 🏅 **Rankings**: Clasificaciones de equipos por deporte

### 📁 Estructura del Proyecto

```
sports-new-page/
├── index.html          # Archivo principal HTML
├── css/
│   └── styles.css      # Estilos CSS completos (responsivos)
├── js/
│   └── script.js       # Lógica JavaScript e interactividad
└── README.md          # Este archivo
```

### 🚀 Inicio Rápido

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/Fac-tech-cmd/sports-new-page.git
   cd sports-new-page
   ```

2. **Abrir en el navegador**
   - Opción 1: Hacer doble clic en `index.html`
   - Opción 2: Usar un servidor local
   ```bash
   # Con Python 3
   python -m http.server 8000
   
   # Con Node.js
   npx http-server
   ```

3. **Abrir en navegador**
   - Ir a `http://localhost:8000`

### 📖 Secciones

#### 1. **Noticias** 📰
- Últimas noticias de deportes
- Filtrable por deporte
- Incluye fecha y resumen
- Totalmente responsivo

#### 2. **Equipos** ⚡
- Información detallada de equipos
- Estadísticas (victorias, derrotas, porcentaje)
- Títulos ganados
- Ubicación

#### 3. **Estadísticas** 📊
- Métricas de rendimiento
- Barras de progreso visuales
- Datos de máximos anotadores
- Efectividad en competencias

#### 4. **Calendario** 📅
- Próximos eventos y partidos
- Ordenados por fecha
- Hora y estadio
- Diseño de tarjetas atractivo

#### 5. **Rankings** 🏅
- Clasificaciones por deporte
- Diseño con medalleros
- Puntos y posiciones
- Interfaz clara

### 🎨 Características de Diseño

- **Colores Vibrantes**: 
  - Primario: Rojo (#FF6B6B)
  - Secundario: Turquesa (#4ECDC4)
  
- **Tipografía**: Segoe UI, fuentes modernas y legibles

- **Animaciones**:
  - Deslizamiento suave (slide-in)
  - Hover effects en tarjetas
  - Transiciones fluidas

- **Responsive Breakpoints**:
  - Desktop: 1200px+
  - Tablet: 480px - 768px
  - Mobile: < 480px

### 🔧 Personalización

#### Cambiar Colores
Edita las variables en `css/styles.css`:
```css
:root {
    --primary-color: #FF6B6B;      /* Cambiar color primario */
    --secondary-color: #4ECDC4;    /* Cambiar color secundario */
    --dark-color: #2C3E50;         /* Cambiar color oscuro */
    --light-color: #ECF0F1;        /* Cambiar color claro */
}
```

#### Agregar Más Noticias
En `js/script.js`, agrega objetos al array `noticias`:
```javascript
{
    id: 7,
    titulo: "Tu noticia aquí",
    resumen: "Descripción breve",
    deporte: "voleibol",
    fecha: "2024-01-20",
    icono: "🏐"
}
```

#### Agregar Más Deportes
1. Actualiza los datos en `js/script.js`
2. Agrega un botón en `index.html`:
```html
<button class="filter-btn" data-sport="nuevodeporte">🏐 Nuevo Deporte</button>
```

### 🔌 Integración con APIs

El código incluye un ejemplo de cómo integrar APIs reales. Descomenta la función en `js/script.js`:

```javascript
async function obtenerNoticiasDesdeAPI() {
    const response = await fetch('https://tu-api-deportes.com/noticias');
    const data = await response.json();
    // Procesar y mostrar datos
}
```

**APIs Recomendadas para Integrar:**
- [ESPN API](https://www.espn.com/apis/site/feeds/news)
- [TheSportsDB](https://www.thesportsdb.com/api.php)
- [API-Football](https://www.api-football.com/)

### 📱 Responsive Design

El sitio se adapta perfectamente a:
- 📱 Móviles (320px - 480px)
- 📱 Tablets (481px - 768px)
- 🖥️ Desktop (769px+)

Características responsive:
- Menú hamburguesa en móvil
- Grid adaptable
- Botones y texto redimensionados
- Imágenes optimizadas

### 🌐 Navegación

- **Menú Sticky**: Siempre visible en la parte superior
- **Scroll Suave**: Navegación fluida entre secciones
- **Menú Responsivo**: Hamburguesa en dispositivos móviles
- **Enlaces de Anclaje**: Navegación rápida a cada sección

### 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: 
  - Flexbox y Grid
  - Media Queries
  - Animaciones y Transiciones
  - Gradientes
  
- **JavaScript (Vanilla)**:
  - DOM Manipulation
  - Event Listeners
  - Fetch API (para APIs futuras)
  - Array Methods (filter, map, etc.)

### 📝 Notas de Implementación

- ✅ Código completamente responsivo
- ✅ Datos mock listos para API
- ✅ Animaciones suaves
- ✅ SEO friendly
- ✅ Accesibilidad considerada
- ✅ Performance optimizado

### 🚀 Próximas Mejoras

- [ ] Integración con API real de deportes
- [ ] Sistema de comentarios
- [ ] Base de datos (JSON Server o Firebase)
- [ ] Búsqueda avanzada
- [ ] Favoritos y guardados
- [ ] Panel de usuario
- [ ] Notificaciones push
- [ ] Dark mode

### 🤝 Contribuir

Para contribuir:
1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/AmazingFeature`)
3. Commit cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### 📄 Licencia

Este proyecto está bajo la Licencia MIT.

### 👤 Autor

**Fac-tech-cmd** - [GitHub](https://github.com/Fac-tech-cmd)

### 📞 Contacto

Para preguntas o sugerencias, abre un issue en el repositorio.

---

**¡Gracias por usar Sports News!** ⚽🏐🏀🎾

Si te gusta el proyecto, no olvidas darle una ⭐