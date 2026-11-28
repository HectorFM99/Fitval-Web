# Respuestas a las preguntas de la entrega

## Pregunta 1
**¿Qué ves? Borra mentalmente el `_redirects`: ¿qué verías y por qué?**
Se ve la aplicación cargada correctamente (la SPA de React) porque Netlify redirige cualquier ruta a `/index.html` devolviendo un código 200, permitiendo que el enrutador del cliente (React Router) tome el control de la URL. Si quitásemos mentalmente el archivo `_redirects`, Netlify buscaría un archivo físico llamado `/lo-que-sea` o `/lo-que-sea/index.html` en el servidor, y al no existir devolvería un error 404 (Not Found).

## Pregunta 2
**¿Qué pasaría si no devolvieras la limpieza y el usuario cambiara de página antes de los 5 segundos?**
El temporizador (`setTimeout`) seguiría activo en memoria en segundo plano y, tras cumplirse los 5 segundos, intentaría actualizar el estado del componente ya desmontado llamando a `setSlow(true)`, provocando posibles fugas de memoria o advertencias de React.

