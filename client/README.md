# Around — React + Vite + TypeScript

Aplicación web interactiva para explorar y compartir fotografías de lugares. Permite editar el perfil, cambiar el avatar, agregar tarjetas, dar y quitar “me gusta”, eliminar tarjetas propias y visualizar imágenes en tamaño ampliado.

## Tecnologías

- React y React DOM.
- TypeScript.
- Vite para desarrollo y compilación.
- CSS organizado por bloques reutilizables.
- API REST de Around.

## Arquitectura y levantamiento de estado

El estado principal se encuentra levantado en el componente raíz `App` para que los componentes que lo necesitan puedan recibir datos y funciones mediante props:

- `currentUserData` contiene la información del usuario autenticado.
- `cards` contiene la lista de tarjetas.
- `popup` controla la ventana emergente activa.

`App` también concentra las solicitudes a la API y las funciones que modifican esos estados: cargar datos iniciales, actualizar el perfil o avatar, crear tarjetas, cambiar “me gusta” y eliminar tarjetas.

El usuario actual se comparte mediante `CurrentUserContext.Provider`. Los componentes `Main`, `Card` y `EditProfile` consumen este contexto. Gracias a esto, `Card` puede mostrar el botón de eliminar únicamente para las tarjetas cuyo `owner` coincide con el `_id` del usuario actual.

## Componentes principales

- `Header` y `Footer`: estructura común de la página.
- `Main`: muestra el perfil, la lista de tarjetas y coordina los popups.
- `Card`: renderiza cada tarjeta, sus “me gusta” y las acciones disponibles.
- `Popup`: componente reutilizable para las ventanas emergentes.
- `EditProfile`: formulario para actualizar nombre y descripción.
- `EditAvatar`: formulario para actualizar el avatar.
- `NewCard`: formulario para crear una tarjeta.
- `RemoveCard`: confirmación antes de eliminar una tarjeta propia.
- `ImagePopup`: visualización ampliada de una imagen.

Los popups reciben sus formularios como contenido y se abren o cierran mediante el estado `popup` administrado por `App` y `Main`.

## Estructura del proyecto

```text
src/
├── App.tsx
├── main.tsx
├── index.css
├── components/
│   ├── Header/
│   ├── Footer/
│   └── Main/
│       ├── Card/
│       └── Popup/
│           ├── EditAvatar/
│           ├── EditProfile/
│           ├── ImagePopup.tsx
│           ├── NewCard/
│           └── RemoveCard/
├── contexts/
│   └── CurrentUserContext.tsx
├── interfaces/
│   ├── CardData.ts
│   ├── CurrentUserContextType.ts
│   ├── ModalData.ts
│   └── UserData.ts
├── types/
│   └── types.ts
└── utils/
    └── Api.ts
```

## API

La clase `Api` se encuentra en `src/utils/Api.ts` y se exporta como una instancia configurada. Incluye métodos para:

- Obtener la información del usuario.
- Obtener las tarjetas iniciales.
- Editar el perfil.
- Actualizar el avatar.
- Crear y eliminar tarjetas.
- Añadir o quitar “me gusta”.

La información inicial del usuario y las tarjetas se carga una sola vez cuando `App` se monta.


