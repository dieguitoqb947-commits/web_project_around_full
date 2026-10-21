# Around Express API

API REST del proyecto 14 de TripleTen, desarrollada con TypeScript, Express, Mongoose y módulos ES. Los usuarios y las tarjetas se almacenan en MongoDB.

## Requisitos

- Node.js y npm.
- MongoDB disponible en `mongodb://localhost:27017/aroundb`.

## Instalación y ejecución

```bash
npm install
npm run dev
```

`npm run dev` inicia el servidor en `http://localhost:3000` con recarga automática. Para compilar y ejecutar la versión compilada:

```bash
npm run build
npm start
```

Otros comandos disponibles:

```bash
npm run lint
```

## Autorización temporal

La aplicación agrega un usuario fijo a cada solicitud mediante un middleware temporal. Su ID es `6abedb61a4f9630e941205ae`. No hay autenticación implementada; las operaciones que requieren al usuario actual usan ese ID.

## Rutas

### Usuarios

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/users` | Devuelve todos los usuarios. |
| `GET` | `/users/me` | Devuelve el usuario actual. |
| `GET` | `/users/:id` | Busca un usuario por su ID. |
| `POST` | `/users` | Crea un usuario con `name`, `about` y `avatar`. |
| `PATCH` | `/users/me` | Actualiza `name` y `about` del usuario actual. |
| `PATCH` | `/users/me/avatar` | Actualiza el `avatar` del usuario actual. |

### Tarjetas

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/cards` | Devuelve todas las tarjetas e incluye `isLiked` para cada una. |
| `POST` | `/cards` | Crea una tarjeta con `name` y `link`; el servidor asigna `owner`. |
| `DELETE` | `/cards/:id` | Elimina una tarjeta por su ID. |
| `PUT` | `/cards/:id/likes` | Da «me gusta» a una tarjeta. |
| `DELETE` | `/cards/:id/likes` | Quita el «me gusta» de una tarjeta. |

Las respuestas de las operaciones de like y unlike incluyen el campo `isLiked`. En la implementación actual, las respuestas de creación y eliminación de tarjetas no lo incluyen.

## Validación y errores

Los usuarios requieren `name` y `about` de 2 a 30 caracteres, y un `avatar` con formato de URL. Las tarjetas requieren un `name` de 2 a 30 caracteres, un `link` con formato de URL, un `owner` y una lista `likes` que empieza vacía.

Los errores de validación y los IDs con formato inválido responden con estado `400`. Si el usuario o la tarjeta no existen, la respuesta es `404`. Los errores del servidor responden con estado `500` y el mensaje `Ha ocurrido un error en el servidor`. Los errores de rutas existentes usan este formato:

```json
{
  "message": "Descripción del error"
}
```

Las rutas no definidas actualmente usan la respuesta 404 predeterminada de Express.

## Tecnologías

- Node.js y TypeScript
- Express
- MongoDB y Mongoose
- TSX para desarrollo con recarga automática
- ESLint

