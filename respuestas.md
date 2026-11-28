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

