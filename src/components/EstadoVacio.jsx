/** Estado vacío / de error: ícono + mensaje + acción (nunca una pantalla en blanco). */
export default function EstadoVacio({
  icono: Icono,
  titulo,
  texto,
  tono = 'neutro',
  compacto = false,
  children,
}) {
  const colorIcono =
    tono === 'error' ? 'bg-peligro-suave text-peligro-texto' : 'bg-menta-suave text-primario'
  return (
    <div
      className={`flex flex-col items-center text-center ${compacto ? 'gap-2 py-4' : 'gap-3 py-12'}`}
    >
      <span className={`flex size-14 items-center justify-center rounded-full ${colorIcono}`}>
        <Icono width={28} height={28} />
      </span>
      <div className="space-y-1">
        <p className="text-base font-medium">{titulo}</p>
        {texto && <p className="max-w-xs text-sm text-tinta-suave">{texto}</p>}
      </div>
      {children}
    </div>
  )
}
