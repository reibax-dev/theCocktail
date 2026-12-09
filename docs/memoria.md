# TheCocktail — Memoria técnica del proyecto grupal de React

**TheCocktail es un proyecto grupal de React** en el que el equipo desarrolló una aplicación web para buscar cócteles, consultar recetas y guardar favoritos. La aplicación cumple los **cuatro requisitos básicos del proyecto**. Consume una API externa, utiliza los hooks `useState` y `useEffect`, guarda datos en `localStorage` e integra al menos cinco componentes funcionales con responsabilidades distintas.

## Índice

1. [Contexto y objetivos](#1-contexto-y-objetivos)
2. [Tecnologías y arquitectura](#2-tecnologías-y-arquitectura)
3. [Análisis de requisitos](#3-análisis-de-requisitos)
4. [Casos de uso y permisos](#4-casos-de-uso-y-permisos)
5. [Diagrama de clases y modelo de datos](#5-diagrama-de-clases-y-modelo-de-datos)
6. [Integración con la API y navegación web](#6-integración-con-la-api-y-navegación-web)
7. [Flujos principales](#7-flujos-principales)
8. [Plan de desarrollo y verificación](#8-plan-de-desarrollo-y-verificación)

## 1. Contexto y objetivos

El objetivo del equipo fue integrar en una sola aplicación los contenidos del proyecto de React. El catálogo y la vista de favoritos muestran cómo encajan las distintas partes del trabajo. Ambas reutilizan la misma tarjeta de receta y comparten el estado de favoritos desde `App`, de modo que marcar o quitar una receta se refleja en las dos vistas.

Una persona puede llegar al catálogo con el nombre de una receta en mente o explorar las disponibles por su inicial. Cada tarjeta reúne los ingredientes, las cantidades y la preparación. El selector de alcohol acota los resultados de la búsqueda actual. Los favoritos permiten volver a una receta desde el mismo navegador.

### Objetivos didácticos

- Consumir una API externa con `fetch` y distinguir entre carga, resultados, ausencia de coincidencias y errores.
- Modelar el estado de la interfaz con `useState` y controlar las peticiones y sus cancelaciones con `useEffect`.
- Compartir el estado de favoritos entre vistas y reutilizar el componente que presenta las recetas.
- Transformar los datos de la API en un modelo adecuado para la interfaz y aplicar traducciones y conversiones de medida durante la presentación.
- Encapsular la lectura y escritura de preferencias en el hook `useLocalStorage`.

### Alcance

La aplicación incluye un catálogo público, búsqueda por nombre o inicial, filtro por alcohol, fichas desplegables, favoritos y ajuste del tamaño del texto. Las recetas y sus imágenes se obtienen de TheCocktailDB. La edición de recetas, las cuentas y la sincronización de favoritos entre dispositivos quedan fuera del alcance actual.

## 2. Tecnologías y arquitectura

| Pieza | Tecnología y función |
| --- | --- |
| Interfaz | React 19 y JSX para representar el catálogo, las tarjetas y la navegación. |
| Desarrollo y compilación | Vite 8 con el plugin de React. El README recomienda Node.js 22.22.1 como versión de referencia. |
| Consultas | `fetch` para solicitudes HTTP y `AbortController` para cancelar búsquedas del catálogo. |
| Persistencia | API `localStorage` del navegador y serialización en JSON. |
| Presentación | CSS con variables, Grid, consultas de contenedor y reglas para pantallas estrechas y punteros táctiles. |
| Revisión estática | ESLint con reglas para JavaScript y React Hooks. |

### Capas y responsabilidades

`index.html` define el nodo de montaje. `main.jsx` renderiza `App` con `createRoot` dentro de `StrictMode`. La aplicación funciona como una SPA y consulta el servicio externo directamente desde el navegador.

1. **Estado compartido.** `App` controla la vista actual, los favoritos y el tamaño del texto. Entrega datos y funciones a las vistas mediante props.
2. **Vistas y componentes.** `CatalogPage` controla la consulta y el filtro. `FavoritesPanel` recupera las recetas guardadas. Ambas vistas reutilizan `CocktailCard`.
3. **Servicio y modelo.** `services/api.js` construye las consultas, comprueba el estado HTTP y crea instancias de `Cocktail` a partir del JSON.
4. **Persistencia y presentación.** `useLocalStorage` sincroniza cada preferencia con el navegador. Las funciones de `utils/` traducen ingredientes y dan formato a las cantidades antes de mostrarlas.

```mermaid
flowchart LR
    Main["main.jsx"] --> App["App"]
    App --> Navbar["Navbar"]
    App --> Catalog["CatalogPage"]
    App --> Favorites["FavoritesPanel"]
    App --> Hook["useLocalStorage"]
    Hook <--> Storage["localStorage"]
    Catalog --> Search["SearchBar"]
    Catalog --> Grid["CocktailGrid"]
    Grid --> Card["CocktailCard"]
    Favorites --> Favorite["FavoriteCocktail"]
    Favorite --> Card
    Catalog --> API["services/api.js"]
    Favorite --> API
    API <--> External["TheCocktailDB"]
    API --> Model["Cocktail"]
    Card --> Utils["Traducción y formato de medidas"]
```

### Componentes funcionales

| Componente | Responsabilidad |
| --- | --- |
| `App` | Coordina la navegación, los favoritos y el tamaño del texto. |
| `Navbar` | Muestra la marca, el selector de vista y los controles de tamaño del texto. |
| `CatalogPage` | Gestiona consultas, filtros, carga, errores y recuento de recetas. |
| `SearchBar` | Presenta el campo de búsqueda y el selector de iniciales. Notifica los cambios a `CatalogPage`. |
| `CocktailGrid` | Crea una tarjeta por receta e informa cuando el listado queda vacío. |
| `CocktailCard` | Presenta una receta y permite marcarla o desmarcarla como favorita. |
| `FavoritesPanel` | Muestra el listado de favoritos o el mensaje de lista vacía. |
| `FavoriteCocktail` | Recupera un favorito por identificador y gestiona su carga o su error. Es un componente interno de `FavoritesPanel.jsx`. |

### Estructura de carpetas

```text
theCocktail/
├── docs/
│   └── memoria.md
├── public/
│   └── favicon.svg
├── src/
│   ├── classes/
│   │   └── Cocktail.js
│   ├── components/
│   │   ├── CocktailCard.jsx
│   │   ├── CocktailGrid.jsx
│   │   ├── FavoritesPanel.jsx
│   │   ├── Navbar.jsx
│   │   └── SearchBar.jsx
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── pages/
│   │   └── CatalogPage.jsx
│   ├── services/
│   │   └── api.js
│   ├── utils/
│   │   ├── formatMeasure.js
│   │   └── ingredientLabels.js
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── eslint.config.js
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

## 3. Análisis de requisitos

### RB-01. Uso de una API externa

**Cumple.** El catálogo consume TheCocktailDB con `fetch`. Al elegir una inicial o escribir un nombre, `CatalogPage` llama al servicio para cargar recetas. Al entrar en «Favoritos», se consulta el mismo servicio por cada identificador guardado. El servicio adapta las respuestas JSON a instancias de `Cocktail` para que las dos vistas puedan mostrar las recetas con el mismo formato. [Servicio de la API](../src/services/api.js) · [Modelo de receta](../src/classes/Cocktail.js)

### RB-02. Uso de al menos dos hooks de React

**Cumple.** `CatalogPage` usa los dos hooks exigidos en el enunciado, cada uno con una función distinta. [Código de CatalogPage](../src/pages/CatalogPage.jsx)

| Hook | Aplicación en el proyecto |
| --- | --- |
| `useState` | Mantiene el estado interno de la búsqueda, el filtro de alcohol, los resultados y los indicadores de carga y error. |
| `useEffect` | Consulta la API al montar el catálogo o cambiar la búsqueda. Su función de limpieza cancela el temporizador y la petición anterior para evitar que una respuesta atrasada sobrescriba los resultados más recientes. |

El proyecto también incluye el hook personalizado `useLocalStorage`, que reutiliza la misma lógica de persistencia para los favoritos y el tamaño del texto. [Código de useLocalStorage](../src/hooks/useLocalStorage.js)

### RB-03. Uso de localStorage

**Cumple.** Al marcar o quitar un favorito, `App` actualiza la lista de identificadores y `useLocalStorage` escribe el resultado en JSON bajo la clave `favorites`. Al recargar, el hook lee los identificadores guardados y la vista de favoritos vuelve a pedir las recetas. El tamaño del texto se guarda del mismo modo bajo la clave `textSize`. Ambas preferencias se conservan entre sesiones en el mismo navegador y origen mientras sus datos sigan disponibles. [Estado compartido en App](../src/App.jsx) · [Lectura y escritura en useLocalStorage](../src/hooks/useLocalStorage.js)

### RB-04. Mínimo de cinco componentes funcionales

**Cumple.** La carpeta `src/components/` contiene por sí sola los cinco componentes funcionales exportados que acreditan este requisito. Cada uno se ocupa de una parte concreta de la interfaz. [Carpeta de componentes](../src/components/)

| Componente | Responsabilidad |
| --- | --- |
| `Navbar` | Permite cambiar de vista y ajustar el tamaño del texto. |
| `SearchBar` | Recoge el texto de búsqueda y la inicial seleccionada. |
| `CocktailGrid` | Organiza las tarjetas y avisa cuando el resultado está vacío. |
| `CocktailCard` | Presenta una receta y permite marcarla o quitarla de favoritos. |
| `FavoritesPanel` | Organiza las recetas guardadas y avisa si todavía no hay favoritos. |

`App`, `CatalogPage` y el componente interno `FavoriteCocktail` elevan el total a **ocho componentes funcionales**.

### Requisitos funcionales

| ID | Comportamiento |
| --- | --- |
| RF-01 | Abrir el catálogo con las recetas correspondientes a la inicial A. |
| RF-02 | Buscar mientras se escribe o seleccionar una inicial del conjunto A–Z y 0–9. |
| RF-03 | Filtrar los resultados por «Todos», «Con alcohol» o «Sin alcohol». |
| RF-04 | Consultar la imagen si está disponible, los ingredientes, las cantidades, el vaso si está indicado y la preparación. |
| RF-05 | Añadir o quitar favoritos, consultar su lista y conservarla al recargar en el mismo origen. |
| RF-06 | Ajustar el tamaño del texto y recuperar esa preferencia después de recargar. |
| RF-07 | Mostrar estados de carga, error y ausencia de resultados. Si falla un favorito, permitir retirarlo de la lista. |

### Reglas de funcionamiento

- Con la búsqueda vacía se usa la última inicial seleccionada. Un único carácter tras quitar los espacios de los extremos activa la consulta por inicial. Dos o más caracteres activan la consulta por nombre.
- El filtro de alcohol se aplica sobre el conjunto recibido. «Todos» incluye recetas con alcohol opcional. Los dos filtros específicos comparan la categoría exacta tras normalizar mayúsculas y guiones bajos.
- Cada favorito se identifica por el ID de TheCocktailDB. El estado compartido normaliza los IDs a cadenas y elimina duplicados.
- La preparación usa primero las instrucciones en español y, si están vacías, las instrucciones generales de la API. Los ingredientes sin entrada en el diccionario conservan su nombre original.
- El tamaño del texto admite los valores 90, 100, 110, 125, 150, 175 y 200 por ciento. El valor inicial y el de recuperación ante un valor inválido es 100 por ciento.

### Interfaz adaptable y accesibilidad

La cuadrícula utiliza el ancho de su contenedor para pasar a dos, tres o cuatro columnas cuando hay espacio suficiente. Los controles de búsqueda y filtro se apilan en contenedores estrechos. Los estados de carga y recuento usan `role="status"`, el error del catálogo usa `role="alert"` y los botones de inicial y favorito exponen su estado mediante `aria-pressed`. El teclado dispone de un indicador de foco visible. El texto animado que sugiere búsquedas se oculta a lectores de pantalla y se detiene si el navegador indica una preferencia por reducir el movimiento.

## 4. Casos de uso y permisos

El actor principal es la persona que visita la aplicación. Puede usar tanto el catálogo como los favoritos sin iniciar sesión. La lista se asocia al almacenamiento del navegador para el origen de la aplicación, que incluye el protocolo, el nombre de host y el puerto.

| Caso | Acción | Condición y resultado |
| --- | --- | --- |
| CU-01 | Explorar por inicial | Pulsar una inicial limpia el campo de texto y actualiza el listado. |
| CU-02 | Buscar por nombre | Escribir al menos dos caracteres tras recortar espacios consulta el servicio y muestra las coincidencias que devuelve. |
| CU-03 | Filtrar por alcohol | Cambiar el selector vuelve a calcular las tarjetas visibles sobre los resultados cargados. |
| CU-04 | Consultar la preparación | Abrir «Preparación» despliega las instrucciones y el vaso si está informado. |
| CU-05 | Añadir o quitar un favorito | Pulsar el corazón alterna el estado del ID correspondiente y actualiza la lista compartida. |
| CU-06 | Consultar favoritos | Abrir la vista solicita una receta por cada ID guardado. Un fallo individual deja disponibles los demás favoritos. |
| CU-07 | Cambiar el tamaño de texto | Los controles avanzan o retroceden un nivel hasta llegar a los límites configurados. |

### Ejemplo detallado de CU-05

1. La persona encuentra un cóctel en el catálogo y pulsa su corazón.
2. `CocktailCard` pasa el ID a `App` mediante `onToggleFavorite`. `App` lee la lista actual, convierte el ID a cadena y lo añade si todavía no está.
3. `useLocalStorage` escribe la lista en JSON bajo la clave `favorites`. El corazón se actualiza visualmente y mediante `aria-pressed`.
4. Al abrir «Favoritos», la receta se recupera por su ID. Si la persona vuelve a pulsar el corazón desde cualquiera de las vistas, el ID se elimina.
5. Si el almacenamiento está bloqueado, el cambio sigue visible en la sesión actual. La persistencia tras recargar depende de que la escritura se haya podido completar.

## 5. Diagrama de clases y modelo de datos

`Cocktail` es la clase de dominio que adapta la respuesta de TheCocktailDB. El constructor recorre las posiciones del 1 al 15 de los campos de ingredientes y cantidades. Para cada nombre presente crea un registro con su cantidad en la misma posición. Si falta el nombre, omite esa entrada. Si falta la cantidad, guarda una cadena vacía. Así se mantiene la correspondencia cuando la API deja posiciones sin rellenar.

```mermaid
classDiagram
    class Cocktail {
        +id
        +name
        +category
        +alcoholic
        +glass
        +image
        +instructions
        +ingredientDetails
        +ingredients
        +measurements
        +constructor(data)
    }

    class DetalleIngrediente {
        <<objeto>>
        +name
        +measure
    }

    Cocktail "1" *-- "0..15" DetalleIngrediente : contiene
```

`DetalleIngrediente` representa la forma de un objeto en `ingredientDetails`. En JavaScript se construye como un objeto literal.

### Diccionario de datos

| Campo de `Cocktail` | Origen | Uso |
| --- | --- | --- |
| `id` | `idDrink` | Identifica la tarjeta y vincula la receta con favoritos. |
| `name` | `strDrink` | Título de la tarjeta y parte del nombre accesible del botón de favoritos. |
| `category` | `strCategory` | Categoría conservada en el modelo. El filtro visible se basa en `alcoholic`. |
| `alcoholic` | `strAlcoholic` | Determina la etiqueta de alcohol y si la receta coincide con el filtro. |
| `glass` | `strGlass` | Vaso recomendado, visible en la preparación cuando la API lo proporciona. |
| `image` | `strDrinkThumb` | URL de la foto, cargada de forma diferida en la tarjeta. |
| `instructions` | `strInstructionsES` o `strInstructions` | Preparación con preferencia por el español. Si ambas faltan, se muestra un mensaje. |
| `ingredientDetails` | `strIngredient1…15` y `strMeasure1…15` | Lista de objetos `{ name, measure }` utilizada para representar los ingredientes. |
| `ingredients` y `measurements` | Derivados de `ingredientDetails` | Listas paralelas de nombres y cantidades expuestas por la clase. |

### Datos persistentes y estado temporal

| Clave local | Formato JSON | Valor inicial |
| --- | --- | --- |
| `favorites` | Array de identificadores como cadenas, por ejemplo `["11007", "11000"]`. | `[]` |
| `textSize` | Número del conjunto de tamaños permitido, por ejemplo `125`. | `100` |

La lista de favoritos admite datos antiguos en forma de IDs numéricos o de objetos con propiedad `id`. `App` extrae y normaliza los valores válidos al leerlos. La siguiente modificación guarda el formato actual con IDs como cadenas. Los datos de receta se vuelven a consultar al entrar en «Favoritos», por lo que conservar el ID permite recuperar la receta si el servicio está disponible.

La búsqueda, el filtro, la vista activa y los resultados viven en el estado de React. El catálogo permanece montado y se oculta cuando se muestran los favoritos. Esto conserva la búsqueda y el filtro durante la navegación dentro de la aplicación. Al recargar se abre el catálogo con los valores iniciales.

### Traducción y medidas

[`ingredientLabels.js`](../src/utils/ingredientLabels.js) contiene el diccionario de ingredientes y los conjuntos que ayudan a interpretar ciertas medidas. [`formatMeasure.js`](../src/utils/formatMeasure.js) reconoce números, fracciones e intervalos. `formatMeasure` convierte las unidades identificadas a unidades métricas con formato español y hasta un decimal. Algunas unidades culinarias, como «dash» o «teaspoon», se traducen como «toque» o «cucharadita».

| Entrada | Presentación | Regla |
| --- | --- | --- |
| `2 fl oz` | `59,1 mL` | Una onza líquida equivale a unos 29,57 mL. |
| `2 oz` de fresas | `56,7 g` | Para fruta reconocida como medida por peso se usan unos 28,35 g por onza. |
| `2 oz` de un ingrediente desconocido | `2 oz` | Se conserva el dato cuando el código carece de información para decidir entre volumen y peso. |

`formatInstructionMeasures` aplica sustituciones a patrones concretos en el texto de preparación, como onzas y algunas longitudes. La transformación se realiza al mostrar la tarjeta. El modelo conserva la preparación recibida y la lista de cantidades que extrajo del JSON.

## 6. Integración con la API y navegación web

### Consultas a TheCocktailDB

La base configurada en el servicio es `https://www.thecocktaildb.com/api/json/v1/1/`. Las tres operaciones son peticiones GET. El cliente adapta la propiedad `drinks` de la respuesta.

| Método | Ruta relativa | Función | Resultado interno |
| --- | --- | --- | --- |
| GET | `search.php?s=Mojito` | `getCocktailsByName(name, signal)` | Lista de instancias de `Cocktail`. |
| GET | `search.php?f=m` | `getCocktailsByFirstLetter(letter, signal)` | Lista de instancias de `Cocktail`. |
| GET | `lookup.php?i=11007` | `getCocktailById(id)` | Una instancia creada a partir del primer elemento de `drinks`. |

Ejemplo abreviado de la forma de los datos que consume el adaptador:

```json
{
  "drinks": [
    {
      "idDrink": "11007",
      "strDrink": "Margarita",
      "strAlcoholic": "Alcoholic",
      "strIngredient1": "Tequila",
      "strMeasure1": "1 1/2 oz"
    }
  ]
}
```

Las tres funciones comprueban `Response.ok` antes de leer el JSON. Un estado HTTP fallido genera un error con su código. En las búsquedas, un valor `null` en `drinks` se traduce en una lista vacía. La consulta por ID espera que haya una receta en la primera posición. Si el servicio devuelve una lista vacía o `null`, falla la adaptación y `FavoriteCocktail` presenta el aviso asociado al ID.

El servicio concatena directamente el nombre a la URL. Los nombres con caracteres reservados de consulta como `&`, `#` o `+` pueden perder parte del texto o interpretarse de otra forma. Construir los parámetros con `URLSearchParams` permitiría mantener literal la búsqueda.

### Vistas web

| Vista | Activación | Comportamiento al salir |
| --- | --- | --- |
| Catálogo | Vista inicial. Se recupera pulsando la marca o «Catálogo». | Permanece montado y oculto. Conserva los controles y resultados. |
| Favoritos | Se abre pulsando «Favoritos». | Se desmonta. Al volver, solicita las recetas de los identificadores guardados. |

Los botones de `Navbar` cambian el valor de `page` en `App`. Las vistas comparten la misma URL. Recargar restablece la vista a Catálogo, mientras los valores guardados en `localStorage` se recuperan al iniciar.

## 7. Flujos principales

### Buscar y filtrar recetas

1. `CatalogPage` se monta con `{ letter: 'a', query: '' }` y el indicador de carga activo.
2. Al escribir o pulsar una inicial, `changeSearch` actualiza la consulta, activa la carga y limpia el error previo. El efecto se ejecuta con el nuevo estado de búsqueda.
3. Si hay texto, el efecto espera 250 ms antes de consultar. Con dos o más caracteres busca por nombre. Con uno solo busca por la inicial introducida. Cuando el texto queda vacío, la consulta por la inicial seleccionada se programa sin demora añadida.
4. Si cambia la búsqueda o se desmonta el catálogo, la limpieza elimina el temporizador y aborta la petición anterior. La comprobación de `signal.aborted` impide que una respuesta, un error o el cierre de una petición cancelada actualicen el estado.
5. La vista aplica el filtro de alcohol al resultado guardado y muestra el recuento, el mensaje de lista vacía o el error. Cambiar únicamente el filtro reutiliza las recetas cargadas.

```mermaid
sequenceDiagram
    actor U as Persona usuaria
    participant C as CatalogPage
    participant S as Servicio de la API
    participant A as TheCocktailDB

    U->>C: Escribe una búsqueda o elige una inicial
    C->>C: Limpia la consulta anterior y activa la carga
    opt Hay texto
        C->>C: Espera 250 ms
    end
    C->>S: Consulta por nombre o inicial con AbortSignal
    S->>A: GET search.php
    alt Respuesta válida
        A-->>S: JSON con drinks
        S-->>C: Lista de instancias Cocktail
        C-->>U: Tarjetas filtradas o mensaje de lista vacía
    else Error sin cancelación
        S-->>C: Error de red, de lectura o HTTP
        C-->>U: Mensaje de error
    end
```

### Guardar un favorito y volver a consultarlo

1. La tarjeta solicita alternar el favorito pasando el ID. `App` deriva la nueva lista a partir del valor anterior y el hook guarda el resultado.
2. Al abrir «Favoritos», `FavoritesPanel` crea un `FavoriteCocktail` por ID. Cada componente inicia su propia petición y muestra su estado de carga.
3. Si la consulta devuelve la receta, la muestra con el mismo `CocktailCard` del catálogo. Si falla, muestra un mensaje con el ID y un botón para quitarlo.
4. Cuando se desmonta un favorito, su efecto marca la consulta como inactiva para ignorar respuestas tardías. La petición por ID puede terminar en segundo plano porque esa función del servicio carece de señal de cancelación.
5. Tras recargar, `useLocalStorage` lee el JSON guardado, y la vista de favoritos puede recuperar otra vez las recetas correspondientes.

### Ajustar el tamaño del texto

«Aa−» y «Aa+» seleccionan el tamaño anterior o siguiente de la lista configurada. `App` guarda la preferencia en `textSize` y un efecto aplica `--text-size` al elemento raíz. `index.css` usa esa variable para el tamaño base, de modo que cambian las medidas expresadas en `rem`. Los controles indican cuándo se alcanzan sus límites.

## 8. Plan de desarrollo y verificación

### Hitos de implementación

| Fase | Entregable | Referencia en Git |
| --- | --- | --- |
| 1. Base del proyecto | Configuración inicial y estructura de carpetas para React y Vite. | `e0830fe` |
| 2. Integración de datos | Funciones de consulta y clase `Cocktail` para adaptar las recetas. | `27d2ccb`, `b0ead43` |
| 3. Primer catálogo | Tarjetas, cuadrícula, buscador y primera persistencia de favoritos. | `54f9358`, `81abbad` |
| 4. Navegación y favoritos | Búsqueda por inicial, página de catálogo y recuperación de recetas por ID. | `713ec62`, `657ce41`, `931a15a`, `a5a115e` |
| 5. Búsqueda en tiempo real | Actualización del catálogo mientras se escribe. | `c0e264f` |
| 6. Localización | Traducción de ingredientes y presentación de medidas en unidades métricas. | `f2b1fba`, `3019077` |
| 7. Diseño | Rediseño visual de las vistas y sus componentes con el tema «Bar nocturno». | `226322a` |

### Puesta en marcha

Desde la raíz del proyecto:

```bash
npm ci
npm run dev
```

El puerto configurado es `5174`. Abre `http://localhost:5174` o la dirección que imprima Vite. La carga de las recetas depende de la conexión a TheCocktailDB.

| Comando | Resultado |
| --- | --- |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run build` | Genera los archivos de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación ya generada para revisarla. |

### Verificación realizada

`npm run lint` y `npm run build` terminaron correctamente. Con un `fetch` simulado se comprobaron las tres consultas, el paso de la señal en las búsquedas, la conversión de `drinks: null` en lista vacía y la propagación de un error HTTP 503. También se verificaron la selección de instrucciones en español, la asociación de ingredientes y cantidades con posiciones vacías, una traducción de ingredientes y conversiones de volumen y peso.

### Guion de aceptación en navegador

| Comprobación | Acción | Resultado esperado |
| --- | --- | --- |
| Catálogo inicial | Abrir la aplicación. | La inicial A aparece seleccionada. Se muestran recetas si la API responde con datos. |
| Búsqueda | Escribir `M`, completar `Mojito` y seleccionar otra inicial. | Primero se consulta por inicial, después por nombre. Al pulsar una inicial se limpia el texto. |
| Filtro | Alternar «Todos», «Con alcohol» y «Sin alcohol». | Cambian las recetas visibles sin otra consulta debida al selector. |
| Estados de resultados | Buscar un nombre sin coincidencias. Después bloquear la petición y repetir la búsqueda. | Aparecen, respectivamente, el mensaje de lista vacía y el aviso de error. |
| Favoritos | Marcar una receta, abrir «Favoritos», recargar y volver a esa vista. Después quitar la receta. | El favorito se conserva al recargar y desaparece al quitarlo. Si era el último, aparece el mensaje de lista vacía. |
| Tamaño del texto | Aumentar a 110 % y recargar. | Se conserva el tamaño seleccionado. En los extremos se indica que el control correspondiente está deshabilitado. |
| Interfaz adaptable | Navegar con Tab en una ventana estrecha y ensancharla después. | El foco es visible y la cuadrícula se ajusta al ancho disponible. |
