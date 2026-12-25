/**
 * ============================================================================
 * CONFIGURACIÓN CENTRAL DE TARIFAS Y BLOQUE "PRIMERA CLASE"
 * ============================================================================
 * Editá los montos fijos aquí para actualizar automáticamente Sedes,
 * Curso y el bloque "Tu primera clase" en toda la web.
 * Si un valor queda vacío (`null`), la interfaz muestra un aviso claro de
 * consulta directa por WhatsApp hasta cargar el monto definitivo.
 */
export const PRICING_CONFIG = {
  lastUpdatedLabel: 'Diciembre 2026',
  presencial: {
    clasePruebaPrecio: null as string | null,
    cuotaMensualPrecio: null as string | null,
    notaArancel:
      'El arancel varía según sede y frecuencia semanal. Confirmamos el valor vigente y reservamos tu lugar por WhatsApp.',
    edadMinima: 'Desde 14 años (menores de 18 con autorización)',
    duracion: '90 a 120 minutos según sede',
    materialIncluido: 'Poncho y cuchillos de entrenamiento sin filo incluidos en todas las clases',
    queLlevar: 'Ropa cómoda, calzado deportivo y botella de agua',
    seguridad:
      'Práctica 100% segura con simuladores sin filo real, progresión técnica cuidada y supervisión constante de instructores certificados.',
    quePasa:
      'Empezás desde cero: aprendés la guardia criolla, los desplazamientos base y tus primeros ejercicios con poncho y facón de entrenamiento en un ambiente respetuoso.',
  },
  online: {
    cursoBasicoListaArs: '$117.000 ARS',
    cursoBasicoArs: '$72.000 ARS',
    cursoIntermedioArs: '$168.000 ARS',
    cursoExteriorUsd: 'US$ 87',
    elPlanNota:
      'Precio por consulta · Pago mensual · Cupos limitados por agenda del Maestro Jorge Prina.',
    monitorPrecio: null as string | null,
    monitorNota: 'Formación de 8 meses (64 módulos). Consultá matrícula y cuotas vigentes por WhatsApp.',
    culturaGauchaPrecio: 'Inscripción vía UNCA',
  },
};
