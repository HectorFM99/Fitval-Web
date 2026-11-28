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

