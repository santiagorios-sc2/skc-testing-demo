// Lógica de prioridad de SKC
export function calculatePriority(daysRemaining: number): string {
  if (daysRemaining < 0) return "Vencida";
  if (daysRemaining <= 2) return "Alta";
  if (daysRemaining <= 5) return "Media";
  return "Baja";
}

// Función para validar nombres de tareas (para probar Fuzzing)
export function isValidTaskName(name: string): boolean {
  return typeof name === "string" && name.length > 0 && name.length <= 50;
}
