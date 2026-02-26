import { test, expect } from "@playwright/test";

test("Debe permitir crear una tarea en la web", async ({ page }) => {
  await page.goto("http://localhost:3000");

  // Llenamos el formulario
  await page.fill("#task-title", "Prueba Final SKC");
  await page.fill("#task-days", "1"); // Prioridad Alta
  await page.click("#btn-add");

  // BUSCAMOS EL ELEMENTO POR SU CLASE (el punto indica clase en CSS)
  const elementoTarea = page.locator(".clase-tarea").last();

  // VERIFICAMOS
  await expect(elementoTarea).toContainText("Prueba Final SKC");
  await expect(elementoTarea).toContainText("Prioridad: Alta");
});
