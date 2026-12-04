# TheCocktail

TheCocktail es un proyecto grupal de React para buscar cócteles, consultar sus recetas y guardar favoritos. Las recetas y las imágenes proceden de [TheCocktailDB](https://www.thecocktaildb.com/api.php).

## Cómo arrancar el proyecto

Recomendamos usar **Node.js 22.22.1**, la versión de referencia del equipo. Desde la carpeta del proyecto, ejecuta:

```bash
npm ci
npm run dev
```

Abre [http://localhost:5174](http://localhost:5174) o la dirección que indique Vite en la terminal. Necesitas conexión a internet para cargar las recetas.

## Cómo usar la aplicación

1. En **Catálogo**, escribe un nombre para ver los resultados mientras tecleas o elige una letra inicial.
2. Usa el filtro **Todos / Con alcohol / Sin alcohol** para filtrar los resultados.
3. En cada tarjeta puedes consultar el vaso recomendado, los ingredientes y la preparación. Los ingredientes y las instrucciones se muestran en español cuando hay traducción. Las cantidades reconocidas se muestran en mililitros si son de volumen o en gramos si son de peso.
4. Pulsa **Añadir a favoritos** en una tarjeta. Abre la pestaña **Favoritos** para consultar los cócteles guardados o quitarlos. Los favoritos se conservan al recargar la página en el mismo navegador.

La cuadrícula de tarjetas se adapta a pantallas de móvil y ordenador.

## Cómo está hecho

- **API.** `src/services/api.js` consulta TheCocktailDB. `src/classes/Cocktail.js` adapta las respuestas para mostrar las recetas.
- **Hooks.** `useState` gestiona la pestaña activa, la búsqueda, los filtros y los estados de carga y error. `useEffect` carga los cócteles cuando se abre el catálogo o cambia la búsqueda.
- **Persistencia.** El hook `useLocalStorage` lee y guarda los identificadores de los favoritos en el navegador.
- **Componentes.** `App` conecta las dos vistas mediante `Navbar`. `CatalogPage` usa `SearchBar` y `CocktailGrid` para mostrar los resultados. `CatalogPage` y `FavoritesPanel` reutilizan `CocktailCard` para presentar las recetas.

## Comandos

| Comando | Para qué sirve |
| --- | --- |
| `npm run dev` | Arrancar el servidor de desarrollo. |
| `npm run lint` | Revisar el código con ESLint. |
| `npm run build` | Generar la compilación de producción en `dist/`. |
