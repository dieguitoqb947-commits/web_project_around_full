# Around Express API

API REST del proyecto 14 de TripleTen, desarrollada con TypeScript, Express, Mongoose y mÃ³dulos ES. Los usuarios y las tarjetas se almacenan en MongoDB.

## Requisitos

- Node.js y npm.
- MongoDB disponible en `mongodb://localhost:27017/aroundb`.

## InstalaciÃ³n y ejecuciÃ³n

```bash
npm install
npm run dev
```

`npm run dev` inicia el servidor en `http://localhost:3001` con recarga automÃ¡tica. Para compilar y ejecutar la versiÃ³n compilada:

```bash
npm run build
npm start
```

Otros comandos disponibles:

```bash
npm run lint
```

## AutorizaciÃ³n temporal

La aplicaciÃ³n agrega un usuario fijo a cada solicitud mediante un middleware temporal. Su ID es `6abedb61a4f9630e941205ae`. No hay autenticaciÃ³n implementada; las operaciones que requieren al usuario actual usan ese ID.

## Rutas

### Usuarios

| MÃ©todo | Ruta | DescripciÃ³n |
| --- | --- | --- |
| `GET` | `/users` | Devuelve todos los usuarios. |
| `GET` | `/users/me` | Devuelve el usuario actual. |
| `GET` | `/users/:id` | Busca un usuario por su ID. |
| `POST` | `/users` | Crea un usuario con `name`, `about` y `avatar`. |
| `PATCH` | `/users/me` | Actualiza `name` y `about` del usuario actual. |
| `PATCH` | `/users/me/avatar` | Actualiza el `avatar` del usuario actual. |

### Tarjetas

| MÃ©todo | Ruta | DescripciÃ³n |
| --- | --- | --- |
| `GET` | `/cards` | Devuelve todas las tarjetas e incluye `isLiked` para cada una. |
| `POST` | `/cards` | Crea una tarjeta con `name` y `link`; el servidor asigna `owner`. |
| `DELETE` | `/cards/:id` | Elimina una tarjeta por su ID. |
| `PUT` | `/cards/:id/likes` | Da Â«me gustaÂ» a una tarjeta. |
| `DELETE` | `/cards/:id/likes` | Quita el Â«me gustaÂ» de una tarjeta. |

Las respuestas de las operaciones de like y unlike incluyen el campo `isLiked`. En la implementaciÃ³n actual, las respuestas de creaciÃ³n y eliminaciÃ³n de tarjetas no lo incluyen.

## ValidaciÃ³n y errores

Los usuarios requieren `name` y `about` de 2 a 30 caracteres, y un `avatar` con formato de URL. Las tarjetas requieren un `name` de 2 a 30 caracteres, un `link` con formato de URL, un `owner` y una lista `likes` que empieza vacÃ­a.

Los errores de validaciÃ³n y los IDs con formato invÃ¡lido responden con estado `400`. Si el usuario o la tarjeta no existen, la respuesta es `404`. Los errores del servidor responden con estado `500` y el mensaje `Ha ocurrido un error en el servidor`. Los errores de rutas existentes usan este formato:

```json
{
  "message": "DescripciÃ³n del error"
}
```

Las rutas no definidas actualmente usan la respuesta 404 predeterminada de Express.

## TecnologÃ­as

- Node.js y TypeScript
- Express
- MongoDB y Mongoose
- TSX para desarrollo con recarga automÃ¡tica
- ESLint

