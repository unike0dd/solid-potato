(() => {
  "use strict";

  const translations = [
  [
    "One focused action can clear today’s largest bottleneck. Open the first item to see the recommended next step.",
    "Una acción enfocada puede resolver el mayor obstáculo de hoy. Abra el primer elemento para ver el próximo paso recomendado."
  ],
  [
    "Gabo Services is a resource-driven HR platform connecting professionals, growing businesses, and talent.",
    "Gabo Services es una plataforma de recursos humanos impulsada por recursos que conecta a profesionales, empresas en crecimiento y talento."
  ],
  [
    "Each workspace presents relevant information while respecting role and tenant boundaries.",
    "Cada espacio de trabajo presenta información pertinente y respeta los límites de cada función y organización."
  ],
  [
    "Bring recruiting, interviews, onboarding, and candidate communication into one workspace.",
    "Reúna el reclutamiento, las entrevistas, la incorporación y la comunicación con candidatos en un solo espacio."
  ],
  [
    "Create a strong profile, discover opportunities, and follow every step of your journey.",
    "Cree un perfil sólido, descubra oportunidades y siga cada etapa de su trayectoria."
  ],
  [
    "is prioritized by urgency and impact so you can act without searching through reports.",
    "se prioriza según la urgencia y el impacto para que pueda actuar sin buscar entre informes."
  ],
  [
    "View Platform Owner, IT Support, Applicant, and the four current HR plan experiences.",
    "Vea las experiencias del Propietario de la plataforma, Soporte de TI, Postulante y los cuatro planes actuales de RR. HH."
  ],
  [
    "Access practical HR resources and outstanding talent without enterprise complexity.",
    "Acceda a recursos prácticos de RR. HH. y talento sobresaliente sin la complejidad empresarial."
  ],
  [
    "Connecting businesses, professionals, services and customers around the world.",
    "Conectando empresas, profesionales, servicios y clientes en todo el mundo."
  ],
  [
    "Organize roles, talent, interviews, and decisions in one clear workflow.",
    "Organice puestos, talento, entrevistas y decisiones en un flujo de trabajo claro."
  ],
  [
    "A respectful journey with clear opportunities, progress, and next steps.",
    "Una trayectoria respetuosa con oportunidades, avances y próximos pasos claros."
  ],
  [
    "Guide people and teams through defined next steps and responsibilities.",
    "Guíe a las personas y los equipos mediante próximos pasos y responsabilidades definidos."
  ],
  [
    "Build credible talent pipelines and move every opportunity forward.",
    "Construya procesos de talento confiables e impulse cada oportunidad."
  ],
  [
    "Practical tools for recruiters, HR professionals, and consultants.",
    "Herramientas prácticas para reclutadores, profesionales de RR. HH. y consultores."
  ],
  [
    "Manage relationships, service health and the next promised action.",
    "Gestione relaciones, calidad del servicio y la próxima acción comprometida."
  ],
  [
    "Future roadmap: Recruitment Agency, HR Business, and Enterprise.",
    "Hoja de ruta futura: Agencia de reclutamiento, Empresa de RR. HH. y Corporación."
  ],
  [
    "See scope, delivery risk and milestones without switching tools.",
    "Consulte el alcance, el riesgo de entrega y los hitos sin cambiar de herramienta."
  ],
  [
    "Search qualified people and build reusable talent communities.",
    "Busque personas calificadas y cree comunidades de talento reutilizables."
  ],
  [
    "Plan headcount and guide candidates from application to offer.",
    "Planifique la plantilla y guíe a los candidatos desde la postulación hasta la oferta."
  ],
  [
    "Source, screen and move talent through every client pipeline.",
    "Busque, evalúe y avance talento en el proceso de cada cliente."
  ],
  [
    "Keep policies, acknowledgements and required actions current.",
    "Mantenga actualizadas las políticas, confirmaciones y acciones obligatorias."
  ],
  [
    "Give every new hire a clear, complete first-week experience.",
    "Ofrezca a cada nuevo empleado una primera semana clara y completa."
  ],
  [
    "Focused opportunities selected around your skills and goals.",
    "Oportunidades específicas seleccionadas según sus habilidades y objetivos."
  ],
  [
    "Keep important files organized, current and ready to share.",
    "Mantenga los archivos importantes organizados, actualizados y listos para compartir."
  ],
  [
    "Prioritize open roles, owners, budgets and hiring progress.",
    "Priorice puestos abiertos, responsables, presupuestos y avances de contratación."
  ],
  [
    "Monitor accepted offers, guarantees and recruiting revenue.",
    "Supervise ofertas aceptadas, garantías e ingresos por reclutamiento."
  ],
  [
    "Fill priority roles with a consistent candidate experience.",
    "Cubra puestos prioritarios con una experiencia coherente para los candidatos."
  ],
  [
    "Set up your Gabo Services account to access your workspace.",
    "Configure su cuenta de Gabo Services para acceder a su espacio de trabajo."
  ],
  [
    "Keep workforce activity visible, focused, and accountable.",
    "Mantenga la actividad laboral visible, enfocada y responsable."
  ],
  [
    "Create, send and track client billing from completed work.",
    "Cree, envíe y supervise la facturación de clientes por trabajos terminados."
  ],
  [
    "Coordinate panels, scorecards and candidate communication.",
    "Coordine paneles, evaluaciones y comunicación con candidatos."
  ],
  [
    "One reliable view of employment, team and contact details.",
    "Una vista confiable de los datos laborales, del equipo y de contacto."
  ],
  [
    "Resolve exceptions, approve leave and understand coverage.",
    "Resuelva excepciones, apruebe permisos y comprenda la cobertura."
  ],
  [
    "Turn workforce signals into clear, defensible decisions.",
    "Convierta las señales laborales en decisiones claras y fundamentadas."
  ],
  [
    "Use current workforce data to answer business questions.",
    "Use datos laborales actuales para responder preguntas empresariales."
  ],
  [
    "Present your experience, strengths and work preferences.",
    "Presente su experiencia, fortalezas y preferencias laborales."
  ],
  [
    "HR recruitment, onboarding, and workforce coordination.",
    "Reclutamiento, incorporación y coordinación de la fuerza laboral."
  ],
  [
    "Platform concept · Capabilities released progressively.",
    "Concepto de plataforma · Funciones publicadas progresivamente."
  ],
  [
    "Capture billable work and reimbursable costs by client.",
    "Registre por cliente el trabajo facturable y los gastos reembolsables."
  ],
  [
    "Understand sentiment and act on the themes that matter.",
    "Comprenda el sentir del equipo y actúe sobre los temas importantes."
  ],
  [
    "Compare promising roles and decide where to apply next.",
    "Compare puestos prometedores y decida dónde postularse."
  ],
  [
    "Track every application, next step and employer update.",
    "Supervise cada postulación, próximo paso y actualización del empleador."
  ],
  [
    "Organize independent recruiting activity with clarity.",
    "Organice con claridad la actividad de reclutamiento independiente."
  ],
  [
    "See candidates by stage and remove hiring bottlenecks.",
    "Vea candidatos por etapa y elimine obstáculos de contratación."
  ],
  [
    "Manage enrollment, eligibility and employee questions.",
    "Gestione inscripciones, elegibilidad y consultas de empleados."
  ],
  [
    "Keep goals, feedback and growth conversations moving.",
    "Mantenga en marcha los objetivos, comentarios y conversaciones de crecimiento."
  ],
  [
    "Manage employee records and today’s manager actions.",
    "Gestione los registros de empleados y las acciones gerenciales de hoy."
  ],
  [
    "Sign in to continue to your Gabo Services workspace.",
    "Inicie sesión para continuar a su espacio de trabajo de Gabo Services."
  ],
  [
    "Profile, opportunities, progress, and onboarding.",
    "Perfil, oportunidades, avances e incorporación."
  ],
  [
    "Professional for leadership. Friendly for people.",
    "Profesional para líderes. Amigable para las personas."
  ],
  [
    "Roles, candidates, onboarding, and team access.",
    "Puestos, candidatos, incorporación y acceso del equipo."
  ],
  [
    "Assigned work within approved responsibilities.",
    "Trabajo asignado dentro de responsabilidades autorizadas."
  ],
  [
    "Review changes and make the next pay run ready.",
    "Revise los cambios y prepare el próximo ciclo de nómina."
  ],
  [
    "The decisions that need your attention today.",
    "Las decisiones que requieren su atención hoy."
  ],
  [
    "The decisions that need your attention today.",
    "Las decisiones que requieren su atención hoy."
  ],
  [
    "A clearer path from recruitment to readiness.",
    "Un camino más claro desde el reclutamiento hasta la preparación."
  ],
  [
    "Technology supports professional judgment.",
    "La tecnología respalda el criterio profesional."
  ],
  [
    "Ordered by priority and recent activity",
    "Ordenado por prioridad y actividad reciente"
  ],
  [
    "Designed for people and growing teams",
    "Diseñado para personas y equipos en crecimiento"
  ],
  [
    "The right view for the work at hand.",
    "La vista correcta para el trabajo actual."
  ],
  [
    "Relevant work for each participant.",
    "Trabajo pertinente para cada participante."
  ],
  [
    "Capabilities released progressively",
    "Funciones publicadas progresivamente"
  ],
  [
    "Helpful guidance. Human decisions.",
    "Orientación útil. Decisiones humanas."
  ],
  [
    "Clear organizational boundaries.",
    "Límites organizacionales claros."
  ],
  [
    "People operations command center",
    "Centro de gestión de personal"
  ],
  [
    "Start simply. Grow with purpose.",
    "Empiece simple. Crezca con propósito."
  ],
  [
    "People Operations Specialist",
    "Especialista en gestión de personal"
  ],
  [
    "Return to Gabo Services home",
    "Volver al inicio de Gabo Services"
  ],
  [
    "Policy pack awaiting review",
    "Paquete de políticas pendiente de revisión"
  ],
  [
    "People, beautifully managed",
    "Personas, gestionadas con excelencia"
  ],
  [
    "Alternative sign-in methods",
    "Métodos alternativos de inicio de sesión"
  ],
  [
    "Three focused experiences.",
    "Tres experiencias enfocadas."
  ],
  [
    "View workspace dashboards",
    "Ver paneles de trabajo"
  ],
  [
    "Review from the beginning",
    "Revisar desde el inicio"
  ],
  [
    "Client feedback received",
    "Comentarios del cliente recibidos"
  ],
  [
    "One coordinated platform",
    "Una plataforma coordinada"
  ],
  [
    "Explore every dashboard.",
    "Explore cada panel."
  ],
  [
    "Northstar hiring sprint",
    "Campaña de contratación Northstar"
  ],
  [
    "Senior Product Designer",
    "Diseñador sénior de producto"
  ],
  [
    "People Operations Lead",
    "Líder de gestión de personal"
  ],
  [
    "Independent Recruiter",
    "Reclutador independiente"
  ],
  [
    "Role-based workspaces",
    "Espacios por función"
  ],
  [
    "At least 8 characters",
    "Al menos 8 caracteres"
  ],
  [
    "creating your account",
    "crear su cuenta"
  ],
  [
    "Your recruiting desk",
    "Su centro de reclutamiento"
  ],
  [
    "Welcome back, Jordan",
    "Bienvenido de nuevo, Jordan"
  ],
  [
    "Product organization",
    "Organización de producto"
  ],
  [
    "Explore the platform",
    "Explorar la plataforma"
  ],
  [
    "Create your account.",
    "Cree su cuenta."
  ],
  [
    "Recruiting pipeline",
    "Proceso de reclutamiento"
  ],
  [
    "View recommendation",
    "Ver recomendación"
  ],
  [
    "changes need review",
    "cambios requieren revisión"
  ],
  [
    "Warehouse associate",
    "Auxiliar de almacén"
  ],
  [
    "notifications ready",
    "notificaciones listas"
  ],
  [
    "Good morning, Maya",
    "Buenos días, Maya"
  ],
  [
    "Schedule interview",
    "Programar entrevista"
  ],
  [
    "Applicant / Talent",
    "Postulante / Talento"
  ],
  [
    "Interactive sample",
    "Muestra interactiva"
  ],
  [
    "Back to dashboards",
    "Volver a los paneles"
  ],
  [
    "Globally connected",
    "Conectados globalmente"
  ],
  [
    "Compliance center",
    "Centro de cumplimiento"
  ],
  [
    "Placements & fees",
    "Colocaciones y honorarios"
  ],
  [
    "Time & attendance",
    "Tiempo y asistencia"
  ],
  [
    "Active candidates",
    "Candidatos activos"
  ],
  [
    "Add one reference",
    "Agregue una referencia"
  ],
  [
    "Time-off coverage",
    "Cobertura de ausencias"
  ],
  [
    "Consumer / Talent",
    "Consumidor / Talento"
  ],
  [
    "Human opportunity",
    "Oportunidad humana"
  ],
  [
    "clearly connected",
    "claramente conectada"
  ],
  [
    "Workforce support",
    "Apoyo laboral"
  ],
  [
    "Human accountable",
    "Responsabilidad humana"
  ],
  [
    "For professionals",
    "Para profesionales"
  ],
  [
    "For organizations",
    "Para organizaciones"
  ],
  [
    "See the workspace",
    "Ver el espacio"
  ],
  [
    "or use your email",
    "o use su correo electrónico"
  ],
  [
    "Company overview",
    "Resumen de la empresa"
  ],
  [
    "Client workspace",
    "Espacio de clientes"
  ],
  [
    "Interview center",
    "Centro de entrevistas"
  ],
  [
    "Job requisitions",
    "Solicitudes de empleo"
  ],
  [
    "People directory",
    "Directorio de personal"
  ],
  [
    "People analytics",
    "Analítica de personal"
  ],
  [
    "Open requisition",
    "Abrir solicitud"
  ],
  [
    "Record placement",
    "Registrar colocación"
  ],
  [
    "Start onboarding",
    "Iniciar incorporación"
  ],
  [
    "Start assessment",
    "Iniciar evaluación"
  ],
  [
    "Profile strength",
    "Solidez del perfil"
  ],
  [
    "Atlas onboarding",
    "Incorporación de Atlas"
  ],
  [
    "Brightline audit",
    "Auditoría de Brightline"
  ],
  [
    "interviews today",
    "entrevistas hoy"
  ],
  [
    "Payroll approval",
    "Aprobación de nómina"
  ],
  [
    "Talent Associate",
    "Asociado de talento"
  ],
  [
    "Platform concept",
    "Concepto de plataforma"
  ],
  [
    "Your destination",
    "Su destino"
  ],
  [
    "Time & expenses",
    "Tiempo y gastos"
  ],
  [
    "Upload document",
    "Subir documento"
  ],
  [
    "Review requests",
    "Revisar solicitudes"
  ],
  [
    "Open enrollment",
    "Abrir inscripción"
  ],
  [
    "Set preferences",
    "Definir preferencias"
  ],
  [
    "Add application",
    "Agregar postulación"
  ],
  [
    "Monthly revenue",
    "Ingresos mensuales"
  ],
  [
    "Client accounts",
    "Cuentas de clientes"
  ],
  [
    "HR Professional",
    "Profesional de RR. HH."
  ],
  [
    "Better together",
    "Mejor juntos"
  ],
  [
    "For individuals",
    "Para personas"
  ],
  [
    "Open dashboards",
    "Abrir paneles"
  ],
  [
    "View dashboards",
    "Ver paneles"
  ],
  [
    "Having trouble?",
    "¿Tiene problemas?"
  ],
  [
    "Daily overview",
    "Resumen diario"
  ],
  [
    "Candidate desk",
    "Centro de candidatos"
  ],
  [
    "Best next move",
    "Mejor próximo paso"
  ],
  [
    "Move candidate",
    "Mover candidato"
  ],
  [
    "Review payroll",
    "Revisar nómina"
  ],
  [
    "Active clients",
    "Clientes activos"
  ],
  [
    "Placement fees",
    "Honorarios por colocación"
  ],
  [
    "Open positions",
    "Puestos abiertos"
  ],
  [
    "Time off today",
    "Ausencias hoy"
  ],
  [
    "need attention",
    "requieren atención"
  ],
  [
    "HR Coordinator",
    "Coordinador de RR. HH."
  ],
  [
    "Task completed",
    "Tarea completada"
  ],
  [
    "Filters opened",
    "Filtros abiertos"
  ],
  [
    "No items match",
    "Ningún elemento coincide con"
  ],
  [
    "Independent HR",
    "RR. HH. independiente"
  ],
  [
    "Open dashboard",
    "Abrir panel"
  ],
  [
    "Create account",
    "Crear cuenta"
  ],
  [
    "Account access",
    "Acceso a la cuenta"
  ],
  [
    "Your business.",
    "Su empresa."
  ],
  [
    "Discover jobs",
    "Descubrir empleos"
  ],
  [
    "Add candidate",
    "Agregar candidato"
  ],
  [
    "Create review",
    "Crear evaluación"
  ],
  [
    "Create report",
    "Crear informe"
  ],
  [
    "Open projects",
    "Proyectos abiertos"
  ],
  [
    "Open searches",
    "Búsquedas abiertas"
  ],
  [
    "Payroll ready",
    "Nómina preparada"
  ],
  [
    "Profile views",
    "Vistas del perfil"
  ],
  [
    "items pending",
    "elementos pendientes"
  ],
  [
    "Customer team",
    "Equipo de atención al cliente"
  ],
  [
    "Task restored",
    "Tarea restaurada"
  ],
  [
    "SMART INSIGHT",
    "IDEA INTELIGENTE"
  ],
  [
    "Premium plans",
    "Planes premium"
  ],
  [
    "Who it serves",
    "A quién sirve"
  ],
  [
    "Welcome back.",
    "Bienvenido de nuevo."
  ],
  [
    "Email address",
    "Correo electrónico"
  ],
  [
    "Your profile",
    "Su perfil"
  ],
  [
    "Next actions",
    "Próximas acciones"
  ],
  [
    "Launch pulse",
    "Lanzar encuesta"
  ],
  [
    "Build report",
    "Crear informe"
  ],
  [
    "Add employee",
    "Agregar empleado"
  ],
  [
    "Edit profile",
    "Editar perfil"
  ],
  [
    "Compare jobs",
    "Comparar empleos"
  ],
  [
    "Team members",
    "Miembros del equipo"
  ],
  [
    "this quarter",
    "este trimestre"
  ],
  [
    "Top quartile",
    "Cuartil superior"
  ],
  [
    "Next Tuesday",
    "El próximo martes"
  ],
  [
    "Data Analyst",
    "Analista de datos"
  ],
  [
    "Needs action",
    "Requiere acción"
  ],
  [
    "Interviewing",
    "Entrevistando"
  ],
  [
    "Applications",
    "Postulaciones"
  ],
  [
    "Growing SMBs",
    "PyMEs en crecimiento"
  ],
  [
    "Professional",
    "Profesional"
  ],
  [
    "People first",
    "Las personas primero"
  ],
  [
    "Tenant-aware",
    "Consciente de la organización"
  ],
  [
    "Role-focused",
    "Enfocado por función"
  ],
  [
    "Talent pool",
    "Banco de talento"
  ],
  [
    "Create task",
    "Crear tarea"
  ],
  [
    "New project",
    "Nuevo proyecto"
  ],
  [
    "New invoice",
    "Nueva factura"
  ],
  [
    "Add control",
    "Agregar control"
  ],
  [
    "Performance",
    "Desempeño"
  ],
  [
    "Assessments",
    "Evaluaciones"
  ],
  [
    "Growing SMB",
    "PyME en crecimiento"
  ],
  [
    "Independent",
    "Independiente"
  ],
  [
    "Recruitment",
    "Reclutamiento"
  ],
  [
    "Freelancers",
    "Freelancers"
  ],
  [
    "Remember me",
    "Recordarme"
  ],
  [
    "Saved jobs",
    "Empleos guardados"
  ],
  [
    "Add client",
    "Agregar cliente"
  ],
  [
    "Add talent",
    "Agregar talento"
  ],
  [
    "Add person",
    "Agregar persona"
  ],
  [
    "Create job",
    "Crear empleo"
  ],
  [
    "Open roles",
    "Puestos abiertos"
  ],
  [
    "this month",
    "este mes"
  ],
  [
    "candidates",
    "candidatos"
  ],
  [
    "Operations",
    "Operaciones"
  ],
  [
    "applicants",
    "postulantes"
  ],
  [
    "Candidates",
    "Candidatos"
  ],
  [
    "Interviews",
    "Entrevistas"
  ],
  [
    "Recruiting",
    "Reclutamiento"
  ],
  [
    "Onboarding",
    "Incorporación"
  ],
  [
    "Engagement",
    "Compromiso"
  ],
  [
    "Compliance",
    "Cumplimiento"
  ],
  [
    "Workspaces",
    "Espacios de trabajo"
  ],
  [
    "Connected.",
    "Conectada."
  ],
  [
    "signing in",
    "iniciar sesión"
  ],
  [
    "Headcount",
    "Plantilla"
  ],
  [
    "Retention",
    "Retención"
  ],
  [
    "this week",
    "esta semana"
  ],
  [
    "in review",
    "en revisión"
  ],
  [
    "employees",
    "empleados"
  ],
  [
    "Interview",
    "Entrevista"
  ],
  [
    "Screening",
    "Evaluación"
  ],
  [
    "Due today",
    "Vence hoy"
  ],
  [
    "workspace",
    "espacio de trabajo"
  ],
  [
    "dashboard",
    "panel"
  ],
  [
    "This week",
    "Esta semana"
  ],
  [
    "Documents",
    "Documentos"
  ],
  [
    "Freelance",
    "Freelance"
  ],
  [
    "WORKSPACE",
    "ESPACIO DE TRABAJO"
  ],
  [
    "Full name",
    "Nombre completo"
  ],
  [
    "Log time",
    "Registrar tiempo"
  ],
  [
    "Post job",
    "Publicar empleo"
  ],
  [
    "priority",
    "prioritarios"
  ],
  [
    "on track",
    "en curso"
  ],
  [
    "openings",
    "vacantes"
  ],
  [
    "On track",
    "En curso"
  ],
  [
    "Priority",
    "Prioridad"
  ],
  [
    "Sourcing",
    "Búsqueda"
  ],
  [
    "Progress",
    "Progreso"
  ],
  [
    "Settings",
    "Configuración"
  ],
  [
    "Overview",
    "Resumen"
  ],
  [
    "Projects",
    "Proyectos"
  ],
  [
    "Invoices",
    "Facturas"
  ],
  [
    "Pipeline",
    "Proceso"
  ],
  [
    "Benefits",
    "Beneficios"
  ],
  [
    "Business",
    "Empresa"
  ],
  [
    "Platform",
    "Plataforma"
  ],
  [
    "Password",
    "Contraseña"
  ],
  [
    "I'm here",
    "Estoy aquí"
  ],
  [
    "My team",
    "Mi equipo"
  ],
  [
    "of goal",
    "del objetivo"
  ],
  [
    "of team",
    "del equipo"
  ],
  [
    "actions",
    "acciones"
  ],
  [
    "Healthy",
    "Saludable"
  ],
  [
    "Review ",
    "Revisar "
  ],
  [
    "Clients",
    "Clientes"
  ],
  [
    "Payroll",
    "Nómina"
  ],
  [
    "Reports",
    "Informes"
  ],
  [
    "Profile",
    "Perfil"
  ],
  [
    "Recruit",
    "Reclutar"
  ],
  [
    "Onboard",
    "Incorporar"
  ],
  [
    "Support",
    "Apoyar"
  ],
  [
    "Sign in",
    "Iniciar sesión"
  ],
  [
    "points",
    "puntos"
  ],
  [
    "people",
    "personas"
  ],
  [
    "Hybrid",
    "Híbrido"
  ],
  [
    "Remote",
    "Remoto"
  ],
  [
    "Review",
    "Revisar"
  ],
  [
    "opened",
    "abierto"
  ],
  [
    "Filter",
    "Filtrar"
  ],
  [
    "Status",
    "Estado"
  ],
  [
    "Search",
    "Buscar"
  ],
  [
    "Hiring",
    "Contratación"
  ],
  [
    "HR Pro",
    "RR. HH. Pro"
  ],
  [
    "Talent",
    "Talento"
  ],
  [
    "today",
    "hoy"
  ],
  [
    "Saved",
    "Guardado"
  ],
  [
    "Today",
    "Hoy"
  ],
  [
    "Staff",
    "Personal"
  ],
  [
    "Plans",
    "Planes"
  ],
  [
    "About",
    "Acerca de"
  ],
  [
    "after",
    "después de"
  ],
  [
    "Light",
    "Claro"
  ],
  [
    "Item",
    "Elemento"
  ],
  [
    "Solo",
    "Individual"
  ],
  [
    "Menu",
    "Menú"
  ],
  [
    "Dark",
    "Oscuro"
  ],
  [
    "Interactive preview · Sample data only.",
    "Vista previa interactiva · Solo datos de muestra."
  ],
  [
    "Preview dashboard",
    "Vista previa del panel"
  ],
  [
    "Choose a workspace to preview.",
    "Elija un espacio de trabajo para explorar."
  ],
  [
    "Preview only. No account is created. Sample details are provided below.",
    "Solo vista previa. No se crea ninguna cuenta. A continuación se muestran datos de ejemplo."
  ],
  [
    "Use the sample details to explore your selected workspace.",
    "Use los datos de ejemplo para explorar el espacio de trabajo seleccionado."
  ],
  [
    "Create a new account",
    "Crear una cuenta nueva"
  ],
  [
    "Select a workspace to continue.",
    "Seleccione un espacio de trabajo para continuar."
  ],
  [
    "Sample email address",
    "Correo electrónico de ejemplo"
  ],
  [
    "Sample password",
    "Contraseña de ejemplo"
  ],
  [
    "Explore the five workspace previews with sample data.",
    "Explore las cinco vistas previas con datos de muestra."
  ],
  [
    "Local preview · No account required",
    "Vista previa local · No se requiere cuenta"
  ],
  [
    "Return to home",
    "Volver al inicio"
  ],
  [
    "Sign in or create account preview | Gabo Services",
    "Vista previa de acceso o creación de cuenta | Gabo Services"
  ]
];
  const dictionary = new Map(translations);
  const escapePattern = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp([...dictionary.keys()].sort((a, b) => b.length - a.length).map(escapePattern).join("|"), "g");
  const root = document.documentElement;
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const title = document.title;
  const description = document.querySelector('meta[name="description"]');
  const descriptionText = description?.content;

  function readPreference(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  }
  function savePreference(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Preferences are optional. */ }
  }
  let language = readPreference("gabo-language", "en") === "es" ? "es" : "en";
  let theme = readPreference("gabo-theme", "light") === "dark" ? "dark" : "light";
  const convert = value => language === "es" ? value.replace(pattern, match => dictionary.get(match)) : value;

  const controls = document.createElement("div");
  controls.className = "ui-preferences";
  controls.dataset.uiControl = "";
  controls.innerHTML = '<button class="ui-toggle" id="languageToggle" type="button">EN</button><button class="ui-toggle" id="themeToggle" type="button">Light</button>';
  (document.querySelector(".top-actions, .site-header, .auth-side") || document.body).appendChild(controls);
  const languageButton = controls.querySelector("#languageToggle");
  const themeButton = controls.querySelector("#themeToggle");

  function translateNode(node) {
    if (!node.nodeValue?.trim() || node.parentElement?.closest("script, style, noscript, [data-ui-control]")) return;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const value = convert(originals.get(node).replace(/\s+/g, " "));
    if (node.nodeValue !== value) node.nodeValue = value;
  }

  function translateTree(element) {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateNode(node);
    const targets = [...element.querySelectorAll("[placeholder], [aria-label]")];
    if (element.matches?.("[placeholder], [aria-label]")) targets.push(element);
    for (const target of targets) {
      if (target.closest("[data-ui-control]")) continue;
      if (!attributes.has(target)) attributes.set(target, new Map());
      const saved = attributes.get(target);
      for (const name of ["placeholder", "aria-label"]) {
        if (!target.hasAttribute(name)) continue;
        if (!saved.has(name)) saved.set(name, target.getAttribute(name));
        target.setAttribute(name, convert(saved.get(name)));
      }
    }
  }

  function applyTheme() {
    root.dataset.theme = theme;
    themeButton.textContent = language === "es" ? (theme === "light" ? "Claro" : "Oscuro") : (theme === "light" ? "Light" : "Dark");
    themeButton.setAttribute("aria-label", language === "es" ? (theme === "light" ? "Cambiar a tema oscuro" : "Cambiar a tema claro") : (theme === "light" ? "Switch to dark theme" : "Switch to light theme"));
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#121b22" : "#153f36");
  }

  function applyLanguage() {
    root.lang = language;
    languageButton.textContent = language.toUpperCase();
    languageButton.setAttribute("aria-label", language === "en" ? "Cambiar idioma a español" : "Switch language to English");
    document.title = convert(title);
    if (description) description.content = convert(descriptionText);
    translateTree(document.body);
    applyTheme();
  }

  languageButton.addEventListener("click", () => {
    language = language === "en" ? "es" : "en";
    savePreference("gabo-language", language);
    applyLanguage();
  });
  themeButton.addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    savePreference("gabo-theme", theme);
    applyTheme();
  });

  new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) {
      if (node.nodeType === Node.TEXT_NODE) translateNode(node);
      else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
    }
  }).observe(document.body, { childList: true, subtree: true });
  applyLanguage();
})();
