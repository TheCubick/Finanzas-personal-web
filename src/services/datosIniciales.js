// Datos de EJEMPLO (ficticios) para el "modo local", cuando aún no hay llaves de Supabase.
// Los datos reales no se guardan en el repositorio: se capturan desde la app o viven en la
// base de datos privada. Tienen la misma forma que las tablas de Supabase.

const catalogo = (tipo, categoria, concepto = '') => ({ tipo, categoria, concepto })

export const datosIniciales = {
  configuracion: [
    { clave: 'saldo_cuenta', valor: 4250.5 },
    { clave: 'ingreso_quincenal', valor: 3000 },
  ],
  metas_ahorro: [
    { nombre: 'Fondo de emergencia', monto_objetivo: 12000, monto_actual: 2400 },
  ],
  deudas: [
    { nombre: 'Tarjeta A', saldo_pendiente: 2150.75, notas: 'Diferido a 6 meses' },
    { nombre: 'Tarjeta B', saldo_pendiente: 0, notas: null },
    { nombre: 'Préstamo familiar', saldo_pendiente: 1800, notas: null },
  ],
  gastos_fijos: [
    { concepto: 'Música en línea', monto: 99, activo: true },
    { concepto: 'Almacenamiento en la nube', monto: 59, activo: true },
    { concepto: 'Plan de celular', monto: 199, activo: true },
    { concepto: 'Gimnasio', monto: 350, activo: true },
  ],
  catalogos: [
    catalogo('Egresos', 'Fijos', 'Música en línea'),
    catalogo('Egresos', 'Fijos', 'Almacenamiento en la nube'),
    catalogo('Egresos', 'Fijos', 'Plan de celular'),
    catalogo('Egresos', 'Fijos', 'Gimnasio'),
    catalogo('Egresos', 'Variables', 'Pagos a MSI'),
    catalogo('Egresos', 'Variables', 'Comida'),
    catalogo('Egresos', 'Variables', 'Pasajes'),
    catalogo('Egresos', 'Variables', 'Escuela/proyectos'),
    catalogo('Egresos', 'Variables', 'Higiene'),
    catalogo('Egresos', 'Variables', 'Entretenimiento/Juegos'),
    catalogo('Egresos', 'Variables', 'Credito'),
    catalogo('Egresos', 'Variables', 'Otros'),
    catalogo('Egresos', 'Deudas', 'Tarjeta de crédito'),
    catalogo('Egresos', 'Deudas', 'Préstamo familiar'),
    catalogo('Egresos', 'Ahorros', 'Ahorro general'),
    catalogo('Ingresos', 'Apoyo familiar'),
    catalogo('Ingresos', 'Trabajos extra'),
    // Este nombre lo usa la lógica de la app (CATEGORIA_INGRESO_QUINCENAL) para autocompletar el monto.
    catalogo('Ingresos', 'Trabajo (becario_quincenal)'),
  ],
  movimientos: [
    ['2026-06-05', 'Junio', 2026, 'Egresos', 'Fijos', 'Almacenamiento en la nube', 59],
    ['2026-06-06', 'Junio', 2026, 'Egresos', 'Fijos', 'Música en línea', 99],
    ['2026-06-06', 'Junio', 2026, 'Egresos', 'Variables', 'Comida', 85.5],
    ['2026-06-07', 'Junio', 2026, 'Egresos', 'Ahorros', 'Ahorro general', 800],
    ['2026-06-07', 'Junio', 2026, 'Egresos', 'Deudas', 'Tarjeta de crédito', 650],
    ['2026-06-08', 'Junio', 2026, 'Ingresos', 'Apoyo familiar', '', 500],
    ['2026-06-08', 'Junio', 2026, 'Egresos', 'Variables', 'Pasajes', 35],
    ['2026-06-08', 'Junio', 2026, 'Ingresos', 'Apoyo familiar', '', 150],
    ['2026-10-28', 'Octubre', 2026, 'Egresos', 'Variables', 'Comida', 120],
    ['2026-10-28', 'Octubre', 2026, 'Ingresos', 'Trabajo (becario_quincenal)', '', 3000],
    ['2026-10-29', 'Octubre', 2026, 'Egresos', 'Variables', 'Comida', 95],
    ['2026-11-04', 'Noviembre', 2026, 'Ingresos', 'Apoyo familiar', '', 250],
    ['2026-11-04', 'Noviembre', 2026, 'Ingresos', 'Trabajos extra', '', 75],
    ['2026-12-31', 'Diciembre', 2026, 'Egresos', 'Deudas', 'Tarjeta de crédito (Liquidación total Tarjeta B)', 1725],
    ['2026-12-31', 'Diciembre', 2026, 'Egresos', 'Ahorros', 'Ahorro general', 450],
  ].map(([fecha, mes, anio, tipo, categoria, concepto, monto]) => ({
    fecha, mes, anio, tipo, categoria, concepto, monto, deuda_id: null,
  })),
}
