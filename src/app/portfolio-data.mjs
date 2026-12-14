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
    description: 'Una integración entre el catálogo de un proveedor y Tiendanube para reducir la carga manual y revisar los cambios antes de aplicarlos.',
    contribution: 'Implementé la consulta de disponibilidad y una vista previa de altas y cambios de stock para validar qué se iba a modificar.',
    decision: 'Separar la planificación de la escritura. Así se puede revisar el alcance y detectar diferencias antes de tocar el catálogo de la tienda.',
    stack: ['API REST', 'Tiendanube', 'Automatización'],
    visual: 'flow',
  },
  {
    id: 'eerr',
    number: '02',
    category: 'Backend · En desarrollo',
    title: 'Estado de resultados por sucursal',
    description: 'Una aplicación para cargar y comparar resultados mensuales de distintas sucursales, con reglas de cálculo compartidas.',
    contribution: 'Trabajo en un monorepo que separa la interfaz, la API y el motor de cálculo. Definí escenarios para validar las metas de margen.',
    decision: 'Si una meta no es alcanzable con los datos del período, el sistema debe explicarlo en lugar de devolver un objetivo de ventas engañoso.',
    stack: ['TypeScript', 'Next.js', 'NestJS', 'MongoDB'],
    visual: 'rules',
  },
  {
    id: 'node-mysql',
    number: '03',
    category: 'Proyecto personal · Código público',
    title: 'Aplicación con Node.js y MySQL',
    description: 'Proyecto full stack con React, un backend en Express y una base de datos relacional.',
    contribution: 'Incluyo este repositorio como muestra del código que conecta la interfaz, el servidor y la capa de datos.',
    decision: 'Usar una base relacional para modelar y consultar los datos, con Express como punto de entrada del backend.',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    visual: 'layers',
    source: 'https://github.com/VasquezMichael/Mern-stack-mysql',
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
