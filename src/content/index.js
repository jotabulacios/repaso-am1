import { tema1, tema2 } from './profe.js'
import { modeloA, modeloB } from './modelos-ab.js'
import { modeloC, modeloD } from './modelos-cd.js'
import { modeloE, modeloF } from './modelos-ef.js'

// Para agregar un modelo nuevo: crear el objeto (mismo formato) e incluirlo acá.
export const examenes = [tema1, tema2, modeloA, modeloB, modeloC, modeloD, modeloE, modeloF]
export const examenPorId = Object.fromEntries(examenes.map((e) => [e.id, e]))

export function itemsDe(examen) {
  const out = []
  examen.ejercicios.forEach((ej, i) =>
    ej.items.forEach((it, j) => out.push({ key: `${examen.id}:${i}:${j}`, item: it, ej: i })),
  )
  return out
}

export function temasDe(examen) {
  const set = []
  examen.ejercicios.forEach((ej) => ej.items.forEach((it) => it.temas.forEach((t) => !set.includes(t) && set.push(t))))
  return set
}
