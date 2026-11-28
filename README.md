# FitVal Web

Aplicación React para la gestión de planes y clases del gimnasio FitVal.
Construida con React 19, TypeScript, Redux Toolkit (RTK Query), React Router y Vite.

---

## Enlace a Netlify: 

[https://fitval-hector.netlify.app/classes](https://fitval-hector.netlify.app/classes)

## Arrancar el proyecto

```bash
npm install
```

En **dos terminales**:

```bash
# Terminal 1 — API simulada (json-server)
npm run api

# Terminal 2 — web de desarrollo
npm run dev
```

Abre `http://localhost:5173`.

---

## Usuarios de prueba (con json-server)


| Correo            | Contraseña  | Rol    |
| ----------------- | ----------- | ------ |
| `staff@fitval.es` | `staff1234` | staff  |
| `lucia@gym.com`   | `lucia1234` | member |


---

## Páginas

### Planes (`/`)

Los 4 planes del gimnasio ordenados de precio menor a mayor.



### Horario de clases (`/classes`)

Listado de clases con buscador. El filtro se guarda en la URL (`?activity=yoga`).



### Horario filtrado

Búsqueda por actividad en tiempo real con caché de RTK Query.



### Detalle de una clase (`/classes/:id`)

Información completa de una clase. Plazas en naranja si quedan 3 o menos.



### Iniciar sesión (`/login`)



### Crear cuenta (`/register`)

Validación con Zod antes de llamar a la API.



### Panel del personal (`/staff`) — solo staff

Tabla de clases con borrado y formulario de creación.



---

## Scripts


| Comando          | Descripción                           |
| ---------------- | ------------------------------------- |
| `npm run dev`    | Arranca la web en modo desarrollo     |
| `npm run api`    | Arranca json-server en el puerto 3001 |
| `npm run build`  | Compila para producción               |
| `npm run lint`   | Revisa el código con oxlint           |
| `npx vitest run` | Pasa los tests una vez                |


---

## Estructura del proyecto

```
src/
  app/           # Store, RTK Query, router, tipos, utilidades
  components/    # Componentes compartidos (Layout, Loading…)
  features/      # Funcionalidades por dominio
    plans/       # Página de planes
    classes/     # Horario, detalle, SpotsBadge
    auth/        # Login, registro, sesión en Redux
    staff/       # Panel del personal
  test/          # Configuración de Vitest
```