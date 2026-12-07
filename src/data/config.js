// Datos generales del negocio. Editar aquí para cambiar teléfono, horarios, etc.
export const BUSINESS = {
  name: 'Zegarra Competition',
  city: 'Cochabamba, Bolivia',
  whatsapp: '59167410829', // formato internacional sin "+" ni espacios
  phoneDisplay: '+591 674 10829',
  hours: [
    { days: 'Lunes a viernes', time: '08:30 – 18:30' },
    { days: 'Sábado', time: '08:30 – 13:00' },
  ],
};

export const SERVICES = [
  {
    icon: 'wrench',
    title: 'Mantenimiento preventivo',
    text: 'Cambio de aceite y filtros, ajuste de cadena, revisión de bujías, frenos y niveles. Tu moto lista para el día a día.',
  },
  {
    icon: 'engine',
    title: 'Reparación de motor',
    text: 'Overhaul, cambio de anillos, válvulas, embrague y transmisión. Trabajo de precisión para motores 2T y 4T.',
  },
  {
    icon: 'gauge',
    title: 'Diagnóstico e inyección',
    text: 'Escaneo electrónico, limpieza de inyectores y carburadores, sincronización y puesta a punto.',
  },
  {
    icon: 'bolt',
    title: 'Sistema eléctrico',
    text: 'Arranque, carga, luces, cableado y baterías. Encontramos la falla y la resolvemos.',
  },
  {
    icon: 'shock',
    title: 'Suspensión y frenos',
    text: 'Servicio de horquillas y amortiguadores, pastillas, discos y purgado de líquido de frenos.',
  },
  {
    icon: 'flag',
    title: 'Preparación de competencia',
    text: 'Optimización de rendimiento para enduro, motocross y pista. Nuestra pasión es correr.',
  },
  {
    icon: 'car',
    title: 'Mecánica de automóviles',
    text: 'Mantenimiento y mecánica general para autos pequeños y medianos: motor, frenos, suspensión.',
  },
  {
    icon: 'tag',
    title: 'Compra y venta',
    text: 'Publicamos y vendemos motocicletas y autos pequeños. Revisados por nuestro taller antes de la venta.',
  },
];

export const BRANDS = [
  'Honda', 'Yamaha', 'Suzuki', 'Kawasaki', 'KTM', 'Bajaj',
  'Hero', 'TVS', 'Haojue', 'Toyota', 'Kia', 'Hyundai',
];
