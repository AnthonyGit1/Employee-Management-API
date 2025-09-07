# Employee Management API

Una API REST desarrollada con Express.js para la gestión de empleados. Permite realizar operaciones CRUD y consultas avanzadas sobre una base de datos de empleados.

## 🚀 Características

- **Consulta de empleados**: Obtener todos los empleados o aplicar filtros específicos
- **Paginación**: Sistema de paginación configurable (2 empleados por página)
- **Filtros avanzados**: Búsqueda por privilegios, badges y más
- **Búsqueda por nombre**: Búsqueda case-insensitive por nombre de empleado
- **Añadir empleados**: Endpoint para crear nuevos empleados con validación
- **Empleado más antiguo**: Consulta específica para obtener el empleado de mayor edad

## 🛠️ Tecnologías

- **Node.js** - Entorno de ejecución
- **Express.js** - Framework web
- **Supertest** - Testing de APIs HTTP
- **Node.js Test Runner** - Framework de testing nativo

## 📋 Prerequisitos

- Node.js 16+ 
- npm

## ⚡ Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd actividad-1-as
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor:
```bash
npm start
```

El servidor estará disponible en `http://localhost:8000`

## 🔧 Scripts Disponibles

- `npm start` - Inicia el servidor en producción
- `npm run dev` - Inicia el servidor en modo desarrollo con watch
- `npm test` - Ejecuta los tests unitarios

## 📚 Endpoints de la API

### Empleados

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/employees` | Obtiene todos los empleados |
| `GET` | `/api/employees?page=N` | Obtiene empleados paginados (2 por página) |
| `GET` | `/api/employees?user=true` | Filtra empleados con privileges = "user" |
| `GET` | `/api/employees?badges=black` | Filtra empleados con badge específico |
| `GET` | `/api/employees/oldest` | Obtiene el empleado con más edad |
| `GET` | `/api/employees/:name` | Busca empleado por nombre |
| `POST` | `/api/employees` | Crea un nuevo empleado |

### Ejemplos de uso

#### Obtener todos los empleados
```bash
GET http://localhost:8000/api/employees
```

#### Paginación
```bash
GET http://localhost:8000/api/employees?page=1
GET http://localhost:8000/api/employees?page=2
```

#### Filtros
```bash
GET http://localhost:8000/api/employees?user=true
GET http://localhost:8000/api/employees?badges=black
```

#### Búsqueda por nombre
```bash
GET http://localhost:8000/api/employees/Sue
GET http://localhost:8000/api/employees/Bob
```

#### Crear empleado
```bash
POST http://localhost:8000/api/employees
Content-Type: application/json

{
  "name": "John Doe",
  "age": 30,
  "phone": {
    "personal": "555-123-123",
    "work": "555-456-456",
    "ext": "1234"
  },
  "privileges": "user",
  "favorites": {
    "artist": "Picasso",
    "food": "pizza"
  },
  "finished": [1, 2, 3],
  "badges": ["blue", "green"],
  "points": [
    {
      "points": 85,
      "bonus": 20
    }
  ]
}
```

## 🧪 Testing

El proyecto incluye tests unitarios completos para todos los endpoints:

```bash
npm test
```

Los tests cubren:
- ✅ Obtención de todos los empleados
- ✅ Paginación (páginas 1, 2, 3)
- ✅ Empleado con más edad
- ✅ Filtros por privileges y badges
- ✅ Creación de empleados (válidos e inválidos)
- ✅ Búsqueda por nombre (case-insensitive)
- ✅ Manejo de errores 404

## 📁 Estructura del Proyecto

```
actividad-1-as/
├── employees.json          # Base de datos de empleados
├── index.js               # Servidor Express principal
├── index.test.js          # Tests unitarios
├── package.json           # Configuración del proyecto
└── README.md             # Documentación
```

## 🔒 Códigos de Estado

- `200` - Éxito
- `201` - Creado exitosamente
- `400` - Solicitud incorrecta (datos inválidos)
- `404` - Recurso no encontrado

## 📝 Formato de Datos

### Estructura de Empleado

```json
{
  "name": "string",
  "age": "number",
  "phone": {
    "personal": "string",
    "work": "string", 
    "ext": "string"
  },
  "privileges": "user|admin",
  "favorites": {
    "artist": "string",
    "food": "string"
  },
  "finished": ["number[]"],
  "badges": ["string[]"],
  "points": [
    {
      "points": "number",
      "bonus": "number"
    }
  ]
}
```

## 📄 Licencia

Este proyecto está bajo la licencia ISC.

---

⭐ ¡Si te resulta útil este proyecto, no olvides darle una estrella!
