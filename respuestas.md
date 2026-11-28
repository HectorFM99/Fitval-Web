# Respuestas a las preguntas de la entrega

## Pregunta 1
**¿Qué ves? Borra mentalmente el `_redirects`: ¿qué verías y por qué?**
Se ve la aplicación cargada correctamente (la SPA de React) porque Netlify redirige cualquier ruta a `/index.html` devolviendo un código 200, permitiendo que el enrutador del cliente (React Router) tome el control de la URL. Si quitásemos mentalmente el archivo `_redirects`, Netlify buscaría un archivo físico llamado `/lo-que-sea` o `/lo-que-sea/index.html` en el servidor, y al no existir devolvería un error 404 (Not Found).

## Pregunta 2
**¿Qué pasaría si no devolvieras la limpieza y el usuario cambiara de página antes de los 5 segundos?**
El temporizador (`setTimeout`) seguiría activo en memoria en segundo plano y, tras cumplirse los 5 segundos, intentaría actualizar el estado del componente ya desmontado llamando a `setSlow(true)`, provocando posibles fugas de memoria o advertencias de React.

## Pregunta 3
**¿Qué pasa con el texto del buscador al recargar y al ir atrás? ¿Pasaría lo mismo si `activity` fuera un `useState`?**
Como el texto se guarda en la URL (`?activity=yoga`) y no en un `useState`, al recargar la página el buscador mantiene el valor escrito, y al pulsar "Atrás" el navegador recupera las búsquedas anteriores una a una. Si `activity` fuera un `useState`, al recargar se perdería (el estado vuelve a su valor inicial) y el botón "Atrás" del navegador no tendría ningún efecto sobre el buscador, porque el estado interno de React no forma parte del historial de navegación.

## Pregunta 4
**¿Cuántas peticiones salen la segunda vez? ¿Por qué?**
La primera vez que se escribe "spin" letra a letra salen varias peticiones (una por cada combinación de texto: "s", "sp", "spi", "spin"). La segunda vez que se repite exactamente "spin", RTK Query no vuelve a pedir esos mismos datos a la API porque ya los tiene guardados en caché (misma clave de consulta) y los sirve directamente desde ahí, sin generar petición de red.

## Pregunta 5
**¿Sigues dentro después de recargar? ¿Qué hay guardado en `localStorage`? ¿Por qué ese token no le serviría a una API de verdad?**
Sí, se sigue dentro: el `store` lee el token de `localStorage` en su `preloadedState`, así que al recargar la sesión se recupera. En `localStorage` solo hay una clave `token` con el valor `token-fake-2`; ni el correo ni el rol se guardan, porque se piden a la API con `getMe`. Ese token no le serviría a una API de verdad porque no está firmado: es un texto inventado por el propio navegador que cualquiera puede escribir a mano (cambiando el `2` por un `1` se haría pasar por el staff). Una API real usa un JWT firmado con un secreto que solo conoce el servidor, de modo que puede comprobar que el token lo emitió él y que nadie lo ha manipulado.

## Pregunta 6
**¿Se ha borrado el Crossfit? ¿`ProtectedRoute` basta para que un socio no pueda borrar clases? ¿Quién tiene que protegerlas de verdad?**
Sí, se ha borrado. `ProtectedRoute` **no basta**: solo protege la interfaz visual, pero cualquiera puede ejecutar `curl -X DELETE http://localhost:3001/classes/7` directamente contra la API, sin pasar por el navegador. La protección real la tiene que poner la **API**, comprobando en el servidor que el token es válido y que el usuario tiene rol `staff` antes de ejecutar cualquier operación de escritura.

## Pregunta 7
**¿Quién hace que la tabla (y el horario de `/classes`) muestre la clase nueva? Explícalo con `providesTags` e `invalidatesTags`.**
`createClass` (y `deleteClass`) tienen `invalidatesTags: ["Class"]`: cuando terminan con éxito, marcan como "vieja" toda la caché etiquetada con `"Class"`. Los endpoints `getClasses` y `getClass` tienen `providesTags: ["Class"]`: al estar marcados como viejos, RTK Query los vuelve a pedir automáticamente a la API. Por eso la tabla y el horario se actualizan solos, sin que el código tenga que llamar a nada explícitamente.

## Pregunta 8
**En tu `main.ts` de la API, comenta la línea de `enableCors`, recarga la web y mira la consola y la pestaña Red. Copia la línea importante del error. ¿La API ha recibido la petición y ha respondido? ¿Quién la bloquea? ¿Por qué con Postman sí funciona? (Después, descomenta la línea.)**
- **Línea de error en consola:** `Access to fetch at 'https://api-fitval.onrender.com/api/v1/plans' from origin 'http://localhost:5173' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`
- **¿La API ha recibido la petición y ha respondido?** Sí, en peticiones simples la API recibe la petición y devuelve la respuesta HTTP (código 200 con el JSON), o en peticiones complejas responde al `OPTIONS` preflight.
- **¿Quién la bloquea?** La bloquea exclusivamente el **navegador** del cliente, porque la política del mismo origen (SOP - Same-Origin Policy) exige que la respuesta traiga la cabecera `Access-Control-Allow-Origin` autorizando el origen desde el que se llama. Al no venir, el navegador rechaza la promesa y no deja que el código JavaScript lea los datos.
- **¿Por qué con Postman sí funciona?** Porque Postman, curl y herramientas de backend no son navegadores: no ejecutan páginas web dentro de un contexto de seguridad de origen cruzado ni aplican la política del Same-Origin Policy, ignorando por completo CORS.

## Pregunta 9
**Con el login nuevo, copia tu token de `localStorage` en jwt.io. ¿Qué datos lleva dentro? ¿Lleva tu rol? ¿Para qué hace falta entonces `GET /auth/me`?**
- **Datos que lleva dentro:** Lleva el encabezado (`alg: "HS256"`, `typ: "JWT"`) y el payload con el identificador del usuario en `sub` (por ejemplo, `{"sub": 2, "iat": 1795864555, "exp": 1796469355}`).
- **¿Lleva tu rol?** No, el token emitido por la API solo incluye `sub` (el ID numérico del usuario), la fecha de emisión (`iat`) y la de expiración (`exp`). No incluye ni el rol ni el correo electrónico.
- **¿Para qué hace falta entonces `GET /auth/me`?** Hace falta para que el cliente frontend consulte a la base de datos de forma segura quién es el usuario autenticado (su `email` y su `role`), permitiendo que la interfaz sepa si debe mostrar los accesos de socio (`member`) o del personal (`staff`), y validar la entrada a rutas protegidas. Además, si el rol del usuario cambia en la base de datos mientras el token sigue vigente, `GET /auth/me` reflejará el cambio de inmediato en la sesión.

## Diario de errores

| Qué vi (síntoma y código) | Causa | Cómo lo arreglé (fichero) | Qué le pregunté a la IA |
|---|---|---|---|
| Buscar "yoga" devolvía todas las clases sin filtrar | La API de NestJS espera el parámetro `?activity=`, mientras que json-server usaba `?activity:contains=` | Modifiqué la query del endpoint `getClasses` en `src/app/api.ts` para usar `?activity=` | "¿Por qué al filtrar por actividad la API de NestJS devuelve todas las clases?" / Respuesta directa y correcta a la primera |
| Error 404 al intentar iniciar sesión con `POST /users` | json-server simulaba el login leyendo de `/users`, pero la API real implementa autenticación JWT en `POST /auth/login` | Reescribí `src/features/auth/authService.ts` para hacer la petición a `/auth/login` enviando `email` y `password`, extrayendo `accessToken` | "¿Cómo conectar el servicio de autenticación con el endpoint POST /auth/login de NestJS?" / Buena a la primera |
| Error al cargar el usuario actual con `getMe` | json-server obtenía el usuario con `/users/:id` parseando un token falso; la API real usa `GET /auth/me` con cabecera `Bearer` | Actualicé el endpoint `getMe` en `src/app/api.ts` para consultar `/auth/me` aprovechando la cabecera inyectada en `prepareHeaders` | "¿Por qué getMe falla con el token JWT real?" / Buena, indicó simplificar la query a `/auth/me` |
| Error 400 `property trainerName should not exist` al crear clase | `CreateClassDto` en NestJS tiene validación estricta (`forbidNonWhitelisted: true`) y solo acepta `activity`, `room`, `startsAt`, `spots` y `trainerId` | Eliminé `trainerName` del body enviado en `src/features/staff/CreateClassForm.tsx` y actualicé `NewGymClass` en `src/app/types.ts` | "¿Por qué la API rechaza la creación de clase con 400 si antes funcionaba en json-server?" / Explicó whitelist y DTO |
| Desajuste de tipos (`id` era `string`, la API devuelve `number`) | json-server almacena identificadores en formato string, pero PostgreSQL usa enteros secuenciales (`number`) | Actualicé las interfaces `Plan`, `GymClass` y `User` en `src/app/types.ts`, y el parámetro de `deleteClass` en `src/app/api.ts` | "¿Cómo tipar los IDs numéricos de PostgreSQL en el frontend sin romper la build de TypeScript?" / Buena |

