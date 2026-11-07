Proyecto 16. Lista de
comprobación
Esta lista de comprobación continúa la del sprint 15: para este proyecto también
tienen que cumplirse todos los puntos de aquella.
Criterios para denegar la revisión del proyecto
Ocurren errores al instalar o al ejecutar el proyecto.
Parte de la funcionalidad no se ha implementado: por ejemplo, es imposible
registrar un usuario, o el proyecto no está desplegado.
Hay preguntas dirigidas a los revisores del proyecto.
Los errores críticos hallados en una revisión (o revisiones) anterior(es) no se
han corregido.
Requisitos del proyecto
General
El archivo README.md contiene lo siguiente:
1. El nombre del proyecto
2. Una descripción del proyecto y su funcionalidad
3. Una descripción de las tecnologías y técnicas utilizadas
4. Las direcciones de los dos despliegues: el front end y la API
5. Imágenes, GIF o capturas de pantalla que detallen las funciones del proyecto
(muy recomendable)
6. Un video de demostración de tu proyecto (altamente recomendado)
El proyecto cumple con los siguientes requisitos del estilo de
código
Proyecto 16. Lista de comprobación 1
El formato del código es coherente y está indentado siguiendo el mejor
método para anidar elementos.
Los nombres de las variables describen claramente lo que tienen almacenado
en su interior. Si el proyecto tiene varias variables con datos similares, esas
variables tienen nombres únicos, pero descriptivos.
Las colecciones y los arreglos se nombran en plural.
No hay errores de lint y el proyecto compila sin errores de TypeScript.
No queda código comentado ni archivos sin usar de los sprints anteriores.
Códigos de estado de error
Si algo sale mal con alguna de las peticiones, el servidor responde con el estado
correspondiente:
400: faltan email o password en el registro o en el inicio de sesión; la
contraseña tiene menos de 8 caracteres; los datos enviados no pasan la
validación del esquema al crear una tarjeta o al actualizar el perfil o el avatar.
401: la petición llega sin token, con un token mal formado, inválido o expirado;
o el correo y la contraseña del inicio de sesión no son correctos.
403: se intenta borrar o cambiar los "me gusta" de una tarjeta ajena.
409: al registrarse, se especificó un correo electrónico que ya existe en el
servidor.
429: se superó el límite de peticiones de /signin o de /signup .
500: error por defecto, acompañado por el mensaje "Ha ocurrido un error en
el servidor".
Además:
El manejo de errores está centralizado en una única función de middleware.
La respuesta de error contiene solo el campo message , y el mensaje coincide
con su tipo.
Un error 500 no devuelve el mensaje original ni la traza de la pila: el detalle
queda en los registros del servidor, no en la respuesta.
Parte I. Autenticación en tu propio servidor
El esquema de usuario
El esquema contiene dos campos obligatorios más: email y password .
El campo email es único (la opción unique: true está activada).
name , about y avatar tienen un valor por defecto, para que el perfil no quede
vacío después del registro.
El registro
En el controlador createUser , se comprueba que email y password estén en el
cuerpo de la petición antes de tocar la base de datos.
En la base de datos se guarda el hash de la contraseña, nunca la contraseña
tal cual.
El error 11000 de MongoDB se atrapa y se responde 409 ; cualquier otro error
sigue su camino hasta el manejador central.
El registro rechaza con 400 las contraseñas de menos de 8 caracteres, y la
comprobación está en el controlador, sobre el valor recibido y antes de
calcular el hash.
Un registro correcto responde 201 con los datos de la cuenta recién creada.
El inicio de sesión
Hay un controlador login que comprueba el correo electrónico y la
contraseña recibidos en el cuerpo de la petición.
La contraseña se compara con bcrypt.compare , no con una comparación
directa.
Cuando el correo no existe y cuando la contraseña es incorrecta, la respuesta
es la misma: un 401 con un mensaje genérico.
Si las credenciales son correctas, login firma un JWT con la clave secreta
que viene de las variables de entorno.
En el payload del token va solo la propiedad _id con el identificador del
usuario.
El token caduca a los 7 días.
La respuesta lleva el token y los datos de la cuenta.
Las rutas y el middleware
app.ts tiene los controladores POST para las rutas /signup y /signin .
El controlador de creación de usuarios ya no está en routes/users.ts .
Hay un archivo de middleware que comprueba el JWT: lee el encabezado
Authorization y exige el formato Bearer <token> .
La llamada a jwt.verify está envuelta en try/catch , de modo que un token
inválido produce un 401 y no un 500 .
Si el token es válido, el middleware añade el payload al objeto de la petición y
la deja pasar.
Todas las rutas están protegidas con autorización, excepto /signup y /signin .
Se eliminó el req.user fijo que se agregó en el sprint anterior.
El front end
El registro y el inicio de sesión van a tu propia API. No queda ninguna petición
a la API de autenticación de TripleTen ni a los endpoints de los proyectos
anteriores.
Todas las llamadas a la API, salvo el registro y el inicio de sesión, mandan el
token en el encabezado Authorization .
El token se lee en el momento de cada petición, y no una sola vez al crear el
cliente de la API: si se leyera al crearlo, la primera sesión saldría sin token.
El correo que se muestra en la cabecera viene del mismo perfil que devuelve
tu API; no hay una variable de estado aparte que lo guarde.
Al cargar la página con un token guardado, la aplicación recupera la sesión
con una sola petición a GET /users/me .
Al cerrar sesión se borran tanto el token como los datos del usuario.
Parte II. Autorización y defensas
GET /cards devuelve solo las tarjetas de quien hace la petición, de la más
reciente a la más antigua.
Proyecto 16. Lista de comprobación 4
Antes de borrar una tarjeta o de cambiar sus "me gusta", el controlador
comprueba que sea de quien lo pide y responde 403 si no lo es.
La comprobación de existencia va antes que la de propiedad: un id que no
existe responde 404 , no 403 .
La tarjeta ajena no se llega a borrar ni a modificar: la comprobación ocurre
antes de la operación, no después.
El usuario no puede editar el perfil ni el avatar de otra persona.
Ninguna respuesta incluye el hash de la contraseña: ni al registrar, ni al iniciar
sesión, ni en el perfil, ni en la lista de usuarios.
El correo electrónico solo aparece en las respuestas dirigidas a su dueño. De
las demás personas se muestran el nombre, la descripción y el avatar.
Los controladores de usuario nombran de forma explícita los campos que
devuelven, en lugar de mandar el documento completo.
POST /signin y POST /signup tienen cada uno su limitador de peticiones, con su
propia ventana y su propio tope.
Cada limitador está aplicado a su ruta y no a toda la aplicación: navegar por la
aplicación no acerca a nadie al límite
Parte III. Configuración y despliegue
La configuración
La cadena de conexión a la base, el puerto, el origen del front end y la clave
secreta viven en un archivo .env , no en el código.
La clave de JWT_SECRET está generada de forma pseudoaleatoria; no es una
cadena escrita a mano.
El archivo .env está en el .gitignore y no llegó al repositorio.
Hay un .env.example con las mismas claves y valores de ejemplo.
La dirección de la API tampoco está escrita en el código del front end: sale de
VITE_API_URL , y el cliente tiene su propio .env.example con esa variable.
Los ajustes para la plataforma
Proyecto 16. Lista de comprobación 5
La conexión de Mongoose limita el grupo de conexiones con maxPoolSize .
Express confía en el proxy de la plataforma: app.set('trust proxy', 1) .
Hay una ruta /health que responde siempre lo mismo, sin depender de la base
de datos ni de un token.
Existe client/vercel.json con la regla que devuelve index.html en cualquier ruta,
para que el front end sobreviva a una recarga de página.
El despliegue
La base de datos está en un clúster de MongoDB Atlas, con su usuario y su
contraseña, y con 0.0.0.0/0 en la lista de direcciones permitidas.
La cadena de conexión incluye el nombre de la base entre la barra y el signo
de pregunta.
Hay dos proyectos de Vercel creados desde el mismo repositorio, uno con el
Root Directory en server y otro en client .
El JWT_SECRET de producción es distinto del que usas en tu máquina.
CLIENT_ORIGIN apunta a la dirección real del front end desplegado, y el front end
apunta a la dirección de tu API.
La comprobación final
Desde la dirección pública del front end funcionan el registro y la autorización,
editar el perfil, agregar y eliminar tarjetas, y agregar y quitar "me gusta".
Todas esas acciones interactúan con tu API.
Una segunda cuenta no ve las tarjetas de la primera y no puede borrarlas.