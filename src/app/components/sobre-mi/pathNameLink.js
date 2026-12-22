export const pathNameLink = [
  {
    sectionName: "index",
    color: "var(--accent-color-cream)",
    items: [
      {
        itemName: "index",
        contentItem: "",
      },
    ],
  },
  {
    sectionName: "formación-experiencia",
    color: "var(--accent-color-dark-purple)",
    items: [
      {
        itemName: "experiencia_laboral",
        contentItem: [
          {
            titulo: "TECH LEAD BACKEND DEVELOPER SPECIALIST",
            entidad: "RIMAC SEGUROS Y REASEGUROS",
            periodo: "Enero 2025 - Presente",
            logros: [
              "Lidero equipos backend que construyen y mantienen plataformas de alta disponibilidad.",
              "Defino la arquitectura de los microservicios con AWS CDK, EKS y Step Functions.",
              "Convierto necesidades de negocio en tareas técnicas documentadas y estimadas, y coordino varios frentes.",
              "Defino los estándares de desarrollo y los patrones de resiliencia: Circuit Breaker y Fallbacks.",
              "Apoyo la optimización de procesos con Camunda y uso IA para reducir desarrollo manual.",
            ],
          },
          {
            titulo: "ANALISTA TÉCNICO BACKEND SSR",
            entidad: "INDRA",
            cliente: "Rimac Seguros",
            periodo: "Julio 2023 - Diciembre 2024",
            logros: [
              "Desarrollé servicios con Node.js, TypeScript, API Gateway, EventBridge y SQS.",
              "Diseñé APIs e integré servicios de AWS, con Cognito para la seguridad.",
              "Trabajé con RDS, DynamoDB y Redis.",
            ],
          },
          {
            titulo: "ANALISTA DE INCIDENTES / FULLSTACK DEVELOPER",
            entidad: "CHAZKI",
            periodo: "Mayo 2022 - Julio 2023",
            logros: [
              "Coordiné al equipo de soporte durante un año.",
              "Resolví incidentes en plataformas operativas e implementé monitoreo proactivo.",
              "Creé herramientas para resolver incidentes más rápido, con React, Node.js, PostgreSQL, MongoDB y Google Cloud.",
            ],
          },
          {
            titulo: "ANALISTA PROGRAMADOR FULL STACK",
            entidad: "ODYBANK",
            cliente: "Unibanca",
            periodo: "Octubre 2021 - Marzo 2022",
            logros: [
              "Desarrollé aplicaciones financieras y pasarelas de pago con Java Spring Boot, Angular y SQL.",
              "Implementé la lógica de transacciones, abonos y seguimiento de demoras.",
            ],
          },
        ],
      },
      {
        itemName: "formación_académica",
        contentItem: [
          {
            titulo: "INGENIERÍA DE SISTEMAS",
            entidad: "UNIVERSIDAD NACIONAL MAYOR DE SAN MARCOS",
            periodo: "2018 - 2023",
            cuerpo: "Bachiller en Ingeniería de Sistemas.",
          },
          {
            titulo: "CERTIFICACIONES",
            logros: [
              "Camunda 7 Platform for Developers",
              "Scrum Fundamentals",
              "Programming with JavaScript",
              "Introduction to Front-End Development",
            ],
          },
        ],
      },
    ],
  },
  {
    sectionName: "aptitudes",
    color: "var(--accent-color-green)",
    items: [
      {
        itemName: "stack",
        contentItem: [
          {
            categoria: "Backend",
            valores: "Node.js, TypeScript, Java (Spring Boot)",
          },
          {
            categoria: "AWS",
            valores:
              "CDK, EKS, Lambda, API Gateway, Step Functions, EventBridge, SQS, Cognito",
          },
          {
            categoria: "Datos",
            valores: "RDS, PostgreSQL, DynamoDB, MongoDB, Redis",
          },
          {
            categoria: "Procesos y calidad",
            valores:
              "Camunda 7, pruebas unitarias, de integración y E2E, Docker, CI/CD",
          },
          {
            categoria: "Frontend",
            valores: "React, Angular",
          },
        ],
      },
    ],
  },
];
