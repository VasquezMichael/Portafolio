export const profile = {
  github: 'https://github.com/VasquezMichael',
  linkedin: 'https://www.linkedin.com/in/michael-vasquez-4b4827205/',
};

export const projects = [
  {
    id: 'inventario',
    number: '01',
    category: 'Integraciones · Freelance',
    title: 'Sincronización de catálogo y stock',
    description: 'Una integración entre el catálogo de Arcore y Tiendanube para reducir la carga manual y revisar los cambios antes de aplicarlos.',
    contribution: 'Implementé la consulta de disponibilidad y una vista previa de altas y cambios de stock para validar qué se iba a modificar.',
    decision: 'Separar la planificación de la escritura. Así se puede revisar el alcance y detectar diferencias antes de tocar el catálogo de la tienda.',
    stack: ['API REST', 'Tiendanube', 'Automatización'],
    visual: 'flow',
    source: 'https://github.com/VasquezMichael/automatizacion_arcore',
  },
  {
    id: 'eerr',
    number: '02',
    category: 'Backend · En desarrollo',
    title: 'Estado de resultados por sucursal',
    description: 'Una aplicación en desarrollo para cargar y comparar los resultados mensuales de las sucursales de Puro de Origen, con reglas de cálculo compartidas.',
    contribution: 'Trabajo en un monorepo que separa la interfaz, la API y el motor de cálculo. Definí escenarios para validar las metas de margen.',
    decision: 'Si una meta no es alcanzable con los datos del período, el sistema debe explicarlo en lugar de devolver un objetivo de ventas engañoso.',
    stack: ['TypeScript', 'Next.js', 'NestJS', 'MongoDB'],
    visual: 'rules',
    source: 'https://github.com/VasquezMichael/puro-origen-eerr',
  },
  {
    id: 'mobirent',
    number: '03',
    category: 'Proyecto académico · En equipo',
    title: 'Mobirent: alquiler de vehículos',
    description: 'Aplicación web para gestionar vehículos y reservas, desarrollada en equipo junto a Tomás Ferrer.',
    contribution: 'Implementé la recuperación de contraseña y la autenticación de dos factores para administradores. También trabajé en el flujo de cancelación para aclarar cuánto se reintegra.',
    decision: 'Impedir desde el servidor que un vehículo pase a no disponible si tiene reservas futuras, y avisarlo en la interfaz.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    visual: 'layers',
  },
];

export const experience = [
  {
    time: '2023 – Actualidad',
    organization: 'Puro de Origen',
    role: 'Encargado administrativo y de procesos',
    description: 'Gestiono procesos de stock y ventas con sistemas ERP. Relevo requisitos, valido cambios con los usuarios y coordino con el equipo técnico y el proveedor del sistema.',
  },
  {
    time: '2022 – 2023',
    organization: 'JA Miners',
    role: 'Soporte técnico',
    description: 'Resolví incidencias de software y hardware, brindé soporte posventa y capacité usuarios.',
  },
];
