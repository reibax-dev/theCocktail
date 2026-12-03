# TheCocktail

TheCocktail es un proyecto grupal de React para buscar cócteles y consultar sus recetas. Los datos y las imágenes proceden de [TheCocktailDB](https://www.thecocktaildb.com/api.php).

## Qué puedes hacer

- Buscar cócteles por nombre o por la primera letra.
- Consultar el vaso recomendado, los ingredientes con sus cantidades y las instrucciones de preparación.
- Añadir y quitar favoritos desde las tarjetas. Los favoritos se conservan al recargar la página en el mismo navegador.
- Consultar el catálogo desde móvil u ordenador. La cuadrícula se adapta al ancho de la pantalla.

## Cómo arrancar el proyecto

Recomendamos usar **Node.js 22.22.1**, la versión de referencia del equipo. Desde la carpeta del proyecto, ejecuta:

```bash
npm ci
npm run dev
```

Abre [http://localhost:5174](http://localhost:5174) o la dirección que indique Vite en la terminal. La aplicación necesita conexión a internet para cargar las recetas.

## Cómo está hecho

- **API.** `src/services/api.js` consulta TheCocktailDB. `src/classes/Cocktail.js` adapta las respuestas para mostrar las recetas en las tarjetas.
- **Hooks.** `useState` gestiona el texto del buscador, los resultados y los estados de carga y error. `useEffect` carga los cócteles al iniciar la aplicación.
- **Persistencia.** El hook `useLocalStorage` lee y guarda los identificadores de los favoritos en el navegador.
- **Componentes.** `App` reúne la vista actual, `SearchBar` contiene la búsqueda, `CocktailGrid` organiza los resultados y `CocktailCard` muestra cada receta. `Navbar` está preparado para la navegación entre pantallas.

## Comandos

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Arrancar el servidor de desarrollo. |
| `npm run lint` | Revisar el código con ESLint. |
| `npm run build` | Generar la compilación de producción en `dist/`. |

## Pendiente

- Separar la pantalla de Catálogo y conectar el menú.
- Añadir la pantalla de Favoritos para ver todos los cócteles guardados en un solo sitio.
- Incorporar el filtro por tipo de bebida: con alcohol o sin alcohol.