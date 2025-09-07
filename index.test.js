const { test, describe, after } = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const app = require('./index');

describe('API Employees Tests', () => {
    
    /**
     * TEST 1: GET /api/employees
     * Debe devolver todos los empleados
     */
    test('GET /api/employees - debería devolver todos los empleados', async () => {
        const response = await request(app)
            .get('/api/employees')
            .expect(200);
        
        assert.strictEqual(Array.isArray(response.body), true);
        assert.strictEqual(response.body.length, 6); // Hay 6 empleados en el JSON
    });

    /**
     * TEST 2 y 3: GET /api/employees?page=N
     * Debe devolver empleados paginados (2 por página)
     */
    test('GET /api/employees?page=1 - página 1 debería devolver los primeros 2 empleados', async () => {
        const response = await request(app)
            .get('/api/employees?page=1')
            .expect(200);
        
        assert.strictEqual(Array.isArray(response.body), true);
        assert.strictEqual(response.body.length, 2);
        assert.strictEqual(response.body[0].name, 'Sue');
        assert.strictEqual(response.body[1].name, 'Bob');
    });

    test('GET /api/employees?page=2 - página 2 debería devolver empleados del índice 2 al 3', async () => {
        const response = await request(app)
            .get('/api/employees?page=2')
            .expect(200);
        
        assert.strictEqual(Array.isArray(response.body), true);
        assert.strictEqual(response.body.length, 2);
        assert.strictEqual(response.body[0].name, 'Willy');
        assert.strictEqual(response.body[1].name, 'John');
    });

    test('GET /api/employees?page=3 - página 3 debería devolver empleados del índice 4 al 5', async () => {
        const response = await request(app)
            .get('/api/employees?page=3')
            .expect(200);
        
        assert.strictEqual(Array.isArray(response.body), true);
        assert.strictEqual(response.body.length, 2);
        assert.strictEqual(response.body[0].name, 'Steve');
        assert.strictEqual(response.body[1].name, 'Martin');
    });

    /**
     * TEST 4: GET /api/employees/oldest
     * Debe devolver el empleado con más edad
     */
    test('GET /api/employees/oldest - debería devolver el empleado con más edad', async () => {
        const response = await request(app)
            .get('/api/employees/oldest')
            .expect(200);
        
        assert.strictEqual(response.body.name, 'Martin');
        assert.strictEqual(response.body.age, 43);
    });

    /**
     * TEST 5: GET /api/employees?user=true
     * Debe devolver empleados con privileges == "user"
     */
    test('GET /api/employees?user=true - debería devolver solo empleados con privileges "user"', async () => {
        const response = await request(app)
            .get('/api/employees?user=true')
            .expect(200);
        
        assert.strictEqual(Array.isArray(response.body), true);
        assert.strictEqual(response.body.length, 4);
        response.body.forEach(employee => {
            assert.strictEqual(employee.privileges, 'user');
        });
    });

    /**
     * TEST 6: POST /api/employees
     * Debe añadir un nuevo empleado
     */
    test('POST /api/employees - debería crear un nuevo empleado con datos válidos', async () => {
        const newEmployee = {
            name: 'TestUser',
            age: 25,
            phone: {
                personal: '555-111-111',
                work: '555-222-222',
                ext: '1234'
            },
            privileges: 'user',
            favorites: {
                artist: 'TestArtist',
                food: 'TestFood'
            },
            finished: [1, 2],
            badges: ['red'],
            points: [{ points: 100, bonus: 10 }]
        };

        const response = await request(app)
            .post('/api/employees')
            .send(newEmployee)
            .expect(201);
        
        assert.strictEqual(response.body.name, 'TestUser');
        assert.strictEqual(response.body.age, 25);
    });

    test('POST /api/employees - debería devolver error 400 con datos inválidos', async () => {
        const invalidEmployee = {
            name: 'TestUser'
        };

        const response = await request(app)
            .post('/api/employees')
            .send(invalidEmployee)
            .expect(400);
        
        assert.strictEqual(response.body.code, 'bad_request');
    });

    /**
     * TEST 7: GET /api/employees?badges=black
     * Debe devolver empleados que tengan "black" en badges
     */
    test('GET /api/employees?badges=black - debería devolver empleados con badge "black"', async () => {
        const response = await request(app)
            .get('/api/employees?badges=black')
            .expect(200);
        
        assert.strictEqual(Array.isArray(response.body), true);
        assert.strictEqual(response.body.length, 3); // Sue, John, Martin
        response.body.forEach(employee => {
            assert.strictEqual(employee.badges.includes('black'), true);
        });
    });

    /**
     * TEST 8: GET /api/employees/:name
     * Debe devolver empleado por nombre
     */
    test('GET /api/employees/Sue - debería devolver empleado por nombre válido', async () => {
        const response = await request(app)
            .get('/api/employees/Sue')
            .expect(200);
        
        assert.strictEqual(response.body.name, 'Sue');
        assert.strictEqual(response.body.age, 19);
    });

    test('GET /api/employees/sue - debería ser case insensitive', async () => {
        const response = await request(app)
            .get('/api/employees/sue')
            .expect(200);
        
        assert.strictEqual(response.body.name, 'Sue');
    });

    test('GET /api/employees/NoExiste - debería devolver 404 para nombre inexistente', async () => {
        const response = await request(app)
            .get('/api/employees/NoExiste')
            .expect(404);
        
        assert.strictEqual(response.body.code, 'not_found');
    });

    // Cerrar el servidor después de todos los tests
    after(() => {
        process.exit(0);
    });
});
