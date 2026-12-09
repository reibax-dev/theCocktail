# TheCocktail

**TheCocktail es un proyecto grupal de React** para buscar cócteles, consultar sus recetas y guardar favoritos. El equipo desarrolló una aplicación que cumple los cuatro requisitos básicos del proyecto. Las recetas y las imágenes proceden de TheCocktailDB. [Documentación de la API](https://www.thecocktaildb.com/api.php)

## Cómo arrancar el proyecto

Recomendamos usar **Node.js 22.22.1**, la versión de referencia del equipo. Desde la carpeta del proyecto, ejecuta:

```bash
npm ci
npm run dev
```

Abre [http://localhost:5174](http://localhost:5174) o la dirección que indique Vite en la terminal. Necesitas conexión a internet para cargar las recetas.

## Cómo usar la aplicación

1. En **Catálogo**, escribe el nombre de un cóctel para buscar mientras tecleas o selecciona una inicial.
2. Usa el selector de alcohol para ver **Todos**, **Con alcohol** o **Sin alcohol**.
3. Consulta los ingredientes y abre **Preparación** para ver las instrucciones y el vaso recomendado cuando esté indicado. Los ingredientes y las instrucciones se muestran en español cuando hay traducción. Las medidas reconocidas se convierten a unidades métricas como mililitros o gramos.
4. Pulsa el corazón de una tarjeta para guardar o quitar una receta. Abre **Favoritos** para ver las recetas guardadas.
5. Usa **Aa−** y **Aa+** para ajustar el tamaño del texto. Tanto ese ajuste como los favoritos se conservan al recargar en el mismo navegador y origen.

La cuadrícula de tarjetas se adapta a pantallas de móvil y ordenador.

## Requisitos básicos del proyecto

| Requisito | Cómo se cumple |
| --- | --- |
| **1. Consumir una API** | El servicio usa `fetch` para consultar TheCocktailDB por nombre, inicial o identificador. [Servicio de la API](src/services/api.js) |
| **2. Usar al menos dos hooks de React** | `useState` mantiene la búsqueda, el filtro y el estado de los resultados. `useEffect` consulta la API cuando cambia la búsqueda y cancela las peticiones anteriores. [Página de catálogo](src/pages/CatalogPage.jsx) |
| **3. Usar `localStorage`** | El hook personalizado `useLocalStorage` lee y guarda los identificadores de los favoritos y el tamaño del texto. [Estado en App](src/App.jsx) · [Hook de persistencia](src/hooks/useLocalStorage.js) |
| **4. Crear al menos cinco componentes funcionales** | `Navbar` gestiona la navegación, `SearchBar` recoge la búsqueda, `CocktailGrid` organiza los resultados, `CocktailCard` presenta la receta y `FavoritesPanel` muestra los favoritos. Son cinco componentes con responsabilidades distintas, además de los otros tres de la aplicación. [Carpeta de componentes](src/components/) |

## Comandos

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Arrancar el servidor de desarrollo. |
| `npm run lint` | Revisar el código con ESLint. |
| `npm run build` | Generar la compilación de producción en `dist/`. |
| `npm run preview` | Servir localmente la compilación de producción después de generarla. |

## Memoria técnica

La memoria amplía el análisis de los requisitos y documenta la arquitectura, el modelo de datos, la integración con la API y los flujos principales. [Leer la memoria técnica](docs/memoria.md)
