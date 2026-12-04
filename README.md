# EventHub API — Backend 2 Coderhouse

API REST para gestión de eventos, usuarios, roles e inscripciones.

## Requisitos
- Node.js 18 o superior
- MongoDB Atlas o MongoDB local
- Cuenta SMTP para habilitar emails (opcional durante desarrollo)

## Instalación
1. Descomprimir el proyecto y abrir la carpeta `eventhub-api` en VS Code.
2. Ejecutar `npm install`.
3. Copiar `.env.example` como `.env`.
4. Completar `MONGO_URL` y `JWT_SECRET`.
5. Ejecutar `npm run dev` o `npm start`.

Servidor por defecto: `http://localhost:8080`. Health check: `GET /health`.

## Roles
- `user`: se asigna por defecto al registro público.
- `organizer`: crea y administra sus propios eventos.
- `admin`: administra eventos e inscripciones de todos.

Por seguridad no existe un endpoint público para asignar roles. Para crear un organizador/admin, modificar el rol directamente en MongoDB Atlas durante la preparación del entorno de evaluación.

## Endpoints

### Sesiones
- `POST /api/sessions/register` — `{ "first_name", "last_name", "email", "password" }`
- `POST /api/sessions/login` — `{ "email", "password" }`; establece cookie `token` httpOnly.
- `GET /api/sessions/current` — requiere cookie de sesión.
- `POST /api/sessions/logout` — elimina cookie.

### Eventos
- `GET /api/events?status=published&category=musica&location=Montevideo&from=2026-12-01&to=2027-01-31&page=1&limit=10&sort=date&order=asc`
- `GET /api/events/:id`
- `POST /api/events` — organizer/admin.
- `PUT /api/events/:id` — dueño/admin.
- `PATCH /api/events/:id/status` — `{ "status": "published" }`, dueño/admin.
- `POST /api/events/:eid/tickets` — autenticado; body opcional `{ "quantity": 2 }`.
- `GET /api/events/:eid/tickets` — organizador dueño/admin.

### Tickets
- `GET /api/tickets/my-tickets` — autenticado.
- `PATCH /api/tickets/:tid/cancel` — dueño/admin.

## Respuestas y errores
El listado de eventos devuelve `data`, `page`, `limit`, `total`, `totalPages`. Los errores se centralizan y utilizan códigos HTTP 400, 401, 403, 404, 409 y 500.

## Pruebas rápidas
1. Registrar un usuario.
2. Iniciar sesión y conservar cookies en Postman/Insomnia.
3. Promover el usuario a `organizer` en MongoDB Atlas.
4. Crear un evento con fecha futura, `capacity` positiva y `price` mayor o igual a cero.
5. Publicarlo mediante PATCH.
6. Registrar otro usuario e inscribirlo.
7. Consultar `/api/tickets/my-tickets` y cancelar la inscripción.

## Notas técnicas
- Las contraseñas se hashean con bcrypt y no se incluyen en DTOs.
- Passport utiliza estrategias `register`, `login` y `current`.
- Los tickets guardan referencias ObjectId a usuario y evento.
- Las inscripciones canceladas no se suman al cupo ocupado.
- Nodemailer solo se activa al configurar las variables `MAIL_*`.
- La arquitectura separa routes, controllers, services, repositories, dao, dto, models, middlewares, utils y config.
