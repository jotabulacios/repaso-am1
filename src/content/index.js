import { tema1, tema2 } from './profe.js'
import { modeloA, modeloB } from './modelos-ab.js'
import { modeloC, modeloD } from './modelos-cd.js'
import { modeloE, modeloF } from './modelos-ef.js'
import { finalProfe } from './final-profe.js'
import { final1, final2, final3, final4 } from './final-modelos.js'

// Para agregar un examen nuevo: crear el objeto (mismo formato) e incluirlo acá.
// instancia: 'parcial' (por defecto) o 'final'.
const lista = [tema1, tema2, modeloA, modeloB, modeloC, modeloD, modeloE, modeloF, finalProfe, final1, final2, final3, final4]

export const examenes = lista.map((e) => ({ instancia: 'parcial', duracion: '2 horas', ...e }))
export const examenPorId = Object.fromEntries(examenes.map((e) => [e.id, e]))

export const INSTANCIAS = {
  parcial: { ruta: '', nombre: '2° parcial', titulo: 'Repaso del 2° parcial' },
  final: { ruta: 'final', nombre: 'Final', titulo: 'Repaso del final' },
}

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
