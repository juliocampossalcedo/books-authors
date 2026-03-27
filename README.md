# Books Library App

Aplicación fullstack para listar libros y autores.

## Tecnologías

### Frontend
- React
- Vite
- Redux Toolkit
- React Redux

### Backend
- Node.js
- Express
- CORS

## Estructura del proyecto

```bash
/backend-books
/frontend-books
```

## Requisitos

Tener instalado:
- Node.js
- npm

---

## Levantar el backend

### 1. Entrar a la carpeta del backend

```bash
cd backend-books
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar el servidor

Con el `package.json` actual, puedes levantarlo así:

```bash
node index.js
```

Si quieres levantarlo con recarga automática usando `nodemon`:

```bash
npx nodemon index.js
```

### 4. Backend disponible en

```bash
http://localhost:3000
```

### Endpoints disponibles

```bash
GET /books
GET /authors
```

Ejemplos:

```bash
http://localhost:3000/books
http://localhost:3000/authors
```

### Importante

El backend actualmente consume datos desde archivos JSON, no desde base de datos.

Asegúrate de que el servidor tenga habilitado CORS para permitir peticiones desde el frontend.

Ejemplo en `index.js`:

```js
const cors = require('cors');
app.use(cors());
```

---

## Levantar el frontend

### 1. Entrar a la carpeta del frontend

```bash
cd frontend-books
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Ejecutar el proyecto

```bash
npm run dev
```

### 4. Frontend disponible en

Normalmente Vite lo levanta en:

```bash
http://localhost:5173
```

---

## Flujo de ejecución

Primero levanta el backend:

```bash
cd backend-books
npm install
node index.js
```

Luego levanta el frontend en otra terminal:

```bash
cd frontend-books
npm install
npm run dev
```

---

## Scripts disponibles

### Frontend

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

### Backend

Actualmente no hay scripts configurados para desarrollo, así que debes usar:

```bash
node index.js
```

o:

```bash
npx nodemon index.js
```

---

## Notas

- El frontend consume:
  - `http://localhost:3000/books`
  - `http://localhost:3000/authors`

- Si el backend no está corriendo, el frontend no podrá cargar los datos.

- Si aparece un error de CORS, revisa que en Express esté configurado:

```js
app.use(cors());
```

- Aunque en el `package.json` del backend aparece Prisma como dependencia, en esta versión del proyecto no se está usando.

---

## Posibles mejoras futuras

- Migrar la lectura de JSON a Prisma + SQLite
- Agregar endpoints `POST`, `PUT` y `DELETE`
- Agregar tests
- Agregar variables de entorno
- Separar backend en capas más completas: routes, controllers, services
