import express from "express";
import { calculatePriority } from "./logic.js";

const app = express();
app.use(express.json());
app.use(express.static("src/public")); // Servir el HTML

let tasks: any[] = [];

// Endpoint para obtener tareas
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// Endpoint para crear tareas
app.post("/api/tasks", (req, res) => {
  const { title, days } = req.body;
  if (!title) return res.status(400).json({ error: "Título requerido" });

  const newTask = {
    id: tasks.length + 1,
    title,
    days,
    priority: calculatePriority(days),
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

export default app;

// Solo iniciar el servidor si no estamos en modo test
if (process.env.NODE_ENV !== "test") {
  const PORT = 3000;
  app.listen(PORT, () =>
    console.log(`🚀 Servidor SKC listo en http://localhost:${PORT}`),
  );
}
