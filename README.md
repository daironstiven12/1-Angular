# DsMovie 🎬

Aplicación web estilo Netflix creada con **Angular 21** como proyecto de aprendizaje desde cero.

Consume la **API pública de TVMaze** (sin API Key, sin registro, 100% gratuita).

---

## 📋 Índice

1. [¿Qué es DsMovie?](#qué-es-dsmovie)
2. [Tecnologías](#tecnologías)
3. [Cómo ejecutar](#cómo-ejecutar)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [Cómo se creó (paso a paso)](#cómo-se-creó-paso-a-paso)
6. [Explicación de cada archivo](#explicación-de-cada-archivo)
7. [Conceptos de Angular explicados](#conceptos-de-angular-explicados)
8. [Cómo funciona la navegación](#cómo-funciona-la-navegación)
9. [Cómo funciona la API de TVMaze](#cómo-funciona-la-api-de-tvmaze)
10. [Cómo agregar una nueva página](#cómo-agregar-una-nueva-página)
11. [Errores comunes y soluciones](#errores-comunes-y-soluciones)

---

## ¿Qué es DsMovie?

DsMovie es una aplicación web de una sola página (SPA) que permite:

- Ver series destacadas y mejor calificadas
- Buscar series por nombre
- Ver detalle completo de cada serie (sinopsis, rating, géneros, idioma, estado)
- Guardar series favoritas (persisten aunque recargues la página)
- Diseño responsive (funciona en móvil, tablet y escritorio)
- Tema oscuro estilo Netflix

---

## Tecnologías

| Tecnología | Versión | ¿Para qué sirve? |
|------------|---------|------------------|
| **Angular** | 21 | Framework para construir la aplicación |
| **TypeScript** | 5.9 | Lenguaje que añade tipos a JavaScript |
| **RxJS** | 7.8 | Librería para trabajar con datos asíncronos |
| **Angular Router** | 21 | Navegación entre páginas sin recargar |
| **Angular HttpClient** | 21 | Hacer peticiones HTTP a la API |
| **Signals (Angular)** | 16+ | Estado reactivo para favoritos |
| **CSS puro** | — | Estilos sin frameworks externos |
| **LocalStorage** | — | Guardar favoritos en el navegador |

**Nota:** Este proyecto NO usa Bootstrap, ni Material Design, ni ningún framework CSS externo. Todo el diseño es CSS puro para mantener el bundle pequeño (304 kB) y aprender los fundamentos.

---

## Cómo ejecutar

### Requisitos

- Node.js 18+ (descargar de [nodejs.org](https://nodejs.org))
- NPM 10+ (viene con Node.js)
- Angular CLI: `npm install -g @angular/cli`

### Pasos

```bash
# 1. Clonar o descargar el proyecto
cd mi-primer-angular

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
ng serve -o

# 4. Se abre el navegador en http://localhost:4200
```

### Comandos útiles

```bash
ng serve -o           # Iniciar servidor (abre navegador)
ng serve              # Iniciar servidor sin abrir navegador
ng build              # Compilar para producción (genera dist/)
ng build --configuration development  # Compilar en modo desarrollo
ng generate component ruta/nombre     # Generar componente automático
```

---

## Estructura del proyecto

```
mi-primer-angular/
├── src/
│   ├── app/                          ← Código principal de la app
│   │   ├── core/
│   │   │   └── constants/
│   │   │       └── api.constants.ts  ← URLs de la API (TVMaze)
│   │   ├── models/
│   │   │   └── movie.model.ts        ← Clase Movie (datos + getters)
│   │   ├── interfaces/
│   │   │   └── movie-response.interface.ts  ← Tipos para la API
│   │   ├── services/
│   │   │   ├── movie.service.ts      ← Llamadas HTTP a TVMaze
│   │   │   └── favorites.service.ts  ← Favoritos (signal + localStorage)
│   │   ├── components/
│   │   │   ├── navbar/               ← Barra de navegación
│   │   │   └── movie-card/           ← Tarjeta de serie
│   │   ├── pages/
│   │   │   ├── home/                 ← Página principal
│   │   │   ├── detail/               ← Detalle de serie
│   │   │   ├── favorites/            ← Favoritos
│   │   │   └── search/               ← Resultados de búsqueda
│   │   ├── guards/                   ← (para proteger rutas en el futuro)
│   │   ├── shared/                   ← (para pipes/directivas compartidas)
│   │   ├── app.ts                    ← Componente raíz
│   │   ├── app.html                  ← Template del componente raíz
│   │   ├── app.css                   ← Estilos del componente raíz
│   │   ├── app.config.ts             ← Configuración global
│   │   └── app.routes.ts             ← Definición de rutas
│   ├── index.html                    ← Página HTML principal
│   ├── main.ts                       ← Punto de entrada de Angular
│   └── styles.css                    ← Estilos globales
├── angular.json                      ← Configuración de Angular CLI
├── package.json                      ← Dependencias del proyecto
├── tsconfig.json                     ← Configuración de TypeScript
└── README.md                         ← Este archivo
```

---

## Cómo se creó (paso a paso)

### Fase 1: Creación del proyecto

```bash
ng new mi-primer-angular --standalone --style=css
```

Esto creó la estructura base con Angular 21 en modo **standalone** (sin NgModules, la forma moderna).

### Fase 2: Arquitectura de carpetas

Se crearon las carpetas: `core/`, `models/`, `interfaces/`, `services/`, `components/`, `pages/`, `guards/`, `shared/`.

Cada carpeta tiene un propósito específico:

| Carpeta | Propósito |
|---------|-----------|
| `core/` | Configuración que no cambia (URLs de API) |
| `models/` | Clases que representan datos (Movie) |
| `interfaces/` | Tipos TypeScript para respuestas de API |
| `services/` | Lógica de negocio y comunicación con API |
| `components/` | Piezas de UI reutilizables |
| `pages/` | Páginas completas (cada una es una ruta) |
| `guards/` | Protección de rutas (para futura autenticación) |
| `shared/` | Pipes y directivas compartidas |

### Fase 3: Modelo Movie

Se creó la clase `Movie` con:
- **Propiedades**: id, name, summary, image, rating, genres, language, premiered, status
- **Getters**: `posterUrl` (construye URL de imagen), `year` (extrae año), `voteFormatted` (formatea rating)
- **Constructor**: usa `Partial<Movie>` para aceptar datos parciales con valores por defecto

### Fase 4: Servicio MovieService

Se creó con 3 métodos que llaman a la API de TVMaze:

- `getShows()` → `GET /shows` (todas las series)
- `searchShows(query)` → `GET /search/shows?q=...`
- `getShowById(id)` → `GET /shows/:id`

Usa `HttpClient` e `inject()` para la inyección de dependencias.

### Fase 5: Servicio FavoritesService

Usa **Signals** de Angular (novedad desde Angular 16) para manejar el estado de favoritos:

- `signal<Movie[]>([])` crea un estado reactivo
- `asReadonly()` expone solo lectura a los componentes
- `toggle()` agrega o quita según si ya existe
- `save()` persiste en `localStorage`

### Fase 6: Componentes

**NavbarComponent:**
- Logo "DsMovie" con color rojo de marca
- Enlaces a Inicio y Favoritos con `routerLink`
- Buscador con `ngModel` y `ngSubmit`
- Menú hamburguesa para móvil (toggle con variable `menuOpen`)
- Sin dependencias de Bootstrap

**MovieCardComponent:**
- Recibe datos con `@Input() movie`
- Emite eventos con `@Output() toggleFavorite`
- Muestra póster, rating, año, título
- Botón de favorito con animación hover

### Fase 7: Páginas

**HomeComponent:**
- En `ngOnInit()` llama a `getShows()`
- Filtra las series en 4 categorías: mejor calificadas, acción, drama, estrenos recientes
- Muestra hero con la serie #1
- Maneja 3 estados: loading, error, datos

**DetailComponent:**
- Lee `id` de la URL con `ActivatedRoute`
- Llama a `getShowById(id)`
- Muestra backdrop, póster, rating bar, géneros, sinopsis, metadata
- Botón para agregar/quitar favoritos

**FavoritesComponent:**
- Lee la señal `favorites` del servicio
- Si está vacío → muestra estado vacío con mensaje y enlace
- Si tiene datos → muestra grilla de tarjetas

**SearchComponent:**
- Lee `q` de los queryParams de la URL
- Llama a `searchShows(q)`
- Muestra resultados o mensaje de "no encontrado"

### Fase 8: Routing

```typescript
export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'DsMovie - Inicio' },
  { path: 'movie/:id', component: DetailComponent, title: 'DsMovie - Detalle' },
  { path: 'favorites', component: FavoritesComponent, title: 'DsMovie - Favoritos' },
  { path: 'search', component: SearchComponent, title: 'DsMovie - Búsqueda' },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];
```

Cada ruta tiene `title` para actualizar el título de la pestaña del navegador.

### Fase 9: Diseño visual

- Tema oscuro: `#0a0a0a` fondo principal, `#141414` secundario
- Color de marca: `#e50914` (rojo Netflix)
- Tarjetas con hover: translateY(-6px) + sombra
- Hero con backdrop + overlay gradiente
- Sin Bootstrap ni frameworks CSS externos

---

## Explicación de cada archivo

### `src/main.ts`
**¿Qué es?** El punto de entrada de Angular. Aquí arranca la aplicación.

```typescript
bootstrapApplication(App, appConfig)
```

Esto le dice a Angular: "toma el componente App como raíz, usa esta configuración, y ejecútate".

### `src/index.html`
El HTML que se envía al navegador. Tiene `<app-root></app-root>` que es donde Angular inyecta toda la aplicación.

### `src/styles.css`
Estilos globales que afectan a TODA la aplicación:
- Variables CSS (colores en `:root`)
- Reset de estilos del navegador
- Scrollbar personalizado
- Animaciones globales

### `src/app/app.ts`
El **componente raíz** de la aplicación. Es como el "esqueleto" que contiene todo:
- Importa `NavbarComponent` y `RouterOutlet`
- Su template tiene `<app-navbar>` (siempre visible) y `<router-outlet>` (cambia según la ruta)

### `src/app/app.routes.ts`
Aquí se declaran las **rutas** de la aplicación. Cada ruta es una URL que carga un componente diferente.

### `src/app/app.config.ts`
Configuración global. Provee servicios a todo el proyecto:
- `provideRouter(routes)` → activa el enrutador
- `provideHttpClient()` → activa las peticiones HTTP

### `src/app/core/constants/api.constants.ts`
Objeto con las URLs de la API de TVMaze:
```typescript
export const API = {
  BASE_URL: 'https://api.tvmaze.com',
  LANGUAGE: 'es',
} as const;
```

Centralizar aquí evita escribir URLs repetidas y facilita cambiar de API.

### `src/app/models/movie.model.ts`
**Clase Movie** que representa una serie. Tiene:
- **Propiedades**: id, name, summary, image, rating, genres, language, premiered, status
- **Getters**: posterUrl, backdropUrl, year, voteFormatted, summaryPlain
- El getter `summaryPlain` limpia las etiquetas HTML del summary

### `src/app/interfaces/movie-response.interface.ts`
Interfaz `SearchResult` para tipar la respuesta de búsqueda de TVMaze:
```typescript
export interface SearchResult {
  score: number;    // Relevancia de la búsqueda
  show: Movie;      // Los datos de la serie
}
```

### `src/app/services/movie.service.ts`
**Servicio** que centraliza todas las llamadas a la API de TVMaze:
- `getShows()` → todas las series
- `searchShows(query)` → busca por nombre
- `getShowById(id)` → detalle de una serie

Usa `HttpClient` y devuelve `Observable<Movie[]>`.

### `src/app/services/favorites.service.ts`
**Servicio de favoritos** que usa:
- **Signals** para estado reactivo (se actualiza solo en la UI)
- **localStorage** para persistencia (los datos sobreviven al recargar)
- Métodos: `toggle()`, `isFavorite()`, `remove()`

### `src/app/components/navbar/`
**Barra de navegación** con:
- Logo con estilo (Ds en rojo, Movie en blanco)
- Enlaces a Inicio y Favoritos
- Buscador con formulario
- Menú responsive con hamburguesa
- Sin Bootstrap

### `src/app/components/movie-card/`
**Tarjeta de serie** que recibe datos del padre mediante:
- `@Input() movie` → los datos de la serie
- `@Input() isFavorite` → si está en favoritos
- `@Output() toggleFavorite` → avisa al padre cuando se hace clic en ♡

### `src/app/pages/home/`
**Página principal** que:
1. Al iniciar (`ngOnInit`) llama a `getShows()`
2. Mientras carga → spinner animado
3. Si hay error → mensaje de error con botón reintentar
4. Si hay datos → hero con la mejor serie + 4 secciones de series

### `src/app/pages/detail/`
**Página de detalle** que:
1. Lee el `id` de la URL con `ActivatedRoute`
2. Llama a `getShowById(id)`
3. Muestra backdrop, póster, rating, géneros, sinopsis, metadata
4. Botón para agregar/quitar de favoritos

### `src/app/pages/favorites/`
**Página de favoritos** que:
1. Lee la señal `favorites` del servicio
2. Si está vacía → muestra "No tienes series favoritas" con enlace
3. Si tiene datos → muestra las tarjetas

### `src/app/pages/search/`
**Página de búsqueda** que:
1. Lee `q` de los parámetros de la URL (`?q=...`)
2. Llama a `searchShows(q)`
3. Muestra resultados o mensaje "No se encontraron"

---

## Conceptos de Angular explicados

### 1. Standalone Components (Angular 15+)

**Antes:** Había que declarar componentes en un `NgModule`.
**Ahora:** Cada componente es independiente y declara sus propias importaciones.

```typescript
@Component({
  selector: 'app-mi-componente',
  imports: [RouterLink, FormsModule],  // ← Lo que necesita
  templateUrl: './mi-componente.html',
  styleUrl: './mi-componente.css'
})
export class MiComponente { }
```

**Ventaja:** Menos archivos, más claro, más fácil de entender.

### 2. Componentes

Un componente es un pedazo de la pantalla que combina:
- **TypeScript** (lógica) → `archivo.ts`
- **HTML** (estructura) → `archivo.html`
- **CSS** (estilos) → `archivo.css`

**Analogía:** Un componente es como una función de LEGO: haces piezas pequeñas y las combinas para construir algo grande.

### 3. @Input() y @Output()

Son la forma en que los componentes se comunican entre sí:

```
Padre ──── @Input() ────→ Hijo  (datos hacia abajo)
Padre ←─── @Output() ──── Hijo  (eventos hacia arriba)
```

**Ejemplo real en DsMovie:**
- `HomeComponent` (padre) pasa `[movie]` al `MovieCardComponent` (hijo) mediante `@Input()`
- `MovieCardComponent` emite `(toggleFavorite)` hacia arriba cuando haces clic en ♡

### 4. Servicios e Inyección de Dependencias

**Servicio:** Una clase que hace una tarea específica (ej: llamar a una API).

**Inyección de Dependencias:** Angular crea automáticamente los servicios y los entrega a quien los necesita. No haces `new Servicio()`.

```typescript
// Forma moderna (Angular 14+):
private readonly movieService = inject(MovieService);

// Forma clásica (constructor):
constructor(private movieService: MovieService) {}
```

### 5. Signals (Angular 16+)

**Signals** son valores reactivos. Cuando cambian, Angular actualiza automáticamente la UI.

```typescript
const contador = signal(0);     // Crear
contador.set(5);                // Actualizar
const valor = contador();       // Leer (con paréntesis)
```

En DsMovie usamos signals para los favoritos:
```typescript
readonly favorites = this.favoritesSignal.asReadonly();
```

En el template:
```html
@if (favorites().length === 0) { ... }
```

### 6. HttpClient y Observables

**HttpClient** hace peticiones HTTP (GET, POST, etc.).

**Observable** es un "flujo de datos futuro". Cuando haces una petición, no sabes cuándo llegará la respuesta. El Observable te permite reaccionar cuando llegue.

```typescript
this.http.get<Movie[]>(url).subscribe({
  next: (data) => console.log(data),  // Cuando llegan los datos
  error: (err) => console.error(err)   // Si hay error
});
```

### 7. Router y navegación

**RouterLink** → para poner enlaces en el HTML
```html
<a routerLink="/favorites">Favoritos</a>
```

**RouterOutlet** → marca dónde se renderiza la página activa
```html
<router-outlet />
```

**ActivatedRoute** → para leer parámetros de la URL
```typescript
const id = this.route.snapshot.paramMap.get('id');
```

### 8. Ciclo de vida (ngOnInit)

Angular ejecuta métodos especiales automáticamente en el ciclo de vida del componente:

```typescript
ngOnInit() {
  // Se ejecuta UNA SOLA VEZ cuando el componente se crea
  // Aquí cargamos los datos iniciales
}
```

### 9. @for y @if (Control Flow)

Angular 17+ introdujo una nueva sintaxis para bucles y condicionales en templates:

```html
@if (condicion) {
  <p>Se muestra si es verdadero</p>
} @else {
  <p>Se muestra si es falso</p>
}

@for (item of lista; track item.id) {
  <p>{{ item.name }}</p>
}
```

### 10. Pipes

Los pipes transforman datos en el template:

```html
{{ text | slice:0:200 }}     ← Corta texto a 200 caracteres
{{ number | number:'1.0-0' }} ← Formatea número
```

---

## Cómo funciona la navegación

```
[URL]                [Componente]        [Qué muestra]
/                    HomeComponent       Hero + 4 secciones de series
/movie/169           DetailComponent     Detalle de la serie con id=169
/favorites           FavoritesComponent  Series favoritas guardadas
/search?q=breaking   SearchComponent     Resultados de búsqueda
```

**Flujo de navegación:**

1. Usuario hace clic en un enlace con `routerLink="/favorites"`
2. Angular Router detecta el cambio de URL
3. Busca la ruta en `app.routes.ts`
4. Carga el componente correspondiente (`FavoritesComponent`)
5. Renderiza el componente dentro del `<router-outlet>`
6. Actualiza el título de la pestaña (`title: 'DsMovie - Favoritos'`)

**Todo esto sin recargar la página.** Esa es la magia de las SPA (Single Page Applications).

---

## Cómo funciona la API de TVMaze

TVMaze es una API pública y gratuita que NO requiere:

- API Key
- Token
- Registro
- Autenticación

### Endpoints usados

**1. Obtener todas las series**
```
GET https://api.tvmaze.com/shows
```
Devuelve un array con todas las series. Cada serie tiene: id, name, image, summary, rating, genres, language, premiered, status, etc.

**2. Buscar series por nombre**
```
GET https://api.tvmaze.com/search/shows?q=breaking+bad
```
Devuelve un array de objetos con `score` (relevancia) y `show` (datos de la serie).

**3. Obtener detalle por ID**
```
GET https://api.tvmaze.com/shows/169
```
Devuelve el detalle completo de una serie específica.

### Estructura de datos de TVMaze

```typescript
// Serie (simplificado)
{
  id: 169,
  name: "Breaking Bad",
  summary: "<p>Un profesor de química...</p>",
  image: {
    medium: "https://.../2400.jpg",
    original: "https://.../2400.jpg"
  },
  rating: { average: 8.8 },
  genres: ["Drama", "Crime", "Thriller"],
  language: "English",
  premiered: "2008-01-20",
  status: "Ended"
}

// Búsqueda
[
  {
    score: 1.0,
    show: { ... }  // Misma estructura que arriba
  }
]
```

---

## Cómo agregar una nueva página

### Paso 1: Crear el componente

```bash
ng generate component pages/mi-pagina --standalone
```

O crea manualmente la carpeta y los 3 archivos.

### Paso 2: Escribir el componente

```typescript
// pages/mi-pagina/mi-pagina.component.ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-mi-pagina',
  imports: [],
  templateUrl: './mi-pagina.component.html',
  styleUrl: './mi-pagina.component.css'
})
export class MiPaginaComponent { }
```

### Paso 3: Registrar la ruta

```typescript
// app.routes.ts
{ path: 'mi-ruta', component: MiPaginaComponent, title: 'DsMovie - Mi Página' }
```

### Paso 4: Agregar enlace en el navbar

```html
<!-- navbar.component.html -->
<a class="nav-link" routerLink="/mi-ruta" routerLinkActive="active">Mi Página</a>
```

---

## Errores comunes y soluciones

| Error | Causa | Solución |
|-------|-------|----------|
| `NullInjectorError: No provider for HttpClient` | Falta `provideHttpClient()` | Agregarlo en `app.config.ts` |
| `NG8001: 'app-movie-card' is not a known element` | No se importó el componente | Agregarlo en `imports: []` del componente padre |
| `Cannot read properties of undefined (reading 'subscribe')` | El servicio no se inyectó bien | Verificar `providedIn: 'root'` en el servicio |
| `Property 'name' does not exist on type 'Movie'` | El modelo no tiene esa propiedad | Agregarla en `movie.model.ts` |
| Las imágenes no se ven | TVMaze no tiene imagen para esa serie | El getter `posterUrl` ya tiene fallback |
| Los favoritos no persisten | localStorage lleno o deshabilitado | El servicio usa try-catch para evitar errores |
| `ExpressionChangedAfterItHasBeenCheckedError` | Cambiar estado en medio del ciclo de vida | Usar signals en lugar de propiedades mutables |
| La página se ve en blanco | Error en el componente o ruta incorrecta | Revisar la consola del navegador (F12) |

---

## Notas finales

- Este proyecto se creó con fines educativos
- TVMaze es una API pública sin fines de lucro
- Tamaño del bundle: ~304 kB (gracias a no usar frameworks CSS)
- Angular 21 en modo standalone (sin NgModules)

---

*Proyecto creado como parte del aprendizaje de Angular. Documentación viva — sujeta a mejora continua.*
