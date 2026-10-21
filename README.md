# Around the U.S. — Proyecto TripleTen

Aplicación web para compartir lugares mediante tarjetas. Los usuarios pueden crear una cuenta, iniciar y cerrar sesión, consultar y editar su perfil, actualizar su avatar, agregar tarjetas, marcar «me gusta» y eliminar sus propias tarjetas.

## Tecnologías

- React, TypeScript y Vite para el cliente.
- React Router para las rutas públicas y protegidas.
- Express, TypeScript y Mongoose para la API del proyecto.
- MongoDB para guardar usuarios y tarjetas.
- API de autenticación de TripleTen para registro, inicio de sesión y validación temporal de tokens.

El perfil y las tarjetas se consultan en la API propia (`http://localhost:3001`). La autenticación usa temporalmente la API de TripleTen; no se envía su token a la API propia.

## Requisitos

- Node.js y npm.
- MongoDB ejecutándose en `mongodb://localhost:27017/aroundb`.

## Instalación

Desde la raíz del repositorio, instala las dependencias de ambas aplicaciones:

```bash
npm run install:all
```

## Ejecución en desarrollo

Abre dos terminales desde la raíz del repositorio:

```bash
npm run dev:server
```

El servidor se inicia en `http://localhost:3001`.

```bash
npm run dev:client
```

El cliente se inicia en `http://localhost:3000`.

La API propia usa CORS para permitir solicitudes desde el cliente en `http://localhost:3000`.
