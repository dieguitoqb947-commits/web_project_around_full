# Around the U.S. — Proyecto Full Stack TripleTen

Aplicación web full stack para compartir lugares mediante tarjetas. Los usuarios pueden crear una cuenta, iniciar y cerrar sesión, consultar y editar su perfil, actualizar su avatar, agregar tarjetas, marcar «me gusta» y eliminar sus propias tarjetas.

## Arquitectura

Este proyecto es una aplicación full stack completa con:

- **Frontend**: Aplicación React con TypeScript
- **Backend**: API REST con Express y TypeScript
- **Base de datos**: MongoDB para persistencia de datos
- **Autenticación**: Sistema de autenticación propio con JWT (JSON Web Tokens)

El cliente y el servidor se comunican mediante API REST, con CORS configurado para permitir solicitudes entre orígenes.

## Tecnologías

### Frontend
- React con TypeScript
- Vite como bundler
- React Router para navegación y rutas protegidas
- Gestión de estado con hooks de React

### Backend
- Express con TypeScript
- Mongoose para modelado de datos MongoDB
- jsonwebtoken para autenticación
- bcryptjs para hashing de contraseñas
- express-rate-limit para limitación de solicitudes
- cors para gestión de políticas CORS

## Despliegues

- **Cliente**: https://webprojectaroundfull-client.vercel.app
- **Servidor**: https://web-project-around-full-server-lvart.vercel.app

## Requisitos

- Node.js (v18 o superior) y npm
- MongoDB ejecutándose localmente o MongoDB Atlas para producción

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
