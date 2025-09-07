// Importamos express
const express = require("express");
// Importamos el fichero JSON
const employees = require("./employees.json");

// Creamos una aplicación de express
const app = express();

// Definimos un puerto
const PORT = process.env.PORT || 8000;

// Middleware para registrar las solicitudes
app.use((req, res, next) => {
    console.log("Request received!", req.path);
    next();
})

// Middleware para parsear JSON en el body de las peticiones POST
app.use(express.json());

/**
 * 4. GET http://localhost:8000/api/employees/oldest
 * Devolverá el objeto individual correspondiente al empleado con más edad
 */
app.get("/api/employees/oldest", (req, res) => {
    const oldest = employees.reduce((prev, current) => 
        (current.age > prev.age) ? current : prev
    );
    res.json(oldest);
});

/**
 * 8. GET http://localhost:8000/api/employees/NAME
 * Devolverá objeto employee cuyo nombre sea igual a NAME
 */
app.get("/api/employees/:name", (req, res) => {
    const employeeName = req.params.name;
    const employee = employees.find(emp => emp.name.toLowerCase() === employeeName.toLowerCase());
    
    if (!employee) {
        return res.status(404).json({"code": "not_found"});
    }
    
    res.json(employee);
});

/**
 * RUTA PRINCIPAL: GET http://localhost:8000/api/employees
 * 1. Sin parámetros: Devuelve todos los empleados
 * 2. ?page=N: Devuelve empleados paginados (2 por página)
 * 5. ?user=true: Devuelve empleados con privileges == "user"
 * 7. ?badges=black: Devuelve empleados que tengan "black" en badges
 */
app.get("/api/employees", (req, res) => {
    const { page, user, badges } = req.query;
    
    // 5. Filtrar por usuarios con privileges == "user"
    if (user === "true") {
        const userEmployees = employees.filter(emp => emp.privileges === "user");
        return res.json(userEmployees);
    }
    
    // 7. Filtrar por badge específico
    if (badges) {
        const badgeEmployees = employees.filter(emp => 
            emp.badges && emp.badges.includes(badges)
        );
        return res.json(badgeEmployees);
    }
    
    // 2 y 3. Paginación
    if (page) {
        const pageNum = parseInt(page) || 1;
        const pageSize = 2;
        const startIndex = (pageNum - 1) * pageSize;
        const endIndex = startIndex + pageSize;
        const paginatedEmployees = employees.slice(startIndex, endIndex);
        return res.json(paginatedEmployees);
    }
    
    // 1. Sin parámetros: devolver todos los empleados
    res.json(employees);
});

/**
 * 6. POST http://localhost:8000/api/employees
 * Añadirá un elemento al listado en memoria
 */
app.post("/api/employees", (req, res) => {
    const newEmployee = req.body;
    
    // Validación básica del formato
    if (!newEmployee.name || !newEmployee.age || !newEmployee.phone || 
        !newEmployee.privileges || !newEmployee.favorites || 
        !Array.isArray(newEmployee.finished) || !Array.isArray(newEmployee.badges) || 
        !Array.isArray(newEmployee.points)) {
        return res.status(400).json({"code": "bad_request"});
    }
    
    // Añadir al array en memoria
    employees.push(newEmployee);
    res.status(201).json(newEmployee);
});

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});

// Exportamos la app para poder usarla en los tests
module.exports = app;