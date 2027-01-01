import { useId } from 'react'

/** Menú desplegable nativo (mejor experiencia en iOS) con etiqueta visible. */
export default function CampoSeleccion({
  etiqueta,
  valor,
  alCambiar,
  opciones,
  className = '',
  etiquetar = (opcion) => opcion,
}) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-tinta-suave">
        {etiqueta}
      </label>
      <select
        id={id}
        value={valor}
        onChange={(evento) => alCambiar(evento.target.value)}
        className="h-12 w-full rounded-campo border border-contorno bg-superficie px-3 text-base text-tinta"
      >
        {opciones.map((opcion) => (
          <option key={opcion} value={opcion}>
            {etiquetar(opcion)}
          </option>
        ))}
      </select>
    </div>
  )
}
