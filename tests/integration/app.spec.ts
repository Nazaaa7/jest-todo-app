import request from 'supertest';
import app from '../../src/app';
import { todoService } from '../../src/app'; 

describe('Todo API', () => {

  // Esto limpiará la base de datos en memoria ANTES de cada 'it()'
  beforeEach(() => {
    todoService.clear();
  });

  // Test de salud: verifica que el servidor responda correctamente
  it('GET /health -> 200', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });

  // Test: creación de un TODO mediante HTTP POST
  it('POST /todos crea un todo', async () => {
    const res = await request(app).post('/todos').send({ title: 'Probar API' });
    expect(res.status).toBe(201); 
    expect(res.body).toHaveProperty('id');
    expect(res.body.title).toBe('Probar API');
  });

  // Flujo completo: crear → listar → toggle → borrar
  it('flujo: crear -> listar -> toggle -> borrar', async () => {
    // ... (sin cambios)
  });

  // Caso de error: título inválido
  it('POST /todos con título inválido -> 400', async () => {
    const res = await request(app).post('/todos').send({ title: 'a' });
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });
  
it("GET /todos/stats", async () => { 

    // Porque el "todo" del test anterior ("Probar API")
    // ya fue borrado por el beforeEach.

    // Creamos datos de prueba
    await request(app).post("/todos").send({ title: "A" });
    const b = await request(app).post("/todos").send({ title: "B" });
    await request(app).post("/todos").send({ title: "C" });

    // Marcamos uno como completado
    await request(app).patch(`/todos/${b.body.id}/toggle`);

    // Consultamos stats
    const res = await request(app).get("/todos/stats"); // <--- Corregida la URL

    expect(res.status).toBe(200);
    // Esta aserción ahora será correcta
    expect(res.body).toEqual({ total: 3, completed: 1, pending: 2 });
  });
});