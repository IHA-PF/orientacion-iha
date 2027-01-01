/* IHA · portada y orientación interactiva (https://ihasolucioneslegales.com.co/).
   Los textos están aquí en español. Las otras lenguas viven en tr-en.js, tr-fr.js y tr-pt.js con el texto español como clave:
   si cambia un texto aquí, cambie también su clave allí. Las fichas, servicios, pruebas, preguntas y la guía completa
   tienen página propia (vea iha-routes.js) y no se repiten en este archivo. */
(() => {
  "use strict";
  var a = {
    brandSub: { es: "Asesoría jurídica en vivienda turística y plataformas · Medellín" },
    t2: { es: "Especializados en protección al consumidor y plataformas digitales." },
    t3: { es: "Español, inglés, francés y portugués." },
    back: { es: "Atrás" },
    home: { es: "Volver al inicio" },
    sheet: { es: "Ficha de orientación" },
    folio: { es: "Folio" },
    check: { es: "Aspectos por verificar" },
    now: { es: "Actuaciones recomendadas" },
    route: { es: "Vía de actuación probable" },
    rec: { es: "Servicio recomendado" },
    from: { es: "Honorarios" },
    yourAns: { es: "Sus respuestas" },
    sendWa: { es: "Enviar mi ficha por WhatsApp" },
    copy: { es: "Copiar la ficha" },
    copied: { es: "Ficha copiada." },
    copyFail: { es: "Seleccione el texto y cópielo con el teclado." },
    privacy: {
      es: "Esta página no conserva sus respuestas. Si nos remite la ficha, utilizamos sus datos únicamente para orientarle (Ley 1581 de 2012) y puede solicitar su supresión en cualquier momento.",
    },
    noPromise: {
      es: "Orientación general; no constituye un concepto jurídico. No garantizamos resultados: le informamos con claridad de las posibilidades del caso y de los honorarios.",
    },
    foot1: { es: "Medellín, Colombia · Abogados colombianos especializados en vivienda turística y plataformas digitales." },
    foot2: { es: "Orientación general; no sustituye un concepto jurídico. Las normas pueden modificarse: verificamos su caso antes de cualquier actuación." },
    waHello: { es: "Buenos días. He completado la orientación en línea y deseo concertar una cita." },
    waRes: { es: "Resultado" },
    waSvc: { es: "Servicio sugerido" },
    waProfile: { es: "Tema" },
    all: { es: "Todos" },
    rights: { es: "Marco legal" },
    deadlines: { es: "Plazos relevantes" },
    where: { es: "Dónde y cómo presentar la reclamación" },
    docs: { es: "Documentos que debe reunir" },
    sources: { es: "Fuentes" },
    validated: {
      es: "Información general sobre normas vigentes. Las normas pueden modificarse: nuestros abogados verifican su caso antes de cualquier actuación.",
    },
    skip: { es: "Ir al contenido" },
    brandAria: { es: "IHA, ir al inicio" },
    navAria: { es: "Navegación principal" },
    langAria: { es: "Idioma" },
    navHome: { es: "Inicio" },
    navGuide: { es: "Guía" },
    kick_anfitrion: { es: "Anfitriones e inversionistas" },
    kick_consumidor: { es: "Consumidores" },
    kick_plataforma: { es: "Usuarios de plataformas" },
    go: { es: "Iniciar" },
    restart: { es: "Reiniciar" },
    stepOf: { es: "Pregunta {n} de {m}" },
    priv1: { es: "No conservamos sus respuestas." },
    sGreen: { es: "Sin urgencia" },
    sOrange: { es: "Verificar a la brevedad" },
    sRed: { es: "Actuación inmediata" },
    srRed: { es: "Urgente: " },
    srOrange: { es: "Por verificar: " },
    srGreen: { es: "En orden: " },
    detailH: { es: "Detalle de su situación" },
    yourCase: { es: "Su caso" },
    waOrigin: { es: "Origen" },
    claimH: { es: "Su reclamación escrita, lista para su envío" },
    claimTag: { es: "Sin costo" },
    claimSub: {
      es: "Complete los datos y copie el texto. Remítalo a la empresa por un medio que deje constancia, como el correo electrónico o su formulario de PQR, y conserve la copia.",
    },
    claimEs: {
      es: "",
      en: "The letter is in Spanish because it is addressed to a Colombian company.",
      fr: "La lettre est en espagnol car elle s’adresse à une entreprise colombienne.",
      pt: "A carta está em espanhol porque é dirigida a uma empresa colombiana.",
    },
    claimPriv: { es: "Estos datos no se envían ni se conservan: el texto se genera en su pantalla." },
    fNombre: { es: "Nombre completo" },
    fDoc: { es: "Documento (tipo y número)" },
    fCiudad: { es: "Ciudad" },
    fEmpresa: { es: "Empresa contra la que se reclama" },
    fRef: { es: "Número de pedido, reserva o factura" },
    fFecha: { es: "Fecha de la compra o de los hechos" },
    fValor: { es: "Valor pagado" },
    fHechos: { es: "Exposición breve de los hechos" },
    fPide: { es: "Pretensión" },
    fOtra: { es: "Su solicitud" },
    fContacto: { es: "Correo o teléfono para la respuesta" },
    fAnexos: { es: "Documentos que adjunta" },
    pDevolucion: { es: "Reembolso de las sumas pagadas" },
    pCumplimiento: { es: "Cumplimiento de lo ofrecido" },
    pGarantia: { es: "Reparación o cambio (garantía)" },
    pOtra: { es: "Otra solicitud" },
    copyClaim: { es: "Copiar la reclamación" },
    claimCopied: { es: "Reclamación copiada" },
    preview: { es: "Vista previa" },
    draftEye: { es: "Revisión interna" },
    draftH: { es: "Modelo de reclamación escrita" },
    draftBanner: { es: "Borrador para revisión de la abogada. Los clientes no ven este modelo hasta que se active." },
    draftScope: {
      es: "Se ofrece únicamente en 12 situaciones en las que la reclamación directa se basa en el Estatuto del Consumidor (Ley 1480), y solo si la persona aún no ha reclamado por escrito. Vuelos, buses, bancos, salud, servicios públicos, telecomunicaciones, datos personales y SOAT tienen otro régimen.",
    },
    draftSit: { es: "Situación de ejemplo" },
    themeLbl: { es: "Modo oscuro" },
    sosAria: { es: "Líneas de emergencia en Colombia" },
    sosTitle: { es: "Emergencias en Colombia" },
    sosLead: { es: "Si usted u otra persona se encuentra en peligro, llame de inmediato. La orientación jurídica puede esperar." },
    sos123: { es: "Emergencias generales: Policía, ambulancia y bomberos." },
    sos155: { es: "Mujeres víctimas de violencia: orientación y apoyo." },
    sos165: { es: "Extorsión y secuestro (Gaula, Policía Nacional)." },
    sos141: { es: "Protección de niñas, niños y adolescentes (ICBF)." },
    sosFree: { es: "Gratuita, las 24 horas, en todo el país" },
    sosCall: { es: "Llamar" },
    sosClose: { es: "Cerrar" },
    sosFoot: { es: "Una vez a salvo, regrese a esta página: le orientamos sin costo." },
    trNote: {
      es: "",
      en: "Reference translation of Colombian rules: the Spanish legal text prevails.",
      fr: "Traduction indicative des règles colombiennes : le texte juridique espagnol fait foi.",
      pt: "Tradução de referência das normas colombianas: o texto jurídico em espanhol prevalece.",
    },
    updated: { es: "Información actualizada al {d}." },
    ctaSend: { es: "Enviar mi ficha" },
    sendH: { es: "Enviar mi ficha a IHA" },
    sendP: { es: "Respondemos por el mismo medio, en horario hábil de Colombia. La orientación inicial no tiene costo." },
    consentTxt: {
      es: "Autorizo a IHA GROUP S.A.S. a usar los datos de mi ficha y de nuestra conversación solo para orientarme y responderme (Ley 1581 de 2012). Puedo pedir que los corrijan o borren cuando quiera, escribiendo a {email}. Mis mensajes pasan por WhatsApp o el correo electrónico, cuyos servidores están fuera de Colombia.",
    },
    consentNeed: { es: "Marque la casilla de autorización para enviar." },
    sendMail: { es: "Enviar por correo" },
    mailSubj: { es: "Ficha de orientación IHA" },
    privacyLink: { es: "Política de datos" },
    footHow: { es: "Nuestro método" },
    footNov: { es: "Novedades para anfitriones" },
    footContact: { es: "Contacto, peticiones y reclamos" },
    footTerms: { es: "Términos" },
    footLinks: { es: "Enlaces del sitio" },
    howT: { es: "Nuestro método" },
    howEye: { es: "IHA Soluciones Legales" },
    howLead: {
      es: "Asesoramos a personas y empresas en conflictos con plataformas digitales en Colombia. La orientación es gratuita; los servicios jurídicos tienen honorarios fijos publicados, que le confirmamos por escrito antes de iniciar.",
    },
    howStepsH: { es: "Procedimiento" },
    howSteps: {
      es: [
        "Obtiene su ficha sin costo, sin registro y sin facilitar datos.",
        "Si desea asistencia, puede remitirnos la ficha por correo electrónico o WhatsApp, previa autorización del uso de sus datos.",
        "Verificamos si su caso corresponde a nuestras áreas de práctica. De lo contrario, le indicamos a quién puede acudir.",
        "Le remitimos por escrito el alcance, los honorarios y los plazos. Ningún servicio se inicia sin su aceptación.",
        "Toda opinión jurídica es emitida por nuestros abogados colombianos. El resto del equipo orienta, organiza los documentos y traduce.",
      ],
    },
    howLevelsH: { es: "Alcance de cada servicio" },
    tagFree: { es: "Sin costo" },
    tagQuote: { es: "Con honorarios" },
    howLevels: {
      es: [
        ["Información general", "Guía de derechos: normas, plazos y fuentes de aplicación general.", 0],
        ["Orientación inicial", "Ficha elaborada según sus respuestas: aspectos por verificar y actuaciones recomendadas. No constituye un concepto jurídico sobre su caso.", 0],
        ["Asesoría", "Un abogado del equipo examina sus documentos y emite su concepto sobre el caso concreto.", 1],
        ["Documentos", "Reclamaciones, derechos de petición, contratos y poderes redactados o revisados por nuestros abogados.", 1],
        ["Representación", "Un abogado del equipo actúa en su nombre ante la empresa o la autoridad, con poder firmado.", 1],
      ],
    },
    howNotH: { es: "Límites de nuestra intervención" },
    howNot: {
      es: [
        "No generamos respuestas automáticas sobre su caso: la ficha sigue un cuestionario fijo, con fuentes citadas y fecha de actualización.",
        "No garantizamos resultados: le informamos con claridad de las posibilidades del caso.",
        "La ficha gratuita constituye orientación general y no un concepto jurídico sobre su caso.",
        "No tratamos la relación laboral de conductores y repartidores; le indicamos la autoridad competente.",
        "No conservamos las respuestas de la ficha. Solo conservamos la inscripción a las alertas, si usted la solicita y la autoriza.",
        "Ninguna decisión sobre su caso se adopta de forma automatizada. Podemos utilizar herramientas de inteligencia artificial para preparar textos, pero todo lo que le entregamos en un servicio profesional lo revisa una abogada, que responde por ello. No ingresamos sus datos personales en esas herramientas sin su autorización.",
      ],
    },
    howDataH: { es: "Sus datos" },
    howData: {
      es: "Esta página no utiliza cookies ni conserva sus respuestas, salvo la inscripción a las alertas, que se conserva únicamente con su autorización. Si nos escribe, utilizamos sus datos únicamente para atender su caso (Ley 1581 de 2012) y puede solicitar su corrección o supresión.",
    },
    howContactH: { es: "Contacto, peticiones y reclamos" },
    howContact: {
      es: "Diríjase a {email}. Por el mismo correo puede presentar una petición, queja o reclamo (PQR) sobre nuestro servicio; respondemos en un máximo de 15 días hábiles.",
    },
    howCompanyH: { es: "La empresa" },
    lastUpd: { es: "Última actualización: {d}." },
    termsT: { es: "Términos y condiciones" },
    terms: {
      es: [
        [
          "Identificación del prestador",
          "Este sitio es de IHA GROUP S.A.S. (nombre comercial: IHA Soluciones Legales), NIT 900.365.039-8, con domicilio en Medellín (Antioquia), Colombia. Contacto: {email} y WhatsApp +57 314 314 1956. Al utilizar el sitio o contratar un servicio, usted acepta estos términos.",
        ],
        [
          "Orientación gratuita",
          "Las fichas, la guía, la autoevaluación de cumplimiento, las calculadoras y la carta de reclamación constituyen información general sobre normas colombianas, actualizada a la fecha que indica cada página. No son un concepto jurídico sobre su caso ni crean una relación abogado-cliente. Las herramientas ofrecen resultados aproximados: antes de actuar en un caso concreto, confírmelo con un abogado.",
        ],
        [
          "Asistente automático",
          "El asistente del sitio es un programa de inteligencia artificial que responde con la información general publicada aquí. Puede equivocarse u omitir detalles, no es asesoría jurídica sobre su caso, no crea una relación entre abogado y cliente y no sustituye la revisión de una abogada. Verifique la ficha que cita antes de actuar. Puede limitar el número de mensajes por día o dejar de estar disponible.",
        ],
        [
          "Uso del sitio",
          "El acceso al sitio es gratuito y no exige registro. Utilícelo de forma lícita y no envíe datos de terceros sin su autorización. Los textos, diseños, guías y modelos son de IHA: puede compartir las fichas citando la fuente; los modelos de documentos adquiridos son para su uso propio.",
        ],
        [
          "Contratación de servicios profesionales",
          "Cada servicio tiene honorarios fijos publicados en pesos colombianos, IVA incluido; el valor en dólares es indicativo. Antes de iniciar le enviamos por escrito lo que incluye, lo que no incluye, los honorarios y el plazo. El contrato se perfecciona cuando usted acepta ese alcance por escrito, por WhatsApp o por correo, mensajes que tienen plena validez (Ley 527 de 1999), y paga. Recibe factura electrónica. Los plazos rigen mientras dispongamos de capacidad: si hay lista de espera, se lo informamos antes de cobrar.",
        ],
        [
          "Conceptos no incluidos en los honorarios",
          "Multas, sanciones, tasas, derechos de trámite, traducciones oficiales, apostillas y gastos de envío. Si su caso los requiere, se lo informamos previamente.",
        ],
        [
          "Descuento por continuidad",
          "Si contrata una consulta escrita, un análisis jurídico del caso, una revisión jurídica o el diagnóstico de su vivienda y en los 30 días siguientes contrata otro servicio para el mismo caso, se descuenta la totalidad de lo pagado. El descuento se aplica una sola vez.",
        ],
        [
          "Plan Anfitrión en regla y Alertas Anfitrión",
          "Puede optar por el pago mensual o por la anualidad completa (12 meses por el precio de 10). El valor no varía durante su año. El plan anual no se renueva automáticamente: se lo informamos un mes antes de su terminación. Puede cancelar en cualquier momento por el mismo medio utilizado para la inscripción: el pago mensual deja de cobrarse desde el mes siguiente; si cancela el plan anual, le reembolsamos lo pagado menos los meses ya iniciados, liquidados al valor mensual. El plan no incluye la realización de trámites en su nombre, las declaraciones de impuestos ni la defensa en procesos, que se cotizan por separado, y en ningún caso cubre el pago de multas o sanciones.",
        ],
        [
          "Derecho de retracto",
          "Si contrata a distancia (por el sitio, WhatsApp o correo), dispone de 5 días hábiles desde la contratación para ejercer el retracto sin expresar motivo. No procede el retracto si el servicio ya se inició porque usted solicitó su inicio anticipado (Ley 1480 de 2011, art. 47, num. 1). Si ejerce el retracto, le reembolsamos la totalidad de lo pagado, sin descuentos, en un máximo de 15 días calendario (Ley 2439 de 2024, art. 3, y Corte Constitucional, sentencia C-192 de 2026).",
        ],
        [
          "Reversión del pago",
          "Si paga con tarjeta u otro medio de pago electrónico, puede solicitar la reversión del pago en los casos y plazos que prevé el artículo 51 de la Ley 1480 de 2011.",
        ],
        [
          "Calidad del servicio",
          "Respondemos por la calidad e idoneidad del servicio contratado (Ley 1480 de 2011, art. 7). Si lo recibido no corresponde a lo acordado, comuníquenoslo: lo corregimos sin costo o le devolvemos la parte no prestada.",
        ],
        [
          "Sin garantía de resultados",
          "Le exponemos con objetividad las expectativas razonables; no obstante, el resultado depende también de terceros: empresas, plataformas, copropiedades y autoridades.",
        ],
        [
          "Abogados, secreto profesional y conflictos de intereses",
          "Toda opinión jurídica, escrito o actuación ante una autoridad es elaborada o revisada por un abogado con tarjeta profesional vigente en Colombia, sujeto a la Ley 1123 de 2007 y al secreto profesional. Si detectamos un conflicto de intereses, se lo informamos y no asumimos el caso. No recibimos comisiones de los proveedores que le recomendemos.",
        ],
        [
          "Información que solicitamos",
          "Información veraz y completa, y documentos oportunos: los plazos y el resultado dependen de ello. Comuníquenos cualquier cambio en la información.",
        ],
        [
          "Responsabilidad",
          "Respondemos, conforme a la ley, por los daños que causemos al incumplir nuestras obligaciones. No respondemos por las decisiones de terceros ni por las decisiones que usted adopte con base en la información general del sitio sin consultar su caso. Ninguna disposición de estos términos limita los derechos que la ley le reconoce como consumidor.",
        ],
        ["Enlaces a otros sitios", "Enlazamos normas y fuentes oficiales y otros sitios útiles. No controlamos su contenido ni respondemos por él."],
        [
          "Peticiones, quejas y reclamos",
          "Diríjase a {email} o al WhatsApp +57 314 314 1956. Respondemos en un máximo de 15 días hábiles. Si la respuesta no le satisface, puede acudir a la Superintendencia de Industria y Comercio. Las solicitudes sobre sus datos personales se rigen por la política de tratamiento de datos.",
        ],
        [
          "Ley aplicable",
          "Estos términos se rigen por la ley colombiana. Como consumidor, conserva todos sus derechos, incluido acudir a la SIC o a los jueces de Colombia. Si existen traducciones, prevalece esta versión en español.",
        ],
        [
          "Cambios",
          "Podemos actualizar estos términos; la fecha de la versión vigente figura al inicio. Los cambios no afectan los servicios ya contratados, que se rigen por las condiciones aceptadas.",
        ],
      ],
    },
    privT: { es: "Política de tratamiento de datos personales" },
    priv: {
      es: [
        [
          "Responsable",
          "IHA GROUP S.A.S. (nombre comercial: IHA Soluciones Legales), NIT 900.365.039-8, con domicilio en Medellín (Antioquia), Colombia. Correo: {email}. Teléfono y WhatsApp: +57 314 314 1956.",
        ],
        [
          "Normas que seguimos",
          "Esta política cumple la Ley 1581 de 2012, el Decreto 1074 de 2015 (que compila el Decreto 1377 de 2013) y las instrucciones de la Superintendencia de Industria y Comercio (SIC), incluida su Circular Externa 002 de 2024 sobre inteligencia artificial.",
        ],
        [
          "Qué datos tratamos",
          "Los que usted nos envía: su nombre y sus datos de contacto (WhatsApp, correo, idioma, ciudad); los hechos y documentos de su caso (reservas, pagos, mensajes, capturas, contratos); si es anfitrión, los datos de su vivienda (dirección, RNT, reglamento del edificio); y, si contrata, los datos para facturar (nombre o razón social, documento o NIT). Esta página no usa cookies. Su navegador guarda su idioma y el tema claro u oscuro para la próxima visita; esa información no llega a IHA.",
        ],
        [
          "Datos sensibles y de menores",
          "No está obligado a darnos datos sensibles (salud, violencia, origen, creencias, vida sexual, datos biométricos). Si su caso los necesita, los usamos solo con su autorización expresa y solo para su caso. Los datos de niños, niñas y adolescentes los tratamos solo cuando son parte del caso, con autorización de su representante y respetando su interés superior (Ley 1581 de 2012, arts. 5 a 7).",
        ],
        [
          "Para qué los usamos",
          "Para responderle y orientarle; preparar una propuesta y, si la acepta, prestar el servicio, facturarlo y cobrarlo; enviarle las alertas a las que se inscriba; atender sus peticiones, quejas y reclamos; cumplir nuestras obligaciones legales, contables y tributarias; defender a IHA ante un reclamo; y mejorar el sitio con estadísticas anónimas. No vendemos ni cedemos sus datos, ni los usamos para publicidad de terceros.",
        ],
        [
          "Qué hacemos con ellos",
          "Los recolectamos, guardamos, consultamos y usamos para esas finalidades; los compartimos solo con el equipo que atiende su caso y con los proveedores que se indican abajo; los actualizamos cuando usted nos lo pide; y los suprimimos cuando ya no son necesarios.",
        ],
        [
          "Cómo nos autoriza",
          "Antes de cada envío le pedimos su autorización con una casilla en el formulario, junto a un enlace a esta política. Marcarla y enviar el mensaje es su autorización expresa, que guardamos como prueba. La autorización puede darse por escrito, de forma verbal o con conductas inequívocas; el silencio nunca vale como autorización (Decreto 1074 de 2015, art. 2.2.2.25.2.4).",
        ],
        [
          "Inteligencia artificial en su navegador",
          "Si su navegador lo permite (por ejemplo Chrome), el formulario «Prepare su caso» puede añadir a su mensaje una traducción al español y un resumen para la abogada. Esto lo hace la IA integrada en su propio navegador, en su dispositivo: su texto no se envía a IHA ni a terceros hasta que usted decide enviar el mensaje, y puede revisarlo antes. El texto original siempre prevalece.",
        ],
        [
          "Herramientas de inteligencia artificial del equipo",
          "Para trabajar más rápido, el equipo puede usar herramientas de inteligencia artificial de proveedores externos para traducir, resumir u ordenar la información de su caso y preparar borradores. Una abogada revisa siempre el resultado y ninguna decisión sobre usted se toma de forma automática. Usamos solo la información necesaria y aplicamos las orientaciones de la SIC sobre datos personales e inteligencia artificial (Circular Externa 002 de 2024). Si no quiere que usemos estas herramientas en su caso, díganoslo y no lo haremos.",
        ],
        [
          "Asistente automático (chat)",
          "Si usa el asistente del sitio, sus preguntas y las respuestas de la conversación se envían, con su autorización expresa (casilla del chat), a Anthropic (Estados Unidos), que genera la respuesta con la información publicada en el sitio, y pasan por Supabase (Brasil). IHA no guarda el contenido de las conversaciones: solo cuenta los mensajes de cada día con una huella cifrada de su dirección IP, que borramos a los dos días, para evitar abusos. Anthropic las trata por cuenta de IHA para prestar el servicio. El asistente da información general, puede equivocarse y no decide nada sobre usted. No escriba en él datos sensibles ni datos de otras personas. Si quiere que una abogada vea su caso, use el botón «Escribir a una abogada».",
        ],
        [
          "Estadísticas de visitas",
          "Contamos las visitas de forma anónima con GoatCounter, sin cookies: la página vista, la página de la que llegó, el tipo de navegador, el tamaño de pantalla y el país aproximado. No se guarda su dirección IP ni sus respuestas.",
        ],
        [
          "Alertas por WhatsApp",
          "Si se inscribe a las alertas, guardamos su número de WhatsApp, su idioma, su ciudad, su barrio, su perfil, la página desde la que se inscribió y la fecha de su autorización, solo para enviarle avisos sobre las normas de vivienda turística. Los guarda Supabase, proveedor que actúa como encargado por cuenta de IHA, en servidores de São Paulo (Brasil). Solo IHA puede consultarlos. Puede darse de baja escribiendo BAJA.",
        ],
        [
          "Proveedores y envíos fuera de Colombia",
          "Trabajamos con proveedores que tratan datos por cuenta de IHA y que pueden tener servidores fuera de Colombia: la mensajería de WhatsApp (Meta, Estados Unidos), nuestro proveedor de correo electrónico, Supabase (Brasil) para las alertas, GitHub Pages (Estados Unidos) para alojar el sitio, que puede registrar datos técnicos de conexión como la dirección IP por seguridad, GoatCounter para las estadísticas anónimas, las herramientas de inteligencia artificial del equipo y, cuando esté disponible, la pasarela de pagos. Les exigimos tratar los datos solo por cuenta de IHA, con seguridad y confidencialidad. Como algunos de esos países pueden no tener un nivel de protección equivalente al colombiano, el envío se hace con su autorización expresa, que le pedimos en la casilla de cada formulario (Ley 1581 de 2012, art. 26). El asistente automático del sitio usa Anthropic (Estados Unidos), con la autorización que usted da en la casilla del chat.",
        ],
        [
          "Seguridad y confidencialidad",
          "Aplicamos medidas técnicas, humanas y administrativas razonables para evitar la pérdida, el acceso no autorizado o el uso indebido de sus datos. Solo el equipo que atiende su caso tiene acceso, y los abogados están obligados además por el secreto profesional (Ley 1123 de 2007).",
        ],
        [
          "Sus derechos",
          "Usted puede conocer, actualizar y corregir sus datos; pedir prueba de su autorización; saber para qué los hemos usado; revocar la autorización o pedir que los suprimamos, salvo que la ley o un contrato vigente nos obliguen a conservarlos; consultarlos gratis; y quejarse ante la SIC (Ley 1581 de 2012, art. 8).",
        ],
        ["Quién atiende sus solicitudes", "El equipo de IHA a cargo de la protección de datos, en {email} o por WhatsApp al +57 314 314 1956."],
        [
          "Consultas",
          "Escríbanos qué datos quiere conocer. Respondemos en máximo 10 días hábiles; si no podemos, le explicamos por qué y le damos una fecha, que no supera 5 días hábiles más (Ley 1581 de 2012, art. 14).",
        ],
        [
          "Reclamos",
          "Para corregir, actualizar o suprimir datos, o si cree que incumplimos la ley, envíenos su nombre, la descripción de lo que pide, su dirección o medio de contacto y los documentos que quiera hacer valer. Si falta algo, se lo pedimos en 5 días; si no lo completa en 2 meses, entendemos que desistió. Marcamos el dato como «reclamo en trámite» en máximo 2 días hábiles y respondemos en máximo 15 días hábiles, prorrogables hasta 8 días hábiles más con aviso (Ley 1581 de 2012, art. 15). Antes de acudir a la SIC debe presentarnos la consulta o el reclamo (art. 16).",
        ],
        [
          "Cuánto tiempo los guardamos",
          "Mientras atendemos su caso o su inscripción; después, el tiempo que exigen las normas contables y tributarias y el necesario para atender reclamos. Las alertas, hasta que se dé de baja.",
        ],
        [
          "Vigencia y cambios",
          "Esta política rige desde el 19 de noviembre de 2026 y reemplaza la del 12 de noviembre de 2026. Las bases de datos se conservan mientras IHA preste sus servicios y sean necesarias para estas finalidades. Si cambiamos la política de forma sustancial, lo avisaremos antes en esta página y, a los inscritos a las alertas, por WhatsApp; si cambia la finalidad, le pediremos una nueva autorización.",
        ],
      ],
    },
    novT: { es: "Novedades normativas de la vivienda turística" },
    novEye: { es: "Novedades para anfitriones" },
    novLead: {
      es: "El nuevo POT de Medellín está vigente y en julio de 2027 comenzará a cobrarse un impuesto del 16 % sobre las reservas efectuadas mediante plataformas. El decreto del Registro Nacional de Turismo sigue en proyecto y no es norma vigente. La inteligencia artificial, por su parte, ha modificado la presentación de los anuncios. Este es el estado de la información al {d}.",
    },
    novStatus: { es: "Estado" },
    novCards: [
      {
        h: { es: "Proyecto de decreto del Registro Nacional de Turismo (MinCIT)" },
        st: {
          es: "Borrador. El Gobierno anterior reabrió los comentarios en julio de 2026. El texto publicado prevé que rija desde el 1 de enero de 2028; no conocemos una decisión del Gobierno actual sobre su expedición.",
        },
        items: {
          es: [
            "Un RNT por cada vivienda: el registro general de un edificio o de un portafolio dejaría de ser válido.",
            "En propiedad horizontal, acreditación de que el reglamento permite el alquiler turístico (reglamento o certificado del administrador).",
            "Cuando el operador no sea el propietario, declaración bajo juramento con la autorización de este.",
            "Número de RNT vigente visible en cada anuncio.",
            "Las plataformas deberían inscribirse en el RNT y retirar los anuncios sin RNT vigente o con datos no coincidentes, con una verificación cada seis meses.",
            "Las plataformas dispondrían de seis meses desde la entrada en vigor para su interconexión con el RNT.",
          ],
        },
        src: [
          "MinCIT, borrador del decreto del Registro Nacional de Turismo (2026)",
          "https://www.mincit.gov.co/normatividad/proyectos-de-normatividad/proyectos-de-decreto-2026/01-07-2026-mj-pd-rnt.aspx",
        ],
      },
      {
        h: { es: "Nuevo POT de Medellín (Acuerdo 80 de 2026)" },
        st: { es: "Vigente desde el 5 de diciembre de 2026." },
        items: {
          es: [
            "La vivienda turística se clasifica como hospedaje: prohibida en baja mixtura, salvo habitaciones anexas a la vivienda en algunas áreas; limitada en media mixtura, y permitida en alta mixtura (arts. 326 y 330).",
            "Quien ya operaba legalmente puede continuar como «uso establecido» si lo acredita (art. 335). La norma no protege a quien abrió donde ya estaba prohibido.",
            "Un concepto de uso del suelo anterior al 5 de diciembre de 2026 puede estar desactualizado: solicite uno nuevo.",
          ],
        },
        src: [
          "Alcaldía de Medellín: página del POT, planos y consulta por predio",
          "https://www.medellin.gov.co/es/transparencia/plan-de-ordenamiento-territorial-de-medellin/",
        ],
      },
      {
        h: { es: "Impuesto del 16 % a las reservas por plataformas (INCAT)" },
        st: { es: "Aprobado (Ley 2646 del 24 de diciembre de 2026). Aplicable desde el 1 de julio de 2027." },
        items: {
          es: [
            "Se aplica cuando el anfitrión es una persona natural no responsable de IVA. El responsable de IVA continúa aplicando la tarifa del 19 %.",
            "Lo asume el huésped sobre el precio total. La plataforma lo cobra y lo declara cuando recibe el pago; si el pago es directo, corresponde al anfitrión (art. 66).",
            "Para los ingresos de 2027 también disminuye el umbral para declarar renta: de 1.400 a 1.040 UVT de ingresos brutos anuales, es decir, $57.899.920 COP (art. 54).",
          ],
        },
        src: [
          "Actualícese: cambios de la Ley 2646 de 2026 (IVA, INCAT y tope de renta)",
          "https://actualicese.com/simulador-comparativo-ley-rescate-economico-2026/",
        ],
      },
      {
        id: "ia",
        h: { es: "La inteligencia artificial en las plataformas de alojamiento" },
        st: { es: "En uso. Airbnb lo anunció el 20 de mayo y el 30 de septiembre de 2026; algunas funciones se despliegan primero en Estados Unidos." },
        items: {
          es: [
            "La plataforma resume mediante IA las reseñas de cada anuncio: una queja recurrente permanece visible aunque las últimas reseñas sean favorables.",
            "Los resultados de búsqueda muestran descripciones redactadas por IA que destacan los aspectos principales de cada vivienda. Verifique que correspondan a la realidad: las condiciones concretas anunciadas son vinculantes (Ley 1480 de 2011, art. 29).",
            "La atención al cliente por chat con IA está disponible en más de 50 idiomas. Conserve sus conversaciones: constituyen prueba si la información recibida es incorrecta.",
          ],
        },
        src: ["Airbnb, actualización de otoño (30 sep. 2026)", "https://news.airbnb.com/ms/airbnb-2026-fall-update"],
      },
    ],
    novTodoH: { es: "Medidas preventivas recomendadas" },
    novTodo: {
      es: [
        "Mantenga vigente el RNT de cada unidad y renuévelo antes del 31 de marzo.",
        "Solicite a Planeación el concepto de uso del suelo de su inmueble con el nuevo POT.",
        "Reúna el reglamento de la copropiedad o una certificación del administrador.",
        "Si administra inmuebles de terceros, solicite la autorización escrita de cada propietario.",
        "Mantenga actualizados la TRA y el reporte SIRE.",
        "Examine su anuncio desde la perspectiva de los huéspedes, incluidos los textos y resúmenes generados por IA, y solicite la corrección de todo dato inexacto.",
      ],
    },
    novCta: { es: "Evaluar mi situación como anfitrión" },
    novNote: { es: "El decreto del RNT es un proyecto y no una norma vigente. Con el plan Anfitrión en regla le informamos cuando se expida." },
    docsHow: { es: "Recopilación y conservación de estas pruebas" },
    originHome: { es: "inicio" },
    moreH: { es: "Información complementaria (opcional)" },
    moreP: {
      es: "Estos datos permiten a nuestros abogados orientarle desde el primer mensaje. No se conservan en esta página: solo figuran en el mensaje que usted envía.",
    },
    moreName: { es: "Su nombre" },
    moreCity: { es: "Ciudad de los hechos" },
    moreCo: { es: "Empresa o plataforma" },
    moreDate: { es: "Fecha de los hechos" },
    moreStory: { es: "Descripción de los hechos (2 o 3 líneas)" },
    moreEv: { es: "Pruebas de que dispone" },
    moreEvOpts: {
      es: ["Mensajes o correos", "Fotografías o videos", "Factura o comprobante de pago", "Reserva o contrato", "Reclamación escrita y su respuesta"],
    },
    moreWarn: { es: "No incluya números de documento, de tarjeta ni contraseñas." },
    moreMsg: { es: "Datos adicionales" },
    footFaq: { es: "Preguntas frecuentes" },
    fullSheet: { es: "Consultar la ficha completa" },
    moreBarrio: { es: "Barrio o sector del inmueble" },
    morePlat: { es: "Plataformas donde publica" },
    moreUnits: { es: "Tipo de inmueble (apartamento, casa…)" },
    moreNeed: { es: "Objeto de la consulta, en 2 o 3 líneas" },
    moreHas: { es: "Elementos de que dispone" },
    moreEvHost: {
      es: [
        "RNT vigente",
        "Registro mercantil y RUT",
        "Reglamento del edificio",
        "Póliza de responsabilidad",
        "Código de conducta contra la explotación sexual de menores",
        "Comunicación de la sanción o aviso de la plataforma",
      ],
      en: [
        "Valid RNT",
        "Commercial registration and RUT",
        "Building rules",
        "Liability insurance",
        "Code of conduct against child sexual exploitation",
        "Notice of the fine or platform notification",
      ],
      fr: [
        "RNT valide",
        "Registre du commerce et RUT",
        "Règlement de copropriété",
        "Assurance responsabilité",
        "Code de conduite contre l’exploitation sexuelle des mineurs",
        "Notification de l’amende ou avis de la plateforme",
      ],
    },
    morePlatName: { es: "Plataforma" },
    moreDateP: { es: "Fecha del bloqueo o del hecho" },
    moreAcct: { es: "Nombre de la cuenta o del perfil (no incluya la contraseña)" },
    moreEvPlat: {
      es: [
        "Avisos o correos de la plataforma",
        "Historial de pagos",
        "Capturas del perfil o del anuncio",
        "Apelación enviada y su respuesta",
        "Copia descargada de mis datos",
      ],
    },
    alH: { es: "Reciba los avisos de cambios normativos" },
    alP: {
      es: "El nuevo POT de Medellín está vigente y el decreto del RNT sigue en discusión. Le informamos por WhatsApp de cada cambio normativo y de su alcance para su inmueble.",
    },
    alCity: { es: "Ciudad del inmueble" },
    alCities: { es: ["Medellín", "Bogotá", "Cartagena", "Santa Marta", "Cali", "Otra"] },
    alBarrio: { es: "Barrio (opcional)" },
    alProfile: { es: "Su calidad" },
    alProfiles: { es: ["Anfitrión o propietario", "Administro inmuebles de terceros", "Inversionista"] },
    alConsent: {
      es: "Autorizo a IHA a guardar mi número, idioma, ciudad, barrio, perfil y la página desde la que me inscribo para enviarme por WhatsApp avisos sobre cambios en las normas de vivienda turística. Los datos se guardan con Supabase, encargado de IHA, en servidores de São Paulo (Brasil). Puedo darme de baja cuando quiera escribiendo BAJA (Ley 1581 de 2012 y Ley 2300 de 2023).",
    },
    alSave: { es: "Registre nuestro número en sus contactos para recibir los avisos." },
    alMsgH: { es: "ALERTA VIVIENDA TURÍSTICA" },
    alMsgOk: { es: "Acepto recibir avisos sobre cambios en las normas. Para darme de baja escribiré BAJA." },
    clEye: { es: "Herramienta gratuita" },
    clH: { es: "Su carta de reclamación" },
    clLead: {
      es: "Seleccione su situación, complete los datos y copie la carta. Corresponde a la reclamación directa a la empresa, requisito legal previo para acudir a la SIC.",
    },
    clNote: {
      es: "Modelo general basado en la Ley 1480 de 2011. Verifíquelo antes de su envío; si su caso es complejo o la empresa no responde, contáctenos.",
    },
    clGo: { es: "Redactar mi carta de reclamación" },
    abEye: { es: "Plan anual para anfitriones" },
    abT: { es: "Anfitrión en regla: seguimiento jurídico de su vivienda turística durante todo el año" },
    abLead: {
      es: "Nuestro equipo jurídico hace seguimiento de los plazos y las normas aplicables a su vivienda turística, le informa oportunamente por WhatsApp y atiende sus consultas.",
    },
    abCta: { es: "Consultar honorarios" },
    abIncH: { es: "Alcance" },
    abInc: {
      es: [
        "Calendario de obligaciones, con un aviso por WhatsApp antes de cada vencimiento: renovación del RNT (1 de enero a 31 de marzo), declaración al FONTUR cada trimestre y cambios derivados del nuevo POT de Medellín.",
        "Un aviso ante cada cambio normativo que afecte su vivienda en su ciudad, con una explicación breve y las actuaciones requeridas.",
        "Una consulta escrita mensual sobre su vivienda, respondida por una abogada en 2 días hábiles, en una página como máximo. Las consultas no utilizadas no son acumulables.",
        "Una revisión anual de cumplimiento: RNT, anuncio (incluidos los textos redactados por IA), reglamento de la copropiedad, autorización del propietario, reporte de huéspedes (TRA y SIRE) y normas de la casa, con la relación de los requisitos pendientes. Con el pago anual se realiza en el primer mes; con el pago mensual, a partir del cuarto mes.",
        "Ante una incidencia (multa, queja de la copropiedad o visita de la alcaldía): una llamada de orientación en 1 día hábil y un plan de actuación escrito.",
      ],
    },
    abNotH: { es: "Exclusiones" },
    abNot: {
      es: [
        "La gestión de trámites en su nombre (RNT, FONTUR, DIAN), que puede cotizarse por separado.",
        "Las declaraciones tributarias, que corresponden a su contador.",
        "La defensa en procedimientos sancionatorios, querellas o procesos judiciales, que se cotiza por separado antes de iniciar.",
        "Multas, sanciones, tasas y gastos de trámite, que el plan no paga ni reembolsa.",
      ],
    },
    abPriceH: { es: "Honorarios" },
    abPer: { es: "al año por vivienda" },
    abPlans: [
      {
        n: { es: "1 vivienda" },
        p: { es: "$928.000 COP" },
        d: {
          es: "IVA incluido. Dos meses sin costo respecto del pago mensual, de $92.800 COP. Los Modelos para anfitriones se incluyen el primer año.",
        },
      },
      {
        n: { es: "De 2 a 5 viviendas" },
        p: { es: "$728.000 COP" },
        d: {
          es: "IVA incluido. Dos meses sin costo respecto del pago mensual, de $72.800 COP. Comprende, además, una videollamada de 30 minutos cada trimestre y un contrato tipo de administración. Los Modelos para anfitriones se incluyen el primer año.",
        },
      },
      { n: { es: "6 viviendas o más" }, p: { es: "A medida" }, d: { es: "El alcance y los honorarios se definen de común acuerdo tras un diagnóstico." } },
    ],
    abYear: { es: "El pago anual equivale a 12 meses por el precio de 10. También puede optar por el pago mensual." },
    abTerms: {
      es: "Puede cancelar en cualquier momento, por el mismo medio utilizado para la inscripción. Si cancela el plan anual antes de su terminación, le reembolsamos lo pagado menos los meses ya iniciados, liquidados al valor mensual. Por ejemplo, si pagó la anualidad y cancela en el tercer mes, le reembolsamos $649.600 COP ($928.000 COP menos 3 × $92.800 COP). El plan anual no se renueva automáticamente: se lo informamos un mes antes de su terminación. Dispone de 5 días hábiles para ejercer el retracto, salvo que solicite el inicio anticipado (Ley 1480 de 2011, art. 47). Antes de iniciar le remitimos por escrito el contrato y los datos de pago.",
    },
    abWhyH: { es: "Ventajas del plan" },
    abWhy: {
      es: [
        "Si el RNT no se renueva antes del 31 de marzo, el registro se suspende automáticamente desde el 1 de abril y no se puede operar legalmente.",
        "Las multas de la copropiedad se repiten mientras dure el incumplimiento y pueden alcanzar en total hasta diez veces la cuota de administración mensual (Ley 675 de 2001, art. 59).",
        "Un único pago anual, sin cargos imprevistos, y acceso a un equipo jurídico al cual consultar antes de decidir.",
      ],
    },
    abFormH: { es: "Inscríbase por WhatsApp o por correo" },
    abFormP: { es: "Seleccione sus datos y envíenos el mensaje. Le remitiremos el contrato y los datos de pago." },
    abUnits: { es: "Número de viviendas" },
    abUnitsO: { es: ["1", "De 2 a 5", "6 o más"] },
    abRnt: { es: "¿Tiene RNT?" },
    abRntO: { es: ["Sí, vigente", "En trámite", "No", "No dispongo de esa información"] },
    abPay: { es: "Forma de pago" },
    abPayO: { es: ["Anual (12 meses por el precio de 10)", "Pago mensual"] },
    abConsent: {
      es: "Autorizo a IHA GROUP S.A.S. a usar estos datos solo para responderme sobre el plan (Ley 1581 de 2012). Mis mensajes pasan por WhatsApp o el correo electrónico, cuyos servidores están fuera de Colombia.",
    },
    abBtn: { es: "Solicitar el plan" },
    abMsgH: { es: "PLAN ANFITRIÓN EN REGLA" },
    abMsgEnd: { es: "Deseo recibir el contrato y los datos de pago." },
    abValid: { es: "Honorarios vigentes desde noviembre de 2026, en pesos colombianos." },
    abTeaserT: { es: "Seguimiento permanente de sus obligaciones: plan Anfitrión en regla" },
    abTeaserP: {
      es: "Calendario de obligaciones, avisos normativos y una consulta mensual con una abogada. $928.000 COP al año por vivienda, o $728.000 COP por vivienda si tiene de 2 a 5 (dos meses sin costo), IVA incluido. Disponible también en modalidad mensual.",
    },
    abSee: { es: "Consultar el plan" },
    footAb: { es: "Plan para anfitriones" },
    navExpress: { es: "Atención prioritaria" },
    exEye: { es: "Atención prioritaria" },
    exT: { es: "Cancelaciones y urgencias en vivienda y alojamiento" },
    exLead: { es: "Seleccione su situación de alojamiento para consultar las medidas iniciales, las pruebas pertinentes y los plazos orientativos." },
    exStep1: { es: "Lugar o tipo de servicio" },
    exStep2: { es: "Situación" },
    exTypes: [
      {
        k: "app",
        i: "monitor",
        n: { es: "Plataformas de alojamiento" },
        ex: { es: "Por ejemplo, Airbnb o Booking: estadías de menos de 30 días" },
        note: { es: "Si reservó un hotel mediante una plataforma, también son aplicables las normas del hotel: consulte «Hoteles y hostales»." },
        sits: ["a-cancelacion", "a-anuncio", "a-desalojo", "a-cobros", "r-larga"],
        law: { c: ["l2068", "art53", "cc1602"] },
      },
      {
        k: "hotel",
        i: "building",
        n: { es: "Hoteles y hostales" },
        ex: { es: "Reserva directa con el hotel o en la recepción" },
        note: { es: "Si reservó este hotel mediante una plataforma, esta también debe prestarle asistencia: consulte «Plataformas de alojamiento»." },
        sits: ["a-sobreventa", "a-cancelacion", "a-dano", "a-cobros"],
      },
      {
        k: "arriendo",
        i: "file",
        n: { es: "Arrendamiento mensual" },
        ex: { es: "Contrato de 30 días o más, con el propietario o una inmobiliaria" },
        sits: ["r-desalojo", "o-arriendo", "r-inmobiliaria", "r-larga"],
      },
      {
        k: "anf",
        i: "home",
        n: { es: "Anfitriones y propietarios" },
        ex: { es: "Permanencia indebida de un huésped, cuenta, pagos o anuncio" },
        sits: ["h-huesped", "p-cuenta", "p-pagos", "p-anuncio"],
      },
    ],
    exNow: { es: "Medidas iniciales recomendadas" },
    exKeep: { es: "Documentación y pruebas pertinentes" },
    exDl: { es: "Sus plazos" },
    exCalcH: { es: "Cálculo de su fecha límite" },
    exFrom: {
      due: { es: "Fecha en que debía llegar el pedido" },
      knew: { es: "Fecha en que tuvo conocimiento del hecho" },
      saw: { es: "Fecha en que advirtió el cobro" },
      got: { es: "Fecha en que recibió el producto" },
      flight: { es: "Fecha en que recibió el equipaje o en que debía recibirlo" },
      tx: { es: "Fecha de la transferencia" },
    },
    exRes: {
      rev: { es: "Solicite la reversión del pago a más tardar el {d}." },
      ret: { es: "Ejerza el retracto por escrito a más tardar el {d}." },
      bagDmg: { es: "Daño o pérdida: protesta escrita a más tardar el {d}." },
      bagDel: { es: "Demora: reclamación a más tardar el {d}." },
      resp: { es: "Si presenta hoy su reclamación, deben responderle a más tardar el {d}." },
      quer: { es: "Si fue una estafa de hasta 150 salarios mínimos: querella a más tardar el {d}." },
    },
    exPast: { es: "Según la fecha indicada, este plazo ha vencido. Consúltenos: pueden existir otras vías." },
    exToday: { es: "hoy" },
    exCalcNote: {
      es: "Cálculo orientativo y prudente: para sus plazos computa los sábados como días hábiles, por no existir una regla única; excluye domingos y festivos de Colombia. En caso de duda, actúe con anticipación.",
    },
    exSafety: { es: "Si existe riesgo para su seguridad, llame en primer lugar al 123." },
    exFull: { es: "Consultar la ficha completa" },
    exWa: { es: "Asunto urgente: contáctenos" },
    exWaNote: { es: "Los mensajes de atención prioritaria se atienden antes que los demás." },
    exMsgH: { es: "EXPRESS" },
    exMsgWhat: { es: "Descripción de los hechos" },
    exMsgDate: { es: "Fecha" },
    exMsgDl: { es: "Fecha límite" },
    exPick: { es: "Seleccione una opción para consultar el plan de actuación." },
    exChange: { es: "Cambiar" },
    exLawH: { es: "Base legal: consumidor, contrato y vía penal" },
    exLawCons: { es: "Sus derechos como consumidor" },
    exLawC: { es: "Vía contractual (civil y comercial)" },
    exLawP: { es: "Vía penal" },
    exLawNote: { es: "Resumen general de las normas; no es un concepto jurídico sobre su caso." },
    exLaw: {
      cco870: {
        es: "Código de Comercio, art. 870: en un contrato comercial, si la otra parte incurre en mora, puede solicitar la terminación con indemnización o el cumplimiento con indemnización por la demora.",
      },
      cc1602: { es: "Código Civil, art. 1602: el contrato es ley para las partes; los términos que usted aceptó obligan también a la plataforma." },
      bf: {
        es: "Código de Comercio, art. 871, y Código Civil, art. 1603: los contratos deben ejecutarse de buena fe y obligan a todo lo que se deriva de su naturaleza.",
      },
      dam: {
        es: "Código Civil, arts. 1613 y 1614: la indemnización cubre el daño emergente (lo que perdió o pagó de más) y el lucro cesante (lo que dejó de ganar).",
      },
      pr10: { es: "Código Civil, art. 2536: la acción contractual ordinaria prescribe en 10 años." },
      hosp: {
        es: "Código de Comercio, arts. 1192 y siguientes: el hospedaje que presta una empresa dedicada a esa actividad es un contrato comercial.",
      },
      civ: {
        es: "Un incumplimiento, por sí solo, no constituye delito: se reclama por la vía del consumidor o la contractual. Existe delito cuando hubo engaño desde el inicio, por ejemplo mediante un anuncio, una tienda o un vendedor falsos.",
      },
      civP: {
        es: "La suspensión de una cuenta, la retención de pagos o el retiro de un anuncio son, en principio, asuntos contractuales y no penales.",
      },
      cp246: {
        es: "Código Penal, art. 246, estafa: obtener un provecho ilícito induciendo a otro en error con engaños. Prisión de 32 a 144 meses; si el monto no supera 10 salarios mínimos (unos 17,5 millones de pesos en 2026 y 19,3 millones en 2027), de 16 a 36 meses.",
      },
      cp269a: {
        es: "Código Penal, art. 269A, acceso abusivo a un sistema informático: acceder a su cuenta sin autorización. Prisión de 48 a 96 meses.",
      },
      cp269f: {
        es: "Código Penal, art. 269F, violación de datos personales: obtener, vender o utilizar sus datos sin autorización y con provecho. Prisión de 48 a 96 meses.",
      },
      cp269g: {
        es: "Código Penal, art. 269G, suplantación de sitios web: crear páginas o enlaces falsos para capturar datos personales. Prisión de 48 a 96 meses.",
      },
      cp239: { es: "Código Penal, art. 239, hurto: apoderarse de una cosa ajena, por ejemplo, objetos sustraídos de su equipaje." },
      quer: {
        es: "Ley 906 de 2004, arts. 73 y 74: la estafa y el hurto simple de hasta 150 salarios mínimos (unos 262 millones de pesos en 2026 y 289 millones en 2027) son querellables: la víctima presenta querella dentro de los 6 meses siguientes al hecho, salvo excepciones como la flagrancia. Los delitos informáticos (arts. 269A a 269J) y las estafas de mayor cuantía se investigan de oficio: es suficiente la denuncia.",
      },
      den: {
        es: "Dónde denunciar: Fiscalía General de la Nación o CAI Virtual de la Policía Nacional. Conserve el número de la denuncia: el banco o la plataforma pueden solicitárselo.",
      },
      hosp79: {
        es: "Ley 300 de 1996, art. 79 (modificado por la Ley 2068 de 2020): el hospedaje es un contrato de adhesión para alojar a una persona por menos de 30 días a cambio de un precio.",
      },
      cco1197: {
        es: "Código de Comercio, art. 1197: el hospedaje termina al vencer el plazo, sin plazo con aviso de 12 horas, por falta de pago, por infracción del reglamento o por otra causa pactada expresamente.",
      },
      cco1198: {
        es: "Código de Comercio, art. 1198: si el prestador termina el contrato, hace un inventario de las pertenencias del huésped ante testigos y puede retirarlas del alojamiento.",
      },
      cco1199: {
        es: "Código de Comercio, art. 1199: si el huésped no paga, el prestador puede hacer rematar sus bienes por un martillo autorizado y pagarse con el producto; el sobrante queda a disposición del huésped.",
      },
      l300_66: {
        es: "Ley 300 de 1996, art. 66: si no puede prolongar la estadía, el prestador suspende el servicio y facilita que el huésped retire sus pertenencias o las deja en un depósito seguro.",
      },
      const28: {
        es: "Constitución, art. 28, y Corte Constitucional, C-519 de 2007: la habitación de hotel o el alojamiento temporal es domicilio; solo puede registrarse con orden escrita de autoridad judicial competente.",
      },
      pol163: {
        es: "Ley 1801 de 2016, art. 163: la policía solo ingresa a un inmueble sin orden escrita por imperiosa necesidad: auxilio solicitado, incendio o inundación, animal peligroso, intrusión en el domicilio de una persona ausente, agresiones desde el interior o pólvora. La Corte Constitucional (C-212 de 2017) lo avaló con un control judicial posterior: puede solicitar al juez de control de garantías que verifique el ingreso.",
      },
      pol80: {
        es: "Ley 1801 de 2016, art. 80: la protección de la policía sobre la tenencia de un inmueble es provisional y no decide derechos, que resuelve un juez; caduca a los 4 meses.",
      },
      pol21: {
        es: "Ley 1801 de 2016, art. 21: todo procedimiento de policía puede grabarse; nadie puede impedirlo sin una restricción legal expresa.",
      },
      pol33: {
        es: "Ley 1801 de 2016, art. 33: el ruido de fiestas o reuniones que afecte al vecindario es contrario a la convivencia; la policía puede intervenir.",
      },
      cp189: {
        es: "Código Penal, art. 189, violación de habitación ajena: ingresar sin permiso al alojamiento de otra persona, o escuchar, grabar o filmar su vida privada en el interior. Multa; si el autor es un servidor público, también pérdida del empleo (art. 190).",
      },
      cp182: { es: "Código Penal, art. 182, constreñimiento ilegal: obligar a otro a hacer, tolerar u omitir algo. Prisión de 16 a 36 meses." },
      cp134a: {
        es: "Código Penal, art. 134A, actos de discriminación: impedir o restringir los derechos de una persona por su raza, nacionalidad, sexo, orientación sexual, discapacidad u otra razón de discriminación. Prisión de 12 a 36 meses y multa de 10 a 15 salarios mínimos.",
      },
      art53: {
        es: "Ley 1480 de 2011, art. 53: la plataforma debe tener identificado a quien ofrece el alojamiento (nombre, documento, dirección y teléfono) y facilitarle esos datos para que pueda presentar su reclamación.",
      },
      cco1195: {
        es: "Código de Comercio, art. 1195: puede entregar dinero y objetos de valor al hotel, con recibo, para su custodia; el hotel solo puede negarse si son de valor considerable o muy voluminosos.",
      },
      cco1196: {
        es: "Código de Comercio, art. 1196: el hotel responde como depositario; no responde si la pérdida o el daño se deben a culpa grave del huésped, de sus acompañantes o visitantes, o a la naturaleza o vicio de la cosa.",
      },
      cgp384: {
        es: "Código General del Proceso, art. 384: la restitución de un inmueble arrendado la ordena un juez; si la demanda es por falta de pago, el arrendatario debe consignar lo adeudado y los cánones que se causen para ser oído.",
      },
      l820_16: {
        es: "Ley 820 de 2003, art. 16: no se pueden exigir depósitos en dinero ni otras garantías reales para asegurar el pago, ni disfrazarlos en otros documentos.",
      },
      l820_20: {
        es: "Ley 820 de 2003, art. 20: el canon se reajusta como máximo una vez cada 12 meses y hasta el IPC del año anterior, con aviso por correo certificado; sin dicho aviso, el reajuste no es exigible.",
      },
      l820_22: {
        es: "Ley 820 de 2003, art. 22: el arrendador puede terminar el contrato por las causales de ley; sin incumplimiento del arrendatario, durante las prórrogas, con preaviso escrito de 3 meses e indemnización de 3 cánones (num. 7).",
      },
      l820_24: {
        es: "Ley 820 de 2003, art. 24: el arrendatario puede terminar el contrato si el arrendador suspende deliberadamente los servicios (num. 1), o al vencimiento, con preaviso de 3 meses y sin indemnización (num. 5).",
      },
      l820_28: {
        es: "Ley 820 de 2003, art. 28: quien se dedica a arrendar o intermediar vivienda urbana en municipios de más de 15.000 habitantes debe estar matriculado ante la autoridad local.",
      },
      l820_33: {
        es: "Ley 820 de 2003, arts. 33 y 34: la alcaldía vigila a arrendadores e inmobiliarias, atiende quejas y puede imponer multas de hasta 100 salarios mínimos y suspender o cancelar la matrícula.",
      },
      pol77t: {
        es: "Ley 1801 de 2016, arts. 77 (num. 5) y 79, y Código Civil, art. 775: impedir el ingreso o el uso del inmueble a quien tiene su tenencia es contrario a la convivencia; el arrendatario, como mero tenedor, puede solicitar al inspector que le restituya la tenencia (Corte Constitucional, T-164 de 2024).",
      },
      l820_2: {
        es: "Ley 820 de 2003, art. 2: el arrendamiento de vivienda urbana es el contrato por el que una parte concede el goce de un inmueble urbano destinado a vivienda y la otra paga un precio.",
      },
      cc1618: {
        es: "Código Civil, art. 1618: conocida claramente la intención de las partes, se está a ella más que a lo literal de las palabras; la denominación que utilice la plataforma no determina el tipo de contrato.",
      },
      l1480_58: {
        es: "Ley 1480 de 2011, art. 58, num. 3: la demanda ante la SIC se presenta dentro del año siguiente al fin de la garantía, al fin del contrato o, en los demás casos, a que usted conoció los hechos.",
      },
      l2068: {
        es: "Ley 2068 de 2020, arts. 38 y 39: la plataforma de servicios turísticos es prestadora de servicios turísticos, debe tener RNT vigente y retirar a quien no lo tenga; responde ante usted por publicidad engañosa si permite anunciar a prestadores sin RNT activo.",
      },
      d1423: {
        es: "Decreto 1423 de 2026 (sismo del 10 de agosto de 2026): para arrendatarios afectados directamente, suspende 6 meses la ejecución de restituciones, aplaza los reajustes y permite prorrogar 6 meses los contratos que vencían entre el 10 de agosto y el 31 de diciembre de 2026.",
      },
      pol79h: {
        es: "Ley 1801 de 2016, arts. 77, 79 y 80: el titular de la posesión o la tenencia puede presentar querella ante el inspector cuando se le impide utilizar el inmueble; la medida es provisional y caduca a los 4 meses. La acción preventiva de 48 horas (art. 81) está prevista para ocupaciones de hecho.",
      },
    },
    exLawMap: {
      "a-cancelacion": { c: ["hosp", "cco870", "dam", "l1480_58"], p: ["civ", "cp246", "quer"] },
      "a-anuncio": { c: ["hosp", "cco870", "dam", "l1480_58"], p: ["cp246", "cp269g", "quer", "den"] },
      "a-cobros": { c: ["cco870", "bf", "dam", "l1480_58"], p: ["civ"] },
      "p-cuenta": { c: ["cc1602", "bf", "cco870", "pr10"], p: ["civP", "cp269a", "cp269f"] },
      "p-pagos": { c: ["cc1602", "cco870", "dam", "pr10"], p: ["civP"] },
      "p-anuncio": { c: ["cc1602", "bf", "cco870"], p: ["civP"] },
      "a-desalojo": {
        c: ["hosp79", "cco1197", "cco1198", "cco870", "dam", "l1480_58"],
        pol: ["const28", "pol163", "pol80", "pol21"],
        p: ["cp182", "cp189", "cp134a", "den"],
      },
      "h-huesped": {
        c: ["hosp79", "cco1197", "cco1198", "cco1199", "l300_66"],
        pol: ["pol79h", "const28", "pol33"],
        p: ["cp189", "cp182", "cp134a"],
      },
      "a-sobreventa": { c: ["hosp", "cco870", "dam", "l1480_58"], p: ["civ"] },
      "a-dano": { c: ["hosp", "cco1195", "cco1196", "dam", "l1480_58"], p: ["cp239", "den"] },
      "r-desalojo": { c: ["l820_22", "l820_24", "cgp384", "dam", "d1423"], pol: ["pol77t", "pol80", "pol21"], p: ["cp189", "cp182", "den"] },
      "o-arriendo": { c: ["l820_16", "l820_20", "l820_24", "cgp384", "d1423"], p: ["civ", "cp246", "quer"] },
      "r-inmobiliaria": { c: ["l820_28", "l820_33", "l820_16", "pr10"], p: ["civ", "cp246", "quer"] },
      "r-larga": { c: ["hosp79", "l820_2", "l820_16", "cgp384", "cc1618", "art53"], p: ["civ"] },
    },
    exLawPol: { es: "Policía y domicilio" },
    exLawRO: { es: "Sus derechos y obligaciones" },
    exRevNote: {
      es: "La reversión se aplica a las compras a distancia pagadas con tarjeta u otro medio electrónico, con vendedor y banco en Colombia; no a los pagos presenciales. En ese mismo plazo, presente la reclamación al vendedor y notifique al banco emisor (Decreto 587 de 2016).",
    },
    exDateHint: { es: "Indique la fecha para conocer el vencimiento." },
    exConsent: {
      es: "Autorizo a IHA GROUP S.A.S. a usar los datos de mi mensaje solo para responderme sobre este caso (Ley 1581 de 2012). Mis mensajes pasan por WhatsApp o el correo electrónico, cuyos servidores están fuera de Colombia.",
    },
    svIva: { es: "IVA incluido" },
    svConsent: {
      es: "Autorizo a IHA GROUP S.A.S. a usar estos datos solo para responderme sobre el servicio (Ley 1581 de 2012). Mis mensajes pasan por WhatsApp o el correo electrónico, cuyos servidores están fuera de Colombia.",
    },
    svBtn: { es: "Enviar por WhatsApp" },
    svTeaserT: { es: "¿Prefiere encomendar la gestión a una abogada?" },
    svSee: { es: "Consultar servicios y honorarios" },
    offers: [
      {
        id: "pregunta",
        g: "res",
        v: 62800,
        n: { es: "Consulta jurídica escrita" },
        inc: {
          es: [
            "Una consulta sobre su caso, por WhatsApp, con un máximo de 5 documentos o capturas.",
            "Respuesta escrita de una abogada: actuaciones posibles, plazos y norma aplicable.",
          ],
        },
        exc: { es: ["Llamadas, redacción o radicación de documentos y seguimiento del caso."] },
        t: { es: "Respuesta escrita en 2 días hábiles." },
        note: { es: "Se descuenta en su totalidad si contrata otro servicio para el mismo caso en los 30 días siguientes." },
        cr: 1,
      },
      {
        id: "revision",
        g: "res",
        v: 128e3,
        n: { es: "Análisis jurídico del caso" },
        inc: {
          es: [
            "Examen de sus documentos: hasta 15 páginas o capturas.",
            "Una videollamada de 30 minutos con una abogada.",
            "Un plan de actuación escrito de una página, con sus plazos.",
          ],
        },
        exc: { es: ["Redacción y radicación de la reclamación, seguimiento y representación."] },
        t: { es: "Llamada en 2 días hábiles; plan escrito el día hábil siguiente." },
        note: { es: "Se descuenta en su totalidad si contrata otro servicio para el mismo caso en los 30 días siguientes." },
        cr: 1,
      },
      {
        id: "reclamo",
        g: "res",
        v: 28e4,
        n: { es: "Reclamación administrativa" },
        inc: {
          es: [
            "Reclamación formal o derecho de petición redactado por una abogada.",
            "Radicación ante la empresa, el Defensor del Consumidor Financiero o SIC Facilita.",
            "Un requerimiento de reiteración y 45 días de seguimiento.",
          ],
        },
        exc: { es: ["Demanda judicial, denuncia penal y audiencias."] },
        t: { es: "Radicación en 3 días hábiles después de recibir todos los documentos." },
      },
      {
        id: "fraude",
        g: "res",
        v: 128e4,
        usd: 1,
        n: { es: "Asistencia jurídica ante fraudes de alojamiento" },
        inc: {
          es: [
            "Primera llamada el mismo día si su mensaje EXPRESS se recibe en día hábil antes de las 3 p. m.",
            "Indicaciones para conservar las pruebas.",
            "Denuncia o querella radicada ante la Fiscalía.",
            "Reclamaciones ante el banco y el Defensor del Consumidor Financiero.",
            "3 meses de seguimiento, con un informe al mes.",
          ],
        },
        exc: { es: ["Representación en audiencias, demanda civil o ante la SIC y cobro.", "No garantizamos la recuperación de las sumas pagadas."] },
        t: { es: "Radicaciones en 2 días hábiles." },
      },
      {
        id: "check",
        g: "tur",
        v: 199900,
        usd: 1,
        n: { es: "Revisión jurídica en su idioma" },
        inc: {
          es: [
            "Videollamada de 30 minutos en inglés, francés o portugués.",
            "Examen de sus documentos.",
            "Plan escrito en su idioma, con los textos que debe remitir en español.",
          ],
        },
        exc: { es: ["Redacción y radicación de la reclamación, y seguimiento posterior a su viaje."] },
        t: { es: "Llamada en 1 día hábil." },
        cr: 1,
        note: { es: "Se descuenta en su totalidad si contrata otro servicio para el mismo caso en los 30 días siguientes." },
      },
      {
        id: "viaje",
        g: "tur",
        v: 749800,
        usd: 1,
        n: { es: "Gestión de reclamaciones de alojamiento desde el exterior" },
        inc: {
          es: [
            "Un poder especial que usted remite desde su propio correo electrónico: sin notaría ni firma manuscrita.",
            "Reclamación formal en español relativa a una reserva, estancia o contrato de alojamiento.",
            "Radicación ante la empresa o SIC Facilita.",
            "Carta de apoyo en su idioma para su banco.",
            "60 días de seguimiento, con un informe cada 15 días.",
          ],
        },
        exc: { es: ["Demanda judicial, traducción oficial, apostilla y gastos de envío."] },
        t: { es: "Radicación en 2 días hábiles después de firmar el poder." },
      },
      {
        id: "alertas",
        g: "anf",
        v: 28e3,
        n: { es: "Alertas Anfitrión" },
        per: { es: "al mes" },
        alt: { es: "$280.000 COP por pago anual: dos meses sin costo." },
        inc: {
          es: [
            "Su calendario de obligaciones: renovación del RNT (1 de enero a 31 de marzo) y FONTUR cada trimestre.",
            "Un aviso por WhatsApp antes de cada vencimiento, en su idioma.",
            "Un aviso ante cada cambio normativo que afecte su vivienda turística: propiedad horizontal y reglamentos, uso del suelo (POT de Medellín), RNT, FONTUR, reglas de las plataformas o normas ambientales como la de plásticos, con una explicación breve.",
            "Un resumen mensual de las novedades normativas para anfitriones.",
          ],
        },
        exc: { es: ["Consultas con una abogada, revisión de documentos y trámites: se prestan en el plan Anfitrión en regla."] },
        t: { es: "El primer aviso se remite el día hábil siguiente a su inscripción. Sin permanencia mínima." },
        note: { es: "Si contrata el plan Anfitrión en regla, se descuenta lo pagado por Alertas en los últimos 30 días." },
        hook: {
          es: "La renovación del RNT (1 de enero a 31 de marzo) y la declaración trimestral al FONTUR son obligatorias: sin renovación, el RNT se suspende el 1 de abril.",
        },
        v47: 1,
      },
      { id: "plan", g: "anf", plan: 1, n: { es: "Plan Anfitrión en regla" } },
      {
        id: "vivienda",
        g: "anf",
        v: 28e4,
        n: { es: "Diagnóstico de cumplimiento: vivienda turística" },
        per: { es: "por vivienda" },
        alt: { es: "Incluida una vez al año en el plan Anfitrión en regla. $182.800 COP por cada vivienda adicional en el mismo edificio." },
        inc: {
          es: [
            "RNT activo, a nombre de quien opera y visible en cada anuncio (Ley 300 de 1996, art. 61, y Ley 2068 de 2020, art. 3).",
            "Código de conducta contra la explotación sexual de niños, niñas y adolescentes, fijado en un lugar visible: requisito para la inscripción y la renovación del RNT (Ley 1336 de 2009).",
            "Reglamento de la copropiedad o certificado del administrador: debe autorizar expresamente el alquiler turístico, como exige la Alcaldía de Medellín (Ley 675 de 2001).",
            "Autorización escrita del propietario, si usted es arrendatario (Ley 820 de 2003, art. 17).",
            "Registro de cada huésped en la TRA, reporte de extranjeros al SIRE y póliza que cubra daños a huéspedes y a terceros (Ley 2068 de 2020, arts. 22 y 32; Resolución 2357 de 2020).",
            "Contribución al FONTUR cada trimestre, aunque sea en cero, y aviso escrito a la Policía (Ley 1101 de 2006, art. 3; Ley 1801 de 2016, art. 87).",
            "Su anuncio, incluidos los textos redactados por IA: no puede ofrecer lo que la vivienda no tiene (Ley 1480 de 2011, art. 30). Si utiliza los términos «ecológico» o «sostenible», debe poder acreditarlos (Decreto 1369 de 2014).",
            "Un informe escrito con los requisitos pendientes, por orden de urgencia, y los cambios previstos si se expide el decreto del RNT.",
          ],
        },
        exc: { es: ["Los trámites (RNT, reforma del reglamento), la visita a la vivienda y la defensa ante sanciones."] },
        t: { es: "Informe en 5 días hábiles después de recibir sus documentos." },
        note: {
          es: "Se descuenta en su totalidad si contrata otro servicio para la misma vivienda en los 30 días siguientes, incluido el plan Anfitrión en regla.",
        },
        cr: 1,
        hook: {
          es: "Para ofrecer alojamiento por días, la ley exige RNT, autorización del edificio, registro de huéspedes, póliza, FONTUR y comunicación a la Policía. Verificamos todos los requisitos en una sola revisión.",
        },
        tags: ["ob", "ob", "ob", "ob", "ob", "ob", "ob", null],
        v47: 1,
      },
      {
        id: "finca",
        g: "anf",
        v: 28e4,
        n: { es: "Diagnóstico de cumplimiento: finca turística" },
        per: { es: "por finca" },
        inc: {
          es: [
            "Obligaciones de alcance nacional: RNT, registro de huéspedes (TRA y SIRE), póliza, FONTUR y comunicación a la Policía.",
            "Uso del suelo: situación de su finca conforme al EOT o PBOT del municipio, y concepto escrito que debe solicitarse a Planeación.",
            "Parcelación o condominio: si el reglamento de propiedad horizontal permite el alquiler turístico.",
            "Agua y aguas residuales: concesión de la corporación autónoma regional y sistema de tratamiento.",
            "Piscina: requisitos de la Ley 1209 de 2008, cuando se ofrezca a los huéspedes.",
            "Glamping o construcciones livianas, cuando existan: licencia y uso del suelo.",
            "ICA en el municipio de la finca.",
            "Un informe escrito con los requisitos pendientes, por orden de urgencia.",
          ],
        },
        exc: { es: ["Los trámites (RNT, concesión de aguas, licencias), la visita a la finca y la defensa ante sanciones."] },
        t: { es: "Informe en 5 días hábiles después de recibir sus documentos." },
        note: {
          es: "Se descuenta en su totalidad si contrata otro servicio para la misma finca en los 30 días siguientes, incluido el plan Anfitrión en regla.",
        },
        cr: 1,
        hook: {
          es: "Fuera de Medellín varían el uso del suelo, el agua, la piscina y el ICA. Verificamos su finca o casa conforme a las normas del municipio y de la corporación ambiental.",
        },
        tags: ["ob", "ob", "ob", "ob", "ob", "rec", "ob", null],
      },
      {
        id: "pot",
        g: "anf",
        v: 689500,
        n: { es: "Auditoría de transición POT" },
        per: { es: "por vivienda" },
        alt: { es: "$628.000 COP para titulares del plan Anfitrión en regla; $389.800 COP por cada vivienda adicional en el mismo edificio." },
        inc: {
          es: [
            "La zona de su vivienda según el POT publicado: alta, media o baja mixtura y cercanía al metro.",
            "Licencia de construcción, autorización de la copropiedad, RNT a nombre del propietario y póliza de responsabilidad civil.",
            "TRA, SIRE y FONTUR.",
            "Un expediente que acredita el cumplimiento normativo con anterioridad a la entrada en vigor.",
            "Un informe por requisito, con sus opciones.",
          ],
        },
        exc: { es: ["Los trámites (RNT, licencia), la defensa y la visita al inmueble."] },
        t: { es: "Informe en 7 días hábiles después de recibir los documentos." },
        note: {
          es: "El nuevo POT de Medellín está vigente y esta auditoría está disponible. Le confirmamos por escrito el alcance, los honorarios y el plazo antes del pago.",
        },
        hook: { es: "La compatibilidad del uso del suelo de su zona determina la continuidad de la actividad, y el nuevo POT de Medellín está vigente." },
      },
      {
        id: "sancion",
        g: "anf",
        v: 928e3,
        n: { es: "Respuesta a requerimientos y sanciones" },
        alt: { es: "$828.000 COP para titulares del plan Anfitrión en regla." },
        inc: {
          es: [
            "Análisis del acto: visita, requerimiento, citación de la Inspección de Policía, de la copropiedad o de la SIC.",
            "Respuesta escrita o descargos.",
            "Preparación de la audiencia por llamada.",
          ],
        },
        exc: { es: ["Asistencia a audiencias (se cotiza por separado), recursos, procesos judiciales y multas."] },
        t: { es: "Llamada en 1 día hábil. Respuesta disponible 2 días hábiles antes del vencimiento si nos contacta con un mínimo de 5 días hábiles de antelación." },
        hook: { es: "Antes de imponer una sanción, la copropiedad o la autoridad debe oírle: su respuesta escrita y oportuna constituye su defensa." },
      },
      {
        id: "plataforma",
        g: "pla",
        v: 589600,
        n: { es: "Suspensión de cuentas y retención de pagos" },
        inc: {
          es: [
            "Para cuentas suspendidas, pagos retenidos o anuncios retirados.",
            "Apelación escrita por el canal interno de la plataforma.",
            "Reclamación formal ante la plataforma.",
            "Seguimiento hasta obtener respuesta.",
          ],
        },
        exc: { es: ["Tutela, demanda y representación, que se cotizan por separado."] },
        t: { es: "Le confirmamos el alcance por escrito antes del cobro." },
        note: { es: "Honorarios de lanzamiento." },
      },
    ],
    navSv: { es: "Honorarios" },
    paidTag: { es: "Servicio opcional con honorarios" },
    payLinks: {
      pregunta: "",
      consulta: "",
      revision: "",
      reclamo: "",
      modelos: "",
      vivienda: "",
      pack: "",
      check: "",
      plataforma: "",
      viaje: "",
      sancion: "",
      fraude: "",
      pot: "",
      alertas: "",
      plan1: "",
      finca: "",
      plan1y: "",
      tienda: "",
      vuelo: "",
    },
    bookLinks: { revision: "", check: "" },
    svPayNote: { es: "Pago en la página segura de {p}: IHA no tiene acceso a los datos de su tarjeta. Posteriormente, remítanos los datos de su caso por WhatsApp." },
    abPayM: { es: "Pagar la mensualidad en línea" },
    abPayY: { es: "Pagar la anualidad en línea" },
    sb: { url: "https://judbxagshsrgwkewvtkp.supabase.co", key: "sb_publishable_SQrqPkrBVLoYolGWn6SxYw_iQDG3BHN", politica: "2026-11-19", terminos: "2027-01-01" },
    alPhone: { es: "Su número de WhatsApp" },
    alPhoneHint: { es: "Con el indicativo del país, por ejemplo +57 300 123 4567." },
    alSubmit: { es: "Inscribirme a las alertas" },
    alOr: { es: "O contáctenos por WhatsApp" },
    alNeedPhone: { es: "Indique un número de WhatsApp válido, con el indicativo del país." },
    alNeedOk: { es: "Marque la casilla de autorización para inscribirse." },
    alSending: { es: "Registrando su inscripción…" },
    alDone: { es: "Su inscripción ha quedado registrada. Le informaremos por WhatsApp de los cambios normativos." },
    alDup: { es: "Su inscripción ha quedado registrada. Le informaremos por WhatsApp de los cambios normativos." },
    alFail: { es: "No fue posible registrar su inscripción en este momento. Utilice el botón de WhatsApp y la registraremos manualmente." },
    alFinalidad: { es: "Avisos por WhatsApp sobre cambios en las normas de vivienda turística" },
    footZona: { es: "Normativa por municipio (Colombia)" },
    navZona: { es: "Normativa por municipio" },
    ofPct: { es: "{p} % de lo recuperado" },
    inEye: { es: "Solicitud a una abogada" },
    inT: { es: "Prepare su caso" },
    inLead: {
      es: "Exponga los hechos esenciales y remítalos por WhatsApp o por correo electrónico. Una abogada examinará su solicitud y le responderá en 2 días hábiles con el servicio adecuado y sus honorarios. El envío de la solicitud no tiene costo.",
    },
    inSv: { es: "Servicio de su interés" },
    inSvUnknown: { es: "Requiero orientación" },
    inWho: { es: "Parte reclamada (empresa o persona)" },
    inWhen: { es: "Fecha de los hechos", en: "Date of the events" },
    inAmount: { es: "Cuantía aproximada en disputa (en pesos)" },
    inWhat: { es: "Descripción de los hechos" },
    inWhatHint: { es: "De forma breve. No incluya números de documentos, de cuentas ni contraseñas." },
    inWant: { es: "Resultado que desea obtener" },
    inWantO: {
      es: ["Reembolso de las sumas pagadas", "Cumplimiento de lo pactado", "Indemnización de los daños", "Por determinar"],
      fr: ["Remboursement des sommes versées", "Exécution de l’engagement pris", "Indemnisation du préjudice", "À déterminer"],
      pt: ["Reembolso dos valores pagos", "Cumprimento do acordado", "Indenização dos danos", "A definir"],
    },
    inMsgH: { es: "PREPARE SU CASO" },
    exGrpAloj: { es: "Alojamiento" },
    exGrpOtros: { es: "Otros: viajes, compras y pagos" },
    footIdx: { es: "Índice de la guía" },
    mc: {
      h: { es: "¿Con qué servicio de correo desea enviarlo?" },
      to: { es: "Para:" },
      web: { es: "Se abre en el navegador con el mensaje ya redactado" },
      app: { es: "Aplicación de correo de este equipo" },
      appSub: { es: "Outlook, Correo de Windows, Mail de Apple…" },
      copy: { es: "Copiar el mensaje" },
      copySub: { es: "Y péguelo en un correo a {e}" },
      copied: { es: "Mensaje copiado. Péguelo en un correo nuevo a {e}." },
      copyFail: { es: "Seleccione el texto, cópielo y envíelo a {e}:" },
      subj: { es: "Asunto" },
      close: { es: "Cerrar" },
    },
    sndLbl: { es: "Sonido de los clics" },
    footGHost: { es: "Anfitriones" },
    footGGuest: { es: "Huéspedes y viajeros" },
    footGFirm: { es: "La firma" },
    footGuia: { es: "Guía jurídica" },
    footHostGo: { es: "Orientación para anfitriones" },
    footSvHost: { es: "Servicios para anfitriones" },
    footG1: { es: "Cancelación de una reserva" },
    footG2: { es: "Retención del depósito" },
    footG3: { es: "Alojamiento no conforme con el anuncio" },
    footSvGuest: { es: "Servicios para viajeros" },
    inAiSum: "Resumen automático (IA del navegador del cliente; verificar con el relato):",
    inAiTr: "Traducción automática al español (IA del navegador del cliente; el original prevalece):",
    inAiNote: { es: "Su navegador añadió al mensaje un resumen para la abogada, sin transmitir su texto a terceros. Puede revisarlo antes del envío." },
    campLbl: { es: "Mensaje de campaña" },
    campClose: { es: "Cerrar" },
    campaigns: {
      rnt: {
        href: "#caso-h-rnt",
        cta: { es: "Consultar" },
        t: { es: "Renovación del RNT: del 1 de enero al 31 de marzo." },
        p: { es: "A falta de renovación en plazo, el registro se suspende el 1 de abril." },
      },
      poblado: {
        href: "#servicios-pack",
        cta: { es: "Regularizar mi actividad" },
        t: { es: "Anfitriones de El Poblado:" },
        p: { es: "verifique su RNT, el reglamento del edificio y el uso del suelo antes de un control." },
      },
      laureles: {
        href: "#servicios-pack",
        cta: { es: "Regularizar mi actividad" },
        t: { es: "Anfitriones de Laureles:" },
        p: { es: "verifique su RNT, el reglamento del edificio y el uso del suelo antes de un control." },
      },
      edificio: {
        href: "#caso-h-ph",
        cta: { es: "Consultar" },
        t: { es: "¿La copropiedad pretende prohibir el alquiler por días?" },
        p: { es: "Conozca las exigencias legales y las actuaciones posibles." },
      },
      cuenta: {
        href: "#caso-p-cuenta",
        cta: { es: "Consultar" },
        t: { es: "¿Ha sido suspendida su cuenta de anfitrión?" },
        p: { es: "La apelación está sujeta a plazos: verifique su vencimiento." },
      },
      vuelo: {
        href: "#compensacion-vuelo",
        cta: { es: "Calcular sin costo" },
        t: { es: "Vuelos demorados o cancelados en Colombia" },
        p: { es: "Conozca las obligaciones de la aerolínea." },
      },
      deposito: {
        href: "#caso-a-cobros",
        cta: { es: "Consultar" },
        t: { es: "Retención del depósito" },
        p: { es: "Conozca sus derechos y los plazos para reclamar." },
      },
      reserva: {
        href: "#caso-a-cancelacion",
        cta: { es: "Consultar" },
        t: { es: "¿Ha sido cancelada su reserva?" },
        p: { es: "Conozca las sumas que le corresponden y cómo reclamarlas." },
      },
      comprar: {
        href: "#caso-h-comprar",
        cta: { es: "Consultar los requisitos" },
        t: { es: "¿Proyecta adquirir un inmueble para alquiler turístico?" },
        p: { es: "Con el nuevo POT, verifique la zona y el reglamento del edificio antes de firmar." },
      },
      finca: {
        href: "#caso-h-finca",
        cta: { es: "Consultar los cambios" },
        t: { es: "Alquiler turístico de fincas: requisitos" },
        p: { es: "Uso del suelo, agua, piscina e ICA: normas que varían fuera de Medellín." },
      },
      transferencia: {
        href: "#caso-o-transferencia",
        cta: { es: "Consultar" },
        t: { es: "¿Ha sido víctima de una estafa por transferencia?" },
        p: { es: "Actúe con prontitud: conserve las pruebas e identifique la autoridad competente." },
      },
    },
    abGuar: {
      es: [
        "IVA incluido, sin costos ocultos ni comisiones sobre sus tasas o el FONTUR.",
        "Los honorarios no varían durante su anualidad.",
        "Puede cancelar en cualquier momento, conforme a las condiciones indicadas a continuación.",
      ],
    },
    abFaqH: { es: "Preguntas frecuentes de anfitriones" },
    abFaq: [
      {
        q: { es: "¿Es adecuado para una sola vivienda?" },
        a: {
          es: "Sí. El plan para una vivienda está concebido para ese supuesto. Si solo requiere los avisos de vencimientos, Alertas Anfitrión tiene un costo de $28.000 COP al mes, sin permanencia mínima.",
        },
      },
      {
        q: { es: "¿Es útil el plan si ya ofrezco alojamiento en Airbnb o Booking?" },
        a: {
          es: "La plataforma publica su anuncio y cobra la reserva, pero no realiza su inscripción en el RNT, no registra a sus huéspedes en la TRA ni en el SIRE, no presenta la declaración al FONTUR ni responde por usted ante el edificio o la Alcaldía.",
        },
      },
      {
        q: { es: "Si adquiero otra vivienda, ¿debo contratar un nuevo plan?" },
        a: { es: "No. Su plan pasa al tramo de 2 a 5 viviendas y los honorarios se ajustan a prorrata, sin duplicar lo ya pagado." },
      },
      {
        q: { es: "¿Puedo contratar el plan si ya he sido sancionado?" },
        a: {
          es: "Sí. El plan atiende el cumplimiento futuro; la defensa frente a una sanción ya iniciada se cobra por separado, con honorarios preferentes para los titulares del plan.",
        },
      },
      {
        q: { es: "¿El plan es adecuado para quien administra viviendas de terceros?" },
        a: {
          es: "Sí. Desde 2 viviendas el plan incluye un contrato tipo de administración; desde 6 se formula una propuesta a la medida tras un diagnóstico.",
        },
      },
    ],
    rntLeft: { es: "Renovación del RNT: quedan {n} días (hasta el 31 de marzo)." },
    rntOpens: { es: "Renovación del RNT: abre el 1 de enero (faltan {n} días)." },
    rntTomorrow: { es: "Renovación del RNT: abre mañana, 1 de enero." },
    rntLast1: { es: "Renovación del RNT: queda un día (hasta mañana, 31 de marzo)." },
    rntLast: { es: "Renovación del RNT: el plazo vence hoy, 31 de marzo." },
    sema: {
      eye: { es: "Herramienta gratuita" },
      t: { es: "Autoevaluación de cumplimiento de su vivienda turística" },
      lead: { es: "Seis preguntas para verificar si puede ofrecer alojamiento por días en Medellín y qué requisitos le faltan. Sin registro." },
      go: { es: "Autoevaluación de cumplimiento (1 minuto)" },
      qs: [
        {
          k: "pot",
          hard: 1,
          sit: "h-pot",
          o: [
            ["si", { es: "Sí" }],
            ["no", { es: "No" }],
            ["ns", { es: "No dispongo de esa información" }],
          ],
          q: { es: "¿El uso del suelo de su zona permite la vivienda turística?" },
          h: { es: "En Medellín, en zonas de mixtura media o alta según el POT. Se confirma ante Planeación." },
          fix: { es: "Confirmar el uso del suelo de su predio" },
        },
        {
          k: "ph",
          hard: 1,
          sit: "h-ph",
          o: [
            ["si", { es: "Sí" }],
            ["no", { es: "No" }],
            ["ns", { es: "No dispongo de esa información" }],
          ],
          q: { es: "¿El reglamento del edificio autoriza expresamente el alquiler turístico?" },
          h: { es: "Si se trata de una casa no sometida a propiedad horizontal, responda «Sí»." },
          fix: { es: "Autorización expresa en el reglamento de la copropiedad" },
        },
        {
          k: "rnt",
          sit: "h-rnt",
          o: [
            ["si", { es: "Sí" }],
            ["no", { es: "No" }],
            ["ns", { es: "No dispongo de esa información" }],
          ],
          q: { es: "¿Tiene RNT activo a su nombre y su número aparece en cada anuncio?" },
          fix: { es: "RNT activo y visible en cada anuncio" },
        },
        {
          k: "reg",
          sit: "h-registros",
          o: [
            ["si", { es: "Sí" }],
            ["no", { es: "No" }],
            ["ns", { es: "No dispongo de esa información" }],
          ],
          q: { es: "¿Registra a cada huésped en la TRA y reporta a los extranjeros al SIRE?" },
          fix: { es: "Registro de huéspedes en la TRA y el SIRE" },
        },
        {
          k: "pol",
          sit: "h-lista",
          o: [
            ["si", { es: "Sí" }],
            ["no", { es: "No" }],
            ["ns", { es: "No dispongo de esa información" }],
          ],
          q: { es: "¿Cuenta con póliza que cubra daños a huéspedes y terceros, presenta la declaración trimestral al FONTUR y comunicó la apertura a la Policía?" },
          fix: { es: "Póliza, FONTUR y aviso a la Policía" },
        },
        {
          k: "agua",
          soft: 1,
          sit: "h-lista",
          o: [
            ["si", { es: "Sí" }],
            ["no", { es: "No" }],
            ["ns", { es: "No dispongo de esa información" }],
          ],
          q: { es: "¿Suministra agua potable sin costo y sin botella, y evita los pitillos y demás plásticos de un solo uso?" },
          h: { es: "La Ley 2232 de 2022 lo exige a los sectores de hotelería y turismo. Su cumplimiento es sencillo: basta una jarra o un filtro." },
          fix: { es: "Agua potable sin costo y sin botella, y ausencia de plásticos de un solo uso (recomendado)" },
        },
      ],
      wait: { es: "Responda las seis preguntas para conocer su resultado." },
      missH: { es: "Aspectos que debe verificar:" },
      toCheck: { es: "(por verificar)" },
      disc: {
        es: "Orientación general para Medellín, según sus respuestas; no sustituye el examen de sus documentos. No conservamos sus respuestas.",
      },
      res: {
        red: {
          of: "vivienda",
          h: { es: "Rojo: en las condiciones actuales no podría operar legalmente en esa vivienda" },
          p: {
            es: "Si el uso del suelo o el reglamento del edificio no lo permiten, continuar el alquiler por días le expone a sanciones y al cierre. Consulte sus opciones con una abogada antes de continuar.",
          },
          cta: { es: "Revisión de mi vivienda por una abogada: {p}" },
        },
        amber: {
          of: "pack",
          h: { es: "Ámbar: incumplimientos subsanables" },
          p: { es: "Se trata de requisitos subsanables. Conviene atenderlos antes de un control o de una queja de la copropiedad." },
          cta: { es: "Regularizar mi actividad: {p}" },
        },
        green: {
          of: "alertas",
          h: { es: "Verde: sin incumplimientos aparentes" },
          p: {
            es: "Según sus respuestas, cumple los requisitos esenciales. En adelante, lo determinante es observar los vencimientos: el RNT entre el 1 de enero y el 31 de marzo, y el FONTUR cada trimestre.",
          },
          cta: { es: "Recibir los avisos de vencimientos: {p}" },
        },
      },
      kitH: { es: "Guía legal del anfitrión (PDF, sin costo)" },
      kitP: { es: "La lista completa de requisitos y el calendario de obligaciones, en español e inglés. Se remite por WhatsApp o por correo electrónico." },
      kitMsg: { es: "Buenos días. Deseo recibir la Guía legal del anfitrión (PDF)." },
      kitWa: { es: "Recibir por WhatsApp" },
      intH: { es: "Otros servicios de su interés (opcional)" },
      ints: [
        { k: "solar", n: { es: "Paneles solares y sus beneficios tributarios" } },
        { k: "cert", n: { es: "Una certificación de turismo sostenible para su vivienda" } },
      ],
      intMsg: { es: "Otros servicios de interés:" },
      kitPriv: { es: "Al enviar el mensaje, autoriza a IHA a utilizar su número o su correo únicamente para enviarle la guía y responderle, según la" },
    },
    tradeName: { es: "IHA Soluciones Legales es el nombre comercial de IHA GROUP S.A.S." },
    h2: {
      ask: { es: "Describa su situación" },
      ph: { es: "Ej.: cancelación de una reserva" },
      all: { es: "Consultar todas las situaciones" },
      none: { es: "No se encontró esa situación: consulte la guía" },
      trust: { es: "Norma citada en cada ficha · Abogados en Medellín · Cuatro idiomas · Sin costo ni registro" },
      order: { es: "Por orden de urgencia" },
      gAloj: { es: "En el alojamiento" },
      gViaje: { es: "Durante el viaje: vuelo, autobús o taxi" },
      express: { es: "Atención prioritaria", en: "Priority assistance" },
      all51: { es: "Consultar las 51 situaciones de la guía" },
      sos: { es: "Emergencias: línea 123" },
      lineLbl: { es: "Accesos directos" },
      zona: { es: "Normativa por municipio" },
      sec: {
        anfitriones: { es: "Anfitriones" },
        plataformas: { es: "Plataformas" },
        alojamiento: { es: "Alojamiento", fr: "Hébergement" },
        transporte: { es: "Transporte" },
        arriendo: { es: "Arrendamiento" },
        otros: { es: "Consumo" },
      },
      u: {
        ahora: { es: "En este momento" },
        hoy: { es: "Hoy" },
        semana: { es: "Esta semana" },
        reserva: { es: "Antes de su próxima reserva" },
        estadia: { es: "Durante la estadía" },
        aeropuerto: { es: "En el aeropuerto" },
        salir: { es: "Antes de salir del aeropuerto" },
      },
      hot: ["ahora", "hoy"],
      guestOnly: true,
      alert: {
        h: { es: "Anfitriones: alertas normativas gratuitas por WhatsApp" },
        p: { es: "Le informamos de los cambios normativos en materia de vivienda turística: POT, RNT y demás disposiciones." },
        go: { es: "Inscribirme" },
      },
      guestH: { es: "Huésped" },
      guestSub: { es: "Reserva, depósito o cobro: conozca el alcance de su reclamación." },
      host: [
        ["h-huesped", "ahora"],
        ["p-cuenta", "hoy"],
        ["p-pagos", "semana"],
        ["h-rnt", "reserva"],
        ["h-ph", ""],
        ["h-pot", ""],
      ],
      aloj: [
        ["a-desalojo", "ahora"],
        ["a-sobreventa", "ahora"],
        ["a-cancelacion", "hoy"],
        ["a-anuncio", "estadia"],
        ["a-dano", "hoy"],
        ["a-cobros", ""],
        ["a-quiero-cancelar", ""],
      ],
      viaje: [
        ["t-accidente", "ahora"],
        ["t-cancelacion", "aeropuerto"],
        ["t-equipaje", "salir"],
        ["t-retraso", ""],
        ["t-app", ""],
        ["t-bus", ""],
        ["t-tiquete", ""],
      ],
    },
    chat: {
      fn: "/functions/v1/chat",
      t: { es: "Asistente IHA" },
      fab: { es: "Chat" },
      fabAria: { es: "Abrir el chat con el asistente automático" },
      status: { es: "Asistente automático · respuesta inmediata" },
      start: { es: "Aceptar y continuar" },
      foot: { es: "Respuestas automáticas basadas en la información del sitio. No es una abogada." },
      toHuman: { es: "Si prefiere atención personal, utilice el botón «Escribir a una abogada»." },
      sub: { es: "Asistente automático: responde con la información publicada en el sitio. No es una abogada." },
      hello: {
        es: "Bienvenido. Puede consultar sus derechos como viajero, anfitrión o consumidor en Colombia. Las respuestas se basan en las fichas del sitio e indican su fuente.",
      },
      sugg: [
        { es: "¿Permite el uso del suelo la vivienda turística en mi zona de Medellín?" },
        { es: "¿Qué puedo hacer ante la cancelación de mi reserva?" },
        { es: "¿Qué obligaciones tributarias tiene un anfitrión?" },
        { es: "¿Cuáles son los honorarios de una consulta escrita?" },
      ],
      ph: { es: "Escriba su consulta" },
      send: { es: "Enviar" },
      consent: {
        es: "Acepto que mis mensajes se procesen con un proveedor de inteligencia artificial en Estados Unidos (Anthropic) para responderme, según la",
      },
      policy: { es: "Política de datos" },
      noData: { es: "No incluya nombres, cédulas, datos de salud, números de cuenta ni contraseñas." },
      need: { es: "Marque la casilla para enviar su consulta." },
      wait: { es: "Consultando las fichas…" },
      err: { es: "No es posible responder en este momento. Las siguientes fichas pueden resultarle útiles:" },
      limit: { es: "Ha alcanzado el límite diario de mensajes. Las siguientes fichas pueden resultarle útiles:" },
      none: { es: "No se encontró una ficha para esa consulta. Consulte la guía completa:" },
      guide: { es: "Consultar la guía" },
      human: { es: "Escribir a una abogada" },
      hours: { es: "Por WhatsApp, de lunes a viernes, de 8 a. m. a 6 p. m. (hora de Colombia)." },
      prep: { es: "Preparar mi caso" },
      waIntro: { es: "Buenos días. He consultado el asistente del sitio y deseo comunicarme con una abogada. Mis consultas:" },
      close: { es: "Cerrar el asistente" },
      reset: { es: "Nueva conversación" },
      you: { es: "Usted" },
      bot: { es: "Asistente" },
    },
    sim: {
      eye: { es: "Herramienta gratuita" },
      h: { es: "Simulación tributaria de su vivienda turística en 2027" },
      lead: {
        es: "Ajuste los valores para conocer el importe que pagará el huésped, sus ingresos anuales y el umbral más próximo. El cálculo se realiza en su navegador y no conservamos ningún dato.",
      },
      datos: { es: "Sus datos" },
      noche: { es: "Precio por noche, con limpieza y cargos obligatorios" },
      noches: { es: "Noches ocupadas al mes" },
      dian: { es: "Situación tributaria ante la DIAN" },
      dianO: { es: ["Persona natural, no responsable de IVA", "Responsable de IVA", "No dispongo de esa información"] },
      paga: { es: "Importe que paga el huésped por noche" },
      hoy: { es: "Actualmente" },
      luego: { es: "Desde el 1 de julio de 2027" },
      conIncat: { es: "Con el INCAT del 16 %, que se suma a su tarifa." },
      conIva: { es: "Con el IVA del 19 %. El INCAT no se añade si usted es responsable de IVA." },
      mismo: { es: "Para mantener en {h} el importe a cargo del huésped, su tarifa tendría que reducirse a {t} por noche." },
      ano: { es: "Sus ingresos anuales" },
      renta: { es: "Umbral para declarar renta por los ingresos de 2027 (1.040 UVT)" },
      iva: { es: "Umbral para conservar la condición de no responsable de IVA (3.500 UVT)" },
      pasa: { es: "Superado" },
      falta: { es: "Margen disponible: {v}" },
      otros: { es: "Otros conceptos del año" },
      incat: { es: "INCAT a cargo de sus huéspedes de julio a diciembre de 2027" },
      fontur: { es: "Contribución al FONTUR, cada trimestre (2,5 por mil)" },
      reglas: { es: "Fundamento normativo del cálculo" },
      fechas: { es: "Añadir los vencimientos de 2027" },
      fRnt: { es: "Último día para renovar el RNT" },
      fIncat: { es: "Inicio del cobro del INCAT del 16 %" },
      semaforo: { es: "Verificar el cumplimiento de mi vivienda" },
    },
    inicio: {
      title: { es: ["Asistencia jurídica en vivienda", "y alojamiento digital."] },
      lead: {
        es: "Abogados colombianos al servicio de huéspedes, arrendatarios y anfitriones. Seleccione su situación: le indicamos sus derechos, los plazos legales y las actuaciones recomendadas.",
      },
      casaAria: { es: "Situaciones más frecuentes" },
      casa: { es: ["Reserva", "Depósito", "Anuncio", "Huésped", "Copropiedad", "Uso del suelo", "Tributos 2027"] },
      casaFichas: {
        es: [
          "Cancelación de una reserva",
          "Retención del depósito",
          "Alojamiento no conforme",
          "Permanencia indebida del huésped",
          "Sanción de la copropiedad",
          "Uso del suelo permitido",
          "Obligaciones tributarias 2027",
        ],
      },
      hoy: { es: "Actuaciones inmediatas" },
      volver: { es: "Volver a las situaciones" },
      opciones: { es: "Consultar mis opciones" },
      plTitulo: { es: "Cálculo de plazos legales" },
      plTexto: { es: "Indique el hecho y la fecha en que tuvo conocimiento de él. El cálculo tiene en cuenta los festivos de Colombia y se realiza en su navegador." },
      plQue: { es: "Hecho" },
      plDia: { es: "Fecha de conocimiento" },
      plTipos: {
        es: [
          "Cancelación o incumplimiento de la reserva",
          "Cargo no reconocido",
          "Retracto de una reserva en línea",
          "Permanencia indebida del huésped",
        ],
      },
      plNombres: {
        es: [
          "Conocimiento del hecho",
          "Vencimiento del plazo de respuesta, si presenta hoy su reclamación",
          "Último día para presentar demanda ante la SIC",
          "Último día para ejercer el retracto, si procede",
          "Último día para solicitar la reversión del pago",
          "Último día para presentar la querella ante el inspector de policía",
        ],
      },
      plFaltan: { es: "faltan {n} días" },
      plPaso: { es: "plazo vencido: consúltenos, pueden existir otras vías" },
      agenda: { es: "Añadir a mi calendario" },
      tallerTitulo: { es: "Herramientas gratuitas" },
      taTitulo: { es: "Efecto del INCAT en su tarifa" },
      taTexto: {
        es: "Para las personas naturales no responsables de IVA que ofrecen alojamiento mediante plataformas, el huésped pagará un 16 % adicional (INCAT) a partir del 1 de julio de 2027.",
      },
      taNoche: { es: "Precio por noche:" },
      taHoy: { es: "Importe actual para el huésped" },
      taLuego: { es: "A partir de julio de 2027" },
      taBoton: { es: "Realizar la simulación completa" },
      otras: {
        es: [
          ["Autoevaluación de cumplimiento", "Seis preguntas para verificar si puede ofrecer alojamiento por días en Medellín."],
          ["Carta de reclamación", "Seleccione su situación, complete los datos y obtenga el texto de la carta."],
          ["Normativa por municipio", "Requisitos de cada municipio y autoridades competentes."],
          ["Guía jurídica con buscador", "Describa su consulta y acceda a la ficha correspondiente."],
          ["Atención prioritaria", "Para cancelaciones y situaciones urgentes."],
        ],
      },
      cierreBoton: { es: "Exponer mi caso" },
      ask: { es: "O describa su situación" },
      placeholder: { es: "Ej.: reserva cancelada sin reembolso" },
      go: { es: "Consultar" },
      note: { es: "Orientación inicial gratuita, sin registro. Honorarios publicados." },
      profilesTitle: { es: "Asistencia según su perfil" },
      profiles: {
        es: [
          {
            name: "Huéspedes y arrendatarios",
            text: "Reservas, reembolsos y depósitos en alojamientos contratados por plataformas digitales.",
            issues: [
              ["Cancelación de una reserva", "me-cancelaron-la-reserva"],
              ["Alojamiento no conforme con el anuncio", "el-alojamiento-no-era-el-anunciado"],
              ["Cobros indebidos y restitución de depósitos", "cobros-de-mas-o-deposito-no-devuelto"],
            ],
            price: "Orientación gratuita · consulta jurídica escrita desde $62.800",
            action: "Iniciar la orientación",
          },
          {
            name: "Anfitriones y propietarios",
            text: "Cumplimiento normativo, registros y defensa de su actividad de alquiler por días.",
            issues: [
              ["Alquiler turístico sin RNT vigente", "alquilo-por-dias-sin-rnt-o-con-el-rnt-vencido"],
              ["Restricciones de propiedad horizontal y sanciones", "el-edificio-no-permite-el-alquiler-por-dias-o-me-multaron"],
              ["Registro de huéspedes (TRA) y reporte de extranjeros (SIRE)", "registro-de-huespedes-tra-y-reporte-de-extranjeros-sire"],
            ],
            price: "Evaluación en línea gratuita · planes desde $28.000 al mes",
            action: "Evaluar mi vivienda sin costo",
          },
          {
            name: "Profesionales del alojamiento",
            text: "Operadores, administradores e inmobiliarias que gestionan varios alojamientos.",
            issues: [
              ["Suspensión de cuentas en plataformas de alojamiento", "me-suspendieron-o-bloquearon-la-cuenta"],
              ["Retención de pagos por plataformas de alojamiento", "la-plataforma-me-retiene-los-pagos"],
              ["Retirada de anuncios de alojamiento", "me-retiraron-un-anuncio"],
            ],
            price: "Plan por vivienda desde $728.000 al año",
            action: "Solicitar una evaluación profesional",
          },
        ],
      },
      howTitle: { es: "Cómo procedemos" },
      steps: {
        es: [
          ["Exposición de los hechos", "Indique lo ocurrido, las partes involucradas y los documentos de que dispone."],
          ["Análisis de sus opciones", "Le señalamos el marco normativo aplicable y las vías de reclamación disponibles en Colombia."],
          [
            "Determinación de la actuación",
            "Puede actuar por cuenta propia con apoyo de la guía o solicitar la intervención de una abogada, con honorarios informados previamente.",
          ],
        ],
      },
      trustTitle: { es: "Nuestros compromisos" },
      trust: {
        es: [
          "Honorarios publicados, IVA incluido.",
          "Atención en español, inglés, francés y portugués.",
          "Servicio jurídico independiente: IHA no está afiliada a Airbnb, Booking.com, Vrbo ni Expedia.",
        ],
      },
      disclaimer: { es: "Orientación de carácter informativo. Cada caso exige el examen de los hechos, las pruebas y las normas aplicables." },
      closing: { es: "Su situación merece una respuesta clara y fundamentada." },
      elegir: { es: "¿Corresponde su caso a alguna de estas situaciones?" },
      ninguna: { es: "No se encontró una ficha exacta. Responda el cuestionario para consultar sus opciones." },
      otra: { es: "Otra situación: responder el cuestionario" },
      guia: { es: "Buscar en la guía completa" },
      catalogo: { es: "servicios-y-precios" },
      preparar: { es: "prepare-su-caso" },
    },
  };
  a.ofFmt = (e2, a2) => {
    const o2 = String(e2).replace(/\B(?=(\d{3})+(?!\d))/g, "en" === a2 ? "," : "fr" === a2 ? " " : ".");
    return "es" === a2 ? "$" + o2 + " COP" : "fr" === a2 ? o2 + " COP" : "COP " + o2;
  };
  a.ofUsd = (e2) => Math.round(e2 / 3240);
  a.offerById = (e2) => a.offers.find((x2) => x2.id === e2);
  var e = "573143141956";
  var o = "contacto@ihasolucioneslegales.com.co";
  var s = "2026-12-31";
  var n = (window.IHA_LEGAL_TR = window.IHA_LEGAL_TR || { en: {}, fr: {}, pt: {} });
  var t = {
    l1480: ["Ley 1480 de 2011, Estatuto del Consumidor", "https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=44306"],
    d735: ["Decreto 735 de 2013, garantías", "https://apps.procuraduria.gov.co/normograma/compilacion/docs/decreto_0735_2013.htm"],
    d587: [
      "Decreto 587 de 2016, reversión del pago (SIC)",
      "https://sedeelectronica.sic.gov.co/sites/default/files/normatividad/Decreto_587_2016.pdf",
    ],
    l300: [
      "Ley 300 de 1996 (Ley General de Turismo), arts. 78 y 79: hospedaje por un plazo inferior a 30 días",
      "https://cancilleria.gov.co/sites/default/files/Normograma/docs/ley_0300_1996_pr002.htm",
    ],
    sicCancel: [
      "Blu Radio: la SIC advierte sanciones por cancelar reservas (2026)",
      "https://www.bluradio.com/nacion/sic-advierte-sanciones-a-alojamientos-que-cancelen-reservas-por-concierto-de-bad-bunny-en-medellin-so35",
    ],
    vivienda: ["Notaría 19: protección al comprador de vivienda nueva", "https://www.notaria19bogota.com/proteccion-al-comprador-de-vivienda-nueva/"],
    l1581: ["Ley 1581 de 2012, arts. 14 a 16 (resumen)", "https://encolombia.com/derecho/leyes/ley-habeas-data/procedimientos-data/"],
    l2068: ["Ley 2068 de 2020, Ley General de Turismo", "https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=104746"],
    medellin: [
      "Alcaldía de Medellín, requisitos de la vivienda turística (2026)",
      "https://www.medellin.gov.co/es/wp-content/uploads/2026/11/infografico-viviendas-turisticas.pdf",
    ],
    ph675: [
      "Asuntos Legales: vivienda turística en propiedad horizontal (Ley 675, art. 59)",
      "https://www.asuntoslegales.com.co/actualidad/conozca-los-requerimientos-legales-para-la-vivienda-turistica-en-propiedad-horizontal-3181623",
    ],
    sire: [
      "Guía del SIRE de Migración Colombia (ColombiaMove, nov. 2026)",
      "https://colombiamove.com/blog/es/sire-migracion-colombia-foreign-guest-reporting-guide/",
    ],
    pot80: [
      "Acuerdo 80 de 2026: texto oficial del nuevo POT de Medellín (arts. 326, 330, 332, 334 y 335)",
      "https://www.medellin.gov.co/es/wp-content/uploads/2026/12/Acuerdo-80-de-2026.pdf",
    ],
    potDts: [
      "Alcaldía de Medellín: documento técnico del POT, hospedaje en la vivienda y uso establecido (págs. 590 a 592)",
      "https://www.medellin.gov.co/es/wp-content/uploads/2026/12/Formulacion_TomoB1_SO.pdf",
    ],
    potAlc: [
      "Alcaldía de Medellín: página del POT, planos y consulta por predio",
      "https://www.medellin.gov.co/es/transparencia/plan-de-ordenamiento-territorial-de-medellin/",
    ],
    potConsulta: [
      "Alcaldía de Medellín: consulta normativa del Acuerdo 80 de 2026",
      "https://www.medellin.gov.co/statements/herramientas/consulta-pot",
    ],
    habitat: [
      "Secretaría del Hábitat de Bogotá, ABC del arrendamiento (Ley 820 de 2003)",
      "https://www.habitatbogota.gov.co/sites/default/files/2022-12/cartilla%20ABC%20del%20arrendamiento.pdf",
    ],
    l2232: ["Ley 2232 de 2022, reducción de plásticos de un solo uso, arts. 4, 5 y 31", "https://normas.cra.gov.co/gestor/docs/ley_2232_2022.htm"],
    l1336: [
      "Ley 1336 de 2009, códigos de conducta contra la explotación sexual de menores",
      "https://normativa.colpensiones.gov.co/colpens/compilacion/docs/ley_1336_2009.htm",
    ],
    fontur: [
      "FONTUR, ABC de la contribución parafiscal",
      "https://fontur.com.co/sites/default/files/2022-04/ABC-RNT-Contribuci%C3%B3n%20Parafiscal_0.pdf",
    ],
    l1575: ["Ley 1575 de 2012, Ley General de Bomberos, art. 42", "https://leyes.co/ley_general_de_bomberos/42.htm"],
    ccoHosp: [
      "Código de Comercio, arts. 1192 a 1199: contrato de hospedaje",
      "https://encolombia.com/derecho/codigos/comercio-colombiano/codcomerciolibro4-7/",
    ],
    l300c: [
      "Ley 300 de 1996 (compilación vigente), arts. 63, 66 y 79",
      "https://normativa.colpensiones.gov.co/colpens/compilacion/docs/ley_0300_1996.htm",
    ],
    c519: [
      "Corte Constitucional, C-519 de 2007: la habitación de hotel es domicilio",
      "https://jurinfo.jep.gov.co/Normograma/compilacion/docs/C-519_2007.htm",
    ],
    pol163: [
      "Policía Nacional: cuándo puede entrar a un inmueble sin orden escrita (Ley 1801, art. 163)",
      "https://www.policia.gov.co/noticia/en-que-casos-puede-ingresar-policia-un-inmueble-sin-orden-escrita",
    ],
    pol77: ["Ley 1801 de 2016, arts. 76 a 81 (compilación oficial)", "https://normativa.colpensiones.gov.co/colpens/docs/ley_1801_2016_pr001.htm"],
    pol21: ["Ley 1801 de 2016, art. 21: todo procedimiento de policía puede grabarse", "https://leyes.co/codigo_nacional_de_policia/21.htm"],
    pol33: ["Ley 1801 de 2016, art. 33: ruido y tranquilidad", "https://leyes.co/codigo_nacional_de_policia/33.htm"],
    l820: [
      "Ley 820 de 2003, régimen de arrendamiento de vivienda urbana",
      "https://www.unidadvictimas.gov.co/wp-content/uploads/Documentos/ley/Ley_820_2003.pdf",
    ],
    cgp384: ["Código General del Proceso, art. 384: restitución de inmueble arrendado", "https://leyes.co/codigo_general_del_proceso/384.htm"],
    metroInm: [
      "Metrocuadrado: quién vigila a las inmobiliarias en Colombia",
      "https://www.metrocuadrado.com/noticias/guia-de-arriendo/quien-vigila-las-inmobiliarias-en-colombia-2466",
    ],
    t164: [
      "Corte Constitucional, T-164 de 2024: el amparo policivo protege a propietarios, poseedores y meros tenedores",
      "https://www.corteconstitucional.gov.co/relatoria/2024/t-164-24.htm",
    ],
    d1423: [
      "MinVivienda, Decreto 1423 del 17 de septiembre de 2026: medidas de arrendamiento por el sismo",
      "https://minvivienda.gov.co/sites/default/files/normativa/decreto-no.-1423-del-17-de-septiembre-de-2026.pdf",
    ],
    alcNorm: [
      "Alcaldía de Medellín: normatividad y buenas prácticas para la operación legal de viviendas de renta corta",
      "https://www.medellin.gov.co/es/sala-de-prensa/noticias/normatividad-y-buenas-practicas-para-la-operacion-legal-de-viviendas-de-renta-corta-en-medellin/",
    ],
    d1077lic: [
      "Decreto 1077 de 2015, art. 2.2.6.1.2.1.2, parágrafo: licencias con la norma vigente al radicar (concepto SDP)",
      "https://www.sdp.gov.co/sites/default/files/conceptos-juridicos/63-15.pdf",
    ],
    orpPot: ["ORP Urbanismo: entrada en vigor del nuevo POT de Medellín y licencias en trámite", "https://orpurbanismo.com/nuevo-pot-medellin/"],
    ccasTax: [
      "Cámara de Comercio Aburrá Sur: obligaciones tributarias en alojamiento por plataformas digitales (2026)",
      "https://ccas.org.co/obligaciones-tributarias-alojamiento/",
    ],
    uvt26: [
      "INCP: la DIAN fijó la UVT 2026 en $52.374 (Resolución 000238 de 2025)",
      "https://incp.org.co/agendatributariaincp/noticias/2025/12/dian-fijo-en-52-374-en-valor-de-la-uvt-para-el-ano-gravable-2026/",
    ],
    uvt27: [
      "Infobae: la DIAN fijó la UVT 2027 en $55.673 (Resolución 000045 de 2026)",
      "https://www.infobae.com/colombia/2026/12/29/la-dian-fijo-la-uvt-para-2027-y-asi-incide-en-la-declaracion-de-renta-el-pago-de-impuestos-el-4x1000-sanciones-y-deducciones/",
    ],
    ley2646: [
      "Actualícese: cambios de la Ley 2646 de 2026 (IVA, INCAT y tope de renta)",
      "https://actualicese.com/simulador-comparativo-ley-rescate-economico-2026/",
    ],
    noResp26: [
      "Actualícese: montos para ser no responsable de IVA en 2026 (art. 437, par. 3, E.T.)",
      "https://actualicese.com/montos-para-ser-no-responsables-de-iva-en-2026/",
    ],
    rentaTopes: [
      "Gerencie: quiénes están obligados a declarar renta (arts. 592, 593 y 594-3 E.T.)",
      "https://www.gerencie.com/quienes-estan-obligados-a-declarar-renta.html",
    ],
    icaMed: [
      "Pymenoticias: Medellín identifica 5.404 prestadores de vivienda turística omisos en ICA (nov. 2026)",
      "https://www.pymenoticias.com/post/medellin-vivienda-turistica-omisos-ica",
    ],
    calMed26: [
      "Alcaldía de Medellín: calendario tributario 2026 (Resolución 202550100057 de 2025)",
      "https://www.medellin.gov.co/es/wp-content/uploads/2025/12/RESOLUCION-202550100057-DE-2025-CALENDARIO-TRIBUTARIO-2026.pdf",
    ],
    l2068dian: [
      "Ley 2068 de 2020, art. 38: obligaciones de las plataformas (compilación DIAN)",
      "https://normograma.dian.gov.co/dian/compilacion/docs/ley_2068_2020.htm",
    ],
    l2068c: [
      "Ley 2068 de 2020 (compilación Cancillería): arts. 3, 32, 34 a 39",
      "https://cancilleria.gov.co/sites/default/files/Normograma/docs/ley_2068_2020.htm",
    ],
    d3600: [
      "Decreto 3600 de 2007, compilado en el Decreto 1077 de 2015: suelo rural y suburbano",
      "https://normas.cra.gov.co/gestor/docs/decreto_3600_2007.htm",
    ],
    l388: [
      "Ley 388 de 1997, arts. 9 y 30 a 35: POT, PBOT, EOT y clases de suelo",
      "https://www.minambiente.gov.co/wp-content/uploads/2021/08/ley-388-1997.pdf",
    ],
    sicPH26: [
      "SIC, concepto 25-585550 (enero de 2026): vivienda turística en propiedad horizontal",
      "https://camacol.co/sites/default/files/descargables/CONCEPTO%20SUPERINDUSTRIA%20NACIONAL%2025-585550%20DE%20ENERO%20DE%202026.pdf",
    ],
    cornare26: [
      "Cornare, Resolución RE-02551-2026: concesión de aguas de una finca para uso doméstico y piscina",
      "https://www.cornare.gov.co/boletin_oficial/2026/julio/res/RE-02551-2026.pdf",
    ],
    l1209: ["Ley 1209 de 2008: seguridad en piscinas (compilación Invima)", "https://normograma.invima.gov.co/compilacion/docs/ley_1209_2008.htm"],
    mvGlamp: [
      "MinVivienda, concepto 2022EE0051947: glamping y estructuras livianas en suelo rural",
      "https://ventanilla.minvivienda.gov.co/sites/default/files/conceptos_juridicos/2022ee0051947.pdf",
    ],
    icaTerr: [
      "Ley 1819 de 2016, art. 343: el ICA de los servicios se paga donde se prestan (resumen 2026)",
      "https://www.affirmalegal.com/blog/impuesto-de-industria-y-comercio-ica-guia-2026/",
    ],
    mcBIC: [
      "Ministerio de Cultura: requisitos para autorizar intervenciones en bienes de interés cultural nacionales",
      "https://www.mincultura.gov.co/areas/patrimonio/preguntas-frecuentes/Documents/REQUISITOS%20PARA%20AUTORIZAR%20INTERVENCIONES%20EN%20BICN-informacion%20general.pdf",
    ],
    pueblosPat: [
      "MinCIT: Red Turística de Pueblos Patrimonio (agosto de 2023)",
      "https://www.mincit.gov.co/prensa/noticias/turismo/reactivan-red-turistica-de-pueblos-patrimonio",
    ],
    medInfo26: [
      "Alcaldía de Medellín: requisitos de la vivienda turística (noviembre de 2026)",
      "https://www.medellin.gov.co/es/wp-content/uploads/2026/11/infografico-viviendas-turisticas.pdf",
    ],
  };
  var i = [
    { v: "alojamiento", l: { es: "Reservas y alojamiento" }, s: { es: "Reservas, hoteles, plataformas de alojamiento, paquetes" } },
    { v: "transporte", l: { es: "Vuelos y transporte" }, s: { es: "Vuelos, equipaje, autobuses, aplicaciones y taxis, accidentes" } },
    { v: "otros", l: { es: "Compras y otros consumos" }, s: { es: "Compras en línea, bancos, telefonía, servicios públicos, salud, vivienda…" } },
    {
      v: "anfitriones",
      g: true,
      l: { es: "Anfitriones y vivienda turística" },
      s: { es: "RNT, reglamento del edificio, registro de huéspedes, uso del suelo" },
    },
    {
      v: "plataformas",
      g: true,
      l: { es: "Plataformas digitales" },
      s: { es: "Suspensión de cuentas, retención de pagos, retiro de anuncios o vendedor que no responde" },
    },
    { v: "arriendo", g: true, l: { es: "Arrendamiento de vivienda" }, s: { es: "Contratos de arrendamiento mensual, inmobiliarias, depósitos y desalojos" } },
  ];
  var c = [
    {
      id: "a-cancelacion",
      sector: "alojamiento",
      t: { es: "Cancelación de una reserva", pt: "Cancelamento de reserva" },
      d: [
        "Si el prestador incumple la reserva, usted puede optar por otro servicio de la misma calidad o por el reembolso o la compensación del precio. Si no puede ofrecerle uno equivalente, debe contratarlo con un tercero a su costa (Ley 300 de 1996, art. 63).",
        "La sobreventa recibe el mismo tratamiento (Ley 300 de 1996, art. 64).",
        "Cancelar una reserva confirmada para revenderla a mayor precio constituye un incumplimiento que la SIC puede sancionar.",
        "Si reservó mediante una plataforma de alojamiento, verifique también las garantías previstas en su política.",
      ],
      p: ["Presente de inmediato una reclamación escrita; el proveedor dispone de 15 días hábiles para responder.", "Demanda ante la SIC: hasta un año."],
      r: [
        "Comuníquese por escrito con el anfitrión u hotel y con la plataforma, y solicite alojamiento equivalente o reembolso.",
        "Si asume el costo de otro alojamiento más caro o de transporte adicional, conserve las facturas.",
        "A falta de solución, queja o demanda ante la SIC.",
      ],
      doc: [
        "Confirmación de la reserva y comprobante de pago",
        "Mensajes de cancelación con fecha",
        "Capturas del anuncio",
        "Facturas de los gastos adicionales",
      ],
      src: ["l300", "sicCancel", "l1480"],
    },
    {
      id: "a-sobreventa",
      sector: "alojamiento",
      t: { es: "Sobreventa y falta de disponibilidad de la habitación reservada" },
      urgent: true,
      urgentMsg: "Antes de retirarse del hotel, solicite constancia escrita de la falta de habitación y de la solución ofrecida.",
      d: [
        "La sobreventa es un incumplimiento: el hotel debe proporcionarle un alojamiento de la misma calidad, o la devolución o compensación del precio; si no dispone de uno equivalente, debe contratarlo con un tercero a su costa (Ley 300 de 1996, arts. 63 y 64).",
        "Usted puede optar entre el alojamiento equivalente y el reembolso.",
        "Si reservó mediante una agencia o plataforma, notifíquela también: debe prestarle asistencia conforme a su política.",
      ],
      p: [
        "Solicite la solución por escrito antes de abandonar el hotel.",
        "Reclamación escrita: el proveedor dispone de 15 días hábiles para responder.",
        "Demanda ante la SIC: hasta un año.",
      ],
      r: [
        "Solicite en la recepción constancia escrita de la falta de habitación y de la solución ofrecida.",
        "Puede optar entre un alojamiento equivalente a cargo del hotel y la devolución del precio.",
        "Conserve las facturas de transporte y alimentación, y los soportes de la diferencia de precio.",
        "A falta de solución, queja o demanda ante la SIC.",
      ],
      doc: ["Confirmación de la reserva y pago", "Constancia escrita del hotel", "Facturas de los gastos adicionales", "Fotografías o video en la recepción"],
      src: ["l300", "sicCancel", "l1480"],
    },
    {
      id: "a-desalojo",
      sector: "alojamiento",
      t: { es: "Cancelación durante la estancia y expulsión del alojamiento" },
      urgent: true,
      urgentMsg: "Mantenga la calma, no firme documento alguno y, si no representa riesgo, grabe lo que ocurre. En caso de violencia o amenazas, llame al 123.",
      d: [
        "Una estadía de menos de 30 días es un contrato de hospedaje (Ley 300 de 1996, art. 79). Solo termina anticipadamente por falta de pago, por infracción del reglamento oficial del hospedaje o por otra causa pactada expresamente, como las reglas de la casa que usted aceptó al reservar (Código de Comercio, arts. 1193 y 1197).",
        "Si el anfitrión le desaloja sin que concurra una de esas causas, incurre en incumplimiento: usted puede optar por otro alojamiento de la misma calidad a cargo de él, o por el reembolso o la compensación (Ley 300 de 1996, art. 63), y puede reclamar los gastos adicionales.",
        "Durante la estadía, el alojamiento es su domicilio (Constitución, art. 28; Corte Constitucional, C-519 de 2007). La policía solo entra sin orden escrita por imperiosa necesidad, por ejemplo para auxiliar a alguien o por un incendio (Ley 1801 de 2016, art. 163).",
        "La policía no resuelve la controversia contractual: sus medidas sobre la tenencia de un inmueble son provisionales y el fondo corresponde a un juez (Ley 1801 de 2016, art. 80). Usted puede grabar el procedimiento (art. 21).",
        "Si el anfitrión termina el contrato, debe hacer un inventario de sus pertenencias ante testigos antes de retirarlas (Código de Comercio, art. 1198).",
      ],
      p: [
        "Notifique de inmediato a la plataforma por su canal de emergencias.",
        "Reclamación escrita al anfitrión y a la plataforma: el mismo día; el proveedor dispone de 15 días hábiles para responder.",
        "Demanda ante la SIC: hasta un año.",
      ],
      r: [
        "Solicite el motivo por escrito y exhiba su reserva y su comprobante de pago. Si interviene la policía, solicite el nombre y la placa de los agentes, así como el fundamento legal de la actuación.",
        "Notifique a la plataforma por su canal de emergencias y solicite reubicación o reembolso.",
        "Antes de retirarse, fotografíe sus pertenencias y no deje documentos ni valores; si el anfitrión las retira, exija el inventario ante testigos.",
        "En caso de violencia, amenazas o retención de sus pertenencias, llame al 123 y presente denuncia.",
        "Posteriormente: reclamación escrita al anfitrión y a la plataforma, y queja o demanda ante la SIC.",
      ],
      doc: [
        "Reserva y comprobante de pago",
        "Mensajes del anfitrión y de la plataforma",
        "Video o audio de los hechos, con nombre y placa de los agentes",
        "Facturas del nuevo alojamiento y del transporte",
        "Fotografías o inventario de sus pertenencias",
      ],
      src: ["l300c", "ccoHosp", "c519", "pol163", "pol21", "sicCancel"],
    },
    {
      id: "a-anuncio",
      sector: "alojamiento",
      t: { es: "Alojamiento no conforme con el anuncio" },
      d: [
        "La información y la publicidad deben ser veraces; quien anuncia responde por lo que ofrece (Ley 1480, arts. 23 y 30).",
        "Si el servicio no corresponde a lo contratado, puede solicitar su prestación en las condiciones pactadas o la devolución del precio pagado (garantía de servicios, Decreto 735 de 2013, art. 16).",
        "Si la plataforma permite publicar a un prestador sin Registro Nacional de Turismo activo, responde ante usted por publicidad engañosa (Ley 2068 de 2020, art. 39).",
      ],
      p: ["Comunique los hechos por escrito el mismo día: las plataformas suelen fijar plazos breves para reportar incidencias (verifique sus términos)."],
      r: [
        "A su llegada, tome fotografías y video con fecha visible.",
        "Comuníquese por escrito con el anfitrión y la plataforma, y solicite una solución, la reubicación o el reembolso.",
        "A falta de solución, queja o demanda ante la SIC.",
        "Si el alojamiento carece de RNT o presenta condiciones inseguras, puede reportarlo ante la SIC; en caso de peligro, llame al 123.",
      ],
      doc: ["Capturas del anuncio en la versión publicada al momento de la reserva", "Fotografías y video del lugar", "Mensajes con el anfitrión y la plataforma"],
      src: ["l1480", "d735", "l2068"],
    },
    {
      id: "a-cobros",
      sector: "alojamiento",
      t: { es: "Cobros indebidos y restitución de depósitos" },
      urgent: true,
      urgentMsg:
        "Si pagó en línea con tarjeta un cargo que no reconoce, la reversión del pago debe solicitarse dentro de los 5 días hábiles siguientes a la fecha en que tuvo conocimiento de él.",
      d: [
        "Solo está obligado a pagar el precio total informado antes del pago (Ley 1480, art. 26).",
        "El depósito se restituye según lo pactado; todo descuento por daños debe justificarse con pruebas.",
        "Si el cargo en línea con tarjeta es fraudulento, no solicitado o corresponde a algo no recibido, puede proceder la reversión del pago (Ley 1480, art. 51).",
      ],
      p: ["Reversión del pago: 5 días hábiles desde que tuvo conocimiento.", "Respuesta del proveedor a su reclamación: 15 días hábiles."],
      r: [
        "Solicite por escrito el desglose del cobro o el motivo del descuento.",
        "Si procede, solicite la reversión al vendedor y a su banco.",
        "A falta de solución, queja o demanda ante la SIC.",
      ],
      doc: ["Anuncio con el precio", "Recibos y extractos", "Fotografías del estado del alojamiento a la entrega", "Mensajes"],
      src: ["l1480", "d587"],
    },
    {
      id: "a-dano",
      sector: "alojamiento",
      level: "red",
      t: { es: "Daños, accidentes o hurtos en el alojamiento" },
      d: [
        "Usted tiene derecho a la seguridad y a no sufrir daños en condiciones normales de uso (Ley 1480).",
        "Los prestadores de alojamiento turístico deben tener una póliza de responsabilidad por daños a huéspedes y a terceros, que cubre como mínimo muerte, incapacidad, lesiones, daños a bienes de terceros y gastos médicos (Ley 2068 de 2020, art. 32). Solicite los datos de la póliza.",
        "Si se cometió un delito, presente denuncia; la reclamación de consumo puede tramitarse simultáneamente, porque el plazo de un año para demandar continúa corriendo (Ley 1480 de 2011, art. 58).",
      ],
      p: ["Reporte por escrito al prestador el mismo día."],
      r: [
        "En caso de peligro, llame al 123.",
        "Atención médica y, si corresponde, denuncia.",
        "Reporte escrito al hotel o anfitrión y a la plataforma.",
        "Reclamación por los daños; a falta de respuesta, demanda civil o ante la SIC.",
      ],
      doc: ["Fotografías y video", "Informe médico", "Denuncia", "Mensajes con el prestador"],
      src: ["l2068", "l1480"],
    },
    { id: "a-paquete", sector: "alojamiento", t: { es: "Incumplimiento de la agencia o del paquete turístico" }, d: [], p: [], r: [], doc: [], src: [] },
    {
      id: "a-quiero-cancelar",
      sector: "alojamiento",
      t: { es: "Cancelación de una reserva por el huésped" },
      d: [
        "Se aplica la política de cancelación aceptada, siempre que se le haya informado antes del pago.",
        "Si usted no se presenta, el prestador puede cobrar hasta el 20 % del precio o retener el anticipo pactado (Ley 300 de 1996, art. 65).",
        "Una cláusula que impida todo reembolso en cualquier caso puede revisarse como abusiva (Ley 1480, arts. 42 y 43).",
        "La ley prevé un retracto de 5 días hábiles en servicios contratados a distancia cuya ejecución no comience antes de cinco días (Ley 1480, art. 47). Nuestro equipo de abogados verifica su aplicación a su reserva concreta.",
      ],
      p: ["Cancele por escrito y a la mayor brevedad para acogerse al tramo más favorable de la política."],
      r: [
        "Consulte la política de cancelación que aceptó.",
        "Cancele por escrito y solicite la liquidación del reembolso.",
        "Si considera abusiva la retención, presente una reclamación y, posteriormente, acuda a la SIC.",
      ],
      doc: ["Política de cancelación (captura)", "Confirmación y pago", "Mensajes"],
      src: ["l300", "l1480"],
    },
    { id: "t-retraso", sector: "transporte", t: { es: "Retraso de un vuelo" }, d: [], p: [], r: [], doc: [], src: [] },
    {
      id: "t-cancelacion",
      sector: "transporte",
      t: { es: "Cancelación de un vuelo o denegación de embarque (sobreventa)" },
      d: [],
      p: [],
      r: [],
      doc: [],
      src: [],
    },
    { id: "t-equipaje", sector: "transporte", t: { es: "Equipaje perdido, demorado o dañado" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "t-tiquete", sector: "transporte", t: { es: "Devolución o cambio de un tiquete aéreo" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "t-bus", sector: "transporte", t: { es: "Transporte intermunicipal: tiquete, servicio o equipaje" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "t-app", sector: "transporte", t: { es: "Aplicación de transporte o taxi: cobro, trato o incidente" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "t-accidente", sector: "transporte", t: { es: "Accidente de tránsito (SOAT)" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-entrega", sector: "otros", t: { es: "Compra en línea no entregada o entregada con retraso" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-retracto", sector: "otros", t: { es: "Devolución de una compra en línea (retracto)" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-garantia", sector: "otros", t: { es: "Producto defectuoso (garantía)" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-fraude", sector: "otros", t: { es: "Cobro no reconocido o fraude con mi tarjeta o cuenta" }, d: [], p: [], r: [], doc: [], src: [] },
    {
      id: "o-transferencia",
      sector: "otros",
      t: { es: "Estafa por transferencia (Bre-B, llaves o transferencia inmediata)" },
      d: [],
      p: [],
      r: [],
      doc: [],
      src: [],
    },
    { id: "o-banco", sector: "otros", t: { es: "Servicios bancarios, de crédito o de seguros" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-cobranza", sector: "otros", t: { es: "Cobranza abusiva o reporte en centrales de riesgo" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-telco", sector: "otros", t: { es: "Servicios de internet, telefonía móvil o televisión" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-servpub", sector: "otros", t: { es: "Servicios públicos domiciliarios: factura o prestación" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-evento", sector: "otros", t: { es: "Concierto o evento cancelado o aplazado" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-restaurante", sector: "otros", t: { es: "Restaurante: propina u otros cobros" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-parqueadero", sector: "otros", t: { es: "Parqueadero: daño o robo del vehículo" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-vehiculo", sector: "otros", t: { es: "Vehículo nuevo con fallas" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-vivienda", sector: "otros", t: { es: "Vivienda nueva con defectos" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-salud", sector: "otros", t: { es: "Servicios de salud: EPS o medicina prepagada" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-datos", sector: "otros", t: { es: "Datos personales o mensajes no autorizados" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-cancelar", sector: "otros", t: { es: "Dificultad para cancelar un contrato o una suscripción" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-publicidad", sector: "otros", t: { es: "Publicidad engañosa o precio distinto al anunciado" }, d: [], p: [], r: [], doc: [], src: [] },
    { id: "o-ia", sector: "otros", t: { es: "Información errónea o denegación por parte de un asistente de IA" }, d: [], p: [], r: [], doc: [], src: [] },
    {
      id: "h-lista",
      sector: "anfitriones",
      t: { es: "Requisitos de cumplimiento normativo para vivienda turística" },
      d: [
        "Registro Nacional de Turismo (RNT) antes de iniciar la actividad, tramitado ante la cámara de comercio (Ley 300 de 1996, art. 61, y Ley 2068 de 2020, art. 3).",
        "Registro mercantil activo y RUT, exigidos para tramitar el RNT.",
        "Un código de conducta contra la explotación sexual de niños, niñas y adolescentes, adoptado y fijado en un lugar visible: requisito para la inscripción y la actualización del RNT (Ley 1336 de 2009, arts. 1 y 5).",
        "No alojar a menores de edad sin la compañía o la autorización de sus padres o representantes, como exige la Alcaldía de Medellín.",
        "Contribución parafiscal al FONTUR: 2,5 por mil de los ingresos de la actividad turística, cada trimestre; si no hubo ingresos, se declara en cero (Ley 1101 de 2006, art. 3).",
        "En Medellín se exige además: uso del suelo que lo permita, reglamento del edificio que lo autorice expresamente, licencia de construcción cuyo uso aprobado incluya el alojamiento turístico, aviso escrito a la Policía (Ley 1801 de 2016, art. 87), certificado de seguridad de bomberos, concepto sanitario favorable y, si se reproduce música o televisión para el público, paz y salvo de derechos de autor.",
        "Recomendado: agua potable gratuita sin botella para sus huéspedes, que la ley exige a los establecimientos de hotelería y turismo (Ley 2232 de 2022, art. 31), y supresión de pitillos, mezcladores y otros plásticos de un solo uso cuya distribución ya está prohibida (Ley 2232 de 2022, arts. 4 y 5).",
        "Por cada huésped: registro en la TRA, reporte al SIRE si es extranjero y póliza que cubra daños a huéspedes y a terceros (Ley 2068 de 2020, arts. 22 y 32).",
      ],
      p: [
        "RNT: renovación cada año, entre enero y el 31 de marzo.",
        "FONTUR: declaración y pago cada trimestre.",
        "TRA y SIRE: con cada huésped, en los plazos que fijan el MinCIT y Migración Colombia.",
      ],
      r: [
        "RNT, registro mercantil y renovaciones: ante la cámara de comercio.",
        "TRA: plataforma del MinCIT. SIRE: portal de Migración Colombia.",
        "Uso del suelo: Planeación municipal. Bomberos y concepto sanitario: Cuerpo de Bomberos y Secretaría de Salud.",
        "El alojamiento sin RNT o que incumple los requisitos se reporta ante la SIC; en caso de peligro, llame al 123.",
      ],
      doc: [
        "Certificado del RNT",
        "Registro mercantil y RUT",
        "Código de conducta contra la explotación sexual de menores, firmado y visible",
        "Póliza de responsabilidad",
        "Concepto de uso del suelo y reglamento del edificio",
        "Certificado de bomberos y concepto sanitario",
        "Constancia del aviso a la Policía",
        "Declaraciones al FONTUR",
      ],
      src: ["l2068", "l1336", "fontur", "l1575", "medellin", "l2232"],
    },
    {
      id: "h-impuestos",
      sector: "anfitriones",
      t: { es: "Obligaciones tributarias de la vivienda turística" },
      d: [
        "El alquiler por días a turistas es un servicio de alojamiento y no un arrendamiento de vivienda: no le es aplicable la exclusión de IVA del arrendamiento. El responsable de IVA factura el hospedaje con IVA del 19 %.",
        "Solo se es «no responsable de IVA» si se cumplen todas las condiciones del art. 437, parágrafo 3, del Estatuto Tributario, entre ellas: ingresos brutos de actividades gravadas inferiores a 3.500 UVT ($183.309.000 en 2026; $194.855.500 en 2027), un solo establecimiento y consignaciones de esas actividades inferiores al mismo umbral. El incumplimiento de una de ellas implica pasar a ser responsable.",
        "El alojamiento de huéspedes extranjeros no exime del IVA. La exención para servicios turísticos a no residentes (art. 481, literal d, del Estatuto Tributario) no comprendía la vivienda turística y queda eliminada desde el 1 de enero de 2027 (Ley 2646 de 2026, art. 166).",
        "Desde el 1 de julio de 2027, las reservas efectuadas mediante una plataforma digital están gravadas con un impuesto al consumo del 16 % (INCAT) si el anfitrión es una persona natural no responsable de IVA. Lo asume el huésped sobre el precio total, incluidos los cargos obligatorios como la limpieza. La plataforma lo cobra y lo declara cuando recibe el pago; si el huésped le paga directamente a usted, la obligación le corresponde a usted (Ley 2646 de 2026, art. 66).",
        "Los ingresos por estadías se declaran en el impuesto sobre la renta. Por el año gravable 2026 (declaración en 2027) debe declarar, entre otros casos, si sus ingresos brutos alcanzan 1.400 UVT ($73.323.600) o si es responsable de IVA al cierre del año. Por los ingresos de 2027 (declaración en 2028) ese umbral se reduce a 1.040 UVT ($57.899.920; Ley 2646 de 2026, art. 54). La comisión de la plataforma puede ser deducible si cumple el art. 107 del Estatuto Tributario.",
        "En Medellín, quien presta alojamiento turístico de forma habitual ejerce una actividad de servicios: la Alcaldía espera su inscripción en el RIT y la declaración del impuesto de industria y comercio (ICA). En noviembre de 2026 identificó 5.404 prestadores omisos.",
        "Las plataformas deben entregar a las autoridades de control, incluidas las tributarias, la información que les soliciten sobre los anfitriones (Ley 2068 de 2020, art. 38). Además de los impuestos, subsiste la contribución al FONTUR: 2,5 por mil cada trimestre.",
      ],
      p: [
        "Renta: en 2027, en las fechas del calendario de la DIAN según los últimos dígitos de su NIT.",
        "ICA en Medellín: en las fechas del calendario tributario de la Alcaldía.",
        "FONTUR: cada trimestre, aunque sea en cero.",
      ],
      r: [
        "RUT y responsabilidad de IVA: DIAN. Verifique que la actividad y las responsabilidades del RUT correspondan a la actividad ejercida.",
        "ICA y RIT: Secretaría de Hacienda de Medellín. La regularización voluntaria suele resultar menos onerosa que la posterior a un requerimiento.",
        "Los montos exactos dependen del conjunto de su situación: verifíquelos con un contador público.",
      ],
      doc: [
        "RUT actualizado",
        "Reportes de pagos de la plataforma",
        "Soportes de gastos: comisión, servicios públicos, administración",
        "Declaraciones de ICA y del FONTUR",
      ],
      src: ["ccasTax", "noResp26", "uvt26", "uvt27", "ley2646", "rentaTopes", "icaMed", "calMed26", "l2068dian", "fontur"],
    },
    {
      id: "h-rnt",
      sector: "anfitriones",
      t: { es: "Alquiler turístico sin Registro Nacional de Turismo vigente" },
      d: [
        "Quien arrienda o subarrienda vivienda por periodos inferiores a 30 días presta un servicio turístico (Ley 2068 de 2020, art. 37).",
        "Todo prestador debe inscribirse en el Registro Nacional de Turismo (RNT) antes de prestar el servicio (Ley 300 de 1996, art. 61, y Ley 2068 de 2020, art. 3).",
        "Prestar el servicio sin RNT es una infracción: la SIC puede imponer las sanciones del Estatuto del Consumidor y cancelar el registro hasta por 5 años (Ley 300 de 1996, arts. 71 y 72, modificados por la Ley 2068 de 2020, arts. 28 y 29).",
        "Las plataformas deben dejar un espacio para el número de RNT y retirar los anuncios de prestadores sin RNT activo cuando la autoridad lo solicite (Ley 2068 de 2020, art. 38).",
      ],
      p: ["El RNT se renueva cada año, entre enero y el 31 de marzo."],
      r: [
        "Verifique en el RNT que su inscripción esté activa.",
        "Si carece de ella, inscríbase antes de continuar publicando y consigne el número en cada anuncio.",
        "Verifique también el reglamento del edificio y el uso del suelo de su zona: el RNT por sí solo no es suficiente.",
      ],
      doc: ["Certificado del RNT vigente", "Registro mercantil y RUT, si aplica", "Capturas de sus anuncios con el número de RNT"],
      src: ["l2068", "medellin"],
    },
    {
      id: "h-ph",
      sector: "anfitriones",
      t: { es: "Restricciones de propiedad horizontal y sanciones por alquiler turístico" },
      d: [
        "El reglamento de propiedad horizontal obliga a los propietarios y a quienes utilizan los inmuebles del edificio (Ley 675 de 2001).",
        "Para operar una vivienda turística, la Alcaldía de Medellín exige que el reglamento autorice expresamente esa actividad.",
        "Las multas por incumplimiento del reglamento se repiten mientras este persista; cada una no puede exceder de dos veces la cuota de administración mensual, ni el total, de diez veces dicha cuota (Ley 675 de 2001, art. 59).",
        "Antes de imponerle una sanción, la copropiedad debe concederle la oportunidad de presentar sus explicaciones y su defensa.",
      ],
      p: ["Verifique en la carta de sanción y en el reglamento el plazo para presentar descargos o recursos."],
      r: [
        "Solicite el reglamento registrado y el acta o la decisión que impuso la multa.",
        "Presente sus descargos por escrito dentro del plazo.",
        "Si el reglamento no lo permite, suspenda el alquiler por días hasta que se resuelva la situación, a fin de evitar la acumulación de multas.",
      ],
      doc: ["Reglamento de propiedad horizontal registrado", "Comunicación o resolución de la sanción", "Actas de asamblea"],
      src: ["ph675", "medellin"],
    },
    {
      id: "h-registros",
      sector: "anfitriones",
      t: { es: "Registro de huéspedes (TRA) y reporte de extranjeros (SIRE)" },
      d: [
        "Todo prestador de alojamiento debe registrar a sus huéspedes en la Tarjeta de Registro de Alojamiento (TRA), que sirve como prueba del contrato de hospedaje (Ley 2068 de 2020, art. 22).",
        "Los huéspedes extranjeros también se reportan a Migración Colombia en el SIRE (Resolución 2357 de 2020); la falta de reporte oportuno puede dar lugar a multas.",
        "Los prestadores de alojamiento deben tener una póliza de seguro que cubra daños a huéspedes y a terceros (Ley 2068 de 2020, art. 32).",
        "En Medellín, la apertura de la vivienda turística se comunica por escrito a la estación de Policía más cercana (Ley 1801 de 2016, art. 87).",
      ],
      p: ["Reporte en el SIRE cada entrada y salida de huéspedes extranjeros dentro del plazo que fija Migración Colombia."],
      r: [
        "Diligencie la TRA de cada huésped a su llegada.",
        "Reporte en el SIRE la entrada y la salida de cada huésped extranjero.",
        "Conserve las constancias de cada registro y la póliza vigente.",
      ],
      doc: ["Constancias de la TRA", "Reportes del SIRE", "Póliza de responsabilidad"],
      src: ["l2068", "sire", "medellin"],
    },
    {
      id: "h-huesped",
      sector: "anfitriones",
      t: { es: "Incumplimiento de las normas del alojamiento y negativa del huésped a retirarse" },
      urgent: true,
      urgentMsg:
        "No recurra a la fuerza, no cambie la cerradura ni suspenda los servicios mientras el huésped permanezca en el inmueble, y no retire sus pertenencias sin inventario: un conflicto contractual puede adquirir carácter penal. En caso de violencia, llame al 123.",
      d: [
        "El hospedaje termina al vencer el plazo, por falta de pago, por infracción del reglamento oficial del hospedaje o por otra causa pactada expresamente (Código de Comercio, arts. 1193 y 1197). Sus reglas de la casa solo constituyen causa de terminación si el huésped las aceptó expresamente al reservar.",
        "Si termina el contrato, elabore un inventario de las pertenencias del huésped ante testigos antes de retirarlas (Código de Comercio, art. 1198). En caso de impago, la ley prevé el remate de sus bienes por un martillo autorizado, no su apropiación (art. 1199).",
        "Mientras la estadía está vigente, el alojamiento es el domicilio del huésped (Constitución, art. 28; C-519 de 2007): ingresar sin su autorización o grabar su vida privada en el interior puede constituir un delito (Código Penal, art. 189).",
        "Por ruido, fiestas o riñas, la policía puede intervenir por convivencia (Ley 1801 de 2016, art. 33).",
        "Si el huésped permanece después del fin de la reserva, el contrato ya ha terminado (Código de Comercio, art. 1197). El hospedaje tiene su propio mecanismo, distinto del proceso de restitución del arrendamiento: inventario ante testigos y retiro de las pertenencias (art. 1198), y querella ante la policía o el inspector como titular de la tenencia (Ley 1801 de 2016, arts. 77 y 79). En ningún caso por la fuerza.",
      ],
      p: [
        "Querella ante el inspector de policía como titular de la tenencia: preséntela a la mayor brevedad; caduca a los 4 meses (Ley 1801 de 2016, arts. 79 y 80). La acción preventiva de 48 horas (art. 81) está prevista para ocupaciones de hecho: su procedencia frente a un huésped que ingresó en virtud de un contrato es discutible.",
        "Protección policiva de la tenencia: caduca a los 4 meses (Ley 1801 de 2016, art. 80).",
        "Reporte a la plataforma: el mismo día, por su canal de emergencias.",
      ],
      r: [
        "Comunique al huésped, a través de la plataforma, el motivo y la hora de salida, con referencia a las normas del alojamiento.",
        "Notifique a la plataforma por su canal de emergencias o de seguridad.",
        "En caso de ruido, riña o peligro, llame al 123; si el huésped permanece tras el fin de la reserva, solicite la protección de la policía o del inspector.",
        "No ingrese, no cambie la cerradura y no retire las pertenencias sin inventario ante testigos.",
        "En caso de impago o de daños, utilice el procedimiento de reclamación de la plataforma y, a falta de solución, la vía civil.",
      ],
      doc: [
        "Reserva con fechas y reglas de la casa aceptadas",
        "Mensajes con el huésped y la plataforma",
        "Fotografías o video de daños o del ruido, tomados desde zonas comunes",
        "Inventario firmado ante testigos, si retiró pertenencias",
        "Número del reporte a la policía o a la plataforma",
      ],
      src: ["ccoHosp", "l300c", "pol77", "pol33", "c519", "t164"],
    },
    {
      id: "h-pot",
      sector: "anfitriones",
      t: { es: "Compatibilidad del uso del suelo para vivienda turística en Medellín" },
      d: [
        "Además del RNT, el uso del suelo de la zona debe permitir el alojamiento turístico según el Plan de Ordenamiento Territorial (POT).",
        "En Medellín rige desde el 5 de diciembre de 2026 el nuevo POT (Acuerdo 80 de 2026), que reemplazó el Acuerdo 48 de 2014. Clasifica la vivienda turística como hospedaje, es decir, estancias de menos de 30 días (art. 326).",
        "El factor determinante es la zona (art. 330). Baja mixtura: prohibida, salvo habitaciones anexas a la vivienda en algunas áreas. Media mixtura: permitida hasta 600 m² y solo en las áreas que el POT señala; fuera de ellas, solo habitaciones en la casa donde vive el residente. Alta mixtura: permitida. Quien alquila habitaciones en su casa no puede destinar a ello más del 45 % del área construida y debe conservar al menos una habitación para vivir (art. 334).",
        "El «uso establecido» (art. 335) permite la continuidad de quien ya operaba legalmente, aunque la zona lo prohíba actualmente y aunque cambie el propietario o el operador. No ampara a quien inició la actividad en una zona donde ya estaba prohibida.",
        "Para conservarlo debe acreditar tres elementos: que la actividad estaba permitida cuando se inició, que ha funcionado sin interrupción y que el inmueble cumple las normas de construcción, con licencia o acto de reconocimiento. Una suspensión por obras acreditadas no interrumpe la continuidad; el cierre definitivo sí. Si solo carece de la licencia, puede solicitar el reconocimiento de la edificación.",
        "Reúna sus pruebas: certificado del RNT, registro mercantil, declaraciones al FONTUR, registros de la TRA, historial de reservas de la plataforma, licencia de construcción y autorización de la copropiedad.",
      ],
      p: [
        "Verifique el uso del suelo antes de comprar o de publicar un anuncio.",
        "Si su concepto de uso del suelo es anterior al 5 de diciembre de 2026, solicite uno nuevo: se expidió con la norma anterior.",
      ],
      r: [
        "Consulte el uso del suelo de su predio ante Planeación de Medellín y solicite el concepto por escrito.",
        "Verifique que el reglamento del edificio autorice la actividad.",
        "Consulte su dirección en el servicio gratuito de consulta normativa de la Alcaldía (Acuerdo 80 de 2026). Es orientativo: no sustituye el concepto escrito.",
      ],
      doc: [
        "Concepto de uso del suelo",
        "Escritura y certificado de tradición y libertad",
        "Reglamento de propiedad horizontal",
        "Certificado del RNT, declaraciones al FONTUR e historial de reservas",
      ],
      src: ["medellin", "pot80", "potDts", "potAlc", "potConsulta"],
    },
    {
      id: "h-comprar",
      sector: "anfitriones",
      t: { es: "Evaluación previa a la adquisición o arrendamiento para alquiler turístico en Medellín" },
      d: [
        "La mención «listo para Airbnb» no es suficiente. Para alquilar por días (estancias de menos de 30 días: Ley 300 de 1996, art. 79) en Medellín se requieren simultáneamente un uso del suelo que lo permita, un reglamento del edificio que lo autorice expresamente, una licencia de construcción con uso compatible y el RNT antes de iniciar la actividad.",
        "Si el reglamento del edificio solo permite estancias de 30 días o más, no podrá alquilar por noches, aunque el anuncio de venta indique lo contrario. Consulte al vendedor qué disposición del reglamento permite estancias de menos de 30 días y solicite el documento.",
        "El nuevo POT (Acuerdo 80 de 2026) rige desde el 5 de diciembre de 2026: prohíbe el hospedaje en baja mixtura, salvo habitaciones anexas a la vivienda en algunas áreas; en media mixtura lo permite hasta 600 m² y solo en las áreas que señala; en alta mixtura lo permite (art. 330). Un anuncio de venta o un concepto de uso del suelo anterior a esa fecha puede estar desactualizado.",
        "La protección del «uso establecido» (art. 335) puede mantenerse aunque cambie el propietario, pero debe acreditarse: que la actividad estaba permitida cuando se inició, que ha operado sin interrupción y que el inmueble cumple las normas de construcción. No procede si la actividad ya cesó, si la vivienda operaba sin RNT o si se inició en una zona no permitida. Solicite esas pruebas al vendedor antes de firmar.",
        "Para tomar un apartamento en arrendamiento y subarrendarlo por días se requiere, además, la autorización escrita del propietario (Ley 820 de 2003, art. 17), y se aplican las mismas reglas de zona y de edificio.",
        "Si una constructora o una inmobiliaria le vendió el inmueble como «apto para Airbnb» y no lo es, conserve el anuncio: puede constituir publicidad engañosa (Ley 1480 de 2011, art. 30).",
      ],
      p: [
        "Efectúe estas verificaciones antes de pagar la separación o de firmar la promesa de compraventa o el contrato de arrendamiento.",
        "Las solicitudes de licencia radicadas en legal y debida forma antes del 5 de diciembre de 2026 se estudian con la norma anterior (Acuerdo 80 de 2026, art. 756, parágrafo 1), salvo que el interesado solicite la aplicación de la nueva (Decreto 1077 de 2015, art. 2.2.6.1.2.1.2, parágrafo). Las posteriores se estudian con el nuevo POT.",
      ],
      r: [
        "Uso del suelo: consulte la dirección o el código CBML del inmueble en el portal de la Alcaldía de Medellín y solicite el concepto por escrito a Planeación.",
        "Reglamento y estancia mínima: certificado del administrador del edificio y escritura del reglamento.",
        "Licencia de construcción: la curaduría urbana que la expidió.",
      ],
      doc: [
        "Certificado de tradición y libertad",
        "Reglamento de propiedad horizontal completo y actas de las últimas asambleas",
        "Certificado del administrador sobre alquiler de corta estancia y estancia mínima",
        "Licencia de construcción y concepto de uso del suelo",
        "Si el vendedor ya ofrecía alquiler por días: RNT y declaraciones al FONTUR",
      ],
      src: ["alcNorm", "pot80", "potAlc", "orpPot", "l300", "d1077lic", "l820", "l1480"],
    },
    {
      id: "h-finca",
      sector: "anfitriones",
      t: { es: "Requisitos de alquiler turístico de fincas y viviendas rurales" },
      d: [
        "Las reglas nacionales son las mismas que en Medellín: RNT antes de iniciar la actividad y con renovación anual, contribución trimestral al FONTUR, póliza de responsabilidad civil para huéspedes y terceros (Ley 2068 de 2020, art. 32), registro de huéspedes (TRA, y SIRE para extranjeros) y código de conducta contra la explotación sexual de menores.",
        "La diferencia reside en el uso del suelo. Medellín cuenta con un POT que determina dónde está permitido; la mayoría de los municipios pequeños tienen un esquema (EOT) o un plan básico (PBOT) menos preciso, y casi todas las fincas se encuentran en suelo rural o suburbano. Un uso que el plan no menciona está prohibido (Decreto 3600 de 2007, art. 9, compilado en el Decreto 1077 de 2015).",
        "Si la finca se encuentra en una parcelación o un condominio campestre en propiedad horizontal, la regla es la misma que en un edificio: el reglamento registrado debe autorizar expresamente el alojamiento turístico (Ley 675 de 2001; SIC, concepto 25-585550 de 2026). Una finca independiente no requiere autorización de una asamblea.",
        "Agua: si la finca capta agua de un nacimiento o una quebrada, requiere una concesión de aguas de la corporación autónoma regional (en Antioquia, Cornare, Corantioquia o Corpourabá, según la zona), con indicación de cada uso, incluida la piscina. Aguas residuales: un pozo séptico de vivienda rural dispersa construido según la norma técnica (RAS) no requiere permiso de vertimiento (Ley 1955 de 2019, art. 279); si recibe grupos numerosos, consulte por escrito a la corporación si su sistema lo requiere.",
        "Piscina: si la ofrece a sus huéspedes, conviene tratarla como piscina de uso colectivo, porque la ley solo considera «particular» la de una vivienda unifamiliar. Debe contar con cerramiento con control de acceso, alarma de inmersión, botiquín, dos flotadores con cuerda, profundidad marcada, teléfono de emergencia y salvavidas. Las multas van de 50 a 1.000 salarios mínimos (Ley 1209 de 2008, arts. 4, 11, 14 y 16).",
        "Glamping: una estructura liviana y desmontable puede no requerir licencia de construcción, pero solo si su uso principal no es alojar personas (MinVivienda, concepto 2022EE0051947). Si los huéspedes pernoctan en ella, debe contarse con licencia y, en todo caso, con un uso del suelo que lo permita.",
        "Impuestos locales: el ICA se paga en el municipio donde se presta el servicio, es decir, en el de ubicación de la finca, aunque usted resida en Medellín (Ley 1819 de 2016, art. 343). El estatuto tributario de cada municipio fija la tarifa y la sobretasa bomberil.",
        "Patrimonio: la condición de «Pueblo Patrimonio» (Jardín, Jericó, Santa Fe de Antioquia) no le impone obligaciones. No obstante, si el inmueble es un bien de interés cultural nacional, se encuentra en su zona de influencia o en un sector histórico, toda obra que pueda afectarlo requiere autorización previa del Ministerio de Cultura (Ley 397 de 1997, modificada por la Ley 1185 de 2008).",
      ],
      p: [
        "Solicite el concepto de uso del suelo antes de comprar, arrendar o invertir en adecuaciones.",
        "RNT: antes de recibir al primer huésped; se renueva cada año entre enero y marzo.",
        "FONTUR: cada trimestre. ICA: en las fechas del calendario tributario del municipio de la finca.",
      ],
      r: [
        "Uso del suelo y licencias: Secretaría de Planeación del municipio de la finca.",
        "Agua y vertimientos: la corporación autónoma regional de la zona.",
        "Piscina: la oficina que el municipio designe para certificar la seguridad (Ley 1209 de 2008, art. 10).",
        "ICA: Secretaría de Hacienda del municipio de la finca.",
      ],
      doc: [
        "Certificado de tradición y libertad",
        "Concepto de uso del suelo de Planeación",
        "Reglamento de propiedad horizontal, si es una parcelación o un condominio",
        "Resolución de concesión de aguas",
        "Certificado de seguridad de la piscina",
        "RNT y póliza de responsabilidad civil",
      ],
      src: [
        "medInfo26",
        "l2068c",
        "l388",
        "d3600",
        "sicPH26",
        "cornare26",
        "l1209",
        "mvGlamp",
        "icaTerr",
        "mcBIC",
        "pueblosPat",
        "fontur",
        "sire",
        "l1336",
      ],
    },
    {
      id: "p-cuenta",
      sector: "plataformas",
      t: { es: "Suspensión de cuentas en plataformas de alojamiento" },
      d: [
        "Los términos de la plataforma fijan sus reglas, una apelación interna y, en ocasiones, un arbitraje en el exterior. Si el servicio se ofrece en Colombia, también pueden ser aplicables la ley colombiana y la competencia de la SIC.",
        "Si utiliza la plataforma como consumidor, las cláusulas abusivas no producen efectos (Ley 1480, arts. 42 y 43).",
        "Puede solicitar a la plataforma información sobre los datos personales que conserva sobre usted y la finalidad de su uso: debe responder en 10 días hábiles, prorrogables 5 (Ley 1581 de 2012, art. 14).",
      ],
      p: [
        "Apelación interna: verifique el plazo en los términos de la plataforma; suele ser breve.",
        "Consulta de datos personales: 10 días hábiles, prorrogables 5.",
      ],
      r: [
        "Solicite por escrito el motivo concreto y la norma aplicada.",
        "Presente la apelación interna y conserve la constancia.",
        "A falta de solución, queja ante la SIC o la vía prevista en los términos.",
      ],
      doc: ["Avisos y correos de suspensión", "Copia descargada de sus datos", "Capturas de su perfil e historial"],
      src: ["l1480", "l1581"],
    },
    {
      id: "p-pagos",
      sector: "plataformas",
      t: { es: "Retención de pagos por plataformas de alojamiento" },
      d: [
        "Los términos de la plataforma determinan cuándo puede retener pagos y por cuánto tiempo: son la primera norma que debe examinarse.",
        "Una retención que no se ajusta a los términos constituye un incumplimiento del contrato y puede ser objeto de reclamación.",
        "Si usted actúa como consumidor y el servicio se ofrece en Colombia, la SIC puede ser una vía; si actúa como empresa, la vía suele ser la contractual.",
      ],
      p: ["Descargue el historial de pagos a la mayor brevedad: puede dejar de estar disponible si la cuenta se cierra."],
      r: [
        "Solicite por escrito el motivo, el monto retenido y la fecha de liberación.",
        "Presente la apelación interna.",
        "A falta de solución, carta formal de reclamación y, si la cuantía lo justifica, la vía contractual o la SIC.",
      ],
      doc: ["Historial de pagos y saldo pendiente", "Términos vigentes en la fecha, en PDF", "Avisos de la plataforma"],
      src: ["l1480"],
    },
    {
      id: "p-anuncio",
      sector: "plataformas",
      t: { es: "Retirada de anuncios de alojamiento" },
      d: [
        "En alojamiento, las plataformas deben dejar un espacio para el número de RNT y retirar los anuncios de prestadores sin RNT activo cuando la autoridad lo solicite (Ley 2068 de 2020, art. 38).",
        "Fuera de esos supuestos, el retiro debe ajustarse a los términos de la plataforma: solicite la regla concreta que se aplicó.",
        "Absténgase de publicar acusaciones contra la plataforma en redes sociales: puede debilitar su reclamación.",
      ],
      p: ["Verifique el plazo de apelación en los términos de la plataforma."],
      r: [
        "Conserve capturas del anuncio y de sus calificaciones.",
        "Solicite el motivo por escrito y presente la apelación.",
        "Si el motivo es el RNT, regularice su situación y solicite la reactivación.",
      ],
      doc: ["Capturas del anuncio y de sus reseñas", "Aviso de retiro", "Certificado del RNT, si aplica"],
      src: ["l2068"],
    },
    {
      id: "p-marketplace",
      sector: "plataformas",
      t: { es: "Compra en una plataforma a un vendedor que no responde" },
      d: [],
      p: [],
      r: [],
      doc: [],
      src: [],
    },
    {
      id: "o-arriendo",
      sector: "arriendo",
      t: { es: "Arrendamiento mensual: depósitos, reajustes y reparaciones" },
      d: [
        "Una estancia de 30 días o más en vivienda urbana suele regirse por la Ley 820 de 2003, no por las normas de turismo.",
        "El arrendador no puede exigir depósitos en dinero ni otras garantías reales para asegurar el pago (Ley 820 de 2003, art. 16).",
        "El canon solo puede reajustarse una vez cada 12 meses y, como máximo, en el IPC del año anterior (Ley 820 de 2003, art. 20).",
        "El arrendador debe entregar el inmueble en buen estado y hacer las reparaciones necesarias; el arrendatario responde por las reparaciones locativas causadas por su uso (Ley 820 de 2003, arts. 8 y 9).",
        "Medida temporal: si su vivienda o su contrato resultaron afectados directamente por el sismo del 10 de agosto de 2026, el Decreto 1423 de 2026 suspende por 6 meses la ejecución de órdenes de restitución, aplaza los reajustes del canon y permite prorrogar 6 meses los contratos que vencían entre el 10 de agosto y el 31 de diciembre de 2026, con excepciones (riesgo de colapso, vivienda propia del arrendador).",
      ],
      p: ["La terminación anticipada exige un preaviso escrito: verifique el plazo en su contrato y en la Ley 820."],
      r: [
        "Presente una reclamación escrita al arrendador o a la inmobiliaria.",
        "Procure una conciliación.",
        "A falta de acuerdo, el asunto corresponde a un juez civil; las alcaldías ejercen vigilancia sobre las inmobiliarias (en Bogotá, la Secretaría del Hábitat).",
      ],
      doc: ["Contrato de arrendamiento", "Recibos de pago del canon", "Inventario y fotografías de la entrega"],
      src: ["habitat", "l820", "d1423"],
    },
    {
      id: "r-desalojo",
      sector: "arriendo",
      t: { es: "Desalojo, cambio de cerraduras o interrupción de servicios" },
      urgent: true,
      urgentMsg:
        "Solo un juez puede ordenar su salida de una vivienda arrendada. No entregue las llaves ni firme documento alguno bajo presión; en caso de violencia, llame al 123.",
      d: [
        "Si usted no restituye la vivienda, el arrendador debe iniciar un proceso de restitución ante un juez (Código General del Proceso, art. 384). Ni el arrendador ni la policía pueden sustituir esa orden.",
        "Sin incumplimiento de su parte, el arrendador puede terminar el contrato: durante las prórrogas, con preaviso escrito de al menos tres meses por correo certificado y una indemnización de tres cánones (Ley 820 de 2003, art. 22, num. 7); o al vencimiento, con preaviso de tres meses, para ocupar la vivienda, demolerla o repararla, o venderla, y después de cuatro años de contrato también por su sola voluntad, con una indemnización de un canon y medio (art. 22, num. 8).",
        "Si el arrendador suspende deliberadamente los servicios públicos, puede terminar el contrato y asumir el costo de la reconexión, descontándolo del canon (Ley 820 de 2003, art. 24, num. 1).",
        "Si se le impide el acceso, por ejemplo mediante el cambio de la cerradura: como arrendatario, usted es mero tenedor (Código Civil, art. 775) y puede presentar una querella ante el inspector de policía, que puede ordenar que se le restituya la tenencia (Ley 1801 de 2016, arts. 77, num. 5, y 79). En ese momento, llame al 123.",
        "Ingresar a su vivienda sin su autorización, aun siendo el propietario, puede configurar violación de habitación ajena (Código Penal, art. 189); obligarle a retirarse mediante amenazas puede configurar constreñimiento ilegal (art. 182).",
        "Medida temporal: si su vivienda o su contrato resultaron afectados directamente por el sismo del 10 de agosto de 2026, el Decreto 1423 de 2026 suspende por 6 meses la ejecución de órdenes de restitución, aplaza los reajustes del canon y permite prorrogar 6 meses los contratos que vencían entre el 10 de agosto y el 31 de diciembre de 2026, con excepciones (riesgo de colapso, vivienda propia del arrendador).",
      ],
      p: [
        "Querella ante el inspector de policía si se le impide el ingreso: preséntela a la mayor brevedad; caduca a los 4 meses del hecho (Ley 1801 de 2016, art. 80).",
        "Preaviso del arrendador para terminar el contrato sin falta del arrendatario: al menos 3 meses (Ley 820 de 2003, art. 22).",
        "En caso de proceso de restitución, continúe pagando el canon: si no lo consigna, no será oído en el proceso (Código General del Proceso, art. 384).",
      ],
      r: [
        "No entregue las llaves ni firme un acta de entrega bajo presión.",
        "Solicite por escrito el motivo y el fundamento legal.",
        "En caso de cambio de cerradura o impedimento de ingreso, llame al 123 o acuda al inspector de policía.",
        "Continúe pagando el canon y conserve los recibos; si el arrendador no lo recibe, consúltenos sobre la forma de consignarlo.",
        "Si le suspendieron los servicios, conserve las facturas de reconexión.",
      ],
      doc: [
        "Contrato de arrendamiento",
        "Recibos de pago del canon",
        "Avisos o cartas del arrendador",
        "Fotografías o video de la cerradura cambiada o de la suspensión del servicio",
        "Número del reporte a la policía",
      ],
      src: ["l820", "cgp384", "pol77", "habitat", "t164", "d1423"],
    },
    {
      id: "r-inmobiliaria",
      sector: "arriendo",
      t: { es: "Incumplimientos y cobros indebidos de agencias inmobiliarias" },
      d: [
        "Quien se dedica a arrendar o intermediar vivienda urbana en municipios de más de 15.000 habitantes debe estar matriculado ante la autoridad local (Ley 820 de 2003, art. 28).",
        "La alcaldía (en Bogotá, la Secretaría del Hábitat) vigila a arrendadores e inmobiliarias y atiende quejas, por ejemplo por depósitos ilegales o por no entregar copia del contrato o los recibos (Ley 820 de 2003, art. 33).",
        "Puede imponer multas de hasta 100 salarios mínimos y suspender o cancelar la matrícula (Ley 820 de 2003, art. 34).",
        "No pueden exigirle depósitos en dinero ni otras garantías reales para asegurar el pago (Ley 820 de 2003, art. 16).",
      ],
      p: [
        "Reclamación escrita a la inmobiliaria, como primera actuación: conserve la constancia de envío.",
        "Queja ante la alcaldía: preséntela con el contrato y los recibos.",
      ],
      r: [
        "Solicite por escrito copia del contrato y de los recibos, así como la liquidación de las sumas adeudadas.",
        "Verifique en la alcaldía si la inmobiliaria está matriculada.",
        "Presente queja ante la alcaldía (en Bogotá, la Secretaría del Hábitat).",
        "Si existen sumas en disputa, conciliación y, a falta de acuerdo, juez civil.",
      ],
      doc: ["Contrato y anexos", "Recibos y extractos de pago", "Correos y mensajes con la inmobiliaria", "Constancia de la reclamación escrita"],
      src: ["l820", "habitat", "metroInm"],
    },
    {
      id: "r-larga",
      sector: "arriendo",
      t: { es: "Reservas de alojamiento de un mes o más: régimen jurídico aplicable" },
      d: [
        "El hospedaje comprende únicamente las estadías de menos de 30 días (Ley 300 de 1996, art. 79). Una estadía de 30 días o más deja de ser hospedaje turístico, aunque se reserve mediante una plataforma.",
        "Si se trata de una vivienda urbana que usted habita, por regla general constituye un arrendamiento de vivienda urbana (Ley 820 de 2003, art. 2): no pueden exigirle depósitos en dinero (art. 16) y, si usted no la restituye, el arrendador debe acudir a un juez (Código General del Proceso, art. 384).",
        "La plataforma conserva su condición de intermediaria: sus términos y su centro de resolución son aplicables, y debe tener identificado al anfitrión para que usted pueda reclamar (Ley 1480 de 2011, art. 53).",
        "Lo determinante es lo realmente pactado y el uso efectivo del inmueble, no la denominación que le dé la plataforma (Código Civil, art. 1618).",
      ],
      p: ["Ante cualquier incidencia, notifíquela a la plataforma el mismo día: sus plazos de reporte suelen ser breves."],
      r: [
        "Conserve la reserva y los términos de la plataforma vigentes en la fecha de la reserva (PDF o capturas).",
        "Verifique si suscribió un contrato separado con el anfitrión.",
        "En caso de conflicto, comuníquese por escrito con el anfitrión y la plataforma, y consúltenos antes de entregar el inmueble.",
      ],
      doc: ["Reserva y pagos", "Términos de la plataforma vigentes en la fecha", "Mensajes con el anfitrión", "Contrato independiente, si existe"],
      src: ["l300c", "l820", "l1480"],
    },
  ];
  var u = [
    { v: "si", l: { es: "Sí" } },
    { v: "no", l: { es: "No" } },
    { v: "nose", l: { es: "No dispongo de esa información" } },
  ];
  var p = [
    { v: "bajo", l: { es: "Menos de 100 USD" } },
    { v: "medio", l: { es: "Entre 100 y 1.000 USD" } },
    { v: "alto", l: { es: "Más de 1.000 USD" } },
  ];
  var m = [
    { v: "co", l: { es: "Resido en Colombia" } },
    { v: "ext", l: { es: "Estoy de visita o resido fuera de Colombia" } },
  ];
  var v = {
    anfitrion: {
      door: { es: "Anfitrión, coanfitrión o inversionista" },
      doorSub: { es: "Alquiler por días: registro, reglamento, POT, reportes." },
      topic: { es: "Vivienda turística" },
      qs: [
        {
          id: "perfil",
          q: { es: "¿Cuál es su situación?" },
          opts: [
            { v: "propietario", l: { es: "Ofrezco mi inmueble en alquiler por días" } },
            { v: "coanfitrion", l: { es: "Administro inmuebles de terceros (coanfitrión)" } },
            { v: "inversionista", l: { es: "Proyecto adquirir un inmueble para alquiler turístico" } },
          ],
        },
        {
          id: "necesidad",
          when: (e2) => "inversionista" !== e2.perfil,
          q: { es: "¿Cuál es el objeto de su consulta?" },
          opts: [
            { v: "regla", l: { es: "Regularizar mi actividad o verificar su cumplimiento" } },
            { v: "problema", l: { es: "Conflicto en curso" }, s: { es: "Sanción, retiro de un anuncio, queja de un huésped o de la copropiedad" } },
          ],
        },
        {
          id: "ciudad",
          q: { es: "¿En qué ciudad está el inmueble?" },
          opts: [
            { v: "medellin", l: { es: "Medellín o el Valle de Aburrá" } },
            { v: "cartagena", l: { es: "Cartagena" } },
            { v: "bogota", l: { es: "Bogotá" } },
            { v: "otra", l: { es: "Otra ciudad" } },
          ],
        },
        {
          id: "zona",
          when: (e2) => "inversionista" !== e2.perfil,
          q: { es: "¿Permite el uso del suelo de su zona (POT) la vivienda turística?" },
          hint: { es: "Cada municipio fija en su Plan de Ordenamiento Territorial dónde se permite el alojamiento turístico." },
          opts: [
            { v: "si", l: { es: "Sí, lo verifiqué" } },
            { v: "no", l: { es: "Considero que no lo permite" } },
            { v: "nose", l: { es: "No dispongo de esa información" } },
          ],
        },
        {
          id: "rnt",
          when: (e2) => "inversionista" !== e2.perfil,
          q: { es: "¿El inmueble tiene Registro Nacional de Turismo (RNT) vigente?" },
          opts: u,
        },
        {
          id: "ph",
          q: { es: "¿El reglamento del edificio permite el alquiler turístico?" },
          opts: [...u, { v: "casa", l: { es: "El inmueble no forma parte de un edificio o conjunto" } }],
        },
        {
          id: "sire",
          when: (e2) => "inversionista" !== e2.perfil,
          q: { es: "¿Reporta a los huéspedes extranjeros a Migración Colombia (SIRE)?" },
          opts: u,
        },
        {
          id: "canalh",
          q: { es: "¿En qué modalidad ofrece o prevé ofrecer el inmueble?" },
          opts: [
            { v: "plataforma", l: { es: "Por plataformas de alojamiento" } },
            { v: "directo", l: { es: "Directamente, sin plataforma" } },
            { v: "ambos", l: { es: "En ambas modalidades" } },
          ],
        },
        {
          id: "n",
          q: { es: "¿Cuántos inmuebles tiene a su cargo?" },
          opts: [
            { v: "1", l: { es: "Uno" } },
            { v: "2-5", l: { es: "De 2 a 5" } },
            { v: "6+", l: { es: "Más de 5" } },
          ],
        },
      ],
      result(e2) {
        const a2 = [];
        ("inversionista" === e2.perfil &&
          a2.push(["orange", { es: "Antes de firmar, verifique el uso del suelo de la zona, el reglamento del edificio y el registro de la inversión extranjera." }]),
          "problema" === e2.necesidad &&
            a2.push([
              "red",
              {
                es: "Ante un conflicto en curso, los plazos para ejercer su defensa o recurrir suelen ser breves: remítanos hoy la comunicación, el aviso o el mensaje recibido.",
              },
            ]),
          "no" === e2.zona &&
            a2.push([
              "red",
              {
                es: "Si el uso del suelo de su zona no permite el alojamiento turístico, el alquiler por días puede no estar autorizado aunque tenga RNT.",
              },
            ]),
          "nose" === e2.zona &&
            a2.push(["orange", { es: "Verifique el uso del suelo de su inmueble con la oficina de planeación de su municipio." }]),
          "no" === e2.rnt &&
            a2.push([
              "red",
              {
                es: "El RNT es obligatorio para el alquiler por días: su ausencia puede dar lugar al retiro del anuncio y a sanciones. Se renueva cada año antes del 31 de marzo.",
              },
            ]),
          "nose" === e2.rnt && a2.push(["orange", { es: "Confirme que el número de RNT esté vigente y visible en el anuncio." }]),
          "no" === e2.ph && a2.push(["red", { es: "Si el reglamento no permite el uso turístico, la copropiedad puede imponer multas." }]),
          "nose" === e2.ph && a2.push(["orange", { es: "Solicite el reglamento registrado o una certificación del administrador." }]),
          "no" === e2.sire &&
            a2.push(["red", { es: "El reporte de huéspedes extranjeros a Migración Colombia es obligatorio y su omisión se sanciona con multa." }]),
          "nose" === e2.sire && a2.push(["orange", { es: "Verifique que cada huésped extranjero haya sido reportado en el SIRE." }]));
        const o2 = a2.some((e3) => "red" === e3[0]) ? "red" : a2.length ? "orange" : "green";
        let s2;
        (a2.length || a2.push(["green", { es: "Según sus respuestas, los requisitos esenciales parecen cumplidos. El riesgo reside ahora en desconocer los cambios normativos." }]),
          (s2 =
            "inversionista" === e2.perfil
              ? {
                  n: { es: "Auditoría previa a la adquisición" },
                  d: {
                    es: "Uso del suelo, reglamento, estructura (persona natural o sociedad), registro de la inversión y contratos. Puede iniciarse con un diagnóstico.",
                  },
                  p: { es: "Se informa antes de iniciar" },
                }
              : "no" === e2.rnt
                ? {
                    n: { es: "Formalización de su vivienda turística" },
                    d: { es: "RNT, RUT, contribución parafiscal, TRA, SIRE y reglas de la casa." },
                    p: { es: "Se informa antes de iniciar" },
                  }
                : "green" !== o2
                  ? {
                      n: { es: "Diagnóstico de cumplimiento" },
                      d: { es: "Evaluación de su situación e informe en verde, naranja o rojo, con verificación de su zona y su reglamento." },
                      p: { es: "Se informa antes de iniciar" },
                    }
                  : "1" === e2.n
                    ? {
                        plan: 1,
                        n: { es: "Plan Anfitrión en regla" },
                        d: {
                          es: "Calendario de obligaciones con avisos por WhatsApp, alertas de cambios normativos, una consulta escrita mensual y una revisión anual de cumplimiento.",
                        },
                        p: { es: "$928.000 al año (12 meses por el precio de 10) o $92.800 mensuales, IVA incluido" },
                      }
                    : "2-5" === e2.n
                      ? {
                          plan: 1,
                          n: { es: "Plan Anfitrión en regla, de 2 a 5 viviendas" },
                          d: {
                            es: "Las mismas prestaciones para cada vivienda, además de una videollamada de 30 minutos cada trimestre y un contrato tipo de administración.",
                          },
                          p: { es: "$728.000 al año por vivienda (12 meses por el precio de 10) o $72.800 mensuales, IVA incluido" },
                        }
                      : {
                          n: { es: "Plan a la medida para operadores" },
                          plan: 1,
                          d: { es: "Pluralidad de inmuebles: el alcance se define de común acuerdo tras un diagnóstico." },
                          p: { es: "Se informa antes de iniciar" },
                        }));
        return {
          color: o2,
          issues: a2,
          svc: s2,
          now:
            "inversionista" === e2.perfil
              ? [
                  { es: "No firme la promesa de compraventa ni pague arras antes de verificar el uso del suelo y el reglamento." },
                  { es: "Solicite el certificado de tradición y libertad y el reglamento de propiedad horizontal." },
                  { es: "Planifique el ingreso de los recursos: la inversión extranjera debe registrarse para conservar sus derechos." },
                ]
              : [
                  { es: "Reúna en un expediente la escritura o el contrato, el reglamento, el RNT y los comprobantes de pago." },
                  { es: "Cancelar reservas confirmadas para revenderlas a mayor precio constituye una infracción." },
                  { es: "Registre los vencimientos: renovación del RNT antes del 31 de marzo y declaraciones tributarias." },
                ],
          route: null,
        };
      },
    },
    consumidor: {
      door: { es: "Conflicto como consumidor" },
      doorSub: { es: "Reservas, alojamiento por días y arrendamiento mensual." },
      topic: { es: "Protección al consumidor" },
      qs: [
        {
          id: "sector",
          q: { es: "¿Sobre qué materia versa su caso?" },
          opts: [
            { v: "alojamiento", l: { es: "Una reserva o un alojamiento por días" }, s: { es: "Hoteles, apartamentos y plataformas de alojamiento" } },
            { v: "arriendo", l: { es: "Arrendamiento mensual" }, s: { es: "Contrato, depósito, inmobiliaria o desalojo" } },
            { v: "_anfitrion", ir: "anfitrion", l: { es: "Anfitrión o propietario" }, s: { es: "Requisitos, copropiedad, huéspedes o sanciones" } },
            {
              v: "_plataforma",
              ir: "plataforma",
              l: { es: "Cuenta, pagos o anuncio en una plataforma" },
              s: { es: "Suspensión, retención o retiro" },
            },
            {
              v: "_otra",
              ir: "otros",
              l: { es: "Otra plataforma o servicio" },
              s: { es: "Vuelos, compras, transporte o servicios bancarios: atención por un asesor" },
            },
          ],
        },
        {
          id: "situacion",
          q: { es: "¿Qué ocurrió exactamente?" },
          opts: (e2) => c.filter((a2) => a2.sector === e2.sector && a2.d.length).map((e3) => ({ v: e3.id, l: e3.t })),
        },
        {
          id: "estancia",
          when: (e2) => "alojamiento" === e2.sector,
          q: { es: "¿Cuál era la duración de la estancia?" },
          opts: [
            { v: "corta", l: { es: "Menos de 30 días" }, s: { es: "Por noches o semanas" } },
            { v: "larga", l: { es: "Un mes o más" }, s: { es: "Arrendamiento mensual", en: "Monthly tenancy", pt: "Locação mensal" } },
          ],
        },
        {
          id: "canal",
          when: (e2) => "alojamiento" === e2.sector,
          q: { es: "¿Por qué canal efectuó la reserva?" },
          opts: [
            { v: "plataforma", l: { es: "Por una plataforma o aplicación" } },
            { v: "agencia", l: { es: "Por una agencia de viajes" } },
            { v: "directo", l: { es: "Directamente con el hotel o el propietario" } },
          ],
        },
        {
          id: "pago",
          q: { es: "¿Qué medio de pago utilizó?" },
          opts: [
            { v: "tarjeta", l: { es: "Con tarjeta de crédito o débito" } },
            { v: "transfer", l: { es: "Por transferencia o billetera digital" } },
            { v: "efectivo", l: { es: "En efectivo" } },
            { v: "na", l: { es: "No ha habido pago o no procede" } },
          ],
        },
        {
          id: "cuando",
          q: { es: "¿Cuándo ocurrieron los hechos?" },
          opts: [
            { v: "5d", l: { es: "Hace menos de 5 días hábiles" } },
            { v: "1m", l: { es: "Hace menos de un mes" } },
            { v: "mas", l: { es: "Hace más de un mes" } },
          ],
        },
        {
          id: "reclamo",
          q: { es: "¿Ha presentado ya una reclamación escrita a la empresa?" },
          opts: [
            { v: "no", l: { es: "Aún no" } },
            { v: "sinresp", l: { es: "Sí, sin respuesta" } },
            { v: "negado", l: { es: "Sí, y la solicitud fue denegada" } },
          ],
        },
        { id: "monto", q: { es: "¿Cuál es la cuantía aproximada en disputa?" }, opts: p },
        { id: "reside", q: { es: "¿Reside en Colombia?" }, opts: m },
      ],
      result(e2) {
        const a2 = c.find((a3) => a3.id === e2.situacion) || c[0],
          o2 = [],
          s2 = a2.urgent && "5d" === e2.cuando;
        ("red" === a2.level && o2.push(["red", { es: "Su seguridad y su salud son prioritarias: en caso de peligro, llame al 123." }]),
          s2
            ? o2.push(["red", { es: a2.urgentMsg, en: Y("en", a2.urgentMsg), fr: Y("fr", a2.urgentMsg), pt: Y("pt", a2.urgentMsg) }])
            : a2.urgent &&
              "5d" !== e2.cuando &&
              o2.push([
                "orange",
                {
                  es: a2.urgentMsg + " Verifique si dicho plazo ha vencido; pueden subsistir la reclamación directa y la vía ante la SIC.",
                  en: Y("en", a2.urgentMsg) + Y("en", " Verifique si dicho plazo ha vencido; pueden subsistir la reclamación directa y la vía ante la SIC."),
                  fr: Y("fr", a2.urgentMsg) + Y("fr", " Verifique si dicho plazo ha vencido; pueden subsistir la reclamación directa y la vía ante la SIC."),
                  pt: Y("pt", a2.urgentMsg) + Y("pt", " Verifique si dicho plazo ha vencido; pueden subsistir la reclamación directa y la vía ante la SIC."),
                },
              ]),
          "no" === e2.reclamo &&
            o2.push([
              "orange",
              {
                es: "Por regla general, el primer paso es la reclamación escrita: la empresa dispone de 15 días hábiles para responder y la constancia es necesaria para acudir a la SIC.",
              },
            ]),
          ("negado" !== e2.reclamo && "sinresp" !== e2.reclamo) ||
            o2.push(["orange", { es: "Presentada la reclamación escrita, el paso siguiente es acudir a la autoridad competente con un expediente ordenado." }]),
          "larga" === e2.estancia &&
            o2.push([
              "orange",
              {
                es: "Una estancia de un mes o más suele regirse por las normas de arrendamiento de vivienda (Ley 820 de 2003) y no por las de turismo: los plazos y las vías son distintos. Nuestros abogados verifican el régimen aplicable.",
              },
            ]),
          "tarjeta" === e2.pago &&
            o2.push([
              "5d" === e2.cuando ? "orange" : "green",
              {
                es: "Pagó con tarjeta: si la compra se efectuó en línea o a distancia, puede solicitar la reversión del pago dentro de los 5 días hábiles siguientes a la fecha en que tuvo conocimiento del hecho (Ley 1480, art. 51).",
              },
            ]),
          "mas" === e2.cuando && o2.push(["orange", { es: "Ha transcurrido más de un mes: conviene verificar qué plazos siguen vigentes en su caso." }]),
          "ext" === e2.reside &&
            o2.push([
              "green",
              {
                es: "Reside fuera de Colombia: los hechos ocurridos en el país suelen tramitarse aquí, y su país de residencia puede ofrecer otra vía. Le orientamos en su idioma.",
              },
            ]));
        const r = s2 || "red" === a2.level ? "red" : "no" === e2.reclamo || "mas" === e2.cuando || a2.urgent ? "orange" : "green";
        let n2;
        n2 =
          "bajo" === e2.monto
            ? {
                n: { es: "Recursos para la gestión propia" },
                d: {
                  es: "Modelos de reclamación, guía de actuación ante la autoridad competente y lista de documentos, para la gestión por cuenta propia.",
                },
                p: { es: "Se informa antes de iniciar" },
              }
            : "medio" === e2.monto
              ? {
                  n: { es: "Revisión de expediente" },
                  d: { es: "Examen de sus documentos, vía recomendada por nuestros abogados, calendario de plazos y reclamación adaptada al caso." },
                  p: { es: "Se informa antes de iniciar" },
                }
              : {
                  n: { es: "Paquete de reclamación" },
                  d: {
                    es: "Expediente de pruebas, reclamación redactada y traducida, solicitud ante la autoridad revisada y seguimiento. Si procede, asistencia de nuestros abogados.",
                  },
                  p: { es: "Se informa antes de iniciar" },
                };
        return {
          color: r,
          issues: o2,
          svc: n2,
          now: [
            { es: "Conserve íntegramente los mensajes, los correos, el anuncio, los recibos y la cuenta." },
            { es: "Realice capturas de pantalla con la fecha visible y conserve una copia fuera del teléfono." },
            { es: "No acepte una oferta parcial como acuerdo definitivo sin examinar sus condiciones." },
          ],
          route: null,
          sit: a2,
        };
      },
    },
    plataforma: {
      door: { es: "Conflicto con una plataforma digital" },
      doorSub: { es: "Suspensión de cuentas, retención de pagos, retiro de anuncios o denegación de reembolsos." },
      topic: { es: "Conflicto con plataforma" },
      qs: [
        {
          id: "rol",
          q: { es: "¿Cuál es su relación con la plataforma?" },
          opts: [
            { v: "anfitrion", l: { es: "Ofrezco alojamiento en la plataforma" } },
            { v: "usuario", l: { es: "Como huésped" } },
            { v: "_otra", ir: "otros", l: { es: "Otra plataforma: transporte, domicilios o comercio electrónico" } },
          ],
        },
        {
          id: "problema",
          q: { es: "¿Cuál es el objeto del conflicto?" },
          opts: [
            { v: "cuenta", l: { es: "Suspensión o bloqueo de la cuenta" } },
            { v: "pagos", l: { es: "Retención de pagos" } },
            { v: "anuncio", l: { es: "Retiro de un anuncio" } },
            { v: "reembolso", l: { es: "Denegación de un reembolso o de una compensación" } },
            { v: "sancion", l: { es: "Sanción o reseña que considero injustificada" } },
          ],
        },
        {
          id: "explicacion",
          q: { es: "¿La plataforma le comunicó los motivos por escrito?" },
          opts: [
            { v: "si", l: { es: "Sí" } },
            { v: "no", l: { es: "No, o únicamente un mensaje automático" } },
          ],
        },
        { id: "monto", q: { es: "¿Cuál es la cuantía aproximada en disputa?" }, opts: p },
        { id: "reside", q: { es: "¿Reside en Colombia?" }, opts: m },
      ],
      result(e2) {
        const a2 = [];
        (("pagos" !== e2.problema && "cuenta" !== e2.problema) ||
          a2.push(["red", { es: "Mientras la cuenta o los pagos permanezcan bloqueados, el perjuicio económico se prolonga: conviene actuar con orden y prontitud." }]),
          "no" === e2.explicacion &&
            a2.push(["orange", { es: "Solicite por escrito el motivo concreto y la norma de la plataforma que se aplicó; conserve la constancia." }]),
          a2.push([
            "orange",
            {
              es: "Los términos de la plataforma fijan reglas y, en ocasiones, un arbitraje en el exterior. Si el servicio se ofrece en Colombia, la SIC también puede ser una vía.",
            },
          ]),
          "conductor" === e2.rol &&
            a2.push([
              "orange",
              {
                es: "La relación laboral de conductores y repartidores excede el ámbito de nuestros servicios: le orientamos sobre la cuenta y los pagos, y le indicamos la autoridad competente en materia laboral.",
              },
            ]),
          "ext" === e2.reside && a2.push(["green", { es: "Reside fuera de Colombia: trabajamos en su idioma y a distancia." }]));
        const o2 = "pagos" === e2.problema || "cuenta" === e2.problema ? "red" : "orange";
        let s2;
        s2 =
          "alto" === e2.monto
            ? {
                n: { es: "Paquete de reclamación" },
                d: {
                  es: "Expediente de pruebas, apelación y reclamación redactadas y traducidas, definición de la vía ante la autoridad o del mecanismo previsto en los términos, y seguimiento. Si procede, asistencia de nuestros abogados.",
                },
                p: { es: "Se informa antes de iniciar" },
              }
            : {
                n: { es: "Revisión de expediente" },
                d: {
                  es: "Examen de los términos aplicables y de sus pruebas, apelación escrita lista para su presentación y vía recomendada por nuestros abogados.",
                },
                p: { es: "Se informa antes de iniciar" },
              };
        return {
          color: o2,
          issues: a2,
          svc: s2,
          now: [
            { es: "Descargue o capture hoy toda la información: mensajes, anuncio, historial de pagos y avisos de la plataforma, con fecha visible." },
            { es: "Presente la apelación interna por escrito y conserve la constancia de envío." },
            { es: "Absténgase de publicar acusaciones en redes sociales: puede debilitar su caso." },
          ],
          route: null,
        };
      },
    },
  };
  var h = {
    green: { es: "Verde: sin impedimentos aparentes" },
    orange: { es: "Naranja: aspectos por verificar a la brevedad" },
    red: { es: "Rojo: se recomienda una actuación inmediata" },
  };
  var f = (() => {
    const e2 = (e3) => () => {
        e3 = (e3 + 1831565813) | 0;
        let a3 = Math.imul(e3 ^ (e3 >>> 15), 1 | e3);
        return ((a3 = (a3 + Math.imul(a3 ^ (a3 >>> 7), 61 | a3)) ^ a3), ((a3 ^ (a3 >>> 14)) >>> 0) / 4294967296);
      },
      a2 = (e3) => Math.round(10 * e3) / 10,
      o2 = (e3) => "var(--i-" + e3 + ")",
      s2 = (e3, s3, r2, n3, t3, i3, l2) =>
        '<rect x="' +
        a2(e3) +
        '" y="' +
        a2(s3) +
        '" width="' +
        a2(r2) +
        '" height="' +
        a2(n3) +
        '"' +
        (i3 ? ' rx="' + i3 + '"' : "") +
        ' fill="' +
        o2(t3) +
        '"' +
        (l2 || "") +
        "/>",
      r = (e3, s3, r2, n3, t3) => '<circle cx="' + a2(e3) + '" cy="' + a2(s3) + '" r="' + a2(r2) + '" fill="' + o2(n3) + '"' + (t3 || "") + "/>",
      n2 = (e3, s3, r2, n3, t3, i3) =>
        '<circle cx="' +
        a2(e3) +
        '" cy="' +
        a2(s3) +
        '" r="' +
        a2(r2) +
        '" fill="none" stroke="' +
        o2(n3) +
        '" stroke-width="' +
        (t3 || 1.5) +
        '"' +
        (i3 || "") +
        "/>",
      t2 = (e3, s3, r2, n3, t3, i3) =>
        '<ellipse cx="' + a2(e3) + '" cy="' + a2(s3) + '" rx="' + a2(r2) + '" ry="' + a2(n3) + '" fill="' + o2(t3) + '"' + (i3 || "") + "/>",
      i2 = (e3, a3, s3) => '<path d="' + e3 + '" fill="' + o2(a3) + '"' + (s3 || "") + "/>",
      l = (e3, a3, s3, r2) =>
        '<path d="' +
        e3 +
        '" fill="none" stroke="' +
        o2(a3) +
        '" stroke-width="' +
        (s3 || 1.5) +
        '" stroke-linecap="round" stroke-linejoin="round"' +
        (r2 || "") +
        "/>",
      d = (e3, a3) => "<g" + (a3 ? " " + a3 : "") + ">" + e3 + "</g>",
      c2 = (e3, a3, o3) =>
        '<svg class="art" viewBox="' +
        e3 +
        '" preserveAspectRatio="' +
        (o3 || "xMidYMid slice") +
        '" aria-hidden="true" focusable="false">' +
        a3 +
        "</svg>",
      u2 = (e3, o3, s3, r2, n3, t3) =>
        i2(
          "M" +
            a2(e3) +
            "," +
            a2(o3 + r2) +
            "V" +
            a2(o3 + s3 / 2) +
            "A" +
            a2(s3 / 2) +
            "," +
            a2(s3 / 2) +
            " 0 0 1 " +
            a2(e3 + s3) +
            "," +
            a2(o3 + s3 / 2) +
            "V" +
            a2(o3 + r2) +
            "Z",
          n3,
          t3,
        ),
      p2 = (e3, o3, s3, r2) => {
        let n3 = "";
        for (let r3 = 0; r3 < 10; r3++) {
          const t3 = -Math.PI / 2 + (r3 * Math.PI) / 5,
            i3 = r3 % 2 ? 0.45 * s3 : s3;
          n3 += (r3 ? "L" : "M") + a2(e3 + Math.cos(t3) * i3) + "," + a2(o3 + Math.sin(t3) * i3);
        }
        return i2(n3 + "Z", r2);
      },
      m2 = (e3) => {
        let o3 = "M" + a2(e3[0][0]) + "," + a2(e3[0][1]);
        for (let s3 = 0; s3 < e3.length - 1; s3++) {
          const r2 = e3[s3 - 1] || e3[s3],
            n3 = e3[s3],
            t3 = e3[s3 + 1],
            i3 = e3[s3 + 2] || t3;
          o3 +=
            "C" +
            a2(n3[0] + (t3[0] - r2[0]) / 6) +
            "," +
            a2(n3[1] + (t3[1] - r2[1]) / 6) +
            " " +
            a2(t3[0] - (i3[0] - n3[0]) / 6) +
            "," +
            a2(t3[1] - (i3[1] - n3[1]) / 6) +
            " " +
            a2(t3[0]) +
            "," +
            a2(t3[1]);
        }
        return o3;
      },
      v2 = (e3, a3, o3, s3) => i2(m2(e3) + "L" + e3[e3.length - 1][0] + "," + a3 + "L" + e3[0][0] + "," + a3 + "Z", o3, s3),
      h2 = (e3, a3) => {
        for (let o3 = 0; o3 < e3.length - 1; o3++)
          if (a3 >= e3[o3][0] && a3 <= e3[o3 + 1][0]) {
            const s3 = (a3 - e3[o3][0]) / (e3[o3 + 1][0] - e3[o3][0]);
            return e3[o3][1] + (e3[o3 + 1][1] - e3[o3][1]) * s3;
          }
        return e3[e3.length - 1][1];
      },
      f2 = (e3, a3, o3) =>
        '<g class="cl"><g transform="translate(' +
        e3 +
        "," +
        a3 +
        ") scale(" +
        o3 +
        ')">' +
        s2(-30, 0, 60, 13, "paper", 6.5) +
        r(-9, 1, 11, "paper") +
        r(9, -4, 14, "paper") +
        r(22, 3, 9, "paper") +
        "</g></g>",
      g2 = (e3, a3, o3) =>
        l(
          "M" + e3 + "," + a3 + "q" + 5 * o3 + "," + -6 * o3 + " " + 10 * o3 + ",0q" + 5 * o3 + "," + -6 * o3 + " " + 10 * o3 + ",0",
          "ink",
          1.5,
          ' opacity=".45"',
        ),
      b2 = ["w1", "w2", "w3", "w4", "w5", "w6", "w5", "w2"];
    function y2(o3, s3, n3, i3, l2, d2) {
      const c3 = e2(d2);
      let u3 = "";
      for (let e3 = 0; e3 < Math.ceil(l2 / 2.4); e3++)
        u3 += t2(
          o3 + c3() * n3,
          s3 + c3() * i3,
          4.5,
          2.4,
          "leaf",
          ' transform="rotate(' + Math.floor(180 * c3()) + " " + a2(o3 + c3() * n3) + " " + a2(s3 + c3() * i3) + ')"',
        );
      const p3 = ["pink", "rose", "pink", "coral", "rose"];
      for (let e3 = 0; e3 < l2; e3++) u3 += r(o3 + c3() * n3, s3 + c3() * i3, 2.1 + 2.3 * c3(), p3[Math.floor(c3() * p3.length)]);
      return u3;
    }
    function q2(e3, o3, s3, r2) {
      const n3 = o3 - s3;
      let t3 = i2(
        "M" +
          a2(e3 - 2 * (r2 = r2 || 1)) +
          "," +
          o3 +
          "Q" +
          a2(e3 + 1.5 * r2) +
          "," +
          a2(o3 - s3 / 2) +
          " " +
          a2(e3 - 0.4 * r2) +
          "," +
          a2(n3) +
          "L" +
          a2(e3 + 2 * r2) +
          "," +
          a2(n3) +
          "Q" +
          a2(e3 + 4.5 * r2) +
          "," +
          a2(o3 - s3 / 2) +
          " " +
          a2(e3 + 2 * r2) +
          "," +
          o3 +
          "Z",
        "wood",
      );
      for (const [o4, s4] of [
        [-26, 6],
        [-20, -8],
        [-9, -17],
        [4, -20],
        [16, -14],
        [25, -3],
        [27, 8],
        [-4, -5],
      ])
        t3 += l(
          "M" +
            a2(e3 + 0.8 * r2) +
            "," +
            a2(n3) +
            "Q" +
            a2(e3 + o4 * r2 * 0.5) +
            "," +
            a2(n3 + (s4 - 10) * r2) +
            " " +
            a2(e3 + o4 * r2) +
            "," +
            a2(n3 + (s4 + 12) * r2),
          "leaf",
          2.4 * r2,
        );
      return t3;
    }
    const w2 = (e3, a3, o3) =>
      s2(e3 - 1.3 * o3, a3 - 10 * o3, 2.6 * o3, 10 * o3, "wood2") +
      r(e3, a3 - 15 * o3, 8 * o3, "leaf") +
      r(e3 - 5 * o3, a3 - 11 * o3, 5.5 * o3, "moss") +
      r(e3 + 5 * o3, a3 - 12 * o3, 5 * o3, "leaf2");
    function C2(e3, a3, o3, r2, n3) {
      let t3 = s2(e3, a3 - r2, o3, r2, n3) + s2(e3 - 0.6, a3 - r2 - 1.4, o3 + 1.2, 1.9, "ink", 0, ' opacity=".3"');
      return (
        (t3 += s2(e3 + o3 * (o3 > 12 ? 0.24 : 0.5) - 1.5, a3 - 0.66 * r2, 3, 3.3, "glass")),
        o3 > 12 && (t3 += s2(e3 + 0.7 * o3 - 1.5, a3 - 0.66 * r2, 3, 3.3, "glass")),
        t3
      );
    }
    function A2(a3, o3, s3, r2, n3, t3) {
      const i3 = e2(n3),
        l2 = [];
      let d2 = o3,
        c3 = "";
      for (; d2 < s3; ) {
        const e3 = 8 + 8 * i3();
        (l2.push([d2, e3]), (d2 += e3 + 0.8 + 2.4 * i3()));
      }
      for (let e3 = 0; e3 < r2; e3++)
        for (const [o4, s4] of l2) {
          const r3 = h2(a3, o4 + s4 / 2) + t3 + 10.5 * e3 + 3 * i3();
          r3 > 376 || (c3 += C2(o4, r3, s4, 7.5 + 6.5 * i3(), b2[Math.floor(i3() * b2.length)]));
        }
      return c3;
    }
    function S2(r2, n3, t3, i3, l2) {
      const d2 = e2(i3);
      let c3 = "",
        u3 = r2;
      for (; u3 < n3; ) {
        const e3 = 9 + 10 * d2(),
          i4 = Math.sin(((u3 - r2) / (n3 - r2)) * Math.PI),
          p3 = 10 + d2() * l2 * (0.35 + 0.65 * i4);
        c3 += s2(u3, t3 - p3, e3, p3 + 4, d2() > 0.5 ? "bld" : "bld2");
        let m3 = "";
        for (let o3 = t3 - p3 + 5; o3 < t3 - 2; o3 += 5.6) m3 += "M" + a2(u3 + 2.6) + "," + a2(o3) + "H" + a2(u3 + e3 - 2.6);
        ((c3 += '<path d="' + m3 + '" stroke="' + o2("glass") + '" stroke-width="2" stroke-dasharray="2 2.7" fill="none"/>'),
          (u3 += e3 + 0.8 + 2.6 * d2()));
      }
      return c3;
    }
    const x2 = (e3) =>
      l("M0,0V8", "ink", 1.2) + s2(-9, 8, 18, 13, e3, 3) + s2(-6.6, 11, 13.2, 6, "glass", 1.6) + s2(-10, 7.2, 20, 2.6, "ink", 1.3, ' opacity=".5"');
    function z2(e3, o3, n3, t3, d2) {
      let c3 = s2(e3, n3, o3, 132 - n3, t3);
      ((c3 += i2(
        "M" + (e3 - 6) + "," + n3 + "L" + (e3 + o3 + 6) + "," + n3 + "L" + (e3 + o3 - 9) + "," + (n3 - 15) + "L" + (e3 + 9) + "," + (n3 - 15) + "Z",
        "clay",
      )),
        (c3 += l("M" + (e3 + 12) + "," + (n3 - 8) + "H" + (e3 + o3 - 12), "ink", 1, ' opacity=".28"') + s2(e3 - 6, n3 - 1, o3 + 12, 4, "wood2")));
      const p3 = d2.n || 2,
        m3 = 15,
        v3 = (o3 - p3 * m3) / (p3 + 1);
      for (let o4 = 0; o4 < p3; o4++) {
        const s3 = e3 + v3 + o4 * (m3 + v3);
        c3 +=
          u2(s3 - 2, n3 + 12, 19, 27, "paper") +
          u2(s3, n3 + 14, m3, 25, "glass") +
          l("M" + a2(s3 + 7.5) + "," + a2(n3 + 14 + 7.5) + "V" + (n3 + 39), "paper", 1.2);
      }
      if (d2.balcony) {
        const a3 = n3 + 47;
        let r2 = "";
        for (let s3 = e3 + 8; s3 < e3 + o3 - 6; s3 += 6) r2 += "M" + s3 + "," + a3 + "v7";
        c3 += s2(e3 + 3, a3 - 2, o3 - 6, 3, "wood2") + l(r2, "wood2", 1.3) + s2(e3 + 3, a3 + 7, o3 - 6, 3, "wood2");
      }
      return (d2.door && (c3 += u2(e3 + o3 / 2 - 12, 98, 24, 34, d2.door) + r(e3 + o3 / 2 + 6, 118, 1.5, "sun2")), c3);
    }
    function P2() {
      let e3 = r(46, 30, 15, "sun") + r(46, 30, 25, "sun", ' opacity=".22"');
      e3 +=
        v2(
          [
            [0, 80],
            [80, 66],
            [170, 76],
            [250, 62],
            [340, 74],
            [360, 70],
          ],
          130,
          "m1",
        ) +
        v2(
          [
            [0, 100],
            [120, 88],
            [240, 98],
            [360, 86],
          ],
          130,
          "m2",
        );
      for (let a3 = 0; a3 < 10; a3++)
        e3 += s2(70 + 22 * a3, 22, 22, 28, a3 % 2 ? "paper" : "coral") + r(81 + 22 * a3, 50, 11, a3 % 2 ? "paper" : "coral");
      return (
        (e3 += i2("M62,22L298,22L286,8L74,8Z", "teal") + s2(74, 50, 5, 80, "wood2") + s2(281, 50, 5, 80, "wood2")),
        (e3 +=
          s2(60, 90, 240, 40, "wood") +
          s2(56, 86, 248, 7, "wood2") +
          l("M100,94V130M150,94V130M200,94V130M250,94V130", "wood2", 1.2, ' opacity=".5"')),
        (e3 += s2(84, 74, 62, 14, "wood2", 2)),
        [
          [96, 70],
          [112, 68],
          [128, 70],
        ].forEach(([a3, o3], s3) => {
          e3 += r(a3, o3, 8.5, "orange") + i2("M" + a3 + "," + (o3 - 8) + "q3,-5 7,-4", "leaf2");
        }),
        (e3 += s2(160, 74, 58, 14, "wood2", 2)),
        [
          [172, 70],
          [186, 68],
          [200, 70],
          [212, 71],
        ].forEach(([a3, o3]) => {
          e3 += r(a3, o3, 7.2, "leaf2") + r(a3 - 2, o3 - 2, 2, "paper", ' opacity=".45"');
        }),
        (e3 += s2(232, 74, 54, 14, "wood2", 2)),
        [
          [244, 69],
          [258, 67],
          [272, 69],
        ].forEach(([a3, o3]) => {
          e3 += r(a3, o3, 7.6, "coral") + i2("M" + (a3 - 3) + "," + (o3 - 7) + "l3,3l3,-3", "moss");
        }),
        (e3 +=
          l("M110,50V62M232,50V58", "ink", 1, ' opacity=".5"') +
          s2(104, 62, 14, 10, "sun", 2) +
          r(111, 66, 1.6, "paper") +
          s2(226, 58, 14, 10, "sun", 2) +
          r(233, 62, 1.6, "paper")),
        (e3 += i2("M14,126V76q0,-6 6,-6h34q6,0 6,6v50z", "sun2") + l("M24,76q0,-14 10,-14t10,14", "wood2", 2.4)),
        (e3 += i2("M25,92h26v18q0,10 -13,14q-13,-4 -13,-14z", "teal") + l("M31,103l5,5l9,-10", "paper", 2.6)),
        (e3 += d(
          i2("M308,30h34v70l-4.5,-4l-4.2,4l-4.2,-4l-4.2,4l-4.2,-4l-4.2,4l-4.5,-4z", "paper") +
            l("M314,42h22M314,52h16M314,62h22M314,72h12", "ink", 2, ' opacity=".35"') +
            l("M326,82l4,4l8,-8", "leaf", 2.6),
          'transform="rotate(7 325 65)"',
        )),
        e3
      );
    }
    function T2() {
      let e3 = "",
        a3 = "";
      for (let e4 = 14; e4 < 128; e4 += 16) a3 += "M0," + e4 + "H360";
      return (
        (e3 +=
          '<path d="' +
          a3 +
          '" stroke="' +
          o2("indigo") +
          '" stroke-width="2" stroke-linecap="round" stroke-dasharray="0.1 16" opacity=".3" fill="none"/>'),
        (e3 += l(
          "M120,62C140,40 150,40 160,52M214,64C240,52 246,46 250,44M214,92C240,98 250,100 266,94M120,96C140,100 150,100 160,98",
          "indigo",
          1.6,
          ' stroke-dasharray="3 5" opacity=".6"',
        )),
        (e3 +=
          s2(24, 20, 96, 40, "paper", 9) +
          [0, 1, 2, 3, 4].map((e4) => p2(40 + 15 * e4, 36, 6, e4 < 4 ? "sun" : "stone")).join("") +
          l("M36,50H92", "ink", 2.4, ' opacity=".25"')),
        (e3 +=
          s2(34, 74, 84, 28, "lilac", 12) +
          i2("M46,100l-4,10l12,-8z", "lilac") +
          r(62, 88, 3, "paper") +
          r(76, 88, 3, "paper") +
          r(90, 88, 3, "paper")),
        (e3 += s2(144, 4, 72, 150, "ink", 13) + s2(149, 9, 62, 140, "paper", 9) + s2(149, 9, 62, 74, "m1", 9) + s2(149, 52, 62, 31, "m1")),
        (e3 +=
          l("M149,34H211M149,60L211,44M180,9V83", "paper", 3) +
          l("M158,74C170,64 168,52 182,50S196,36 204,28", "coral", 2.6, ' stroke-dasharray="1 5"')),
        (e3 += r(204, 28, 4, "indigo") + i2("M180,38c-6,0 -9,5 -9,9c0,6 9,15 9,15s9,-9 9,-15c0,-4 -3,-9 -9,-9z", "coral") + r(180, 47, 3, "paper")),
        (e3 +=
          s2(155, 92, 50, 30, "paper", 6, ' stroke="' + o2("stone") + '" stroke-width="1"') +
          l("M161,101H190M161,109H180", "ink", 2.2, ' opacity=".3"') +
          s2(186, 106, 14, 10, "sun", 4)),
        (e3 += r(266, 36, 21, "teal") + s2(257, 37, 18, 13, "paper", 3) + l("M261,37v-4a5,5 0 0 1 10,0v4", "paper", 2.4)),
        (e3 += s2(298, 74, 42, 42, "paper", 11) + i2("M308,98l11,-10l11,10v10h-22z", "indigo") + s2(316, 99, 6, 9, "paper")),
        (e3 += s2(236, 82, 40, 34, "sun2", 10) + i2("M246,92h20v10l-10,8l-10,-8z", "coral", ' opacity=".9"') + r(256, 98, 2.4, "paper")),
        e3
      );
    }
    const R2 = (e3, a3, o3) =>
      '<svg width="100%" height="100%" aria-hidden="true" focusable="false"><defs><pattern id="pp" width="' +
      e3 +
      '" height="' +
      a3 +
      '" patternUnits="userSpaceOnUse">' +
      o3 +
      '</pattern></defs><rect width="100%" height="100%" fill="url(#pp)"/></svg>';
    return {
      hero: function (o3) {
        const n3 = e2(11),
          t3 = [
            [0, 306],
            [70, 272],
            [160, 258],
            [250, 274],
            [340, 302],
            [430, 330],
            [560, 342],
            [700, 340],
            [800, 326],
            [890, 298],
            [980, 270],
            [1060, 254],
            [1150, 264],
            [1200, 272],
          ];
        let d2 = "",
          u3 = "";
        for (let e3 = 0; e3 < 46; e3++) u3 += r(1200 * n3(), 210 * n3(), 0.6 + 1.2 * n3(), "paper", ' opacity="' + a2(0.25 + 0.5 * n3()) + '"');
        ((d2 +=
          '<g class="night">' +
          u3 +
          r(1040, 168, 30, "sun") +
          r(1031, 160, 4, "sun2", ' opacity=".7"') +
          r(1049, 176, 5.5, "sun2", ' opacity=".55"') +
          r(1040, 168, 50, "sun", ' opacity=".10"') +
          "</g>"),
          (d2 +=
            '<g class="day">' +
            r(905, 222, 120, "sun", ' opacity=".10"') +
            r(905, 222, 88, "sun", ' opacity=".17"') +
            r(905, 222, 58, "sun") +
            "</g>"),
          (d2 += f2(1050, 118, 1.15) + f2(690, 150, 0.7) + f2(1150, 60, 0.6)),
          (d2 += v2(
            [
              [0, 252],
              [90, 214],
              [190, 238],
              [300, 192],
              [420, 226],
              [540, 182],
              [660, 218],
              [780, 200],
              [900, 236],
              [1020, 196],
              [1120, 226],
              [1200, 206],
            ],
            380,
            "m1",
          )),
          (d2 += v2(
            [
              [0, 292],
              [120, 256],
              [240, 282],
              [360, 246],
              [500, 280],
              [620, 254],
              [740, 288],
              [860, 262],
              [980, 292],
              [1100, 262],
              [1200, 282],
            ],
            380,
            "m2",
          )),
          (d2 += v2(t3, 380, "m3")),
          (d2 += A2(t3, -4, 436, 4, 5, 12) + A2(t3, 786, 1204, 4, 9, 12)),
          (d2 += S2(432, 792, 350, 3, 40)),
          (d2 +=
            i2("M594,350V292L598,272L602,292V350Z", "bld") +
            l("M598,272V246", "ink", 1.3, ' opacity=".6"') +
            s2(594, 292, 8, 58, "bld2", 0, ' opacity=".5"')),
          (d2 += v2(
            [
              [0, 358],
              [150, 348],
              [330, 360],
              [520, 353],
              [700, 361],
              [900, 350],
              [1050, 357],
              [1200, 348],
            ],
            380,
            "m4",
          )),
          (d2 += q2(46, h2(t3, 46) + 18, 72, 1) + q2(1118, h2(t3, 1118) + 16, 80, 1.1) + q2(404, 326, 44, 0.7)),
          (d2 += w2(1175, 300, 1) + w2(20, 330, 0.9)));
        const p3 = "M160,234Q610,340 1060,230";
        return (
          (d2 +=
            l("M155,266L160,230L165,266M151,242H169", "ink", 2, ' opacity=".75"') +
            l("M1055,262L1060,226L1065,262M1051,238H1069", "ink", 2, ' opacity=".75"') +
            l(p3, "ink", 1.3, ' opacity=".7"')),
          [
            [0.3, "coral"],
            [0.58, "sun"],
            [0.8, "teal"],
          ].forEach(([e3, s3], r2) => {
            if (o3)
              d2 +=
                '<g><animateMotion dur="' +
                (110 + 14 * r2) +
                's" begin="-' +
                (31 * r2 + 8) +
                's" repeatCount="indefinite" calcMode="linear" ' +
                (1 === r2 ? 'keyPoints="1;0" keyTimes="0;1" ' : "") +
                'path="' +
                p3 +
                '"/>' +
                x2(s3) +
                "</g>";
            else {
              const [o4, r3] = ((e4) => [
                (1 - e4) * (1 - e4) * 160 + 2 * (1 - e4) * e4 * 610 + e4 * e4 * 1060,
                (1 - e4) * (1 - e4) * 234 + 2 * (1 - e4) * e4 * 340 + e4 * e4 * 230,
              ])(e3);
              d2 += '<g transform="translate(' + a2(o4) + "," + a2(r3) + ')">' + x2(s3) + "</g>";
            }
          }),
          (d2 += g2(1e3, 176, 0.9) + g2(1030, 166, 0.7) + g2(640, 214, 0.8)),
          c2("0 0 1200 380", d2, "xMaxYMax slice")
        );
      },
      scene: {
        host: () =>
          c2(
            "0 0 360 128",
            (function () {
              let e3 = r(300, 32, 17, "sun") + r(300, 32, 28, "sun", ' opacity=".22"');
              return (
                (e3 +=
                  v2(
                    [
                      [0, 78],
                      [70, 66],
                      [150, 76],
                      [230, 62],
                      [310, 74],
                      [360, 64],
                    ],
                    132,
                    "m1",
                  ) +
                  v2(
                    [
                      [0, 96],
                      [100, 84],
                      [210, 94],
                      [300, 82],
                      [360, 90],
                    ],
                    132,
                    "m2",
                  )),
                (e3 += z2(12, 100, 50, "w1", { n: 2, balcony: 1, door: "wood" })),
                (e3 += y2(18, 92, 90, 7, 18, 4)),
                (e3 += z2(118, 112, 34, "w2", { n: 2, door: "teal" })),
                (e3 += z2(236, 112, 56, "w3", { n: 2, balcony: 1 }) + y2(240, 96, 100, 12, 30, 8)),
                (e3 +=
                  l("M224,60H246", "ink", 2) +
                  l("M240,60V66", "wood2", 1.2) +
                  s2(228, 66, 36, 28, "wood", 5) +
                  r(240, 80, 4.6, "paper") +
                  r(240, 80, 1.9, "wood") +
                  l("M245,80H258M254,80v4.5M258,80v4.5", "paper", 2.2)),
                (e3 += s2(0, 124, 360, 8, "stone") + l("M0,128H360", "ink", 1, ' opacity=".12"')),
                e3
              );
            })(),
          ),
        shop: () => c2("0 0 360 128", P2()),
        app: () => c2("0 0 360 128", T2()),
        hostA: function () {
          let e3 = r(262, 62, 22, "sun") + r(262, 62, 36, "sun", ' opacity=".2"') + f2(66, 52, 0.9);
          return (
            (e3 +=
              v2(
                [
                  [0, 176],
                  [80, 156],
                  [170, 172],
                  [250, 150],
                  [320, 168],
                ],
                240,
                "m1",
              ) +
              v2(
                [
                  [0, 200],
                  [110, 184],
                  [220, 196],
                  [320, 182],
                ],
                240,
                "m2",
              )),
            (e3 += d(
              z2(0, 110, 40, "w2", { n: 2, balcony: 1, door: "teal" }) +
                y2(4, 87, 102, 10, 26, 3) +
                l("M110,50H134", "ink", 2) +
                l("M128,50V56", "wood2", 1.2) +
                s2(116, 56, 36, 28, "wood", 5) +
                r(128, 70, 4.6, "paper") +
                r(128, 70, 1.9, "wood") +
                l("M133,70H146M142,70v4.5M146,70v4.5", "paper", 2.2),
              'transform="translate(66 44) scale(1.46)"',
            )),
            (e3 += q2(36, 232, 112, 1.3) + s2(0, 226, 320, 14, "m4")),
            c2("0 0 320 240", e3, "xMidYMax slice")
          );
        },
        shopA: function () {
          let e3 =
            ((e4, o3, s3, r2, n3) => {
              let t3 = l("M" + e4 + "," + o3 + "Q" + (e4 + s3) / 2 + "," + ((o3 + r2) / 2 + 22) + " " + s3 + "," + r2, "ink", 1, ' opacity=".5"');
              const d2 = ["coral", "sun", "teal", "pink", "blue", "leaf2"];
              for (let l2 = 0; l2 < n3; l2++) {
                const c3 = (l2 + 0.5) / n3,
                  u3 = (1 - c3) * (1 - c3) * o3 + 2 * (1 - c3) * c3 * ((o3 + r2) / 2 + 22) + c3 * c3 * r2;
                t3 += i2(
                  "M" + a2((1 - c3) * (1 - c3) * e4 + 2 * (1 - c3) * c3 * ((e4 + s3) / 2) + c3 * c3 * s3 - 7) + "," + a2(u3) + "h14l-7,15z",
                  d2[l2 % d2.length],
                );
              }
              return t3;
            })(0, 58, 320, 50, 11) +
            r(48, 34, 18, "sun2", ' opacity=".7"') +
            f2(256, 40, 0.8);
          return (
            (e3 += v2(
              [
                [0, 168],
                [90, 150],
                [180, 164],
                [260, 146],
                [320, 158],
              ],
              240,
              "m1",
            )),
            (e3 += d(P2(), 'transform="translate(-5 94) scale(.93)"')),
            (e3 += s2(0, 226, 320, 14, "m4")),
            c2("0 0 320 240", e3, "xMidYMax slice")
          );
        },
        appA: function () {
          let e3 = "",
            a3 = "";
          for (let e4 = 18; e4 < 240; e4 += 18) a3 += "M0," + e4 + "H320";
          return (
            (e3 +=
              '<path d="' +
              a3 +
              '" stroke="' +
              o2("indigo") +
              '" stroke-width="2" stroke-linecap="round" stroke-dasharray="0.1 16" opacity=".3" fill="none"/>'),
            (e3 += r(54, 58, 22, "teal") + s2(45, 59, 18, 13, "paper", 3) + l("M49,59v-4a5,5 0 0 1 10,0v4", "paper", 2.4)),
            (e3 += r(266, 54, 18, "sun") + p2(266, 54, 10, "paper") + r(284, 96, 5, "lilac") + r(40, 110, 4, "lilac")),
            (e3 += d(T2(), 'transform="translate(-6 44) scale(.94)"')),
            c2("0 0 320 240", e3, "xMidYMax slice")
          );
        },
        lib: function () {
          e2(21);
          const o3 = ["coral", "teal", "sun", "blue", "pink", "indigo", "leaf", "paper", "clay", "aqua"];
          let t3 = r(160, 46, 26, "sun2", ' opacity=".6"') + r(160, 46, 14, "sun");
          const u3 = (r2, n3, t4, i3) => {
            const l2 = e2(n3);
            let c3 = 36,
              u4 = "";
            for (; c3 < 270; ) {
              const e3 = 11 + 9 * l2(),
                n4 = t4 + l2() * (i3 - t4),
                p3 = o3[Math.floor(l2() * o3.length)];
              ((u4 +=
                s2(c3, r2 - n4, e3, n4, p3, 1.5) +
                s2(c3, r2 - n4 + 7, e3, 3, "ink", 0, ' opacity=".22"') +
                s2(c3, r2 - 9, e3, 2, "ink", 0, ' opacity=".22"')),
                (c3 += e3 + 0.6),
                l2() > 0.86 &&
                  ((u4 += d(s2(c3, r2 - n4, e3, n4, o3[Math.floor(l2() * o3.length)], 1.5), 'transform="rotate(14 ' + a2(c3 + e3) + " " + r2 + ')"')),
                  (c3 += e3 + 8)));
            }
            return u4 + s2(26, r2, 268, 6, "wood2", 2);
          };
          return (
            (t3 += u3(108, 5, 34, 56) + u3(188, 6, 38, 62)),
            (t3 += s2(30, 108, 6, 82, "wood2") + s2(284, 108, 6, 82, "wood2")),
            (t3 +=
              i2("M" + (52 - 5) + ",226h10l-1.6,7h-6.8z", "coral") +
              [
                [-16, -12],
                [-6, -22],
                [6, -20],
                [16, -10],
              ]
                .map(([e3, a3]) => l("M52,224q" + e3 + "," + 0.6 * a3 + " " + 1.3 * e3 + "," + a3, "leaf", 7))
                .join("")),
            (t3 += d(
              l("M0,0V-26M-22,-8H22M-22,-8l-9,17h18zM22,-8l-9,17h18z", "ink", 2.2) + s2(-9, -30, 18, 4, "sun", 2),
              'transform="translate(232 98)"',
            )),
            (t3 +=
              r(206, 168, 40, "paper", ' opacity=".42"') +
              n2(206, 168, 40, "ink", 7) +
              l("M236,198L274,232", "wood2", 12) +
              l("M184,152a28,28 0 0 1 22,-14", "paper", 4, ' opacity=".85"')),
            c2("0 0 320 240", t3, "xMidYMax slice")
          );
        },
        aloj: function () {
          let e3 = r(252, 66, 30, "sun") + r(252, 66, 46, "sun", ' opacity=".2"') + f2(70, 56, 0.9);
          ((e3 +=
            v2(
              [
                [0, 150],
                [70, 128],
                [150, 146],
                [240, 120],
                [320, 142],
              ],
              240,
              "m1",
            ) +
            v2(
              [
                [0, 176],
                [110, 156],
                [220, 170],
                [320, 154],
              ],
              240,
              "m2",
            )),
            (e3 +=
              s2(92, 74, 118, 142, "paper") +
              s2(92, 74, 118, 142, "ink", 0, ' opacity=".05"') +
              s2(198, 74, 12, 142, "ink", 0, ' opacity=".10"') +
              s2(86, 70, 130, 8, "wood2", 2)));
          for (let a3 = 0; a3 < 5; a3++)
            for (let o3 = 0; o3 < 4; o3++) {
              const r2 = 102 + 25 * o3,
                n3 = 90 + 24 * a3;
              e3 +=
                s2(r2, n3, 15, 15, "glass", 2) +
                s2(r2 - 2, n3 + 15, 19, 3, "wood2", 1) +
                l("M" + (r2 + 7.5) + "," + n3 + "V" + (n3 + 15), "paper", 1);
            }
          return (
            (e3 +=
              s2(128, 40, 46, 24, "coral", 8) + r(144, 52, 5.4, "paper") + r(144, 52, 2, "coral") + l("M149,52H165M160,52v4M165,52v4", "paper", 2.2)),
            (e3 +=
              u2(132, 182, 38, 34, "wood") +
              i2("M122,184h58l-6,-14h-46z", "coral") +
              l("M129,170l-1,14M141,170l-1,14M153,170v14M165,170l1,14M177,170l1,14", "paper", 2.4, ' opacity=".9"')),
            (e3 += s2(0, 212, 320, 28, "m4") + s2(0, 212, 320, 4, "m3")),
            (e3 += q2(50, 218, 110, 1.35) + q2(272, 218, 96, 1.2)),
            (e3 +=
              s2(214, 194, 36, 28, "coral", 5) +
              l("M224,194v-7a8,8 0 0 1 16,0v7", "ink", 2.2) +
              s2(214, 205, 36, 3, "ink", 0, ' opacity=".2"') +
              s2(228, 194, 8, 28, "sun2", 1)),
            (e3 += r(36, 222, 11, "sun2") + l("M30,230l-8,4", "wood2", 1)),
            c2("0 0 320 240", e3, "xMidYMax slice")
          );
        },
        trans: function () {
          let e3 = r(262, 64, 22, "sun") + r(262, 64, 36, "sun", ' opacity=".2"') + f2(210, 40, 0.8) + f2(60, 118, 0.9);
          ((e3 +=
            v2(
              [
                [0, 150],
                [80, 128],
                [170, 146],
                [250, 124],
                [320, 142],
              ],
              240,
              "m1",
            ) +
            v2(
              [
                [0, 172],
                [100, 152],
                [210, 168],
                [320, 150],
              ],
              240,
              "m2",
            )),
            (e3 += l("M0,92Q150,126 320,84", "ink", 1.2, ' opacity=".55"') + '<g transform="translate(150 109)">' + x2("sun") + "</g>"),
            (e3 += d(
              i2("M-38,0q0,-8 8,-8h60q18,0 26,8q-8,8 -26,8h-60q-8,0 -8,-8z", "paper") +
                i2("M-14,0L-34,-26L-24,-26L2,-4z", "paper", ' opacity=".95"') +
                i2("M-14,2L-34,28L-24,28L2,6z", "paper", ' opacity=".95"') +
                i2("M-36,-6l-6,-14l10,0l6,10z", "blue") +
                r(32, -1.4, 1.5, "glass") +
                r(20, -1.4, 1.5, "glass") +
                r(8, -1.4, 1.5, "glass") +
                r(-4, -1.4, 1.5, "glass"),
              'transform="translate(92 62) rotate(-12)"',
            )),
            (e3 += l("M20,118Q40,104 62,92", "paper", 4, ' stroke-dasharray="2 8" opacity=".9"')),
            (e3 += s2(0, 198, 320, 42, "ink", 0, ' opacity=".82"') + l("M0,219H320", "paper", 2.4, ' stroke-dasharray="14 10" opacity=".75"')),
            (e3 +=
              s2(14, 150, 150, 46, "sun", 8) +
              s2(14, 178, 150, 8, "coral") +
              s2(14, 186, 150, 4, "blue") +
              s2(14, 150, 150, 4, "ink", 0, ' opacity=".15"')));
          for (let a3 = 0; a3 < 5; a3++) e3 += s2(24 + 27 * a3, 158, 20, 17, "glass", 3);
          return (
            (e3 +=
              s2(24, 140, 120, 10, "wood2", 2) +
              s2(30, 128, 28, 14, "coral", 4) +
              s2(64, 130, 24, 12, "teal", 4) +
              s2(96, 126, 30, 16, "pink", 4) +
              l("M28,140H142", "ink", 1.2, ' opacity=".35"')),
            (e3 += r(44, 198, 12, "ink") + r(44, 198, 5, "paper") + r(134, 198, 12, "ink") + r(134, 198, 5, "paper") + s2(158, 170, 6, 6, "sun2", 2)),
            (e3 +=
              s2(190, 164, 84, 30, "sun2", 9) +
              i2("M206,164q8,-16 24,-16h14q12,0 18,16z", "sun2") +
              s2(214, 152, 22, 5, "ink", 2) +
              i2("M214,164q5,-11 15,-11h10v11z", "glass") +
              i2("M244,164v-11h8q7,0 10,11z", "glass")),
            (e3 +=
              r(208, 196, 10, "ink") +
              r(208, 196, 4, "paper") +
              r(256, 196, 10, "ink") +
              r(256, 196, 4, "paper") +
              s2(190, 176, 84, 3, "ink", 0, ' opacity=".18"')),
            c2("0 0 320 240", e3, "xMidYMax slice")
          );
        },
        otros: function () {
          let e3 = f2(212, 50, 0.7) + f2(60, 118, 0.6);
          ((e3 += v2(
            [
              [0, 138],
              [90, 118],
              [190, 134],
              [320, 112],
            ],
            240,
            "m1",
          )),
            (e3 += s2(0, 208, 320, 32, "ink", 0, ' opacity=".14"') + l("M0,214H320", "ink", 1, ' opacity=".18"')),
            (e3 += s2(14, 104, 96, 106, "w4") + s2(14, 104, 96, 8, "ink", 0, ' opacity=".12"')));
          for (let a3 = 0; a3 < 6; a3++)
            e3 += s2(10 + 17 * a3, 112, 17, 28, a3 % 2 ? "paper" : "coral") + r(18.5 + 17 * a3, 140, 8.5, a3 % 2 ? "paper" : "coral");
          ((e3 +=
            s2(24, 150, 36, 34, "glass", 3) +
            u2(70, 160, 28, 50, "wood") +
            r(80, 176, 5, "sun") +
            i2("M30,150h24v12q0,6 -12,6q-12,0 -12,-6z", "sun2") +
            l("M36,150a6,6 0 0 1 12,0", "ink", 1.6)),
            (e3 +=
              s2(120, 84, 84, 126, "cream") +
              i2("M114,88L162,58L210,88Z", "paper") +
              i2("M114,88L162,58L210,88Z", "ink", ' opacity=".08"') +
              r(162, 78, 7, "sun") +
              l("M162,73v10M158,78h8", "wood2", 1.6)));
          for (let a3 = 0; a3 < 4; a3++)
            e3 += s2(128 + 20 * a3, 98, 9, 82, "paper") + s2(126 + 20 * a3, 96, 13, 5, "stone") + s2(126 + 20 * a3, 178, 13, 5, "stone");
          ((e3 += s2(114, 184, 96, 10, "stone") + s2(110, 194, 104, 16, "stone") + u2(152, 150, 20, 34, "wood2", ' opacity=".5"')),
            (e3 +=
              s2(216, 98, 90, 112, "teal") +
              s2(216, 98, 90, 8, "ink", 0, ' opacity=".15"') +
              r(261, 84, 18, "paper") +
              s2(257, 73, 8, 22, "coral", 1.5) +
              s2(250, 80, 22, 8, "coral", 1.5)));
          for (let a3 = 0; a3 < 3; a3++) e3 += s2(226 + 26 * a3, 118, 16, 22, "glass", 2) + s2(226 + 26 * a3, 152, 16, 22, "glass", 2);
          return (
            (e3 += u2(246, 176, 30, 34, "paper")),
            (e3 += d(
              s2(-14, -24, 28, 48, "ink", 6) +
                s2(-11, -20, 22, 36, "paper", 3) +
                r(0, 20, 2, "paper") +
                l("M-14,-34a16,16 0 0 1 28,0M-9,-30a10,10 0 0 1 18,0", "indigo", 2.4) +
                r(0, -26, 1.8, "indigo") +
                s2(-7, -14, 14, 3, "coral", 1.4) +
                s2(-7, -8, 14, 3, "teal", 1.4) +
                s2(-7, -2, 9, 3, "sun", 1.4),
              'transform="translate(52 66) rotate(-8)"',
            )),
            (e3 += d(
              r(0, 0, 9, "sun") + i2("M-4,8h8v4h-8z", "stone") + l("M-5,-9l-3,-5M5,-9l3,-5M0,-11v-6M-10,0h-5M10,0h5", "sun", 2),
              'transform="translate(262 58)"',
            )),
            (e3 += s2(8, 196, 2, 14, "ink") + r(9, 194, 3.4, "sun2")),
            c2("0 0 320 240", e3, "xMidYMax slice")
          );
        },
        desk: function () {
          let e3 = s2(0, 176, 320, 64, "wood") + s2(0, 176, 320, 5, "wood2") + l("M0,206H320M0,226H320", "wood2", 1.2, ' opacity=".5"');
          return (
            (e3 += d(
              s2(0, 0, 130, 160, "paper", 4) +
                s2(0, 0, 130, 160, "ink", 4, ' opacity=".05"') +
                l("M20,34H110M20,50H98M20,66H110M20,82H86M20,98H104", "ink", 3, ' opacity=".28"') +
                l("M20,22H70", "indigo", 4),
              'transform="translate(78 30) rotate(-6 65 80)"',
            )),
            (e3 +=
              r(150, 150, 22, "coral") +
              n2(150, 150, 22, "ink", 2, ' stroke-opacity=".18"') +
              p2(150, 150, 12, "sun2") +
              i2("M138,168l-6,22l12,-8l6,10l4,-22z", "coral")),
            (e3 +=
              i2("M286,66C250,76 214,120 196,196L206,198C220,150 250,100 292,74Z", "paper") +
              l("M204,198L194,222", "ink", 2.4) +
              l("M252,94l8,10M242,108l10,10M232,124l10,10", "ink", 1.2, ' opacity=".3"')),
            (e3 += s2(240, 170, 34, 26, "ink", 7) + s2(248, 160, 18, 12, "ink", 3) + s2(244, 176, 26, 4, "indigo", 2, ' opacity=".7"')),
            (e3 +=
              r(60, 64, 24, "sun2", ' opacity=".5"') +
              d(
                l("M0,0V-30M-22,-12H22M-22,-12l-9,17h18zM22,-12l-9,17h18z", "ink", 2.2) + s2(-9, -34, 18, 4, "sun", 2),
                'transform="translate(42 190)"',
              )),
            c2("0 0 320 240", e3, "xMidYMax slice")
          );
        },
      },
      spot: {
        tap: () =>
          c2(
            "0 0 64 64",
            s2(10, 12, 38, 12, "paper", 4, ' stroke="' + o2("teal") + '" stroke-width="2"') +
              s2(10, 28, 38, 12, "teal", 4) +
              s2(10, 44, 38, 10, "paper", 4, ' stroke="' + o2("teal") + '" stroke-width="2"') +
              i2("M40,32l14,20l-6,1l4,8l-5,2l-4,-8l-5,4z", "sun") +
              l("M40,32l14,20l-6,1l4,8l-5,2l-4,-8l-5,4z", "ink", 2),
            "xMidYMid meet",
          ),
        chat: () =>
          c2(
            "0 0 64 64",
            s2(8, 10, 34, 24, "teal", 9) +
              i2("M16,32l-4,10l11,-8z", "teal") +
              l("M25,19a5,5 0 1 1 5,6c-1.5,.8 -2,1.6 -2,3M25,30v.2", "paper", 2.4) +
              s2(26, 30, 30, 22, "sun", 9) +
              i2("M48,50l5,8l-12,-6z", "sun") +
              l("M34,41l5,5l8,-9", "ink", 2.6),
            "xMidYMid meet",
          ),
        sheet: () =>
          c2(
            "0 0 64 64",
            s2(12, 6, 36, 46, "paper", 4, ' stroke="' + o2("ink") + '" stroke-width="2"') +
              l("M19,17H41M19,25H41M19,33H33", "ink", 2.4, ' opacity=".4"') +
              r(44, 44, 12, "coral") +
              n2(44, 44, 9.5, "paper", 1.4, ' stroke-dasharray="2 2.4"') +
              l("M38,44l4,4l7,-8", "paper", 2.8) +
              i2("M37,54l-3,9l7,-4l3,5l3,-10z", "coral", ' opacity=".8"'),
            "xMidYMid meet",
          ),
        shield: () =>
          c2(
            "0 0 64 64",
            i2("M32,6l22,8v16c0,14 -9,23 -22,28c-13,-5 -22,-14 -22,-28v-16z", "teal") +
              i2("M32,6l22,8v16c0,14 -9,23 -22,28z", "paper", ' opacity=".14"') +
              l("M32,18v24M22,24h20", "paper", 2.8) +
              l("M22,24l-5,11q2.5,3 5,0zM42,24l5,11q-2.5,3 -5,0z", "paper", 2.2) +
              l("M26,44h12", "paper", 2.8) +
              p2(50, 12, 6, "sun"),
            "xMidYMid meet",
          ),
        price: () =>
          c2(
            "0 0 64 64",
            i2("M8,30V10h20l28,28l-20,20z", "sun") +
              r(18, 20, 3.4, "paper") +
              l("M30,28l16,16", "ink", 2, ' opacity=".28"') +
              r(44, 44, 13, "coral") +
              n2(44, 44, 10, "paper", 1.5) +
              l("M44,36v16M48,40.5c-1,-2 -7,-2.5 -7,.5s7,2 7,5s-6.5,3 -8,.5", "paper", 2.2),
            "xMidYMid meet",
          ),
        globe: () =>
          c2(
            "0 0 64 64",
            r(30, 32, 22, "blue") +
              l("M8,32H52M30,10c9,9 9,35 0,44M30,10c-9,9 -9,35 0,44", "paper", 2, ' opacity=".75"') +
              i2("M20,20q8,-6 14,-1q-3,6 -8,5q-5,6 -9,2z", "leaf2") +
              i2("M38,38q7,-2 10,4q-4,8 -10,6z", "leaf2") +
              s2(34, 8, 24, 16, "sun", 7) +
              i2("M46,23l3,7l-9,-6z", "sun") +
              l("M40,16h12", "ink", 2.4, ' opacity=".55"'),
            "xMidYMid meet",
          ),
        book: () =>
          c2(
            "0 0 64 64",
            i2("M6,14q14,-4 26,4v38q-12,-8 -26,-4z", "sun") +
              i2("M58,14q-14,-4 -26,4v38q12,-8 26,-4z", "coral") +
              l("M12,22q8,-2 14,2M12,31q8,-2 14,2M38,24q6,-4 14,-2M38,33q6,-4 14,-2", "paper", 2, ' opacity=".7"'),
            "xMidYMid meet",
          ),
      },
      orchid: () => {
        let e3 = "";
        const a3 = (e4, a4, s3, r2, n3) =>
          '<ellipse cx="32" cy="' + (32 - r2) + '" rx="' + a4 + '" ry="' + s3 + '" fill="' + o2(n3) + '" transform="rotate(' + e4 + ' 32 32)"/>';
        return (
          (e3 +=
            a3(0, 7, 16, 14, "lilac") +
            a3(120, 7, 16, 14, "lilac") +
            a3(240, 7, 16, 14, "lilac") +
            a3(60, 12, 14, 12, "pink") +
            a3(300, 12, 14, 12, "pink")),
          (e3 +=
            i2("M32,30c-9,2 -12,10 -8,18c4,5 12,5 16,0c4,-8 1,-16 -8,-18z", "rose") +
            i2("M32,36c-5,1 -6,6 -4,9c2,2 6,2 8,0c2,-3 1,-8 -4,-9z", "sun") +
            r(32, 31, 3.2, "paper")),
          c2("0 0 64 64", e3, "xMidYMid meet")
        );
      },
      seal: function () {
        let e3 = "";
        for (let a3 = 0; a3 < 18; a3++) e3 += '<ellipse cx="60" cy="60" rx="50" ry="17" transform="rotate(' + 10 * a3 + ' 60 60)"/>';
        return (
          '<svg class="art" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width=".9">' +
          e3 +
          '<circle cx="60" cy="60" r="57" stroke-width="1.6"/><circle cx="60" cy="60" r="52"/><circle cx="60" cy="60" r="21" stroke-width="1.6"/></g></svg>'
        );
      },
      horizon: function () {
        const e3 =
          '<g fill="currentColor"><path opacity=".22" d="' +
          m2([
            [0, 22],
            [80, 10],
            [170, 20],
            [260, 6],
            [350, 18],
            [450, 8],
            [540, 20],
            [600, 12],
          ]) +
          'L600,40L0,40Z"/><path opacity=".4" d="' +
          m2([
            [0, 30],
            [110, 20],
            [220, 29],
            [330, 18],
            [440, 28],
            [530, 21],
            [600, 27],
          ]) +
          'L600,40L0,40Z"/><path opacity=".7" d="' +
          m2([
            [0, 36],
            [140, 31],
            [300, 37],
            [470, 30],
            [600, 35],
          ]) +
          'L600,40L0,40Z"/></g>';
        return c2("0 0 600 40", e3, "none");
      },
      skyline: function () {
        e2(3);
        let a3 = "";
        return (
          (a3 +=
            v2(
              [
                [0, 50],
                [120, 28],
                [260, 46],
                [420, 24],
                [580, 44],
                [740, 22],
                [900, 44],
                [1060, 26],
                [1200, 40],
              ],
              100,
              "m1",
            ) +
            v2(
              [
                [0, 66],
                [160, 48],
                [330, 62],
                [520, 44],
                [700, 60],
                [880, 46],
                [1040, 62],
                [1200, 50],
              ],
              100,
              "m2",
            )),
          (a3 += S2(40, 470, 84, 17, 26) + S2(700, 1150, 84, 19, 26)),
          (a3 += i2("M600,84V40L604,24L608,40V84Z", "bld") + l("M604,24V16", "ink", 1.3, ' opacity=".5"')),
          (a3 += v2(
            [
              [0, 88],
              [200, 82],
              [420, 90],
              [640, 84],
              [880, 91],
              [1040, 84],
              [1200, 88],
            ],
            100,
            "m4",
          )),
          (a3 += q2(110, 92, 40, 0.7) + q2(1090, 92, 44, 0.75) + q2(330, 92, 34, 0.6) + q2(820, 92, 36, 0.65)),
          c2("0 0 1200 100", a3, "xMidYMax slice")
        );
      },
      pattern: function (o3) {
        return "anf" === o3
          ? R2(
              44,
              22,
              '<g fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="0" cy="0" r="22"/><circle cx="44" cy="0" r="22"/><circle cx="22" cy="11" r="22"/><circle cx="0" cy="22" r="22"/><circle cx="44" cy="22" r="22"/><circle cx="22" cy="11" r="13"/><circle cx="0" cy="0" r="13"/><circle cx="44" cy="0" r="13"/><circle cx="0" cy="22" r="13"/><circle cx="44" cy="22" r="13"/></g>',
            )
          : "con" === o3
            ? R2(
                120,
                120,
                '<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16,22h20l-2,22h-16z M22,22a4,4 0 0 1 8,0"/><path d="M78,16h16l10,10l-14,14l-12,-12z"/><circle cx="84" cy="22" r="1.4"/><circle cx="28" cy="88" r="9"/><path d="M28,84v8M31,86c-1,-2 -6,-2 -6,0s6,1 6,3s-5,2 -6,0"/><path d="M80,82h20v24l-3,-3l-3,3l-3,-3l-3,3l-3,-3l-3,3z M84,90h12M84,96h8"/></g>',
              )
            : "pla" === o3
              ? R2(
                  96,
                  96,
                  '<g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12,14L58,34L40,78M58,34L88,12M40,78L86,70"/><circle cx="12" cy="14" r="3.4"/><circle cx="58" cy="34" r="4.6"/><circle cx="40" cy="78" r="3.4"/><circle cx="88" cy="12" r="3"/><circle cx="86" cy="70" r="4"/></g>',
                )
              : (function (o4, s3) {
                  const r2 = e2(o4);
                  let n3 = "";
                  for (const [e3, o5, t3] of [
                    [230, 170, 9],
                    [930, 540, 10],
                    [1060, 140, 6],
                    [110, 640, 6],
                  ]) {
                    const i3 = 6.28 * r2(),
                      l2 = 6.28 * r2(),
                      d2 = 6.28 * r2();
                    for (let r3 = 1; r3 <= t3; r3++) {
                      let t4 = "";
                      for (let n4 = 0; n4 <= s3; n4++) {
                        const c3 = (n4 / s3) * 6.2832,
                          u3 = 26 * r3 * (1 + 0.16 * Math.sin(2 * c3 + i3) + 0.09 * Math.sin(3 * c3 + l2) + 0.05 * Math.sin(5 * c3 + d2));
                        t4 += (n4 ? "L" : "M") + a2(e3 + Math.cos(c3) * u3 * 1.25) + "," + a2(o5 + Math.sin(c3) * u3 * 0.8);
                      }
                      n3 += '<path d="' + t4 + 'Z"/>';
                    }
                  }
                  return (
                    '<svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.1">' +
                    n3 +
                    "</g></svg>"
                  );
                })(7, 84);
      },
    };
  })();
  var g = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    bag: '<path d="M6 7h12l-1 13H7L6 7z"/><path d="M9 7a3 3 0 016 0"/>',
    monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M10 9l4 3M14 9l-4 3"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    chevR: '<path d="M9 6l6 6-6 6"/>',
    chevD: '<path d="M6 9l6 6 6-6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    checkC: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.5"/>',
    warn: '<path d="M12 4l9 16H3L12 4z"/><path d="M12 10v4M12 17.2v.1"/>',
    alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.2v.1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    scale: '<path d="M12 4v16M7 20h10M5 8h14"/><path d="M5 8l-3 7a3.2 3.2 0 006 0L5 8zM19 8l-3 7a3.2 3.2 0 006 0l-3-7z"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8L3 12z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>',
    chat: '<path d="M4 20l1.3-4.2A8 8 0 1112 20a8 8 0 01-3.8-.9L4 20z"/><path d="M9 9.5c.3 2.3 2.2 4.2 4.5 4.5l1.3-1.2-1.7-1-.8.6a3.2 3.2 0 01-1.4-1.4l.6-.8-1-1.7L9 9.5z"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.3 1.3L7 5M3.5 12l1.3 1.3L7 11M3.5 18l1.3 1.3L7 17"/>',
    route: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H14a3 3 0 000-6h-4a3 3 0 010-6h5.8"/>',
    folder: '<path d="M3 6a2 2 0 012-2h4l2 2h8a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V6z"/>',
    link: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 005 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    building: '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
    bus: '<rect x="4" y="4" width="16" height="13" rx="2.5"/><path d="M4 11h16M8 21v-4M16 21v-4"/><circle cx="8" cy="14.2" r=".7"/><circle cx="16" cy="14.2" r=".7"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8v.1"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/>',
    book: '<path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3V4z"/><path d="M5 17a3 3 0 013-3h10"/>',
    file: '<path d="M7 3h7l5 5v13H7V3z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    chain: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
    moon: '<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    refresh: '<path d="M20 11a8 8 0 00-14.5-4M4 4v4h4M4 13a8 8 0 0014.5 4M20 20v-4h-4"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="M8.7 13.6L7.5 21l4.5-2.5 4.5 2.5-1.2-7.4"/>',
  };
  var b = (e2, a2) =>
    '<svg class="ic' +
    (a2 ? " " + a2 : "") +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    g[e2] +
    "</svg>";
  var y = { anfitrion: "home", consumidor: "bag", plataforma: "monitor" };
  var q = {
    alojamiento: { c: "s-teal", i: "building" },
    transporte: { c: "s-blue", i: "bus" },
    otros: { c: "s-plum", i: "grid" },
    anfitriones: { c: "s-orange", i: "home" },
    plataformas: { c: "s-indigo", i: "monitor" },
    arriendo: { c: "s-green", i: "file" },
  };
  var w = {
    "p-cuenta": { problema: "cuenta" },
    "p-pagos": { problema: "pagos" },
    "p-anuncio": { rol: "anfitrion", problema: "anuncio" },
    "p-marketplace": { rol: "usuario", problema: "reembolso" },
  };
  function C(e2) {
    return "anfitriones" === e2.sector
      ? Pe("anfitrion")
      : "plataformas" === e2.sector
        ? Pe("plataforma", Object.assign({}, w[e2.id] || {}))
        : void Pe("consumidor", { sector: e2.sector, situacion: e2.id });
  }
  var A = {
    consumidor: {
      f: [
        ["name", "moreName", "text"],
        ["city", "moreCity", "text"],
        ["co", "moreCo", "text"],
        ["date", "moreDate", "date"],
        ["story", "moreStory", "textarea"],
      ],
      evh: "moreEv",
      ev: "moreEvOpts",
    },
    anfitrion: {
      f: [
        ["name", "moreName", "text"],
        ["barrio", "moreBarrio", "text"],
        ["plat", "morePlat", "text"],
        ["units", "moreUnits", "text"],
        ["story", "moreNeed", "textarea"],
      ],
      evh: "moreHas",
      ev: "moreEvHost",
    },
    plataforma: {
      f: [
        ["name", "moreName", "text"],
        ["co", "morePlatName", "text"],
        ["date", "moreDateP", "date"],
        ["acct", "moreAcct", "text"],
        ["story", "moreStory", "textarea"],
      ],
      evh: "moreEv",
      ev: "moreEvPlat",
    },
  };
  var S = { green: "checkC", orange: "warn", red: "alert" };
  var x = location.origin + location.pathname;
  var z = true;
  var P = ["a-cancelacion", "a-sobreventa", "a-desalojo", "a-anuncio", "a-cobros"];
  var T = ["es", "en", "fr", "pt"];
  var R = { es: "es-CO", en: "en-GB", fr: "fr-FR", pt: "pt-BR" };
  var L = "es";
  var I = null;
  var j = 0;
  var N = {};
  var k = "";
  var E = "home";
  var M = "all";
  var O = "";
  var D = null;
  var H = P[0];
  var V = {
    nombre: "",
    doc: "",
    ciudad: "",
    empresa: "",
    ref: "",
    fecha: "",
    valor: "",
    hechos: "",
    pide: "devolucion",
    otra: "",
    contacto: "",
    anexos: {},
    touched: false,
  };
  function U() {
    let e2 = location.hash.slice(1);
    try {
      e2 = decodeURIComponent(e2);
    } catch {}
    const a2 = e2.indexOf("--");
    return {
      route: a2 < 0 ? e2 : e2.slice(0, a2),
      code:
        a2 < 0
          ? ""
          : e2
              .slice(a2 + 2)
              .replace(/[^A-Za-z0-9-]/g, "")
              .slice(0, 24),
    };
  }
  var F = U();
  var W = (e2, a2) => {
    try {
      window.goatcounter && window.goatcounter.count && window.goatcounter.count({ path: e2, title: e2, event: !!a2 });
    } catch {}
  };
  var B = () => {
    return (
      ("string" == typeof (e2 = F.route) &&
      /^[a-z0-9-]{1,60}$/.test(e2) &&
      ((e2.startsWith("servicios-") && a.offerById(e2.slice(10))) ||
        (e2.startsWith("express-") && ua.includes(e2.slice(8))) ||
        "guia" === e2 ||
        "alertas" === e2 ||
        "borrador-reclamo" === e2 ||
        "carta-de-reclamo" === e2 ||
        ta(na, e2) ||
        ta(v, e2) ||
        (e2.startsWith("caso-") && c.some((a2) => a2.id === e2.slice(5))) ||
        (e2.startsWith("orientar-") && c.some((a2) => a2.id === e2.slice(9))) ||
        i.some((a2) => a2.v === e2 && !a2.g))
        ? F.route
        : Q(a.originHome)) + (F.code ? " · " + F.code : "")
    );
    var e2;
  };
  try {
    const e2 = localStorage.getItem("iha-lang");
    if (T.includes(e2)) L = e2;
    else {
      const e3 = (navigator.language || "es").slice(0, 2);
      T.includes(e3) && (L = e3);
    }
  } catch {}
  var G = (e2) => ("string" == typeof e2 ? e2.replace(/ ([;:!?\u00bb])/g, " $1").replace(/\u00ab /g, "« ") : Array.isArray(e2) ? e2.map(G) : e2);
  var Tr = (e2) => {
    if ("es" === L || null == e2) return e2;
    if ("string" == typeof e2) return (n[L] && n[L][e2]) || e2;
    if (Array.isArray(e2)) return e2.map(Tr);
    if ("object" == typeof e2) {
      const s2 = {};
      for (const a2 in e2) s2[a2] = Tr(e2[a2]);
      return s2;
    }
    return e2;
  };
  var Q = (e2) => {
    const a2 = (e2 && (e2[L] || Tr(e2.es))) || "";
    return "fr" === L ? G(a2) : a2;
  };
  try {
    const e2 = new URLSearchParams(location.search).get("lang");
    if (T.includes(e2)) {
      L = e2;
      try {
        localStorage.setItem("iha-lang", e2);
      } catch {}
    }
  } catch {}
  var Y = (e2, a2) => ("es" !== e2 && n[e2] && n[e2][a2]) || a2;
  var _ = (e2) => Y(L, e2);
  var J = (e2) => new Date(e2 + "T12:00:00").toLocaleDateString(R[L] || "es-CO", { day: "numeric", month: "long", year: "numeric" });
  var $ = () => X("p", { class: "upd" }, Q(a.updated).replace("{d}", J("2026-12-28")));
  function K(e2, a2) {
    const s2 = a2.split("{email}");
    return (
      s2.forEach((a3, r) => {
        (e2.append(document.createTextNode(a3)), r < s2.length - 1 && e2.append(X("a", { href: "mailto:" + o }, o)));
      }),
      e2
    );
  }
  var Z = document.getElementById("app");
  var X = (e2, a2 = {}, o2) => {
    const s2 = document.createElement(e2);
    for (const [e3, o3] of Object.entries(a2)) "class" === e3 ? (s2.className = o3) : "html" === e3 ? (s2.innerHTML = o3) : s2.setAttribute(e3, o3);
    return (null != o2 && (s2.textContent = o2), s2);
  };
  var ee = (e2, a2) => X("span", { class: "icw" + (a2 ? " " + a2 : ""), html: b(e2) });
  var ae = (e2) => ("function" == typeof e2.opts ? e2.opts(N) : e2.opts);
  var oe = (e2) => Q((i.find((a2) => a2.v === e2) || {}).l);
  var ie = (e2) => X("div", { class: "in" + (e2 ? " " + e2 : "") });
  var le = { alojamiento: "aloj", transporte: "trans", otros: "otros", anfitriones: "anf", plataformas: "pla", arriendo: "anf" };
  var de = { alojamiento: "aloj", transporte: "trans", otros: "otros", anfitriones: "host", plataformas: "app", arriendo: "host" };
  var ue = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var pe = (e2, a2) => X("span", { class: "scene" + (a2 ? " " + a2 : ""), "data-s": e2.replace(/A$/, ""), html: f.scene[e2]() });
  var me = (e2, a2) => X("span", { class: "spot " + a2, "aria-hidden": "true", html: f.spot[e2]() });
  function ve(e2) {
    if ("anfitrion" === I) return "hostA";
    if ("plataforma" === I) return "appA";
    const a2 = (e2 && e2.sector) || N.sector;
    return de[a2] || "shopA";
  }
  function he() {
    const e2 = (function () {
      if ("guia" === E) return "all" === M ? "guia" : le[M];
      if ("caso" === E) {
        const e3 = c.find((e4) => e4.id === D);
        return e3 ? le[e3.sector] : "guia";
      }
      return "borrador" === E
        ? "draft"
        : "como" === E || "pruebas" === E || "faq" === E
          ? "guia"
          : "novedades" === E
            ? "aloj"
            : "abono" === E
              ? "anf"
              : "servicios" === E
                ? "guia"
                : "express" === E
                  ? "pla"
                  : "terminos" === E || "privacidad" === E
                    ? "draft"
                    : I
                      ? "anfitrion" === I
                        ? "anf"
                        : "plataforma" === I
                          ? "pla"
                          : le[N.sector] || "con"
                      : "home";
    })();
    document.body.dataset.th = e2;
  }
  function fe(e2, a2, o2, s2) {
    const r = X("section", { class: "band compact" }),
      n2 = ie(s2 ? "narrow" : ""),
      t2 = X("div", { class: "band-grid" }),
      i2 = X("div", { class: "bg-head" }),
      l = X("div", { class: "bg-rest" });
    (e2.forEach((e3) => i2.append(e3)), a2.forEach((e3) => l.append(e3)));
    (t2.append(i2, l), n2.append(t2), r.append(n2));
    const lienzo = X("canvas", { class: "sis-casa", "aria-hidden": "true" });
    r.prepend(lienzo);
    const dibujar = () => lienzo.isConnected && window.IHA_CASA && window.IHA_CASA.montar(lienzo, { fija: true, centro: window.IHA_CASA.enBanda }).elegir(parteDeLaCasa());
    window.IHA_CASA ? requestAnimationFrame(dibujar) : addEventListener("iha-casa", dibujar, { once: true });
    return { band: r };
  }
  // Qué parte de la casa se enciende según lo que la persona está mirando.
  const PARTES = {
    reserva: ["a-cancelacion", "a-sobreventa", "a-quiero-cancelar", "r-larga"],
    deposito: ["a-cobros", "a-dano", "p-pagos", "o-arriendo", "r-inmobiliaria"],
    anuncio: ["a-anuncio", "p-anuncio", "p-cuenta"],
    huesped: ["h-huesped", "h-registros", "a-desalojo", "r-desalojo"],
    edificio: ["h-ph"],
    zona: ["h-pot", "h-comprar", "h-finca"],
    impuestos: ["h-impuestos", "h-rnt", "h-lista"],
  };
  function parteDeLaCasa() {
    const id = "caso" === E ? D : "express" === E ? ma : "borrador" === E ? H : "";
    return Object.keys(PARTES).find((k2) => PARTES[k2].includes(id)) || { semaforo: "zona", simulador: "impuestos", novedades: "impuestos", abono: "edificio" }[E] || "";
  }
  function ge() {
    return v[I].qs.filter((e2) => !e2.when || e2.when(N));
  }
  function be() {
    const start = document.querySelector(".os-header-start");
    if (start) start.textContent = Q({ es: "Comenzar" });
    ((document.documentElement.lang = "pt" === L ? "pt-BR" : L),
      (Ue("lcur").textContent = L.toUpperCase()),
      Ze.setAttribute("aria-label", Q(a.langAria) + ": " + L.toUpperCase()),
      Ue("sosbtn").setAttribute("aria-label", Q(a.sosAria) + ": 123"),
      Be(),
      document.querySelectorAll("[data-t]").forEach((e3) => (e3.textContent = Q(a[e3.dataset.t]))),
      document.querySelectorAll('a[href^="orientador/"]').forEach((e3) => e3.setAttribute("href", "orientador/" + ("es" === L ? "" : "?lang=" + L))),
      document.querySelectorAll("[data-aria]").forEach((e3) => e3.setAttribute("aria-label", Q(a[e3.dataset.aria]))),
      document.querySelectorAll("[data-lbl]").forEach((e3) => {
        e3.textContent = Q(a[e3.dataset.lbl]);
      }),
      document.querySelectorAll("[data-lang]").forEach((e3) => e3.setAttribute("aria-pressed", e3.dataset.lang === L ? "true" : "false")));
    const e2 =
      "guia" === E || "caso" === E || "vuelo" === E
        ? "guide"
        : "intake" === E
          ? "servicios"
          : "express" === E
            ? "express"
            : "novedades" === E
              ? "novedades"
              : "servicios" === E || "abono" === E
                ? "servicios"
                : "home";
    document.querySelectorAll("[data-nav]").forEach((a2) => {
      a2.dataset.nav === e2 ? a2.setAttribute("aria-current", "page") : a2.removeAttribute("aria-current");
    });
  }
  function qe(e2) {
    const a2 = location.pathname + location.search + (e2 ? "#" + e2 : "");
    history.replaceState(null, "", a2);
  }
  function we() {
    const e2 = () => {
      (Ae(),
        window.scrollTo(0, 0),
        (function () {
          const e3 = document.getElementById("view-title");
          if (e3) {
            e3.setAttribute("tabindex", "-1");
            try {
              e3.focus({ preventScroll: true });
            } catch {}
          }
        })());
    };
    if (!ue && document.startViewTransition && "visible" === document.visibilityState)
      try {
        const a2 = document.startViewTransition(e2),
          o2 = () => {};
        return (a2.ready.catch(o2), a2.finished.catch(o2), void a2.updateCallbackDone.catch(o2));
      } catch (e3) {}
    e2();
  }
  if (!ue && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let e2 = 0,
      a2 = null;
    document.addEventListener(
      "pointermove",
      (o2) => {
        ((a2 = o2),
          e2 ||
            (e2 = requestAnimationFrame(() => {
              e2 = 0;
              const o3 =
                a2.target && a2.target.closest
                  ? a2.target.closest(
                      ".door,.novcard,.sector,.gcard,.casecard,.ld-step,.tier,.plan,.qcard,.free-list li,.sv-path,details.case,.service",
                    )
                  : null;
              if (!o3) return;
              const s2 = o3.getBoundingClientRect();
              (o3.style.setProperty("--mx", Math.round(a2.clientX - s2.left) + "px"),
                o3.style.setProperty("--my", Math.round(a2.clientY - s2.top) + "px"));
            })));
      },
      { passive: true },
    );
  }
  function Ce() {
    ((I = null), (E = "home"), qe(""), we());
  }
  function Ae() {
    (be(), he(), Z.replaceChildren());
    if ("borrador" === E)
      return (function () {
        const e2 = z,
          { band: o2 } = fe(
            [
              X("p", { class: "eyebrow", style: "margin-bottom:10px" }, Q(e2 ? a.clEye : a.draftEye)),
              X("h1", { id: "view-title" }, Q(e2 ? a.clH : a.draftH)),
            ],
            [X("p", { class: "lead" }, Q(e2 ? a.clLead : a.draftScope))],
            "desk",
            true,
          ),
          s2 = ie("narrow sp stack"),
          r = X("div", { class: e2 ? "note-box" : "draft-banner" });
        r.append(ee(e2 ? "info" : "warn"), X("p", {}, Q(e2 ? a.clNote : a.draftBanner)));
        const n3 = X("div", { class: "field" });
        n3.append(X("label", { for: "draft-sit" }, Q(a.draftSit)));
        const t2 = X("select", { id: "draft-sit" });
        (P.forEach((e3) => {
          const a2 = c.find((a3) => a3.id === e3);
          if (!a2) return;
          const o3 = X("option", { value: e3 }, Q(a2.t));
          (e3 === H && (o3.selected = true), t2.append(o3));
        }),
          n3.append(t2));
        const i2 = X("div"),
          l = () => {
            const e3 = c.find((e4) => e4.id === H);
            i2.replaceChildren(He(e3, true));
          };
        (t2.addEventListener("change", () => {
          ((H = t2.value), (V.touched = false), l());
        }),
          l(),
          s2.append(r, n3, i2),
          Z.append(o2, s2));
      })();
    if ("como" === E)
      return (function () {
        const e2 = X("div", { class: "cta-row" }),
          o2 = X("button", { class: "btn light", type: "button" });
        (o2.append(document.createTextNode(Q(a.go)), ee("right")), o2.addEventListener("click", Ce), e2.append(o2));
        const { band: s2 } = fe(
            [X("p", { class: "eyebrow", style: "margin-bottom:10px" }, Q(a.howEye)), X("h1", { id: "view-title" }, Q(a.howT))],
            [X("p", { class: "lead" }, Q(a.howLead)), e2],
            "desk",
            true,
          ),
          r = ie("narrow sp stack");
        r.append(
          la("list", Q(a.howStepsH), Ie(Q(a.howSteps), true)),
          la(
            "file",
            Q(a.howLevelsH),
            (function () {
              const e3 = X("ul", { class: "levels" });
              return (
                Q(a.howLevels).forEach(([o3, s3, r2]) => {
                  const n3 = X("li"),
                    t2 = X("div", { class: "lv-top" });
                  (t2.append(X("b", {}, o3), X("span", { class: "tag " + (r2 ? "paid" : "free") }, Q(r2 ? a.tagQuote : a.tagFree))),
                    n3.append(t2, X("p", {}, s3)),
                    e3.append(n3));
                }),
                e3
              );
            })(),
          ),
          la("x", Q(a.howNotH), Ie(Q(a.howNot))),
          la("lock", Q(a.howDataH), X("p", {}, Q(a.howData))),
          la("mail", Q(a.howContactH), K(X("p"), Q(a.howContact))),
          la("building", Q(a.howCompanyH), X("p", {}, "IHA GROUP S.A.S. · NIT 900.365.039-8 · Medellín, Colombia. " + Q(a.tradeName))),
        );
        {
          const e3 = X("p", { class: "upd" });
          (e3.append(
            X("a", { href: "#terminos" }, Q(a.footTerms)),
            document.createTextNode(" · "),
            X("a", { href: "#privacidad" }, Q(a.privacyLink)),
          ),
            r.append(e3));
        }
        Z.append(s2, r);
      })();
    if ("novedades" === E)
      return (function () {
        const e2 = X("div", { class: "cta-row" }),
          o2 = X("button", { class: "btn light", type: "button" });
        (o2.append(document.createTextNode(Q(a.novCta)), ee("right")), o2.addEventListener("click", () => Pe("anfitrion")), e2.append(o2));
        const { band: r } = fe(
            [X("p", { class: "eyebrow", style: "margin-bottom:10px" }, Q(a.novEye)), X("h1", { id: "view-title" }, Q(a.novT))],
            [X("p", { class: "lead" }, Q(a.novLead).replace("{d}", J(s))), e2],
            "aloj",
            true,
          ),
          n3 = ie("narrow sp stack");
        a.novCards.forEach((e3) => {
          const o3 = X("p", { class: "status" });
          o3.append(X("b", {}, Q(a.novStatus) + ": "), document.createTextNode(Q(e3.st)));
          const s2 = X("p", { class: "src" });
          (s2.append(ee("link"), document.createTextNode(" "), X("a", { href: e3.src[1], target: "_blank", rel: "noopener" }, e3.src[0])),
            n3.append(la("building", Q(e3.h), o3, Ie(Q(e3.items)), s2)));
        });
        const t2 = X("button", { class: "btn primary", type: "button" });
        (t2.append(document.createTextNode(Q(a.novCta)), ee("right")),
          t2.addEventListener("click", () => Pe("anfitrion")),
          n3.append(ca(), xa(), Da("vivienda"), la("checkC", Q(a.novTodoH), Ie(Q(a.novTodo)), X("p", { class: "upd" }, Q(a.novNote)), t2)),
          Z.append(r, n3));
      })();
    if ("abono" === E)
      return (function () {
        const o2 = () => {
            const e2 = document.getElementById("ab-precio");
            if (e2) {
              e2.scrollIntoView({ behavior: ue ? "auto" : "smooth", block: "start" });
              const a2 = e2.querySelector("h2");
              a2 && (a2.setAttribute("tabindex", "-1"), a2.focus({ preventScroll: true }));
            }
          },
          s2 = X("div", { class: "cta-row" }),
          r = X("button", { class: "btn light", type: "button" });
        (r.append(document.createTextNode(Q(a.abCta)), ee("right")), r.addEventListener("click", o2), s2.append(r));
        const { band: n3 } = fe(
            [X("p", { class: "eyebrow", style: "margin-bottom:10px" }, Q(a.abEye)), X("h1", { id: "view-title" }, Q(a.abT))],
            [X("p", { class: "lead" }, Q(a.abLead)), s2],
            "host",
            true,
          ),
          t2 = ie("narrow sp stack"),
          i2 = X("ul", { class: "plans" });
        a.abPlans.forEach((e2, o3) => {
          const s3 = X("li", { class: "plan" + (2 === o3 ? " custom" : "") }),
            r2 = X("p", { class: "amt" });
          (r2.append(X("b", {}, Q(e2.p))),
            o3 < 2 && r2.append(X("span", {}, Q(a.abPer))),
            s3.append(X("h3", {}, Q(e2.n)), r2, X("p", {}, Q(e2.d))),
            i2.append(s3));
        });
        const l = X("ul", { class: "guar" });
        a.abGuar &&
          Q(a.abGuar).forEach((e2) => {
            const a2 = X("li");
            (a2.append(ee("checkC"), X("span", {}, e2)), l.append(a2));
          });
        const d = la("tag", Q(a.abPriceH), i2, l, X("p", { class: "status" }, Q(a.abYear)), X("p", {}, Q(a.abTerms)));
        {
          const e2 = ka("pay", "plan1"),
            o3 = ka("pay", "plan1y");
          if (e2 || o3) {
            const s3 = X("div", { class: "of-act" });
            (o3 && s3.append(Oa(o3, "btn primary", "tag", Q(a.abPayY), "plan/pago/ano")),
              e2 && s3.append(Oa(e2, o3 ? "btn" : "btn primary", "tag", Q(a.abPayM), "plan/pago/mes")),
              d.append(s3, X("p", { class: "upd" }, Q(a.svPayNote).replace("{p}", Ea(o3 || e2)))));
          }
        }
        d.id = "ab-precio";
        const c2 = X("section", { class: "alertbox abform" }),
          u2 = X("h2", {});
        (u2.append(ee("chat"), X("span", {}, Q(a.abFormH))), c2.append(u2, X("p", {}, Q(a.abFormP))));
        const p2 = X("div", { class: "more-grid" }),
          m2 = (e2, a2, o3) => {
            const s3 = X("div", { class: "field" }),
              r2 = X("select", { id: e2 });
            return (
              Q(o3).forEach((e3) => r2.append(X("option", { value: e3 }, e3))),
              s3.append(X("label", { for: e2 }, Q(a2)), r2),
              p2.append(s3),
              r2
            );
          },
          v2 = m2("ab-city", a.alCity, a.alCities),
          h2 = m2("ab-units", a.abUnits, a.abUnitsO),
          f2 = m2("ab-rnt", a.abRnt, a.abRntO),
          g2 = m2("ab-pay", a.abPay, a.abPayO),
          b2 = X("label", { class: "consent" }),
          y2 = X("input", { type: "checkbox", id: "ab-ok" });
        b2.append(y2, textoConsentimiento(a.abConsent));
        const q2 = X("a", { class: "btn wa", target: "_blank", rel: "noopener", href: "#", "aria-disabled": "true" });
        q2.append(ee("chat"), X("span", {}, Q(a.abBtn)));
        const w2 = () =>
            [
              Q(a.abMsgH),
              Q(a.alCity) + ": " + v2.value,
              Q(a.abUnits) + ": " + h2.value,
              Q(a.abRnt) + " " + f2.value,
              Q(a.abPay) + ": " + g2.value,
              Q(a.abMsgEnd),
            ].join("\n"),
          C2 = Fa(),
          A2 = () => {
            ((q2.href = "https://wa.me/" + e + "?text=" + encodeURIComponent(w2())),
              (C2.href = Wa(Q(a.abMsgH), w2())),
              q2.setAttribute("aria-disabled", y2.checked ? "false" : "true"),
              C2.setAttribute("aria-disabled", y2.checked ? "false" : "true"));
          };
        (c2.addEventListener("input", A2),
          c2.addEventListener("change", A2),
          A2(),
          q2.addEventListener("click", (e2) => {
            if (!y2.checked) return (e2.preventDefault(), y2.focus(), void b2.classList.add("need"));
            W("plan/whatsapp/" + h2.selectedIndex + "/" + g2.selectedIndex, true);
          }),
          C2.addEventListener("click", (e2) => {
            if (!y2.checked) return (e2.preventDefault(), y2.focus(), void b2.classList.add("need"));
            W("plan/correo/" + h2.selectedIndex + "/" + g2.selectedIndex, true);
          }));
        const S2 = X("div", { class: "cta-row" });
        (S2.append(q2, C2),
          c2.append(p2, b2, S2),
          t2.append(
            la("checkC", Q(a.abIncH), Ie(Q(a.abInc))),
            d,
            la("x", Q(a.abNotH), Ie(Q(a.abNot))),
            la("scale", Q(a.abWhyH), Ie(Q(a.abWhy))),
            ...(a.abFaq
              ? [
                  (() => {
                    const e2 = X("div", { class: "ab-faq" });
                    return (
                      a.abFaq.forEach((a2) => {
                        const o3 = X("details", { class: "faq-i" });
                        (o3.append(X("summary", {}, Q(a2.q)), X("p", {}, Q(a2.a))), e2.append(o3));
                      }),
                      la("info", Q(a.abFaqH), e2)
                    );
                  })(),
                ]
              : []),
            c2,
            X("p", { class: "upd" }, Q(a.abValid)),
          ),
          Z.append(n3, t2));
      })();
    if ("express" === E)
      return (function () {
        const { band: o2 } = fe(
            [X("p", { class: "eyebrow", style: "margin-bottom:10px" }, Q(a.exEye)), X("h1", { id: "view-title" }, Q(a.exT))],
            [X("p", { class: "lead" }, Q(a.exLead))],
            "app",
            true,
          ),
          s2 = ie("narrow sp stack"),
          r = (e2, a2) => {
            (qe(a2 ? "express-" + a2 : "express"), Ae());
            const o3 = document.getElementById(e2);
            o3 &&
              (o3.setAttribute("tabindex", "-1"),
              o3.scrollIntoView({ behavior: ue ? "auto" : "smooth", block: "start" }),
              o3.focus({ preventScroll: true }));
          },
          n3 = X("section", { class: "psec exstep" }),
          t2 = X("h2", { id: "ex-h1" });
        t2.append(ee("grid"), document.createTextNode(Q(a.exStep1)));
        const i2 = X("div", { class: "opts exopts", role: "group", "aria-labelledby": "ex-h1" }),
          l = !!pa && !ha,
          d = [
            ["exGrpAloj", ["app", "hotel", "anf", "arriendo"]],
            ["exGrpOtros", ["vuelo", "movil", "compras", "eventos", "pagos"]],
          ],
          u2 = d.flatMap((e2) => e2[1]),
          p2 = l ? a.exTypes : a.exTypes.slice().sort((e2, a2) => (u2.indexOf(e2.k) + 1 || 99) - (u2.indexOf(a2.k) + 1 || 99));
        let m2 = null,
          v2 = i2;
        if (
          (p2.forEach((e2) => {
            if (l && e2.k !== pa) return;
            if (!l) {
              const o4 = Math.max(0, -1 === d.findIndex((a2) => a2[1].includes(e2.k)) ? 1 : d.findIndex((a2) => a2[1].includes(e2.k)));
              o4 !== m2 &&
                ((m2 = o4),
                (v2 = X("div", { class: "ex-col ex-col" + o4, role: "group", "aria-labelledby": "ex-g" + o4 })),
                v2.append(X("h3", { class: "ex-gh", id: "ex-g" + o4 }, Q(a[d[o4][0]]))),
                i2.append(v2));
            }
            const o3 = X("button", { class: "opt", type: "button", "aria-pressed": pa === e2.k ? "true" : "false" }),
              s3 = X("span", { class: "opt-t" });
            (s3.append(X("span", { class: "opt-l" }, Q(e2.n)), X("span", { class: "opt-s" }, Q(e2.ex))),
              o3.append(ee(e2.i, "ex-ic"), s3, ee("chevR", "opt-go")),
              o3.addEventListener("click", () => {
                if (l) return ((ha = true), void r("ex-h1", ma));
                ((ha = false),
                  (pa = e2.k),
                  (va = ""),
                  (ma = 1 === e2.sits.length ? e2.sits[0] : null),
                  ma && W("express/" + ma, true),
                  r(ma ? "ex-res-h" : "ex-h2", ma));
              }),
              v2.append(o3));
          }),
          l)
        ) {
          const e2 = X("button", { type: "button", class: "linkbtn ex-change" }, Q(a.exChange));
          (e2.addEventListener("click", () => {
            ((ha = true), r("ex-h1", ma));
          }),
            t2.append(e2));
        } else i2.classList.add("ex-all");
        (n3.append(t2, i2), s2.append(n3));
        const h2 = a.exTypes.find((e2) => e2.k === pa);
        if (h2 && h2.sits.length > 1) {
          const e2 = X("section", { class: "psec exstep" }),
            o3 = X("h2", { id: "ex-h2" });
          o3.append(ee("list"), document.createTextNode(Q(a.exStep2)));
          const n4 = X("div", { class: "opts", role: "group", "aria-labelledby": "ex-h2" });
          (h2.sits.forEach((e3) => {
            const a2 = c.find((a3) => a3.id === e3);
            if (!a2) return;
            const o4 = X("button", { class: "opt", type: "button", "aria-pressed": ma === e3 ? "true" : "false" }),
              s3 = X("span", { class: "opt-t" });
            (s3.append(X("span", { class: "opt-l" }, Q(a2.t))),
              o4.append(s3, ee("chevR", "opt-go")),
              o4.addEventListener("click", () => {
                ((ma = e3), (va = ""), W("express/" + e3, true), r("ex-res-h", e3));
              }),
              n4.append(o4));
          }),
            e2.append(o3),
            h2.note && e2.append(X("p", { class: "ex-note" }, Q(h2.note))),
            e2.append(n4),
            s2.append(e2));
        }
        const f2 = ma && c.find((e2) => e2.id === ma);
        f2
          ? s2.append(
              (function (o3, s3) {
                const r2 = X("section", { class: "psec exres", "aria-labelledby": "ex-res-h" }),
                  n4 = X("h2", { id: "ex-res-h" });
                if ((n4.append(ee("clock"), document.createTextNode(Q(o3.t))), r2.append(n4), o3.urgentMsg)) {
                  const e2 = X("p", { class: "ex-urg" });
                  (e2.append(ee("warn"), X("span", {}, "string" == typeof o3.urgentMsg ? _(o3.urgentMsg) : Q(o3.urgentMsg))), r2.append(e2));
                }
                if (ba.includes(o3.id)) {
                  const e2 = X("p", { class: "ex-safe" });
                  (e2.append(ee("phone"), X("a", { href: "tel:123" }, Q(a.exSafety))), r2.append(e2));
                }
                const t3 = (e2, a2, o4, s4) => {
                    const r3 = X("div", { class: "exblk" }),
                      n5 = X("h3");
                    return (n5.append(ee(e2), document.createTextNode(a2)), r3.append(n5, Ie(o4, s4)), r3);
                  },
                  i3 = X("div", { class: "exgrid" });
                i3.append(t3("route", Q(a.exNow), o3.r.slice(0, 3), true), t3("folder", Q(a.exKeep), o3.doc.slice(0, 4)));
                const l2 = X("div", { class: "exblk exdl" }),
                  d2 = X("h3");
                (d2.append(ee("clock"), document.createTextNode(Q(a.exDl))), l2.append(d2, Ie(o3.p)));
                const c2 = fa[o3.id],
                  u3 = Ca(),
                  p3 = X("ul", { class: "ex-out", "aria-live": "polite" });
                let m3 = "";
                const v3 = () => {
                  if ((p3.replaceChildren(), (m3 = ""), c2 && !/^\d{4}-\d{2}-\d{2}$/.test(va))) {
                    const e2 = X("li", { class: "hint" });
                    (e2.append(X("span", {}, Q(a.exDateHint))), p3.append(e2));
                  }
                  if (
                    (c2 &&
                      /^\d{4}-\d{2}-\d{2}$/.test(va) &&
                      c2.d.forEach((e2) => {
                        const o4 = e2.m
                          ? (function (e3, a2) {
                              const [o5, s5, r3] = e3.split("-").map(Number);
                              if (!o5) return null;
                              const n5 = new Date(Date.UTC(o5, s5 - 1 + a2, 1)),
                                t4 = new Date(Date.UTC(n5.getUTCFullYear(), n5.getUTCMonth() + 1, 0)).getUTCDate();
                              return new Date(Date.UTC(n5.getUTCFullYear(), n5.getUTCMonth(), Math.min(r3, t4))).toISOString().slice(0, 10);
                            })(va, e2.m)
                          : wa(va, e2.n, e2.h ? 1 : 0);
                        if (!o4) return;
                        const s4 = X("li", { class: o4 < u3 ? "past" : "" });
                        (s4.append(X("b", {}, Q(a.exRes[e2.k]).replace("{d}", o4 === u3 ? Q(a.exToday) + ", " + Aa(o4) : Aa(o4)))),
                          o4 < u3 && s4.append(X("span", {}, Q(a.exPast))),
                          p3.append(s4),
                          m3 || (m3 = Aa(o4)));
                      }),
                    ga.includes(o3.id))
                  ) {
                    const e2 = X("li");
                    (e2.append(X("b", {}, Q(a.exRes.resp).replace("{d}", Aa(wa(u3, 15, 2))))), p3.append(e2));
                  }
                  b2();
                };
                if (c2) {
                  const e2 = X("div", { class: "ex-calc" }),
                    o4 = X("label", { for: "ex-date" }, Q(a.exFrom[c2.from])),
                    s4 = X("input", { type: "date", id: "ex-date", value: va });
                  (s4.addEventListener("change", () => {
                    ((va = s4.value), v3());
                  }),
                    s4.addEventListener("input", () => {
                      ((va = s4.value), v3());
                    }),
                    e2.append(X("p", { class: "ex-calc-h" }, Q(a.exCalcH)), o4, s4),
                    l2.append(e2));
                }
                (l2.append(p3), c2 && c2.d.some((e2) => "rev" === e2.k) && l2.append(X("p", { class: "upd" }, Q(a.exRevNote))));
                ((c2 && c2.d.some((e2) => e2.h)) || ga.includes(o3.id)) && l2.append(X("p", { class: "upd" }, Q(a.exCalcNote)));
                (i3.append(l2), r2.append(i3));
                const h3 = X("div", { class: "cta-row" }),
                  f3 = X("a", { class: "btn wa", target: "_blank", rel: "noopener", href: "#" });
                f3.append(ee("chat"), X("span", {}, Q(a.exWa)));
                const g2 = Fa(),
                  b2 = () => {
                    const r3 = [Q(a.exMsgH) + " · " + (s3 ? Q(s3.n) : ""), Q(a.exMsgWhat) + ": " + Q(o3.t)];
                    (c2 && va && r3.push(Q(a.exMsgDate) + ": " + Aa(va)),
                      m3 && r3.push(Q(a.exMsgDl) + ": " + m3),
                      r3.push(Q(a.waOrigin) + ": " + B()),
                      (f3.href = "https://wa.me/" + e + "?text=" + encodeURIComponent(r3.join("\n"))),
                      (g2.href = Wa(Q(a.exMsgH) + ": " + Q(o3.t), r3.join("\n"))));
                  },
                  y2 = X("label", { class: "consent" }),
                  q2 = X("input", { type: "checkbox", id: "ex-ok" });
                y2.append(q2, textoConsentimiento(a.exConsent));
                if (
                  (f3.setAttribute("aria-disabled", "true"),
                  q2.addEventListener("change", () => {
                    (f3.setAttribute("aria-disabled", q2.checked ? "false" : "true"),
                      g2.setAttribute("aria-disabled", q2.checked ? "false" : "true"));
                  }),
                  f3.addEventListener("click", (e2) => {
                    if (!q2.checked) return (e2.preventDefault(), y2.classList.add("need"), void q2.focus());
                    W("express/whatsapp/" + o3.id, true);
                  }),
                  g2.addEventListener("click", (e2) => {
                    if (!q2.checked) return (e2.preventDefault(), y2.classList.add("need"), void q2.focus());
                    W("express/correo/" + o3.id, true);
                  }),
                  r2.append(y2),
                  h3.append(f3, g2),
                  z && P.includes(o3.id))
                ) {
                  const e2 = X("button", { type: "button", class: "btn" });
                  (e2.append(ee("file"), X("span", {}, Q(a.clGo))),
                    e2.addEventListener("click", () => {
                      ((H = o3.id), (V.touched = false), Ve());
                    }),
                    h3.append(e2));
                }
                const w2 = X("a", { class: "btn", href: "#caso-" + o3.id });
                (w2.append(ee("book"), X("span", {}, Q(a.exFull))), h3.append(w2), r2.append(h3, X("p", { class: "upd" }, Q(a.exWaNote))));
                const C2 = a.exLawMap[o3.id],
                  A2 = (s3 && s3.law) || {},
                  S2 = (e2) => [...new Set([...((C2 && C2[e2]) || []), ...(A2[e2] || [])])],
                  x2 = C2 ? { c: S2("c"), pol: S2("pol").length ? S2("pol") : null, p: S2("p") } : null;
                if (x2) {
                  const e2 = X("details", { class: "exlaw" }),
                    s4 = X("summary");
                  (s4.append(ee("scale"), X("span", {}, Q(a.exLawH)), ee("chevR", "exlaw-go")), e2.append(s4));
                  const n5 = (e3, a2, o4, s5) => {
                    const r3 = X("section", { class: "exlaw-g " + (s5 || "") }),
                      n6 = X("h3");
                    n6.append(ee(e3), document.createTextNode(a2));
                    const t4 = X("ul");
                    return (
                      o4.forEach((e4) => {
                        const a3 = X("li"),
                          o5 = "cons" !== s5 ? e4.indexOf(": ") : -1;
                        (o5 > 0 && o5 < 110
                          ? a3.append(X("b", {}, e4.slice(0, o5 + 1)), document.createTextNode(e4.slice(o5 + 1)))
                          : (a3.textContent = e4),
                          t4.append(a3));
                      }),
                      r3.append(n6, t4),
                      r3
                    );
                  };
                  (e2.append(
                    n5("shield", Q(["anfitriones", "plataformas", "arriendo"].includes(o3.sector) ? a.exLawRO : a.exLawCons), o3.d.map(_), "cons"),
                    n5(
                      "file",
                      Q(a.exLawC),
                      x2.c.map((e3) => Q(a.exLaw[e3])),
                    ),
                    ...(x2.pol
                      ? [
                          n5(
                            "home",
                            Q(a.exLawPol),
                            x2.pol.map((e3) => Q(a.exLaw[e3])),
                          ),
                        ]
                      : []),
                    n5(
                      "warn",
                      Q(a.exLawP),
                      x2.p.map((e3) => Q(a.exLaw[e3])),
                      "pen",
                    ),
                    X("p", { class: "upd" }, Q(a.exLawNote)),
                  ),
                    e2.addEventListener("toggle", () => {
                      e2.open && W("express/ley/" + o3.id, true);
                    }),
                    r2.append(e2));
                }
                return (r2.append(Da(La(o3.id, s3 && s3.k))), v3(), r2);
              })(f2, h2),
            )
          : h2 || s2.append(X("p", { class: "upd" }, Q(a.exPick)));
        Z.append(o2, s2);
      })();
    if ("terminos" === E || "privacidad" === E)
      return (function (e2) {
        const o2 = "terminos" === e2 ? a.termsT : a.privT,
          r = Q("terminos" === e2 ? a.terms : a.priv),
          { band: n3 } = fe(
            [X("p", { class: "eyebrow", style: "margin-bottom:10px" }, "IHA GROUP S.A.S."), X("h1", { id: "view-title" }, Q(o2))],
            [X("p", { class: "upd" }, Q(a.lastUpd).replace("{d}", J((a.sb && ("terminos" === e2 ? a.sb.terminos : a.sb.politica)) || s)))],
            "desk",
            true,
          ),
          t2 = ie("narrow sp stack");
        0;
        const i2 = X("section", { class: "psec legal-sec" });
        (r.forEach(([e3, a2]) => i2.append(X("h2", {}, e3), K(X("p"), a2))), t2.append(i2), Z.append(n3, t2));
      })(E);
    if ("intake" === E)
      return (function () {
        const { band: o2 } = fe(
            [X("p", { class: "eyebrow", style: "margin-bottom:10px" }, Q(a.inEye)), X("h1", { id: "view-title" }, Q(a.inT))],
            [X("p", { class: "lead" }, Q(a.inLead))],
            "desk",
            true,
          ),
          s2 = ie("narrow sp stack"),
          r = X("section", { class: "alertbox abform svform inform", id: "in-form" }),
          n3 = X("div", { class: "more-grid" }),
          t2 = (e2, a2, o3, s3) => {
            const r2 = X("div", { class: "field" + (s3 ? " full" : "") });
            return (r2.append(X("label", { for: e2 }, Q(a2)), o3), n3.append(r2), o3);
          },
          i2 = X("select", { id: "in-sv" });
        (i2.append(X("option", { value: "" }, Q(a.inSvUnknown))),
          a.offers.filter((e2) => !e2.plan).forEach((e2) => i2.append(X("option", { value: e2.id }, Q(e2.n) + " · " + Ia(e2)))),
          Ha && a.offerById(Ha) && !a.offerById(Ha).plan && (i2.value = Ha));
        t2("in-sv", a.inSv, i2, true);
        const l = t2("in-who", a.inWho, X("input", { id: "in-who", type: "text", maxlength: "120", autocomplete: "off" })),
          d = t2("in-when", a.inWhen, X("input", { id: "in-when", type: "date", max: new Date().toISOString().slice(0, 10) })),
          c2 = t2("in-amt", a.inAmount, X("input", { id: "in-amt", type: "text", inputmode: "numeric", maxlength: "20", autocomplete: "off" })),
          u2 = X("select", { id: "in-want" });
        (Q(a.inWantO).forEach((e2) => u2.append(X("option", { value: e2 }, e2))), t2("in-want", a.inWant, u2));
        const p2 = X("div", { class: "field full" }),
          m2 = X("textarea", { id: "in-what", rows: "6", maxlength: "1200" });
        (p2.append(X("label", { for: "in-what" }, Q(a.inWhat)), X("p", { class: "hint", id: "in-what-h" }, Q(a.inWhatHint)), m2),
          m2.setAttribute("aria-describedby", "in-what-h"),
          n3.append(p2));
        const v2 = X("label", { class: "consent" }),
          h2 = X("input", { type: "checkbox", id: "in-ok" });
        v2.append(h2, textoConsentimiento(a.svConsent));
        const f2 = X("a", { class: "btn wa", target: "_blank", rel: "noopener", href: "#", "aria-disabled": "true" });
        f2.append(ee("chat"), X("span", {}, Q(a.svBtn)));
        const g2 = Fa(),
          b2 = { tr: "", sum: "" };
        let y2 = null,
          q2 = 0;
        const w2 = X("p", { class: "hint ai-note", id: "in-ai", "aria-live": "polite" });
        ((w2.hidden = true), p2.append(w2));
        const C2 = async () => {
          const e2 = m2.value.trim(),
            o3 = ++q2;
          if (((b2.tr = ""), (b2.sum = ""), e2.length >= 40))
            try {
              let a2 = L;
              if ("LanguageDetector" in self)
                try {
                  if ("unavailable" !== (await LanguageDetector.availability())) {
                    const o4 = await LanguageDetector.create(),
                      s4 = await o4.detect(e2);
                    s4 && s4[0] && s4[0].confidence > 0.6 && /^[a-z]{2}$/.test(s4[0].detectedLanguage) && (a2 = s4[0].detectedLanguage);
                  }
                } catch {}
              let s3 = "es" === a2 ? e2 : "";
              if ("es" !== a2 && "Translator" in self)
                try {
                  if ("unavailable" !== (await Translator.availability({ sourceLanguage: a2, targetLanguage: "es" }))) {
                    const r2 = await Translator.create({ sourceLanguage: a2, targetLanguage: "es" }),
                      n4 = await r2.translate(e2);
                    if (o3 !== q2) return;
                    n4 && n4.trim() && n4.trim() !== e2 && ((b2.tr = n4.trim().slice(0, 1500)), (s3 = b2.tr));
                  }
                } catch {}
              if (s3 && s3.length >= 400 && "Summarizer" in self)
                try {
                  if ("unavailable" !== (await Summarizer.availability())) {
                    const e3 = await Summarizer.create({
                        type: "key-points",
                        format: "plain-text",
                        length: "short",
                        expectedInputLanguages: ["es"],
                        outputLanguage: "es",
                      }),
                      a3 = await e3.summarize(s3);
                    if (o3 !== q2) return;
                    a3 && a3.trim() && (b2.sum = a3.trim().slice(0, 600));
                  }
                } catch {}
            } catch {}
          o3 === q2 && ((w2.hidden = !(b2.tr || b2.sum)), (w2.textContent = Q(a.inAiNote)), x2());
        };
        (m2.addEventListener("input", () => {
          (clearTimeout(y2), (y2 = setTimeout(C2, 900)));
        }),
          m2.setAttribute("aria-describedby", "in-what-h in-ai"));
        const A2 = () => {
            const e2 = [Q(a.inMsgH)];
            return (
              b2.sum && e2.push("", a.inAiSum, b2.sum, ""),
              e2.push(
                Q(a.inSv) + ": " + (i2.value ? Q(a.offerById(i2.value).n) : Q(a.inSvUnknown)),
                Q(a.inWho) + ": " + l.value.trim(),
                Q(a.inWhen) + ": " + d.value,
                Q(a.inAmount) + ": " + c2.value.trim(),
                Q(a.inWant) + ": " + u2.value,
                Q(a.inWhat) + ":",
                m2.value.trim(),
              ),
              b2.tr && e2.push("", a.inAiTr, b2.tr),
              e2.push(Q(a.waOrigin) + ": " + B()),
              e2.join("\n")
            );
          },
          S2 = () => h2.checked && m2.value.trim().length >= 10,
          x2 = () => {
            const o3 = A2();
            ((f2.href = "https://wa.me/" + e + "?text=" + encodeURIComponent(o3)),
              (g2.href = Wa(Q(a.inT) + (l.value.trim() ? ": " + l.value.trim() : ""), o3)),
              [f2, g2].forEach((e2) => e2.setAttribute("aria-disabled", S2() ? "false" : "true")));
          },
          z2 = (e2, a2) => {
            if (!S2()) return (e2.preventDefault(), void (m2.value.trim().length < 10 ? m2.focus() : (h2.focus(), v2.classList.add("need"))));
            W("caso/" + a2 + "/" + (i2.value || "nose"), true);
          };
        (f2.addEventListener("click", (e2) => z2(e2, "whatsapp")),
          g2.addEventListener("click", (e2) => z2(e2, "correo")),
          r.addEventListener("input", x2),
          r.addEventListener("change", x2));
        const P2 = X("div", { class: "cta-row" });
        (P2.append(f2, g2), r.append(n3, v2, P2), x2(), s2.append(r), Z.append(o2, s2));
      })();
    if ("semaforo" === E)
      return (function () {
        const o2 = a.sema,
          { band: s2 } = fe(
            [X("p", { class: "eyebrow", style: "margin-bottom:10px" }, Q(o2.eye)), X("h1", { id: "view-title" }, Q(o2.t))],
            [X("p", { class: "lead" }, Q(o2.lead)), X("p", { class: "rnt-cd" }, Ua())],
            "host",
            true,
          ),
          r = ie("narrow sp stack"),
          n3 = {},
          t2 = X("section", { class: "alertbox sema-q" }),
          i2 = X("div", { class: "sema-out", "aria-live": "polite" });
        o2.qs.forEach((e2, a2) => {
          const o3 = X("fieldset", { class: "sema-f" });
          (o3.append(X("legend", {}, a2 + 1 + ". " + Q(e2.q))), e2.h && o3.append(X("p", { class: "hint" }, Q(e2.h))));
          const s3 = X("div", { class: "sema-opts" });
          (e2.o.forEach(([a3, o4]) => {
            const r2 = "sm-" + e2.k + "-" + a3,
              t3 = X("label", { class: "sema-o", for: r2 }),
              i3 = X("input", { type: "radio", name: "sm-" + e2.k, id: r2, value: a3 });
            (i3.addEventListener("change", () => {
              ((n3[e2.k] = a3), l());
            }),
              t3.append(i3, X("span", {}, Q(o4))),
              s3.append(t3));
          }),
            o3.append(s3),
            t2.append(o3));
        });
        const l = () => {
            if ((i2.replaceChildren(), o2.qs.some((e3) => !n3[e3.k]))) return void i2.append(X("p", { class: "hint" }, Q(o2.wait)));
            const e2 = o2.qs.filter((e3) => "no" === n3[e3.k]),
              s3 = o2.qs.filter((e3) => "ns" === n3[e3.k]),
              r2 = e2.some((e3) => e3.hard) ? "red" : e2.some((e3) => !e3.soft) || s3.some((e3) => !e3.soft) ? "amber" : "green",
              t3 = o2.res[r2],
              l2 = X("div", { class: "sema-r sema-" + r2 }),
              d2 = X("h2", {}),
              c3 = X("span", { class: "sema-tl", "aria-hidden": "true" });
            (["red", "amber", "green"].forEach((e3) => c3.append(X("span", { class: "tl-l tl-" + e3 + (e3 === r2 ? " on" : "") }))),
              d2.append(c3, X("span", {}, Q(t3.h))),
              l2.append(d2, X("p", {}, Q(t3.p))));
            const u3 = [...e2, ...s3];
            if (u3.length) {
              const e3 = X("ul", { class: "sema-miss" });
              (u3.forEach((a2) => {
                const s4 = X("li"),
                  r3 = X("a", { href: "#caso-" + a2.sit });
                (r3.append(X("span", {}, Q(a2.fix) + ("ns" === n3[a2.k] ? " " + Q(o2.toCheck) : "")), ee("right")), s4.append(r3), e3.append(s4));
              }),
                l2.append(X("p", { class: "sema-mh" }, Q(o2.missH)), e3));
            }
            const p3 = a.offerById(t3.of);
            if (p3) {
              const e3 = X("a", { class: "btn primary", href: "#servicios-" + p3.id });
              (e3.append(X("span", {}, Q(t3.cta).replace("{p}", Ia(p3) + (p3.per ? " " + Q(p3.per) : ""))), ee("right")), l2.append(e3));
            }
            (l2.append(X("p", { class: "upd" }, Q(o2.disc))), i2.append(l2), W("semaforo/" + r2, true));
          },
          d = X("section", { class: "psec sema-kit" }),
          c2 = X("h2");
        (c2.append(ee("file"), document.createTextNode(Q(o2.kitH))), d.append(c2, X("p", {}, Q(o2.kitP))));
        const u2 = new Set(),
          p2 = o2.ints || [],
          m2 = () =>
            Q(o2.kitMsg) +
            (u2.size
              ? "\n" +
                Q(o2.intMsg) +
                " " +
                p2
                  .filter((e2) => u2.has(e2.k))
                  .map((e2) => Q(e2.n))
                  .join("; ")
              : "") +
            "\n" +
            Q(a.waOrigin) +
            ": " +
            B(),
          v2 = X("a", { class: "btn wa", target: "_blank", rel: "noopener", href: "https://wa.me/" + e + "?text=" + encodeURIComponent(m2()) });
        v2.append(ee("chat"), X("span", {}, Q(o2.kitWa)));
        const h2 = Fa();
        if (((h2.href = Wa(Q(o2.kitH), m2())), h2.setAttribute("aria-disabled", "false"), p2.length)) {
          const a2 = X("fieldset", { class: "sema-int" });
          (a2.append(X("legend", {}, Q(o2.intH))),
            p2.forEach((s3) => {
              const r2 = "sm-int-" + s3.k,
                n4 = X("label", { class: "sema-o", for: r2 }),
                t3 = X("input", { type: "checkbox", id: r2, value: s3.k });
              (t3.addEventListener("change", () => {
                (t3.checked ? (u2.add(s3.k), W("semaforo/interes/" + s3.k, true)) : u2.delete(s3.k),
                  (v2.href = "https://wa.me/" + e + "?text=" + encodeURIComponent(m2())),
                  (h2.href = Wa(Q(o2.kitH), m2())));
              }),
                n4.append(t3, X("span", {}, Q(s3.n))),
                a2.append(n4));
            }),
            d.append(a2));
        }
        if (o2.kitPriv) {
          const e2 = X("p", { class: "upd" });
          (e2.append(document.createTextNode(Q(o2.kitPriv) + " "), X("a", { href: "#privacidad" }, Q(a.privacyLink)), document.createTextNode(".")),
            d.append(e2));
        }
        (v2.addEventListener("click", () => W("semaforo/kit/whatsapp", true)), h2.addEventListener("click", () => W("semaforo/kit/correo", true)));
        const f2 = X("div", { class: "cta-row" });
        (f2.append(v2, h2), d.append(f2), l(), r.append(t2, i2, d), Z.append(s2, r));
      })();
    if ("simulador" === E) return simulador();
    if (!I) return portada();
    const n2 = ge();
    if (j >= n2.length)
      return (function () {
        const s2 = v[I],
          r = s2.result(N),
          n3 =
            r.sit ||
            (function (e2, a2) {
              const o2 = (e3) => c.find((a3) => a3.id === e3);
              return "anfitrion" === e2
                ? o2("inversionista" === a2.perfil ? "h-comprar" : "problema" === a2.necesidad && "no" === a2.ph ? "h-ph" : "h-lista")
                : "plataforma" === e2
                  ? o2(
                      { cuenta: "p-cuenta", pagos: "p-pagos", anuncio: "p-anuncio" }[a2.problema] ||
                        ("usuario" === a2.rol && "reembolso" === a2.problema ? "a-cobros" : "p-cuenta"),
                    )
                  : null;
            })(I, N);
        if ((W("ficha/" + I + (r.sit ? "/" + r.sit.id : ""), true), !k)) {
          const e2 = new Date();
          k =
            "IHA-" +
            String(e2.getFullYear()).slice(2) +
            String(e2.getMonth() + 1).padStart(2, "0") +
            String(e2.getDate()).padStart(2, "0") +
            "-" +
            Math.floor(1e3 + 9e3 * Math.random());
        }
        const t2 = ie("narrow");
        t2.append(
          Te(() => {
            ((j = ge().length - 1), we());
          }),
        );
        const i2 = X("article", { class: "sheet" }),
          l = X("header", { class: "sheet-head" }),
          d = X("div", { class: "band-art", "aria-hidden": "true" });
        d.append(pe(ve(r.sit)));
        const u2 = X("div");
        (u2.append(X("p", { class: "eyebrow" }, Q(a.sheet)), X("h1", { id: "view-title", class: "sh-title" }, r.sit ? Q(r.sit.t) : Q(s2.topic))),
          r.sit && u2.append(X("p", { class: "sh-meta" }, Q(s2.topic) + " · " + oe(r.sit.sector))));
        const p2 = X("p", { class: "folio" });
        (p2.append(document.createTextNode(Q(a.folio) + " " + k), X("br"), document.createTextNode(new Date().toLocaleDateString(R[L] || "es-CO"))),
          l.append(u2, d, p2, ""));
        const m2 = X("div", { class: "sheet-body" }),
          g2 = X("div", { class: "verdict" }),
          b2 = X("div", { class: "vbox " + r.color });
        b2.append(ee(S[r.color]), X("b", {}, Q(h[r.color])));
        const y2 = X("div", { class: "scale " + r.color, "aria-hidden": "true" });
        y2.append(X("i"), X("i"), X("i"));
        const q2 = X("div", { class: "scale-l", "aria-hidden": "true" });
        (q2.append(X("span", {}, Q(a.sGreen)), X("span", {}, Q(a.sOrange)), X("span", {}, Q(a.sRed))), g2.append(b2, y2, q2), m2.append(g2));
        const w2 = X("section", { class: "sec" });
        w2.append(Le("list", Q(a.now)));
        const C2 = Ie(r.now.map(Q));
        ((C2.className = "steps"),
          w2.append(C2),
          m2.append(w2),
          z && "consumidor" === I && r.sit && "no" === N.reclamo && P.includes(r.sit.id) && m2.append(He(r.sit, false)));
        const x2 = X("section", { class: "sec" });
        x2.append(Le("search", Q(a.check)));
        const T2 = X("div", { class: "issues" }),
          E2 = { red: ["alert", "srRed"], orange: ["warn", "srOrange"], green: ["checkC", "srGreen"] };
        if (
          (r.issues.forEach(([e2, o2]) => {
            const s3 = X("div", { class: "issue " + e2 }),
              r2 = X("span");
            (r2.append(X("span", { class: "sr" }, Q(a[E2[e2][1]])), document.createTextNode(Q(o2))), s3.append(ee(E2[e2][0]), r2), T2.append(s3));
          }),
          x2.append(T2),
          m2.append(x2),
          n3)
        ) {
          const e2 = X("section", { class: "sec" });
          (e2.append(Le("scale", Q(a.detailH))), "es" !== L && e2.append(X("p", { class: "note" }, Q(a.trNote))), e2.append($()));
          const o2 = X("div", { class: "acc" });
          if (
            (o2.append(
              Ne("clock", Q(a.deadlines), Ie(n3.p), true),
              Ne("scale", Q(a.rights), Ie(n3.d)),
              Ne("pin", Q(a.where), Ie(n3.r, true)),
              Ne(
                "folder",
                Q(a.docs),
                (() => {
                  const e3 = document.createDocumentFragment();
                  return (e3.append(Ie(n3.doc), Ka()), e3);
                })(),
              ),
              Ne("link", Q(a.sources), je(n3.src)),
            ),
            e2.append(o2),
            !r.sit)
          ) {
            const o3 = X("a", { class: "prf-link", href: "#caso-" + n3.id });
            (o3.append(ee("file"), X("span", {}, Q(a.fullSheet) + ": " + Q(n3.t)), ee("right")), e2.append(o3));
          }
          m2.append(e2);
        }
        if (r.route) {
          const e2 = X("section", { class: "sec" });
          (e2.append(Le("route", Q(a.route)), X("p", {}, Q(r.route))), m2.append(e2));
        }
        "anfitrion" === I && (m2.append(ca()), r.svc.plan || m2.append(xa()));
        const M2 = X("section", { class: "service" }),
          O2 = X("p", { class: "price" });
        if (
          (O2.append(ee("tag"), document.createTextNode(Q(r.svc.plan ? a.abPriceH : a.from) + ": " + Q(r.svc.p))),
          M2.append(X("p", { class: "eyebrow" }, Q(a.rec)), X("h3", {}, Q(r.svc.n)), X("p", {}, Q(r.svc.d)), O2),
          r.svc.plan)
        ) {
          const e2 = X("a", { class: "prf-link", href: "#anfitrion-en-regla" });
          (e2.append(ee("file"), X("span", {}, Q(a.abSee)), ee("right")), M2.append(e2));
        } else if (r.svc.of) {
          const e2 = X("a", { class: "prf-link", href: "string" == typeof r.svc.of ? "#servicios-" + r.svc.of : "#servicios" });
          (e2.append(ee("file"), X("span", {}, "string" == typeof r.svc.of ? Q({ es: "Consultar el alcance y solicitarlo" }) : Q(a.svSee)), ee("right")),
            M2.append(e2));
        }
        m2.append(M2);
        const D2 = X("details", { class: "answers" }),
          H2 = X("summary"),
          V2 = ge().filter((e2) => Re(e2));
        H2.append(document.createTextNode(Q(a.yourAns) + " (" + V2.length + ")"), ee("chevD", "chev"));
        const U2 = X("dl");
        (V2.forEach((e2) => U2.append(X("dt", {}, Q(e2.q)), X("dd", {}, Re(e2)))), D2.append(H2, U2), m2.append(D2));
        const G2 = (function (e2) {
          const o2 = v[I],
            s3 = [Q(a.waHello), "", Q(a.folio) + " " + k, Q(a.waOrigin) + ": " + B(), Q(a.waProfile) + ": " + Q(o2.topic)];
          for (const e3 of ge()) {
            const a2 = Re(e3);
            a2 && s3.push("• " + Q(e3.q) + " " + a2);
          }
          return (s3.push(Q(a.waRes) + ": " + Q(h[e2.color]), Q(a.waSvc) + ": " + Q(e2.svc.n)), s3.join("\n"));
        })(r);
        // Última línea del mensaje: las mismas respuestas en clave, para que el portal de IHA las lea en español sea cual sea la
        // lengua del visitante (cuestionarios-v1.json). Solo lleva las opciones elegidas de la lista, nunca texto libre ni datos personales.
        const respuestas = ge().filter((e2) => null != N[e2.id]),
          clave = "\n\n" + ["IHA-FICHA-V1", L, I, r.color, respuestas.map((e2) => e2.id + "=" + N[e2.id]).join(",")].join("|");
        let Y2 = G2 + clave;
        const _2 = X("p", { class: "sr", "aria-live": "polite" }),
          ae2 = X("div", { class: "copybox", hidden: "" }),
          se = X("pre", {}, Y2);
        ae2.append(X("p", { class: "fine", style: "font-size:13px" }, Q(a.copyFail)), se);
        const re = X("div", { class: "cta-bar" }),
          ne = ie("narrow cta-in"),
          te = X("button", { type: "button", class: "btn icon", "aria-label": Q(a.copy) }),
          le2 = (e2) => {
            (te.replaceChildren(), te.append(ee(e2 ? "check" : "copy")));
          };
        (le2(false),
          te.addEventListener("click", async () => {
            try {
              (await navigator.clipboard.writeText(Y2), le2(true), (_2.textContent = Q(a.copied)), setTimeout(() => le2(false), 2400));
            } catch {
              ae2.hidden = false;
              const e2 = document.createRange();
              e2.selectNodeContents(se);
              const a2 = getSelection();
              (a2.removeAllRanges(), a2.addRange(e2), ae2.scrollIntoView({ block: "center" }));
            }
          }));
        const de2 = X("section", { class: "send", id: "send" });
        de2.append(Le("mail", Q(a.sendH)), X("p", {}, Q(a.sendP)));
        const ce = X("label", { class: "consent" }),
          me2 = X("input", { type: "checkbox", id: "consent" }),
          he2 = K(X("span"), Q(a.consentTxt));
        he2.append(" ", X("a", { href: "#privacidad" }, Q(a.privacyLink)));
        ce.append(me2, he2);
        const fe2 = X("div", { class: "send-btns" }),
          be2 = [],
          ye = [],
          qe2 = X("fieldset", { class: "more" });
        qe2.append(X("legend", {}, Q(a.moreH)), X("p", { class: "more-p" }, Q(a.moreP)));
        const Ce2 = X("div", { class: "more-grid" }),
          Ae2 = {},
          Se = (e2, a2, o2, s3, r2) => {
            const n4 = "more-" + e2,
              t3 = X("div", { class: "field" + (s3 ? " full" : "") }),
              i3 =
                "textarea" === o2
                  ? X("textarea", Object.assign({ id: n4, rows: "3", maxlength: "600" }, r2 || {}))
                  : X("input", Object.assign({ id: n4, type: o2, maxlength: "80" }, r2 || {}));
            return (t3.append(X("label", { for: n4 }, a2), i3), (Ae2[e2] = i3), Ce2.append(t3), i3);
          },
          xe = A[I] || A.consumidor,
          ze = {};
        xe.f.forEach(([e2, o2, s3]) => {
          ((ze[e2] = Q(a[o2])),
            Se(
              e2,
              ze[e2],
              s3,
              "textarea" === s3,
              "date" === s3 ? { max: new Date().toISOString().slice(0, 10) } : { autocomplete: "name" === e2 ? "name" : "off" },
            ));
        });
        const Pe2 = X("fieldset", { class: "field full ev" });
        Pe2.append(X("legend", {}, Q(a[xe.evh])));
        const ke2 = [];
        (Q(a[xe.ev]).forEach((e2, a2) => {
          const o2 = X("label", { class: "evopt" }),
            s3 = X("input", { type: "checkbox", id: "more-ev" + a2 });
          (o2.append(s3, X("span", {}, e2)), ke2.push([s3, e2]), Pe2.append(o2));
        }),
          Ce2.append(Pe2),
          qe2.append(Ce2, X("p", { class: "more-warn" }, Q(a.moreWarn))));
        const Ee2 = () => {
          const e2 = (e3) => Ae2[e3].value.trim().replace(/\s+/g, " "),
            o2 = [];
          xe.f.forEach(([a2, , s4]) => {
            const r2 = "date" === s4 ? (Ae2[a2].value ? J(Ae2[a2].value) : "") : e2(a2);
            r2 && o2.push(ze[a2] + ": " + r2);
          });
          const s3 = ke2.filter(([e3]) => e3.checked).map(([, e3]) => e3);
          (s3.length && o2.push(Q(a[xe.evh]) + ": " + s3.join(", ")),
            (Y2 = (o2.length ? G2 + "\n\n" + Q(a.moreMsg) + "\n" + o2.map((e3) => "• " + e3).join("\n") : G2) + clave),
            (se.textContent = Y2),
            ye.forEach((e3) => e3()));
        };
        if ((qe2.addEventListener("input", Ee2), qe2.addEventListener("change", Ee2), e)) {
          const o2 = X("a", { class: "btn wa", target: "_blank", rel: "noopener", href: "#" });
          (ye.push(() => {
            o2.href = "https://wa.me/" + e + "?text=" + encodeURIComponent(Y2);
          }),
            o2.append(ee("chat"), X("span", {}, Q(a.sendWa))),
            fe2.append(o2),
            be2.push(o2));
        }
        const Me = X("a", { class: "btn ", href: "#" });
        (ye.push(() => {
          Me.href = "mailto:" + o + "?subject=" + encodeURIComponent(Q(a.mailSubj) + " " + k) + "&body=" + encodeURIComponent(Y2);
        }),
          Me.append(ee("mail"), X("span", {}, Q(a.sendMail))),
          fe2.append(Me),
          be2.push(Me));
        const Oe = X("p", { class: "hint", id: "send-hint", "aria-live": "polite" }, Q(a.consentNeed)),
          De2 = () => {
            (be2.forEach((e2) => e2.setAttribute("aria-disabled", me2.checked ? "false" : "true")), (Oe.hidden = me2.checked));
          };
        (be2.forEach((e2) =>
          e2.addEventListener("click", (a2) => {
            if (!me2.checked) return (a2.preventDefault(), (Oe.hidden = false), void me2.focus());
            W("envio/" + (e2.classList.contains("wa") ? "whatsapp" : "correo") + "/" + I + (F.code ? "/" + F.code : ""), true);
          }),
        ),
          me2.addEventListener("change", De2),
          De2(),
          Ee2(),
          de2.append(qe2, ce, fe2, Oe));
        const Ve2 = X("button", { type: "button", class: "btn primary" });
        (Ve2.append(ee(e ? "chat" : "mail"), X("span", {}, Q(a.ctaSend))),
          Ve2.addEventListener("click", () => {
            (de2.scrollIntoView({ behavior: ue ? "auto" : "smooth", block: "start" }),
              setTimeout(
                () => {
                  try {
                    me2.focus({ preventScroll: true });
                  } catch {}
                },
                ue ? 0 : 450,
              ));
          }),
          ne.append(Ve2, te),
          re.append(ne),
          m2.append(de2));
        const Ue2 = X("div", { class: "notice" }),
          Fe2 = X("div");
        (Fe2.append(X("p", {}, Q(a.validated)), X("p", {}, Q(a.noPromise)), X("p", {}, Q(a.privacy))),
          Ue2.append(ee("info"), Fe2),
          m2.append(ae2, _2, Ue2),
          i2.append(l, m2),
          t2.append(i2),
          Z.append(t2, re));
      })();
    !(function (e2, o2) {
      const s2 = e2[o2],
        r = v[I],
        n3 = ie("narrow");
      n3.append(
        Te(() => {
          0 === o2 ? Ce() : ((j = o2 - 1), we());
        }),
      );
      const t2 = X("section", { class: "qcard" }),
        i2 = X("div", { class: "qhead" }),
        l = X("div", { class: "qhead-t" }),
        d = X("div", { class: "qtop" }),
        u2 = X("span", { class: "topic" });
      (u2.append(ee(y[I]), document.createTextNode(Q(r.topic) + ("consumidor" === I && N.sector && oe(N.sector) ? " · " + oe(N.sector) : ""))),
        d.append(
          u2,
          X(
            "span",
            { class: "stepn" },
            Q(a.stepOf)
              .replace("{n}", o2 + 1)
              .replace("{m}", e2.length),
          ),
        ));
      const p2 = X("div", {
        class: "progress",
        role: "progressbar",
        "aria-valuemin": "1",
        "aria-valuemax": String(e2.length),
        "aria-valuenow": String(o2 + 1),
        "aria-label": Q(a.stepOf)
          .replace("{n}", o2 + 1)
          .replace("{m}", e2.length),
      });
      (e2.forEach((e3, a2) => p2.append(X("i", { class: a2 < o2 ? "done" : a2 === o2 ? "cur" : "" }))), l.append(d, p2));
      i2.append(l);
      const h2 = X("div", { class: "qbody" });
      if ("consumidor" === I && N.situacion && "situacion" !== s2.id) {
        const e3 = c.find((e4) => e4.id === N.situacion);
        if (e3) {
          const o3 = X("p", { class: "casechip" });
          (o3.append(ee(q[e3.sector].i, q[e3.sector].c), X("span", {}, Q(a.yourCase) + ": " + Q(e3.t))), h2.append(o3));
        }
      }
      (h2.append(X("h2", { id: "view-title" }, Q(s2.q))), s2.hint && h2.append(X("p", { class: "hint" }, Q(s2.hint))));
      const f2 = ae(s2),
        g2 = f2.length <= 3 && f2.every((e3) => !e3.s && Q(e3.l).length <= 18),
        b2 = X("div", { class: "opts" + (g2 ? " row" : ""), role: "group", "aria-labelledby": "view-title" });
      g2 && (b2.style.gridTemplateColumns = "repeat(" + f2.length + ",minmax(0,1fr))");
      let w2 = false;
      const C2 = ue;
      f2.forEach((e3) => {
        const a2 = X("button", { class: "opt", type: "button", "aria-pressed": N[s2.id] === e3.v ? "true" : "false" }),
          r2 = X("span", { class: "opt-t" });
        (r2.append(X("span", { class: "opt-l" }, Q(e3.l))),
          e3.s && r2.append(X("span", { class: "opt-s" }, Q(e3.s))),
          a2.append(r2),
          g2 || a2.append(ee("chevR", "opt-go")),
          a2.addEventListener("click", () => {
            if (!w2) {
              if (((w2 = true), e3.ir)) return void (location.hash = e3.ir);
              N[s2.id] = e3.v;
              for (const e4 of v[I].qs)
                (e4.when && !e4.when(N) && delete N[e4.id],
                  "function" != typeof e4.opts || void 0 === N[e4.id] || e4.opts(N).some((a3) => a3.v === N[e4.id]) || delete N[e4.id]);
              (b2.querySelectorAll(".opt").forEach((e4) => e4.setAttribute("aria-pressed", e4 === a2 ? "true" : "false")),
                (j = o2 + 1),
                setTimeout(we, C2 ? 0 : 170));
            }
          }),
          b2.append(a2));
      });
      const A2 = X("p", { class: "qfoot" });
      (A2.append(ee("lock"), document.createTextNode(Q(a.priv1))), h2.append(b2, A2), t2.append(i2, h2), n3.append(t2), Z.append(n3));
    })(n2, j);
  }
  function Pe(e2, a2) {
    ((I = e2), (E = "flow"), (N = Object.assign({}, a2 || {})), (k = ""), (V.touched = false), (j = 0));
    const o2 = ge();
    for (; j < o2.length && void 0 !== N[o2[j].id]; ) j++;
    (qe(a2 && a2.sector && !a2.situacion ? a2.sector : e2), we());
  }
  function Te(e2) {
    const o2 = X("div", { class: "toprow" }),
      s2 = X("button", { class: "link", type: "button" });
    (s2.append(ee("left"), document.createTextNode(Q(a.back))), s2.addEventListener("click", e2));
    const r = X("button", { class: "link", type: "button" });
    return (r.append(ee("refresh"), document.createTextNode(Q(a.restart))), r.addEventListener("click", Ce), o2.append(s2, r), o2);
  }
  function Re(e2) {
    const a2 = ae(e2).find((a3) => a3.v === N[e2.id]);
    return a2 ? Q(a2.l) : "";
  }
  function Le(e2, a2) {
    const o2 = X("div", { class: "sh" });
    return (o2.append(ee(e2), X("h3", {}, a2)), o2);
  }
  function Ie(e2, a2) {
    const o2 = X(a2 ? "ol" : "ul");
    return (e2.forEach((e3) => o2.append(X("li", {}, _(e3)))), o2);
  }
  function je(e2) {
    const a2 = X("ul", { class: "src" });
    return (
      e2.forEach((e3) => {
        const o2 = t[e3];
        if (!o2) return;
        const s2 = X("li");
        (s2.append(X("a", { href: o2[1], target: "_blank", rel: "noopener" }, o2[0])), a2.append(s2));
      }),
      a2
    );
  }
  function Ne(e2, a2, o2, s2) {
    const r = X("details");
    s2 && (r.open = true);
    const n2 = X("summary");
    n2.append(ee(e2), X("span", {}, a2), ee("chevD", "chev"));
    const t2 = X("div", { class: "acc-body" });
    return (t2.append(o2), r.append(n2, t2), r);
  }
  function ke() {
    location.hash = "guia";
  }
  function Ee(e2) {
    return e2.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  }
  function De(e2) {
    const a2 = (e3, a3) => (e3 && e3.trim()) || a3,
      o2 = new Date().toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" }),
      s2 = V.valor.trim(),
      r = (e2.doc || []).filter((a3, o3) => V.anexos[e2.id + ":" + o3]),
      n2 = {
        devolucion: "la devolución de las sumas pagadas" + (s2 ? ", por valor de " + s2 : ""),
        cumplimiento: "el cumplimiento de lo ofrecido, en las condiciones anunciadas",
        garantia: "la efectividad de la garantía legal: la reparación del producto o, si corresponde, su cambio o la devolución del dinero",
        otra: a2(V.otra, "[describa lo que solicita]"),
      }[V.pide];
    return [
      a2(V.ciudad, "[Ciudad]") + ", " + o2,
      "",
      "Señores",
      a2(V.empresa, "[Nombre de la empresa]"),
      "Atención al cliente / PQR",
      "",
      "Asunto: Reclamación directa. " + e2.t.es,
      "Referencia: " + a2(V.ref, "[número de pedido, reserva, factura o contrato]"),
      "",
      "Yo, " +
        a2(V.nombre, "[nombre completo]") +
        ", identificado(a) con " +
        a2(V.doc, "[tipo y número de documento]") +
        ", presento esta reclamación directa en calidad de consumidor(a), con fundamento en la Ley 1480 de 2011 (Estatuto del Consumidor).",
      "",
      "Hechos",
      "1. El " +
        a2(V.fecha, "[fecha]") +
        " adquirí o contraté con ustedes el producto o servicio de la referencia" +
        (s2 ? ", por un valor de " + s2 : "") +
        ".",
      "2. " + a2(V.hechos, "[exposición breve de los hechos]"),
      "",
      "Solicitud",
      "Solicito " + n2 + ".",
      "",
      "Solicito respuesta escrita dentro de los quince (15) días hábiles siguientes a la recepción de esta reclamación. Conservo copia de este escrito y de sus anexos como constancia de la reclamación directa.",
      "",
      "Anexos",
      ...(r.length ? r.map((e3) => "- " + e3) : ["- [copias de los documentos disponibles]"]),
      "",
      "Medio para recibir la respuesta: " + a2(V.contacto, "[correo electrónico o teléfono]"),
      "",
      "Atentamente,",
      "",
      a2(V.nombre, "[nombre completo]"),
      a2(V.doc, "[documento]"),
    ].join("\n");
  }
  function He(e2, o2) {
    V.touched ||
      (V.pide = ["o-garantia", "o-vehiculo", "o-vivienda"].includes(e2.id)
        ? "garantia"
        : ["a-anuncio", "a-paquete", "o-entrega", "o-publicidad", "o-ia"].includes(e2.id)
          ? "cumplimiento"
          : "devolucion");
    const s2 = X("details", { class: "claim" });
    o2 && (s2.open = true);
    const r = X("summary"),
      n2 = X("span", { class: "claim-t" });
    (n2.append(X("b", {}, Q(a.claimH)), X("span", { class: "pill" }, Q(a.claimTag))), r.append(ee("file"), n2, ee("chevD", "chev")));
    const t2 = X("div", { class: "claim-body" });
    (t2.append(X("p", { class: "hint" }, Q(a.claimSub))), "es" !== L && t2.append(X("p", { class: "note" }, Q(a.claimEs))));
    const i2 = X("div", { class: "fgrid" }),
      l = (e3, o3, s3, r2) => {
        const n3 = X("div", { class: "field" + (r2 ? " full" : "") }),
          t3 = "cl-" + e3;
        n3.append(X("label", { for: t3 }, Q(a[o3])));
        const i3 =
          "textarea" === s3 ? X("textarea", { id: t3, rows: "4", maxlength: "700" }) : X("input", { id: t3, type: "text", autocomplete: "off" });
        return (
          (i3.value = V[e3]),
          i3.addEventListener("input", () => {
            ((V[e3] = i3.value), y2());
          }),
          n3.append(i3),
          n3
        );
      },
      d = X("div", { class: "field full" });
    d.append(X("label", { for: "cl-pide" }, Q(a.fPide)));
    const c2 = X("select", { id: "cl-pide" });
    ([
      ["devolucion", "pDevolucion"],
      ["cumplimiento", "pCumplimiento"],
      ["garantia", "pGarantia"],
      ["otra", "pOtra"],
    ].forEach(([e3, o3]) => {
      const s3 = X("option", { value: e3 }, Q(a[o3]));
      (V.pide === e3 && (s3.selected = true), c2.append(s3));
    }),
      d.append(c2));
    const u2 = l("otra", "fOtra", "text", true);
    ((u2.hidden = "otra" !== V.pide),
      c2.addEventListener("change", () => {
        ((V.pide = c2.value), (V.touched = true), (u2.hidden = "otra" !== V.pide), y2());
      }));
    const p2 = X("fieldset", { class: "field full checks" });
    (p2.append(X("legend", {}, Q(a.fAnexos))),
      (e2.doc || []).forEach((a2, o3) => {
        const s3 = X("label"),
          r2 = X("input", { type: "checkbox", id: "cl-anexo-" + o3 });
        ((r2.checked = !!V.anexos[e2.id + ":" + o3]),
          r2.addEventListener("change", () => {
            ((V.anexos[e2.id + ":" + o3] = r2.checked), y2());
          }),
          s3.append(r2, X("span", {}, _(a2))),
          p2.append(s3));
      }),
      i2.append(
        l("nombre", "fNombre"),
        l("doc", "fDoc"),
        l("empresa", "fEmpresa"),
        l("ref", "fRef"),
        l("fecha", "fFecha"),
        l("valor", "fValor"),
        l("ciudad", "fCiudad"),
        l("contacto", "fContacto"),
        l("hechos", "fHechos", "textarea", true),
        d,
        u2,
        p2,
      ));
    const m2 = X("div", { class: "letter", role: "region", "aria-label": Q(a.preview), tabindex: "0" }),
      v2 = X("p", { class: "sr", "aria-live": "polite" }),
      h2 = X("button", { class: "btn primary", type: "button" }),
      f2 = (e3) => {
        h2.replaceChildren(ee(e3 ? "check" : "copy"), X("span", {}, Q(e3 ? a.claimCopied : a.copyClaim)));
      };
    f2(false);
    const g2 = X("div", { class: "copybox", hidden: "" }),
      b2 = X("pre");
    function y2() {
      (m2.replaceChildren(),
        De(e2)
          .split(/(\[[^\]]+\])/)
          .forEach((e3) => {
            /^\[[^\]]+\]$/.test(e3) ? m2.append(X("mark", {}, e3)) : e3 && m2.append(document.createTextNode(e3));
          }));
    }
    return (
      g2.append(X("p", { class: "fine" }, Q(a.copyFail)), b2),
      h2.addEventListener("click", async () => {
        const o3 = De(e2);
        W("carta/copiada/" + e2.id, true);
        try {
          (await navigator.clipboard.writeText(o3), f2(true), (v2.textContent = Q(a.claimCopied)), setTimeout(() => f2(false), 2400));
        } catch {
          ((b2.textContent = o3), (g2.hidden = false));
          const e3 = document.createRange();
          e3.selectNodeContents(b2);
          const a2 = getSelection();
          (a2.removeAllRanges(), a2.addRange(e3));
        }
      }),
      y2(),
      t2.append(i2, X("p", { class: "fine" }, Q(a.claimPriv)), X("p", { class: "eyebrow" }, Q(a.preview)), m2, h2, v2, g2),
      s2.append(r, t2),
      s2
    );
  }
  function Ve() {
    ((E = "borrador"), (I = null), qe(z ? "carta-de-reclamo" : "borrador-reclamo"), we());
  }
  ((g.bed = g.bed || '<path d="M3 18V7M3 14h18v4M21 14v-2.5A2.5 2.5 0 0018.5 9H11v5"/><circle cx="7" cy="11" r="1.8"/>'),
    (g.plane =
      g.plane || '<path d="M10.5 13.5L4 11l1.5-1.5 7 1 4-4a1.8 1.8 0 012.5 2.5l-4 4 1 7L14.5 21.5 12 15l-3 3v2.5L7.5 22 6 18l-4-1.5L3.5 15H6z"/>'));
  var Ue = (e2) => document.getElementById(e2);
  var Fe = document.documentElement;
  try {
    const e2 = localStorage.getItem("iha-theme");
    ("dark" !== e2 && "light" !== e2) || (Fe.dataset.theme = e2);
  } catch {}
  var We = () => (Fe.dataset.theme ? "dark" === Fe.dataset.theme : matchMedia("(prefers-color-scheme: dark)").matches);
  function Be() {
    const e2 = Ue("themebtn");
    if (!e2) return;
    const o2 = We();
    (e2.setAttribute("aria-pressed", o2 ? "true" : "false"), e2.replaceChildren(ee("moon"), X("span", { "data-lbl": "themeLbl" }, Q(a.themeLbl))));
  }
  Ue("themebtn").addEventListener("click", () => {
    const e2 = We() ? "light" : "dark";
    Fe.dataset.theme = e2;
    try {
      localStorage.setItem("iha-theme", e2);
    } catch {}
    Be();
  });
  try {
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", Be);
  } catch {}
  ((g.bell = g.bell || '<path d="M18 8.5a6 6 0 10-12 0c0 6.5-2.5 8.5-2.5 8.5h17S18 15 18 8.5z"/><path d="M13.7 20.5a2 2 0 01-3.4 0"/>'),
    (g.vol = g.vol || '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/>'),
    (g.mute = g.mute || '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9l5 6M22 9l-5 6"/>'));
  var Ge = false;
  var Qe = null;
  function Ye() {
    try {
      return ((Qe = Qe || new (window.AudioContext || window.webkitAudioContext)()), "suspended" === Qe.state && Qe.resume(), Qe);
    } catch {
      return null;
    }
  }
  function _e() {
    if (!Ge) return;
    const e2 = Ye();
    if (!e2) return;
    const a2 = e2.currentTime;
    [
      [784, 0.22, 0.14, 3e-3],
      [3136, 0.06, 0.025, 2e-3],
    ].forEach(([o2, s2, r, n2]) => {
      const t2 = e2.createOscillator(),
        i2 = e2.createGain();
      ((t2.type = "sine"),
        t2.frequency.setValueAtTime(o2, a2),
        i2.gain.setValueAtTime(1e-4, a2),
        i2.gain.exponentialRampToValueAtTime(r, a2 + n2),
        i2.gain.exponentialRampToValueAtTime(1e-4, a2 + s2),
        t2.connect(i2).connect(e2.destination),
        t2.start(a2),
        t2.stop(a2 + s2 + 0.02));
    });
  }
  function Je() {
    if (!Ge) return;
    const e2 = Ye();
    if (!e2) return;
    const a2 = e2.currentTime + 0.12,
      o2 = (function (e3, a3) {
        const o3 = e3.createBuffer(1, Math.max(1, Math.floor(e3.sampleRate * a3)), e3.sampleRate),
          s3 = o3.getChannelData(0);
        for (let e4 = 0; e4 < s3.length; e4++) s3[e4] = 2 * Math.random() - 1;
        const r2 = e3.createBufferSource();
        return ((r2.buffer = o3), r2);
      })(e2, 1.1),
      s2 = e2.createBiquadFilter(),
      r = e2.createGain();
    ((s2.type = "bandpass"),
      (s2.Q.value = 0.7),
      s2.frequency.setValueAtTime(500, a2),
      s2.frequency.exponentialRampToValueAtTime(2600, a2 + 0.55),
      s2.frequency.exponentialRampToValueAtTime(900, a2 + 1),
      r.gain.setValueAtTime(1e-4, a2),
      r.gain.exponentialRampToValueAtTime(0.07, a2 + 0.25),
      r.gain.exponentialRampToValueAtTime(1e-4, a2 + 1.05),
      o2.connect(s2).connect(r).connect(e2.destination),
      o2.start(a2));
  }
  function $e() {
    const e2 = Ue("sndbtn");
    e2 &&
      (e2.setAttribute("aria-pressed", Ge ? "true" : "false"),
      e2.replaceChildren(ee(Ge ? "vol" : "mute"), X("span", { "data-lbl": "sndLbl" }, Q(a.sndLbl))));
  }
  (Ue("sndbtn") &&
    ($e(),
    Ue("sndbtn").addEventListener("click", () => {
      Ge = !Ge;
      try {
        localStorage.setItem("iha-snd", Ge ? "1" : "0");
      } catch {}
      ($e(), Ge && _e());
    })),
    document.addEventListener(
      "click",
      (e2) => {
        const a2 = e2.target.closest && e2.target.closest("a,button,summary,[role=option],input[type=checkbox],input[type=radio]");
        if (a2 && "sndbtn" !== a2.id)
          return a2.classList.contains("h2-db") &&
            "true" !== a2.getAttribute("aria-expanded") &&
            !matchMedia("(prefers-reduced-motion: reduce)").matches
            ? (_e(), void Je())
            : void _e();
      },
      true,
    ),
    new MutationObserver(Be).observe(Fe, { attributes: true, attributeFilter: ["data-theme"] }));
  var Ke = Ue("lm");
  var Ze = Ue("lbtn");
  var Xe = Ue("lpop");
  function ea(e2) {
    ((Xe.hidden = true), Ze.setAttribute("aria-expanded", "false"), e2 && Ze.focus());
  }
  (Ze.append(ee("chevD")),
    Xe.querySelectorAll("button[data-lang]").forEach((e2) => e2.append(ee("check"))),
    Ue("sosbtn").prepend(ee("phone")),
    Ze.addEventListener("click", () => {
      const e2 = Xe.hidden;
      ((Xe.hidden = !e2),
        Ze.setAttribute("aria-expanded", String(e2)),
        e2 && (Xe.querySelector('[aria-pressed="true"]') || Xe.querySelector("button")).focus());
    }),
    document.addEventListener("click", (e2) => {
      Ke.contains(e2.target) || ea(false);
    }),
    Ke.addEventListener("focusout", (e2) => {
      e2.relatedTarget && !Ke.contains(e2.relatedTarget) && ea(false);
    }),
    Ke.addEventListener("keydown", (e2) => {
      if ("Escape" === e2.key && !Xe.hidden) return (e2.stopPropagation(), void ea(true));
      if (("ArrowDown" === e2.key || "ArrowUp" === e2.key) && !Xe.hidden) {
        e2.preventDefault();
        const a2 = [...Xe.querySelectorAll("button")],
          o2 = a2.indexOf(document.activeElement);
        a2[(o2 + ("ArrowDown" === e2.key ? 1 : a2.length - 1)) % a2.length].focus();
      }
    }));
  var aa = [
    ["123", "sos123", true],
    ["155", "sos155"],
    ["165", "sos165"],
    ["141", "sos141"],
  ];
  var oa = null;
  function sa() {
    const e2 = Ue("sosdlg");
    (!(function () {
      const e3 = Ue("sosdlg");
      e3.setAttribute("aria-labelledby", "sosdlg-t");
      const o2 = X("div", { class: "dlg-in" }),
        s2 = X("div", { class: "dlg-h" }),
        r = X("button", { type: "button", class: "dlg-x", "aria-label": Q(a.sosClose) });
      (r.append(ee("x")), r.addEventListener("click", ra), s2.append(X("h2", { id: "sosdlg-t" }, Q(a.sosTitle)), r));
      const n2 = X("ul", { class: "nums" });
      (aa.forEach(([e4, o3, s3]) => {
        const r2 = X("li"),
          t2 = X("a", { class: "num" + (s3 ? " num-first" : ""), href: "tel:" + e4, "aria-label": Q(a.sosCall) + " " + e4 + ". " + Q(a[o3]) });
        s3 && t2.setAttribute("autofocus", "");
        const i2 = X("span", { class: "d" }, Q(a[o3]));
        s3 && i2.append(X("em", {}, Q(a.sosFree)));
        const l = X("span", { class: "call" });
        (l.append(ee("phone"), X("span", {}, Q(a.sosCall))), t2.append(X("span", { class: "n" }, e4), i2, l), r2.append(t2), n2.append(r2));
      }),
        o2.append(s2, X("p", { class: "dlg-lead" }, Q(a.sosLead)), n2, X("p", { class: "dlg-foot" }, Q(a.sosFoot))),
        e3.replaceChildren(o2));
    })(),
      (oa = document.activeElement),
      e2.showModal ? e2.showModal() : e2.setAttribute("open", ""),
      Fe.classList.add("noscroll"));
  }
  function ra() {
    const e2 = Ue("sosdlg");
    e2.close ? e2.close() : (e2.removeAttribute("open"), Fe.classList.remove("noscroll"));
  }
  (Ue("sosdlg").addEventListener("close", () => {
    if ((Fe.classList.remove("noscroll"), oa && oa.focus))
      try {
        oa.focus();
      } catch {}
  }),
    Ue("sosdlg").addEventListener("click", (e2) => {
      e2.target === Ue("sosdlg") && ra();
    }),
    Ue("sosbtn").addEventListener("click", sa));
  var na = {
    "como-trabajamos": "como",
    novedades: "novedades",
    "anfitrion-en-regla": "abono",
    express: "express",
    terminos: "terminos",
    privacidad: "privacidad",
    "prepare-su-caso": "intake",
    "semaforo-legal": "semaforo",
    "simulador-2027": "simulador",
  };
  var ta = (e2, a2) => Object.prototype.hasOwnProperty.call(e2, a2);
  function ia(e2) {
    ((E = na[e2]), (I = null), qe(e2), we());
  }
  function la(e2, a2, ...o2) {
    const s2 = X("section", { class: "psec" }),
      r = X("h2");
    return (r.append(ee(e2), document.createTextNode(a2)), s2.append(r, ...o2), s2);
  }
  var da = /^\+?[0-9 ()-]{7,20}$/;
  function ca() {
    const o2 = X("section", { class: "alertbox" }),
      s2 = X("h2", {});
    (s2.append(ee("clock"), X("span", {}, Q(a.alH))), o2.append(s2, X("p", {}, Q(a.alP))));
    const r = X("div", { class: "more-grid" }),
      n2 = (e2, a2, o3) => {
        const s3 = X("div", { class: "field" }),
          n3 = X("select", { id: e2 });
        return (Q(o3).forEach((e3) => n3.append(X("option", { value: e3 }, e3))), s3.append(X("label", { for: e2 }, Q(a2)), n3), r.append(s3), n3);
      },
      t2 = n2("al-city", a.alCity, a.alCities),
      i2 = X("div", { class: "field" }),
      l = X("input", { id: "al-barrio", type: "text", maxlength: "60", autocomplete: "off" });
    (i2.append(X("label", { for: "al-barrio" }, Q(a.alBarrio)), l), r.append(i2));
    const d = n2("al-prof", a.alProfile, a.alProfiles),
      c2 = X("div", { class: "field" }),
      u2 = X("input", {
        id: "al-phone",
        type: "tel",
        inputmode: "tel",
        maxlength: "20",
        autocomplete: "tel",
        placeholder: "+57 300 123 4567",
        "aria-describedby": "al-phone-hint",
      });
    (c2.append(X("label", { for: "al-phone" }, Q(a.alPhone)), u2, X("span", { class: "fine", id: "al-phone-hint" }, Q(a.alPhoneHint))), r.append(c2));
    const p2 = X("input", { type: "text", name: "empresa", tabindex: "-1", autocomplete: "off", "aria-hidden": "true", class: "hp" }),
      m2 = X("label", { class: "consent" }),
      v2 = X("input", { type: "checkbox", id: "al-ok" });
    m2.append(v2, textoConsentimiento(a.alConsent));
    const h2 = X("button", { type: "button", class: "btn primary" });
    h2.append(ee("check"), X("span", {}, Q(a.alSubmit)));
    const f2 = X("p", { class: "al-status", role: "status", "aria-live": "polite" }),
      g2 = X("a", { class: "btn wa", target: "_blank", rel: "noopener", href: "#", "aria-disabled": "true" });
    g2.append(ee("chat"), X("span", {}, Q(a.alOr)));
    const b2 = () => {
      ((g2.href =
        "https://wa.me/" +
        e +
        "?text=" +
        encodeURIComponent(
          [
            Q(a.alMsgH),
            Q(a.alCity) + ": " + t2.value,
            l.value.trim() ? Q(a.alBarrio).replace(/ \(.*\)$/, "") + ": " + l.value.trim().replace(/\s+/g, " ") : "",
            Q(a.alProfile) + ": " + d.value,
            Q(a.alMsgOk),
          ]
            .filter(Boolean)
            .join("\n"),
        )),
        g2.setAttribute("aria-disabled", v2.checked ? "false" : "true"));
    };
    (o2.addEventListener("input", b2), o2.addEventListener("change", b2), b2());
    const y2 = (e2, a2) => {
      ((f2.textContent = e2), (f2.className = "al-status" + (a2 ? " " + a2 : "")));
    };
    let q2 = false;
    (h2.addEventListener("click", async () => {
      if (q2) return;
      const e2 = u2.value.trim().replace(/\s+/g, " ");
      if (!da.test(e2) || e2.replace(/\D/g, "").length < 7) return (y2(Q(a.alNeedPhone), "bad"), void u2.focus());
      if (!v2.checked) return (m2.classList.add("need"), y2(Q(a.alNeedOk), "bad"), void v2.focus());
      if ((m2.classList.remove("need"), p2.value)) return void y2(Q(a.alDone), "ok");
      ((q2 = true), h2.setAttribute("aria-disabled", "true"), y2(Q(a.alSending), ""));
      const o3 = await (async function (e3) {
        const o4 = a.sb;
        if (!o4 || !o4.url || !o4.key) return "err";
        try {
          const a2 = await fetch(o4.url + "/rest/v1/inscripciones", {
            method: "POST",
            headers: { apikey: o4.key, "Content-Type": "application/json", Prefer: "return=minimal" },
            body: JSON.stringify(
              Object.assign({ idioma: L, autoriza: true, politica: o4.politica, origen: (location.hash || "#").slice(0, 200) }, e3),
            ),
            keepalive: true,
            credentials: "omit",
          });
          if (201 === a2.status) return "ok";
          let s3 = "";
          try {
            s3 = (await a2.json()).message || "";
          } catch {}
          return /ya recibida/i.test(s3) ? "dup" : "err";
        } catch {
          return "err";
        }
      })({
        tipo: "alertas",
        whatsapp: e2,
        ciudad: t2.value.slice(0, 80),
        barrio: l.value.trim().replace(/\s+/g, " ").slice(0, 80) || null,
        perfil: d.value.slice(0, 80),
        finalidad: Q(a.alFinalidad),
      });
      ((q2 = false),
        h2.removeAttribute("aria-disabled"),
        "ok" === o3
          ? (y2(Q(a.alDone), "ok"), W("alerta/guardada/" + t2.value, true))
          : "dup" === o3
            ? y2(Q(a.alDup), "ok")
            : (y2(Q(a.alFail), "bad"), W("alerta/error", true)));
    }),
      g2.addEventListener("click", (e2) => {
        if (!v2.checked) return (e2.preventDefault(), v2.focus(), void m2.classList.add("need"));
        W("alerta/inscripcion/" + t2.value, true);
      }));
    const w2 = X("div", { class: "cta-row" });
    return (w2.append(h2, g2), o2.append(r, p2, m2, w2, f2, X("p", { class: "fine" }, Q(a.alSave))), o2);
  }
  a.exTypes = a.exTypes.filter((e2) => ["app", "hotel", "arriendo", "anf"].includes(e2.k));
  var ua = a.exTypes.flatMap((e2) => e2.sits);
  var pa = null;
  var ma = null;
  var va = "";
  var ha = false;
  var fa = {
    "o-entrega": { from: "due", d: [{ k: "rev", n: 5, h: 1 }] },
    "p-marketplace": { from: "knew", d: [{ k: "rev", n: 5, h: 1 }] },
    "o-fraude": { from: "saw", d: [{ k: "rev", n: 5, h: 1 }] },
    "a-cobros": { from: "saw", d: [{ k: "rev", n: 5, h: 1 }] },
    "t-app": { from: "saw", d: [{ k: "rev", n: 5, h: 1 }] },
    "o-retracto": { from: "got", d: [{ k: "ret", n: 5, h: 1 }] },
    "t-equipaje": {
      from: "flight",
      d: [
        { k: "bagDmg", n: 7, h: 0 },
        { k: "bagDel", n: 21, h: 0 },
      ],
    },
    "o-transferencia": { from: "tx", d: [{ k: "quer", m: 6 }] },
  };
  var ga = ["a-cancelacion", "a-sobreventa", "a-desalojo", "a-cobros", "o-evento", "p-marketplace"];
  var ba = ["t-app", "a-anuncio", "a-desalojo", "h-huesped", "r-desalojo"];
  var ya = {};
  var qa = (e2) => {
    const a2 = e2.getUTCFullYear();
    return (
      ya[a2] ||
        (ya[a2] = (function (e3) {
          const a3 = (a4, o3) => new Date(Date.UTC(e3, a4, o3)),
            o2 = (e4) => {
              const a4 = e4.getUTCDay();
              return 1 === a4 ? e4 : new Date(e4.getTime() + ((8 - a4) % 7) * 864e5);
            },
            s2 = e3 % 19,
            r = Math.floor(e3 / 100),
            n2 = e3 % 100,
            t2 = Math.floor(r / 4),
            i2 = r % 4,
            l = Math.floor((r + 8) / 25),
            d = (19 * s2 + r - t2 - Math.floor((r - l + 1) / 3) + 15) % 30,
            c2 = (32 + 2 * i2 + 2 * Math.floor(n2 / 4) - d - (n2 % 4)) % 7,
            u2 = Math.floor((s2 + 11 * d + 22 * c2) / 451),
            p2 = a3(Math.floor((d + c2 - 7 * u2 + 114) / 31) - 1, ((d + c2 - 7 * u2 + 114) % 31) + 1),
            m2 = (e4) => new Date(p2.getTime() + 864e5 * e4),
            v2 = [
              a3(0, 1),
              a3(4, 1),
              a3(6, 20),
              a3(7, 7),
              a3(11, 8),
              a3(11, 25),
              o2(a3(0, 6)),
              o2(a3(2, 19)),
              o2(a3(5, 29)),
              o2(a3(7, 15)),
              o2(a3(9, 12)),
              o2(a3(10, 1)),
              o2(a3(10, 11)),
              m2(-3),
              m2(-2),
              m2(43),
              m2(64),
              m2(71),
            ];
          return new Set(v2.map((e4) => e4.toISOString().slice(0, 10)));
        })(a2)),
      ya[a2].has(e2.toISOString().slice(0, 10))
    );
  };
  function wa(e2, a2, o2) {
    let s2 = new Date(e2 + "T00:00:00Z");
    if (isNaN(s2)) return null;
    if (!o2) return new Date(s2.getTime() + 864e5 * a2).toISOString().slice(0, 10);
    let r = 0;
    for (; r < a2; ) {
      s2 = new Date(s2.getTime() + 864e5);
      const e3 = s2.getUTCDay();
      0 === e3 || (6 === e3 && 1 !== o2) || qa(s2) || r++;
    }
    return s2.toISOString().slice(0, 10);
  }
  var Ca = () => {
    const e2 = new Date();
    return new Date(Date.UTC(e2.getFullYear(), e2.getMonth(), e2.getDate())).toISOString().slice(0, 10);
  };
  var Aa = (e2) =>
    new Date(e2 + "T12:00:00Z").toLocaleDateString(R[L] || "es-CO", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  function Sa(e2) {
    if (
      ((E = "express"),
      (I = null),
      (ha = false),
      (va = ""),
      e2 ? ((ma = e2), (pa = (a.exTypes.find((a2) => a2.sits.includes(e2)) || {}).k || null)) : ((ma = null), (pa = null)),
      qe(e2 ? "express-" + e2 : "express"),
      we(),
      e2)
    ) {
      const a2 = document.getElementById("ex-res-h");
      (a2 && a2.scrollIntoView({ block: "start" }), W("express/" + e2, true));
    }
  }
  function xa() {
    const e2 = X("a", { class: "novcard abcard abteaser", href: "#anfitrion-en-regla" }),
      o2 = X("span", { class: "nc-t" });
    o2.append(X("b", {}, Q(a.abTeaserT)), X("span", {}, Q(a.abTeaserP)));
    const s2 = X("span", { class: "nc-go" });
    return (s2.append(document.createTextNode(Q(a.abSee)), ee("right")), e2.append(me("price", "t3"), o2, s2), e2);
  }
  var za = ["o-fraude", "o-transferencia"];
  function La(e2, o2) {
    if ("pagos" === o2 || za.includes(e2)) return "fraude";
    if ("h-finca" === e2 && a.offerById("finca")) return "finca";
    if ("anf" === o2 || (e2 && e2.startsWith("h-"))) return "sancion";
    const s2 = c.find((a2) => a2.id === e2);
    return s2 && "plataformas" === s2.sector ? "plataforma" : "reclamo";
  }
  function Ia(e2) {
    return e2.pct ? Q(a.ofPct).replace("{p}", e2.pct) : e2.plan ? null : a.ofFmt(e2.v, L);
  }
  var ja = {
    n: { es: "Gestión por cuenta propia, sin costo" },
    d: {
      es: "Esta ficha, la carta de reclamación y la vía gratuita (la empresa y, si no responde, SIC Facilita) suelen ser suficientes para cuantías reducidas.",
    },
    p: { es: "Sin costo" },
    of: true,
  };
  !(function () {
    const e2 = (e3, o2) => {
      const s2 = v[e3];
      if (!s2) return;
      const r = s2.result;
      s2.result = function (e4) {
        const s3 = r.call(this, e4),
          n2 = o2(e4, s3);
        return (
          "free" === n2
            ? (s3.svc = ja)
            : n2 &&
              (s3.svc = (function (e5) {
                const o3 = a.offerById(e5);
                return { of: e5, n: o3.n, d: { [L]: Q(o3.inc).join(" ") }, p: { [L]: a.ofFmt(o3.v, L) + ", " + Q(a.svIva) } };
              })(n2)),
          s3
        );
      };
    };
    (e2("consumidor", (e3, a2) => {
      const o2 = a2.sit && a2.sit.id;
      return za.includes(o2) && "bajo" !== e3.monto
        ? "fraude"
        : "bajo" === e3.monto
          ? "ext" === e3.reside
            ? "check"
            : "free"
          : "ext" === e3.reside
            ? "alto" === e3.monto
              ? "viaje"
              : "check"
            : "alto" === e3.monto
              ? "reclamo"
              : "revision";
    }),
      e2("plataforma", (e3) => ("alto" === e3.monto ? "plataforma" : "revision")),
      e2("anfitrion", (e3) => ("problema" === e3.necesidad ? "sancion" : null)));
  })();
  var Na = {
    pay: /^https:\/\/(checkout\.wompi\.co\/l\/|mpago\.la\/|link\.mercadopago\.com\.co\/|www\.mercadopago\.com\.co\/)[A-Za-z0-9_\-\/]{2,120}$/,
    book: /^https:\/\/(calendar\.app\.google\/|calendar\.google\.com\/calendar\/appointments\/|cal\.com\/|calendly\.com\/)[A-Za-z0-9_\-\/?=&.]{2,200}$/,
  };
  function ka(e2, o2) {
    const s2 = "pay" === e2 ? a.payLinks : a.bookLinks,
      r = s2 && ta(s2, o2) ? s2[o2] : "";
    return "string" == typeof r && Na[e2].test(r) ? r : "";
  }
  var Ea = (e2) => (/wompi/.test(e2) ? "Wompi" : "Mercado Pago");
  function Oa(e2, a2, o2, s2, r) {
    const n2 = X("a", { class: a2, href: e2, target: "_blank", rel: "noopener noreferrer" });
    return (n2.append(ee(o2), X("span", {}, s2)), n2.addEventListener("click", () => W(r, true)), n2);
  }
  function Da(e2) {
    const o2 = a.offerById(e2);
    if (!o2) return document.createComment("");
    const s2 = X("a", { class: "novcard svcard svteaser", href: "#servicios-" + e2 }),
      r = X("span", { class: "nc-t" });
    r.append(
      X("span", { class: "pill-paid" }, Q(a.paidTag)),
      X("b", {}, Q(a.svTeaserT)),
      X("span", {}, Q(o2.n) + ": " + Ia(o2) + ", " + Q(a.svIva) + "."),
    );
    const n2 = X("span", { class: "nc-go" });
    return (n2.append(document.createTextNode(Q(a.svSee)), ee("right")), s2.append(me("price", "t2"), r, n2), s2);
  }
  var Ha = null;
  function Va(e2) {
    location.hash = e2 ? "servicios-" + e2 : "servicios";
  }
  function Ua() {
    const e2 = new Date(Date.now() - 18e6),
      o2 = e2.getUTCFullYear(),
      s2 = (e3, a2, o3) => Date.UTC(e3, a2, o3),
      r = s2(o2, e2.getUTCMonth(), e2.getUTCDate()),
      n2 = s2(o2, 0, 1),
      t2 = s2(o2, 2, 31);
    if (r >= n2 && r <= t2) {
      const e3 = Math.round((t2 - r) / 864e5);
      return e3 < 1 ? Q(a.rntLast) : e3 < 2 ? Q(a.rntLast1) : Q(a.rntLeft).replace("{n}", String(e3));
    }
    const i2 = r > t2 ? s2(o2 + 1, 0, 1) : n2,
      dias = Math.round((i2 - r) / 864e5);
    return dias < 2 ? Q(a.rntTomorrow) : Q(a.rntOpens).replace("{n}", String(dias));
  }
  /* El texto de autorización y su enlace van en el mismo bloque: el enlace no queda en una columna aparte. */
  function textoConsentimiento(clave) {
    const texto = X("span", {}, Q(clave) + " ");
    texto.append(X("a", { href: "#privacidad" }, Q(a.privacyLink)));
    return texto;
  }
  function Fa() {
    const e2 = X("a", { class: "btn", href: "#", "aria-disabled": "true" });
    return (e2.append(ee("mail"), X("span", {}, Q(a.sendMail))), e2);
  }
  var Wa = (e2, a2) => "mailto:" + o + "?subject=" + encodeURIComponent(e2) + "&body=" + encodeURIComponent(a2);
  function Ka() {
    const e2 = X("a", { class: "prf-link", href: "#pruebas" });
    return (e2.append(ee("folder"), X("span", {}, Q(a.docsHow)), ee("right")), e2);
  }
  function Za(e2) {
    if (window.IHA_RUTA && window.IHA_RUTA()) return;
    const o2 = U().route;
    if ("asistente" === o2) return (e2 && Ae(), void ho());
    if ("borrador-reclamo" !== o2 && "carta-de-reclamo" !== o2)
      if ("express" !== o2)
        if (o2.startsWith("express-") && ua.includes(o2.slice(8))) ("express" === E && ma === o2.slice(8)) || Sa(o2.slice(8));
        else {
          if ("alertas" === o2)
            return (
              ia("novedades"),
              void setTimeout(() => {
                const e3 = document.querySelector(".alertbox");
                if (e3) {
                  e3.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
                  const a2 = e3.querySelector("select,input");
                  a2 && a2.focus({ preventScroll: true });
                }
              }, 80)
            );
          if (ta(na, o2)) E !== na[o2] && ia(o2);
          else if (o2.startsWith("orientar-") && c.some((e3) => e3.id === o2.slice(9))) C(c.find((e3) => e3.id === o2.slice(9)));
          else
            ["alojamiento", "arriendo"].includes(o2)
              ? ("consumidor" === I && N.sector === o2) || Pe("consumidor", { sector: o2 })
              : ta(v, o2)
                ? I !== o2 && Pe(o2)
                : e2
                  ? Ae()
                  : "home" !== E && ((I = null), (E = "home"), we());
        }
      else ("express" !== E || pa) && Sa(null);
    else "borrador" !== E && Ve();
  }
  ((g.pause = g.pause || '<path d="M9 5v14M15 5v14"/>'),
    (g.play = g.play || '<path d="M8 5.5v13l10.5-6.5z"/>'),
    document.querySelectorAll("[data-lang]").forEach((e2) =>
      e2.addEventListener("click", () => {
        L = e2.dataset.lang;
        try {
          localStorage.setItem("iha-lang", L);
        } catch {}
        (ea(true),
          (function (e3, a2) {
            if ("es" === e3 || !window.IHA_TR_LAZY || (window.IHA_TR_OK && window.IHA_TR_OK[e3])) return a2();
            const o2 = document.createElement("script");
            ((o2.src = "tr-" + e3 + ".js"), (o2.onload = a2), (o2.onerror = a2), document.head.append(o2));
          })(L, Ae));
      }),
    ),
    document.querySelectorAll("[data-nav]").forEach((e2) =>
      e2.addEventListener("click", () => {
        "guide" === e2.dataset.nav
          ? ke("all")
          : "express" === e2.dataset.nav
            ? Sa(null)
            : "servicios" === e2.dataset.nav
              ? Va(null)
              : "novedades" === e2.dataset.nav
                ? ia("novedades")
                : Ce();
      }),
    ),
    document.getElementById("brand").addEventListener("click", Ce),
    (g.send = g.send || '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>'));
  var Xa = null;
  document.addEventListener("click", (e2) => {
    if (e2.defaultPrevented || 0 !== e2.button || e2.metaKey || e2.ctrlKey || e2.shiftKey || e2.altKey) return;
    const s2 = e2.target.closest && e2.target.closest('a[href^="mailto:"]');
    s2 &&
      !s2.closest(".mc-dlg") &&
      a.mc &&
      "undefined" != typeof HTMLDialogElement &&
      (e2.preventDefault(),
      (function (e3) {
        let s3 = o,
          r = "",
          n2 = "";
        try {
          const a2 = new URL(e3);
          ((s3 = decodeURIComponent(a2.pathname) || o), (r = a2.searchParams.get("subject") || ""), (n2 = a2.searchParams.get("body") || ""));
        } catch {}
        const t2 = a.mc,
          i2 = encodeURIComponent;
        Xa && Xa.remove();
        const l = X("dialog", { class: "mc-dlg", "aria-labelledby": "mc-h" });
        Xa = l;
        const d = X("div", { class: "mc-head" }),
          c2 = X("button", { type: "button", class: "mc-x", "aria-label": Q(t2.close) });
        (c2.append(ee("x")), d.append(X("h2", { id: "mc-h" }, Q(t2.h)), c2));
        const u2 = (e4, a2, o2, s4, r2) => {
            const n3 = X("a", { class: "mc-opt", href: r2 });
            /^https:/.test(r2) && ((n3.target = "_blank"), (n3.rel = "noopener"));
            const t3 = X("span", { class: "mc-ic", "aria-hidden": "true" });
            t3.append(ee(a2));
            const i3 = X("span");
            return (
              i3.append(X("b", {}, o2), X("small", {}, s4)),
              n3.append(t3, i3),
              n3.addEventListener("click", () => {
                (W("correo/" + e4, true), setTimeout(() => l.close(), 150));
              }),
              n3
            );
          },
          p2 = X("div", { class: "mc-list" });
        p2.append(
          u2("gmail", "mail", "Gmail", Q(t2.web), "https://mail.google.com/mail/?view=cm&fs=1&to=" + i2(s3) + "&su=" + i2(r) + "&body=" + i2(n2)),
          u2(
            "outlook",
            "mail",
            "Outlook / Hotmail",
            Q(t2.web),
            "https://outlook.live.com/mail/0/deeplink/compose?to=" + i2(s3) + "&subject=" + i2(r) + "&body=" + i2(n2),
          ),
          u2("app", "send", Q(t2.app), Q(t2.appSub), e3),
        );
        const m2 = X("button", { type: "button", class: "mc-opt" }),
          v2 = X("span", { class: "mc-ic", "aria-hidden": "true" });
        v2.append(ee("copy"));
        const h2 = X("span"),
          f2 = X("b", {}, Q(t2.copy));
        (h2.append(f2, X("small", {}, Q(t2.copySub).replace("{e}", s3))), m2.append(v2, h2));
        const g2 = X("p", { class: "mc-st", role: "status", "aria-live": "polite" });
        (m2.addEventListener("click", async () => {
          const e4 = (r ? Q(t2.subj) + ": " + r + "\n\n" : "") + n2;
          W("correo/copiar", true);
          try {
            (await navigator.clipboard.writeText(e4 || s3), (g2.textContent = Q(t2.copied).replace("{e}", s3)));
          } catch {
            const a2 = X("textarea", { class: "mc-pre", readonly: "", "aria-label": Q(t2.copy) });
            ((a2.value = e4), g2.replaceChildren(document.createTextNode(Q(t2.copyFail).replace("{e}", s3)), a2), a2.select());
          }
        }),
          p2.append(m2));
        const b2 = X("p", { class: "mc-to" });
        (b2.append(document.createTextNode(Q(t2.to) + " "), X("b", {}, s3)),
          l.append(d, b2, p2, g2),
          c2.addEventListener("click", () => l.close()),
          l.addEventListener("click", (e4) => {
            e4.target === l && l.close();
          }),
          l.addEventListener("close", () => l.remove()),
          document.body.append(l));
        try {
          l.showModal();
        } catch {
          location.href = e3;
        }
      })(s2.href));
  });
  var eo = a.chat;
  ((g.bot =
    '<path d="M4 5.5A1.5 1.5 0 015.5 4h13A1.5 1.5 0 0120 5.5v9a1.5 1.5 0 01-1.5 1.5H10l-4.5 4v-4h0A1.5 1.5 0 014 14.5z"/><path d="M9 10h.01M12 10h.01M15 10h.01" stroke-width="2.6"/>'),
    (g.renew = '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/>'),
    (g.spark =
      '<path d="M12 3.5l1.9 5 5 1.9-5 1.9-1.9 5-1.9-5-5-1.9 5-1.9z"/><path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z"/>'));
  var ao = null;
  var oo = [];
  var so = false;
  var ro = false;
  try {
    ro = "1" === sessionStorage.getItem("iha-chat-ok");
  } catch {}
  var no = () => matchMedia("(max-width:560px)").matches;
  function to(e2, a2) {
    const o2 = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((#[a-z0-9-]+)\)/g;
    let s2,
      r = 0;
    for (; (s2 = o2.exec(a2)); ) {
      if ((s2.index > r && e2.append(document.createTextNode(a2.slice(r, s2.index))), s2[1])) e2.append(X("strong", {}, s2[1]));
      else {
        const a3 = s2[3],
          o3 = X("a", { href: a3 }, s2[2]);
        (o3.addEventListener("click", () => {
          (W("chat/enlace/" + a3.slice(1), true), no() && fo(false));
        }),
          e2.append(o3));
      }
      r = o2.lastIndex;
    }
    r < a2.length && e2.append(document.createTextNode(a2.slice(r)));
  }
  function io(e2, a2, o2) {
    const s2 = ao.querySelector(".chat-log"),
      r = X("div", { class: "chat-row-m " + ("user" === e2 ? "me" : "bot") });
    "user" !== e2 && r.append(X("span", { class: "chat-av", "aria-hidden": "true", html: b("spark") }));
    const n2 = X("div", { class: "chat-m" });
    return (
      n2.append(X("span", { class: "sr-only" }, Q("user" === e2 ? eo.you : eo.bot) + ": ")),
      "user" === e2
        ? n2.append(X("p", {}, a2))
        : n2.append(
            (function (e3) {
              const a3 = X("div", { class: "chat-rich" });
              let o3 = null;
              return (
                e3.split(/\n+/).forEach((e4) => {
                  const s3 = e4.trim();
                  if (s3)
                    if (/^[-•*]\s+/.test(s3)) {
                      o3 || ((o3 = X("ul")), a3.append(o3));
                      const e5 = X("li");
                      (to(e5, s3.replace(/^[-•*]\s+/, "")), o3.append(e5));
                    } else {
                      o3 = null;
                      const e5 = X("p");
                      (to(e5, s3.replace(/^#+\s*/, "")), a3.append(e5));
                    }
                }),
                a3
              );
            })(a2),
          ),
      o2 && n2.append(o2),
      r.append(n2),
      s2.append(r),
      (s2.scrollTop = s2.scrollHeight),
      r
    );
  }
  function lo(e2, a2) {
    const o2 = (function (e3) {
        const a3 = new Set(
            "que con una uno los las del por para como puedo tengo quiero hay mas muy esta este esto pero sin sobre nuevo nueva cual cuando donde the and for with what can how does are you your this that pour avec est une des les dans sur pas mon mes quel quoi uma com nao meu minha qual posso pode".split(
              " ",
            ),
          ),
          o3 = Ee(e3)
            .split(/[^a-z0-9ñ]+/)
            .filter((e4) => e4.length > 2 && !a3.has(e4))
            .map((e4) => (e4.length > 6 ? e4.slice(0, 6) : e4));
        return o3.length
          ? c
              .map((e4) => {
                const a4 = Ee([Q(e4.t), e4.t.es, (e4.d || []).join(" "), (e4.r || []).join(" ")].join(" ")),
                  s3 = Ee(Q(e4.t) + " " + e4.t.es);
                let r = 0;
                return (
                  o3.forEach((e5) => {
                    const o4 = new RegExp("\\b" + e5.replace(/[^a-z0-9ñ]/g, ""));
                    o4.test(s3) ? (r += 3) : o4.test(a4) && (r += 1);
                  }),
                  [r, e4]
                );
              })
              .filter((e4) => e4[0] > 1)
              .sort((e4, a4) => a4[0] - e4[0])
              .slice(0, 3)
              .map((e4) => e4[1])
          : [];
      })(a2),
      s2 = X("div", { class: "chat-hits" });
    if (o2.length) {
      const e3 = X("ul");
      (o2.forEach((a3) => {
        const o3 = X("li"),
          s3 = X("a", { href: "#caso-" + a3.id }, Q(a3.t));
        (s3.addEventListener("click", () => {
          no() && fo(false);
        }),
          o3.append(s3),
          e3.append(o3));
      }),
        s2.append(e3));
    } else {
      const e3 = X("a", { href: "#guia" }, Q(eo.guide));
      (e3.addEventListener("click", () => {
        no() && fo(false);
      }),
        s2.append(e3));
    }
    (s2.append(X("p", { class: "chat-tohuman" }, Q(eo.toHuman))),
      io("assistant", o2.length ? Q("limite" === e2 ? eo.limit : eo.err) : Q(eo.none), s2));
  }
  function co() {
    ro = true;
    try {
      sessionStorage.setItem("iha-chat-ok", "1");
    } catch {}
    (W("chat/acepta", true), uo(), ao.querySelector("textarea").focus());
  }
  function uo() {
    ao && ((ao.querySelector(".chat-gate").hidden = ro), (ao.querySelector(".chat-f").hidden = !ro));
  }
  async function po(e2) {
    if (!(e2 = (e2 || "").trim().slice(0, 1200)) || so || !ro) return;
    (io("user", e2), oo.push({ role: "user", content: e2 }));
    const o2 = ao.querySelector("textarea");
    ((o2.value = ""), (o2.style.height = ""), (so = true), ao.classList.add("busy"));
    const s2 = io("assistant", "");
    (s2.classList.add("wait"),
      s2.querySelector(".chat-m").append(X("span", { class: "chat-dots", "aria-label": Q(eo.wait) }, "")),
      W("chat/enviar", true));
    let r = null,
      n2 = "ia";
    try {
      const e3 = new AbortController(),
        o3 = setTimeout(() => e3.abort(), 3e4),
        s3 = await fetch(a.sb.url + eo.fn, {
          method: "POST",
          headers: { "Content-Type": "application/json", apikey: a.sb.key },
          body: JSON.stringify({ lang: L, messages: oo.slice(-10) }),
          credentials: "omit",
          signal: e3.signal,
        });
      if ((clearTimeout(o3), 429 === s3.status)) n2 = "limite";
      else if (s3.ok) {
        const e4 = await s3.json();
        e4 && "string" == typeof e4.reply && e4.reply && (r = e4.reply);
      }
    } catch {}
    (s2.remove(),
      (so = false),
      ao.classList.remove("busy"),
      r ? (oo.push({ role: "assistant", content: r }), io("assistant", r)) : (W("chat/" + ("limite" === n2 ? "limite" : "error"), true), lo(n2, e2)),
      o2.focus());
  }
  function mo() {
    io("assistant", Q(eo.hello));
  }
  function vo() {
    if (!ao) return;
    const a2 = ao;
    ((a2.querySelector("#chat-t").textContent = Q(eo.t)),
      (a2.querySelector(".chat-sub").textContent = Q(eo.status)),
      a2.querySelector(".chat-reset").setAttribute("aria-label", Q(eo.reset)),
      (a2.querySelector(".chat-reset").title = Q(eo.reset)),
      a2.querySelector(".chat-x").setAttribute("aria-label", Q(eo.close)));
    const o2 = a2.querySelector(".chat-gate-t");
    o2.textContent = Q(eo.consent) + " ";
    const s2 = X("a", { href: "#privacidad" }, Q(eo.policy));
    (s2.addEventListener("click", () => {
      no() && fo(false);
    }),
      o2.append(s2, ". " + Q(eo.noData)),
      (a2.querySelector(".chat-gate-b").textContent = Q(eo.start)),
      (a2.querySelector("textarea").placeholder = Q(eo.ph)),
      a2.querySelector(".chat-go").setAttribute("aria-label", Q(eo.send)),
      (a2.querySelector(".chat-foot").textContent = Q(eo.foot)));
  }
  function ho() {
    (ao ||
      (function () {
        const e3 = X("section", { class: "chat", id: "chat", role: "dialog", "aria-modal": "false", "aria-labelledby": "chat-t", hidden: "" }),
          a2 = X("div", { class: "chat-hd" }),
          o2 = X("span", { class: "chat-av big", "aria-hidden": "true", html: b("spark") }),
          s2 = X("div", { class: "chat-ht" });
        s2.append(X("h2", { id: "chat-t" }), X("p", { class: "chat-sub" }));
        const r = X("button", { type: "button", class: "chat-ico chat-reset", html: b("renew") });
        r.addEventListener("click", () => {
          ((oo = []), (e3.querySelector(".chat-log").textContent = ""), mo(), e3.querySelector("textarea").focus(), W("chat/nueva", true));
        });
        const n2 = X("button", { type: "button", class: "chat-ico chat-x", html: b("x") });
        (n2.addEventListener("click", () => fo(true)), a2.append(o2, s2, r, n2));
        const t2 = X("div", { class: "chat-log", role: "log", "aria-live": "polite" }),
          i2 = X("div", { class: "chat-gate" }),
          l = X("p", { class: "chat-gate-t" }),
          d = X("button", { type: "button", class: "chat-gate-b" });
        (d.addEventListener("click", co), i2.append(l, d));
        const c2 = X("form", { class: "chat-f" }),
          u2 = X("div", { class: "chat-row" }),
          p2 = X("textarea", { rows: "1", maxlength: "1200", "aria-labelledby": "chat-t" });
        (p2.addEventListener("input", () => {
          ((p2.style.height = ""), (p2.style.height = Math.min(p2.scrollHeight, 140) + "px"));
        }),
          p2.addEventListener("keydown", (e4) => {
            "Enter" !== e4.key || e4.shiftKey || e4.isComposing || (e4.preventDefault(), po(p2.value));
          }));
        const m2 = X("button", { type: "submit", class: "chat-go", html: b("right") });
        (u2.append(p2, m2),
          c2.append(u2, X("p", { class: "chat-foot" })),
          c2.addEventListener("submit", (e4) => {
            (e4.preventDefault(), po(p2.value));
          }),
          e3.append(a2, t2, i2, c2),
          document.body.append(e3),
          (ao = e3),
          vo(),
          mo(),
          uo());
      })(),
      (ao.hidden = false),
      document.body.classList.add("chat-on"));
    const e2 = document.getElementById("chat-fab");
    (e2 && e2.setAttribute("aria-expanded", "true"),
      W("chat/abrir", true),
      requestAnimationFrame(() => (ro ? ao.querySelector("textarea") : ao.querySelector(".chat-gate-b")).focus()));
  }
  function fo(e2) {
    if (!ao || ao.hidden) return;
    ((ao.hidden = true), document.body.classList.remove("chat-on"));
    const a2 = document.getElementById("chat-fab");
    (a2 && (a2.setAttribute("aria-expanded", "false"), e2 && a2.focus()), "#asistente" === location.hash && qe(""));
  }
  (document.addEventListener("keydown", (e2) => {
    "Escape" === e2.key && ao && !ao.hidden && fo(true);
  }),
    new MutationObserver(vo).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }));
  {
    const e2 = a.campaigns && F.code && a.campaigns[F.code.toLowerCase()];
    if (e2) {
      const o2 = X("aside", { class: "camp", "aria-label": Q(a.campLbl) }),
        s2 = X("div", { class: "in camp-in" }),
        r = X("p", { class: "camp-t" });
      r.append(X("b", {}, Q(e2.t)), " ", X("span", {}, Q(e2.p)));
      const n2 = X("a", { class: "camp-go", href: e2.href });
      n2.append(X("span", {}, Q(e2.cta)), ee("right"));
      const t2 = X("button", { type: "button", class: "camp-x", "aria-label": Q(a.campClose), html: b("x") });
      (t2.addEventListener("click", () => o2.remove()),
        s2.append(r, n2, t2),
        o2.append(s2),
        Z.before(o2),
        W("campana/" + F.code.toLowerCase(), true));
    }
  }
  {
    const e2 = document.getElementById("foot-mail");
    ((e2.href = "mailto:" + o), (e2.textContent = o));
  }
  // La búsqueda (raíces, sinónimos, puntuación) está en iha-buscar.js, la misma que usa la guía.
  function buscarSituaciones(q2) {
    const motor = window.IHA_BUSCAR,
      grupos = motor ? motor.pregunta(q2, L) : [];
    if (!grupos.length) return [];
    const filas = c
      .map((caso) => {
        const cuerpo = [...caso.d, ...caso.p, ...caso.r],
          titulo = new Set(motor.raices(Q(caso.t) + " " + caso.t.es)),
          texto = new Set(motor.raices([...cuerpo, ...cuerpo.map(_)].join(" ")));
        return [motor.puntuar(grupos, titulo, texto), caso];
      })
      .filter((f2) => f2[0] >= 3)
      .sort((x2, y2) => y2[0] - x2[0]);
    return filas
      .filter((f2) => f2[0] >= filas[0][0] * 0.6)
      .slice(0, 3)
      .map((f2) => f2[1]);
  }
  /* Simulador de 2027 para anfitriones. Las cuentas salen de la ficha de impuestos; sus frases se muestran tal cual están allí. */
  const UVT_2027 = 55673;
  function simulador() {
    const S2 = a.sim,
      ficha = c.find((x2) => "h-impuestos" === x2.id),
      { band: banda } = fe([X("p", { class: "eyebrow" }, Q(S2.eye)), X("h1", { id: "view-title" }, Q(S2.h))], [X("p", { class: "lead" }, Q(S2.lead))]),
      cuerpo = X("div", { class: "in sim" }),
      datos = X("section", { class: "sim-datos", "aria-labelledby": "sim-d" }),
      cuentas = X("div", { class: "sim-cuentas" });
    const desliza = (id, texto, min, max, paso, valor, formato) => {
      const campo = X("div", { class: "sim-campo" }),
        barra = X("input", { type: "range", id, min, max, step: paso, value: valor }),
        cifra = X("output", { for: id }),
        pinta = () => {
          cifra.textContent = formato(+barra.value);
          barra.setAttribute("aria-valuetext", cifra.textContent);
          barra.style.setProperty("--v", ((barra.value - min) / (max - min)) * 100 + "%");
        };
      barra.addEventListener("input", () => (pinta(), contar()));
      pinta();
      campo.append(X("label", { for: id }, texto), cifra, barra);
      datos.append(campo);
      return barra;
    };
    datos.append(X("h2", { id: "sim-d" }, Q(S2.datos)));
    const noche = desliza("sim-noche", Q(S2.noche), 60000, 1500000, 10000, 250000, pesos),
      noches = desliza("sim-noches", Q(S2.noches), 1, 30, 1, 15, String),
      grupo = X("fieldset", { class: "sim-dian" });
    grupo.append(X("legend", {}, Q(S2.dian)));
    Q(S2.dianO).forEach((texto, i2) => {
      const et = X("label", { class: "sema-o" }),
        bt = X("input", { type: "radio", name: "sim-dian", value: String(i2) });
      bt.checked = 0 === i2;
      bt.addEventListener("change", () => contar());
      et.append(bt, X("span", {}, texto));
      grupo.append(et);
    });
    datos.append(grupo);
    const parte = (titulo, ...resto) => {
      const se = X("section", { class: "sim-parte" });
      se.append(X("h2", {}, titulo), ...resto);
      cuentas.append(se);
      return se;
    };
    const celda = (texto) => {
      const dv = X("div"),
        dd = X("dd");
      dv.append(X("dt", {}, texto), dd);
      return [dv, dd];
    };
    const [hoyC, hoy] = celda(Q(S2.hoy)),
      [luegoC, luego] = celda(Q(S2.luego)),
      par = X("dl", { class: "sim-par" }),
      porque = nota("sim-nota", ""),
      mismo = nota("sim-nota", "");
    par.append(hoyC, luegoC);
    parte(Q(S2.paga), par, porque, mismo);
    const total = nota("sim-total", ""),
      regla = X("div", { class: "sim-regla", "aria-hidden": "true" }),
      topes = X("ul", { class: "sim-topes" });
    const TOPES = [
      [1040 * UVT_2027, Q(S2.renta)],
      [3500 * UVT_2027, Q(S2.iva)],
    ].map(([v2, texto]) => {
      const marca = X("i"),
        li = X("li"),
        estado = X("span"),
        fin = X("b", {}, pesos(v2));
      marca.style.left = (v2 / (4200 * UVT_2027)) * 100 + "%";
      regla.append(marca);
      li.append(fin, X("span", {}, texto), estado);
      topes.append(li);
      return [v2, li, estado];
    });
    parte(Q(S2.ano), total, regla, topes);
    const [incC, inc] = celda(Q(S2.incat)),
      [fonC, fon] = celda(Q(S2.fontur)),
      par2 = X("dl", { class: "sim-par" });
    par2.append(incC, fonC);
    parte(Q(S2.otros), par2);
    function contar() {
      const p2 = +noche.value,
        conIva = "1" === grupo.querySelector("input:checked").value,
        ano = p2 * +noches.value * 12,
        antes = conIva ? p2 * 1.19 : p2,
        despues = conIva ? p2 * 1.19 : p2 * 1.16;
      hoy.textContent = pesos(antes);
      luego.textContent = pesos(despues);
      porque.textContent = Q(conIva ? S2.conIva : S2.conIncat) + ("2" === grupo.querySelector("input:checked").value ? " " + _(ficha.d[1]) : "");
      mismo.textContent = conIva ? "" : Q(S2.mismo).replace("{h}", pesos(p2)).replace("{t}", pesos(p2 / 1.16));
      mismo.hidden = conIva;
      total.textContent = pesos(ano);
      regla.style.setProperty("--v", Math.min(100, (ano / (4200 * UVT_2027)) * 100) + "%");
      TOPES.forEach(([v2, li, estado]) => {
        const pasa = ano >= v2;
        li.classList.toggle("pasa", pasa);
        estado.textContent = pasa ? Q(S2.pasa) : Q(S2.falta).replace("{v}", pesos(v2 - ano));
      });
      inc.textContent = conIva ? pesos(0) : pesos((ano / 2) * 0.16);
      fon.textContent = pesos((ano / 4) * 0.0025);
    }
    contar();
    const reglas = X("section", { class: "psec sim-reglas" }),
      lista = X("ul"),
      botones = X("div", { class: "cta-row" }),
      fechas = X("button", { type: "button", class: "btn primary" }, Q(S2.fechas));
    [3, 1, 4, 6].forEach((i2) => lista.append(X("li", {}, _(ficha.d[i2]))));
    fechas.addEventListener("click", () => {
      agenda(
        [
          [Q(S2.fRnt), "2027-03-31"],
          [Q(S2.fIncat), "2027-07-01"],
        ],
        "fechas-2027-iha.ics",
      );
      W("simulador/agenda", true);
    });
    botones.append(fechas, X("a", { class: "btn", href: "#semaforo-legal" }, Q(S2.semaforo)), X("a", { class: "btn", href: "#caso-h-impuestos" }, Q(a.exFull)));
    reglas.append(X("h2", {}, Q(S2.reglas)), lista, nota("upd", _(ficha.r[2])), botones);
    const arriba = X("div", { class: "sim-dos" });
    arriba.append(datos, cuentas);
    cuerpo.append(arriba, reglas);
    Z.append(banda, cuerpo);
  }

  // ───── Portada (enero de 2027): la casa holográfica, los plazos, el simulador y los tres perfiles ─────
  // Cada punto de la casa abre un problema de la guía. Los textos de derecho son los de sus fichas: aquí no se escribe ninguno nuevo.
  const CASA = [
    ["reserva", "a-cancelacion"],
    ["deposito", "a-cobros"],
    ["anuncio", "a-anuncio"],
    ["huesped", "h-huesped"],
    ["edificio", "h-ph"],
    ["zona", "h-pot"],
    ["impuestos", "h-impuestos"],
  ];
  function foto(nombre) {
    const marco = X("picture", { class: "ihx-foto" }),
      base = "/assets/" + nombre;
    marco.append(
      X("source", { type: "image/webp", srcset: base + "-720.webp 720w, " + base + ".webp 1200w", sizes: "(min-width: 981px) 420px, 92vw" }),
      X("img", { class: "ihx-profile-photo", src: base + ".webp", alt: "", width: "1200", height: "650", loading: "lazy", decoding: "async" }),
    );
    return marco;
  }
  const pesos = (n2) => "$" + Math.round(n2).toLocaleString({ en: "en-US", fr: "fr-FR" }[L] || "es-CO");
  const nota = (clase, texto) => X("p", { class: clase }, texto);
  /** Un mes o más después de una fecha, sin pasarse del último día del mes. */
  const masMeses = (d2, m2) => {
    const [y2, mo2, di] = d2.split("-").map(Number),
      fin = new Date(Date.UTC(y2, mo2 + m2, 0)).getUTCDate();
    return new Date(Date.UTC(y2, mo2 - 1 + m2, Math.min(di, fin))).toISOString().slice(0, 10);
  };
  /** Archivo de calendario con las fechas pedidas: se arma en el navegador. */
  function agenda(filas, nombre) {
    const limpio = (s2) => s2.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n"),
      sello = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
    const texto = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//IHA Soluciones Legales//Plazos//ES"]
      .concat(
        ...filas.map(([titulo, dia], i2) => [
          "BEGIN:VEVENT",
          "UID:iha-" + sello + "-" + i2 + "@ihasolucioneslegales.com.co",
          "DTSTAMP:" + sello,
          "DTSTART;VALUE=DATE:" + dia.replace(/-/g, ""),
          "SUMMARY:" + limpio(titulo),
          "BEGIN:VALARM",
          "ACTION:DISPLAY",
          "DESCRIPTION:" + limpio(titulo),
          "TRIGGER:-P2D",
          "END:VALARM",
          "END:VEVENT",
        ]),
        ["END:VCALENDAR"],
      )
      .join("\r\n");
    const enlace = X("a", { href: URL.createObjectURL(new Blob([texto], { type: "text/calendar" })), download: nombre });
    enlace.click();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 4000);
  }

  function portada() {
    const T2 = a.inicio,
      base = "/" + L + "/",
      catalogo = base + Q(T2.catalogo) + "/";
    const inicio = X("section", { class: "os-simple-home ihx-shell" }),
      raiz = X("div", { class: "ihx-home pn", id: "iha-experience" });

    /* 1. La casa */
    const heroe = X("section", { class: "ihx-hero pn-hero", id: "holo-orientation", "aria-labelledby": "view-title" }),
      escena = X("div", { class: "pn-escena", "aria-hidden": "true" }),
      lienzo = X("canvas", { class: "pn-lienzo" }),
      cuerpo = X("div", { class: "ihx-hero-copy pn-copia" }),
      respuesta = X("div", { class: "pn-respuesta", "aria-live": "polite", hidden: "" });
    const form = X("form", { class: "os-simple-form ihx-form pn-form", role: "search" }),
      controles = X("div", { class: "os-simple-controls" });
    const campo = X("input", {
      id: "os-situation",
      name: "situacion",
      type: "search",
      maxlength: "240",
      autocomplete: "off",
      placeholder: Q(T2.placeholder),
    });
    campo.value = O || "";
    controles.append(campo, X("button", { class: "os-simple-cta", type: "submit" }, Q(T2.go)));
    form.append(X("label", { for: "os-situation" }, Q(T2.ask)), controles);
    const hallado = X("div", { class: "os-matches", "aria-live": "polite" });
    form.addEventListener("submit", (e2) => {
      e2.preventDefault();
      O = campo.value.trim();
      hallado.replaceChildren();
      if (!O) {
        location.hash = "consumidor";
        return;
      }
      const casos = buscarSituaciones(O);
      if (casos.length) {
        hallado.append(X("p", { class: "os-matches-h" }, Q(T2.elegir)));
        const ul = X("ul");
        casos.forEach((cs) => {
          const li = X("li"),
            ln = X("a", { href: "#orientar-" + cs.id });
          ln.append(X("span", {}, Q(cs.t)), ee("right"));
          li.append(ln);
          ul.append(li);
        });
        hallado.append(ul);
      } else {
        hallado.append(X("p", { class: "os-matches-h" }, Q(T2.ninguna)));
        W("busqueda-sin-resultado", true); // Solo se cuenta el hecho: nunca lo que la persona escribió (política de datos).
      }
      // La parte de la dirección que va después de «#» no se envía a ningún servidor.
      hallado.append(X("a", { class: "os-matches-other", href: base + "#buscar=" + encodeURIComponent(O.slice(0, 160)) }, Q(T2.guia)));
      hallado.append(X("a", { class: "os-matches-other", href: "#consumidor" }, Q(T2.otra)));
      hallado.querySelector("a").focus();
    });
    const h1 = X("h1", { id: "view-title", class: "ihx-title" });
    Q(T2.title).forEach((x2) => h1.append(X("span", {}, x2), " "));
    cuerpo.append(
      h1,
      nota("ihx-lead", Q(T2.lead)),
      form,
      hallado,
      nota("ihx-note", Q(T2.note)),
    );
    const fichas = X("ul", { class: "pn-fichas", "aria-label": Q(T2.casaAria) }),
      botones = {},
      puntos = {};
    let casa = null;
    const abrir = (k2) => {
      const par = CASA.find((x2) => x2[0] === k2),
        caso = par && c.find((x2) => x2.id === par[1]);
      for (const z2 in botones) botones[z2].setAttribute("aria-pressed", String(z2 === k2));
      for (const z2 in puntos) puntos[z2].classList.toggle("on", z2 === k2);
      casa && casa.elegir(k2);
      heroe.classList.toggle("pn-abierta", !!caso);
      if (!caso) {
        respuesta.hidden = true;
        cuerpo.hidden = false;
        return;
      }
      const titulo = X("h2", { tabindex: "-1" }, Q(T2.casaFichas)[CASA.indexOf(par)]),
        pasos = X("ol", { class: "pn-pasos" }),
        cerrar = X("button", { type: "button", class: "pn-volver" }, Q(T2.volver)),
        botonera = X("div", { class: "pn-botones" }),
        plazo = ga.includes(caso.id) ? Q(a.exRes.resp).replace("{d}", Aa(wa(Ca(), 15, 2))) : caso.urgentMsg ? "" : _(caso.p[0]);
      caso.r.slice(0, 3).forEach((x2) => pasos.append(X("li", {}, _(x2))));
      cerrar.addEventListener("click", () => {
        abrir("");
        botones[k2].focus({ preventScroll: true });
      });
      botonera.append(
        X("a", { class: "pn-primario", href: "#orientar-" + caso.id }, Q(T2.opciones)),
        X("a", { class: "pn-secundario", href: "#caso-" + caso.id }, Q(a.exFull)),
      );
      respuesta.replaceChildren(cerrar, titulo);
      if (caso.urgentMsg) respuesta.append(nota("pn-plazo", _(caso.urgentMsg)));
      respuesta.append(nota("pn-hoy", Q(T2.hoy)), pasos);
      if (plazo) respuesta.append(nota("pn-plazo", plazo));
      respuesta.append(botonera);
      cuerpo.hidden = true;
      respuesta.hidden = false;
      titulo.focus({ preventScroll: true });
      W("casa/" + caso.id, true);
    };
    CASA.forEach(([k2, id2], i2) => {
      const caso = c.find((x2) => x2.id === id2),
        li = X("li"),
        bt = X("button", { type: "button", "aria-pressed": "false" }, Q(T2.casaFichas)[i2] || Q(caso.t));
      bt.addEventListener("click", () => abrir("true" === bt.getAttribute("aria-pressed") ? "" : k2));
      botones[k2] = bt;
      li.append(bt);
      fichas.append(li);
      // El punto sobre el dibujo es un atajo para el ratón y el dedo; el teclado usa la lista.
      const pt = X("button", { type: "button", class: "pn-punto pn-" + k2, tabindex: "-1" });
      pt.append(X("span", {}, Q(T2.casa)[i2]));
      puntos[k2] = pt;
      escena.append(pt);
    });
    escena.prepend(lienzo);
    heroe.append(escena, cuerpo, respuesta, fichas);
    const encender = () => {
      if (!window.IHA_CASA || !lienzo.isConnected) return;
      casa = window.IHA_CASA.montar(lienzo, {
        puntos,
        alTocar: abrir,
        // A la derecha del texto en pantallas anchas; centrada en el teléfono.
        centro: (w2, h2) => (w2 > 1100 ? [0.71, 0.55, Math.min(38, w2 / 42)] : w2 > 700 ? [0.74, 0.47, Math.min(23, w2 / 44)] : [0.5, 0.52, w2 / 21]),
      });
      escena.classList.add("viva");
    };
    window.IHA_CASA ? requestAnimationFrame(encender) : addEventListener("iha-casa", encender, { once: true });

    /* 2. Hasta cuándo */
    const plazos = X("section", { class: "pn-plazos", id: "plazos", "aria-labelledby": "pn-plazos-t" }),
      pl = X("div", { class: "pn-plazos-form" }),
      linea = X("ol", { class: "pn-linea", "aria-live": "polite" }),
      tipo = X("select", { id: "pn-tipo" }),
      dia = X("input", { type: "date", id: "pn-dia", value: Ca(), max: Ca() }),
      guardar = X("button", { type: "button", class: "pn-secundario" }, Q(T2.agenda));
    // Las reglas son las de las fichas: respuesta en 15 días hábiles, un año ante la SIC, retracto y reversión en 5 días hábiles, querella en 4 meses.
    const REGLAS = [
      (d2) => [
        ["p1", wa(Ca(), 15, 2)],
        ["p2", masMeses(d2, 12)],
      ],
      (d2) => [
        ["p4", wa(d2, 5, 1)],
        ["p1", wa(Ca(), 15, 2)],
      ],
      (d2) => [["p3", wa(d2, 5, 1)]],
      (d2) => [["p5", masMeses(d2, 4)]],
    ];
    Q(T2.plTipos).forEach((x2, i2) => tipo.append(X("option", { value: String(i2) }, x2)));
    let filas = [];
    const contar = () => {
      linea.replaceChildren();
      filas = [];
      const d2 = dia.value;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d2) || d2 > Ca()) return;
      const hoy = Ca(),
        todas = [["p0", d2], ...REGLAS[+tipo.value](d2)].sort((x2, y2) => (x2[1] < y2[1] ? -1 : 1));
      todas.forEach(([k2, f2]) => {
        const li = X("li", { class: "p0" === k2 ? "pn-hecho" : f2 < hoy ? "pn-pasado" : "" }),
          dias = Math.round((Date.parse(f2) - Date.parse(hoy)) / 864e5);
        li.append(
          X("time", { datetime: f2 }, J(f2)),
          X("strong", {}, Q(T2.plNombres)[+k2[1]]),
          X("span", {}, "p0" === k2 ? "" : f2 < hoy ? Q(T2.plPaso) : 0 === dias ? Q(a.exToday) : Q(T2.plFaltan).replace("{n}", dias)),
        );
        linea.append(li);
        if ("p0" !== k2 && f2 >= hoy) filas.push([Q(T2.plNombres)[+k2[1]], f2]);
      });
      guardar.hidden = !filas.length;
    };
    tipo.addEventListener("change", contar);
    for (const ev of ["change", "input"]) dia.addEventListener(ev, contar);
    guardar.addEventListener("click", () => {
      agenda(filas, "plazos-iha.ics");
      W("plazos/agenda", true);
    });
    const c1 = X("p", { class: "pn-campo" }),
      c2 = X("p", { class: "pn-campo" });
    c1.append(X("label", { for: "pn-tipo" }, Q(T2.plQue)), tipo);
    c2.append(X("label", { for: "pn-dia" }, Q(T2.plDia)), dia);
    pl.append(c1, c2, guardar);
    const plTexto = X("div", { class: "pn-plazos-txt" });
    plTexto.append(X("h2", { class: "ihx-h2", id: "pn-plazos-t" }, Q(T2.plTitulo)), nota("", Q(T2.plTexto)), pl);
    const plCaja = X("div", { class: "pn-ancho pn-plazos-in" });
    const plDer = X("div", { class: "pn-linea-caja" });
    plDer.append(linea, nota("pn-pie", Q(a.exCalcNote)));
    plCaja.append(plTexto, plDer);
    plazos.append(plCaja);
    contar();

    /* 3. Los tres perfiles */
    const perfiles = X("section", { class: "ihx-profiles pn-ancho", id: "perfiles", "aria-labelledby": "ihx-profiles-title" }),
      rejilla = X("div", { class: "ihx-profile-grid pn-puertas" });
    const fotos = ["vivienda-huespedes", "vivienda-anfitriones", "vivienda-profesionales"],
      destinos = ["#alojamiento", "#anfitrion", base + Q(T2.preparar) + "/?situation=hebergement&profile=professional"],
      anclas = ["#guests", "#hosts", "#professionals"];
    Q(T2.profiles).forEach((p2, n2) => {
      const ficha = X("article", { class: "ihx-profile", "aria-labelledby": "ihx-profile-" + n2 }),
        dentro = X("div", { class: "ihx-profile-body" }),
        lista = X("ul", { class: "ihx-issues" });
      p2.issues.forEach(([texto, pagina]) => {
        const li = X("li");
        li.append(X("a", { href: base + pagina + "/" }, texto));
        lista.append(li);
      });
      dentro.append(X("h3", { id: "ihx-profile-" + n2 }, p2.name), nota("ihx-profile-text", p2.text), lista);
      if (1 === n2 && temporadaRnt()) dentro.append(nota("ihx-date", Ua()));
      dentro.append(
        X("a", { class: "ihx-button", href: destinos[n2] }, p2.action),
        X("a", { class: "ihx-price", href: catalogo + anclas[n2] }, p2.price),
      );
      ficha.append(foto(fotos[n2]), dentro);
      rejilla.append(ficha);
    });
    perfiles.append(X("h2", { class: "ihx-h2", id: "ihx-profiles-title" }, Q(T2.profilesTitle)), rejilla);

    /* 4. Herramientas: la tarifa de 2027, en vivo, y las demás */
    const taller = X("section", { class: "pn-taller pn-ancho", id: "herramientas", "aria-labelledby": "pn-taller-t" }),
      tarifa = X("div", { class: "pn-tarifa" }),
      barra = X("input", { type: "range", id: "pn-noche", min: "60000", max: "900000", step: "10000", value: "250000" }),
      hoyP = X("b", { class: "pn-cifra" }),
      luegoP = X("b", { class: "pn-cifra pn-cifra-luz" }),
      noche = X("output", { for: "pn-noche" });
    const tarifar = () => {
      const v2 = +barra.value;
      noche.textContent = pesos(v2);
      hoyP.textContent = pesos(v2);
      luegoP.textContent = pesos(v2 * 1.16);
      barra.style.setProperty("--v", ((v2 - 60000) / 840000) * 100 + "%");
    };
    barra.addEventListener("input", tarifar);
    const rot = X("label", { for: "pn-noche" }, Q(T2.taNoche)),
      par = X("dl", { class: "pn-par" });
    for (const [t2, n2] of [
      [Q(T2.taHoy), hoyP],
      [Q(T2.taLuego), luegoP],
    ]) {
      const dv = X("div"),
        dd = X("dd");
      dd.append(n2);
      dv.append(X("dt", {}, t2), dd);
      par.append(dv);
    }
    rot.append(" ", noche);
    tarifa.append(X("h3", {}, Q(T2.taTitulo)), nota("", Q(T2.taTexto)), rot, barra, par, X("a", { class: "pn-primario", href: "#simulador-2027" }, Q(T2.taBoton)));
    tarifar();
    const otras = X("ul", { class: "pn-otras" }),
      rutas = ["#semaforo-legal", "#carta-de-reclamo", "/orientador/", base, "#express"];
    Q(T2.otras).forEach(([t2, x2], i2) => {
      const li = X("li"),
        en = X("a", { href: rutas[i2] });
      en.append(X("strong", {}, t2), X("span", {}, x2));
      li.append(en);
      otras.append(li);
    });
    const tallerIn = X("div", { class: "pn-taller-in" });
    tallerIn.append(tarifa, otras);
    taller.append(X("h2", { class: "ihx-h2", id: "pn-taller-t" }, Q(T2.tallerTitulo)), tallerIn);

    /* 5. Cómo funciona y compromisos */
    const metodo = X("section", { class: "ihx-method", id: "como-funciona", "aria-labelledby": "ihx-how-title" }),
      metodoIn = X("div", { class: "pn-ancho" }),
      pasos = X("ol", { class: "ihx-steps" }),
      fe_ = X("div", { class: "ihx-trust", id: "holo-about" }),
      compromisos = X("ul", { class: "ihx-trust-list" });
    Q(T2.steps).forEach(([titulo, texto]) => {
      const li = X("li", { class: "ihx-step" });
      li.append(X("h3", {}, titulo), X("p", {}, texto));
      pasos.append(li);
    });
    Q(T2.trust).forEach((x2) => compromisos.append(X("li", {}, x2)));
    fe_.append(X("h3", {}, Q(T2.trustTitle)), compromisos, nota("ihx-disclaimer", Q(T2.disclaimer)));
    metodoIn.append(X("h2", { class: "ihx-h2", id: "ihx-how-title" }, Q(T2.howTitle)), pasos, fe_);
    metodo.append(metodoIn);

    /* 6. Cierre */
    const cierre = X("section", { class: "ihx-closing", "aria-labelledby": "ihx-closing-title" }),
      otra = X("a", { class: "ihx-button ihx-button-primary pn-primario", href: "#holo-orientation" }, Q(T2.cierreBoton));
    otra.addEventListener("click", (e2) => {
      e2.preventDefault();
      abrir("");
      heroe.scrollIntoView({ block: "start", behavior: ue ? "instant" : "smooth" });
      campo.focus({ preventScroll: true });
    });
    cierre.append(X("h2", { class: "ihx-h2", id: "ihx-closing-title" }, Q(T2.closing)), otra);
    raiz.append(heroe, plazos, perfiles, taller, metodo, cierre);
    inicio.append(raiz);
    Z.append(inicio);
    // Enlaces como /?lang=es#plazos: la portada se abre en esa parte.
    const parte = ["plazos", "perfiles", "herramientas", "como-funciona"].includes(U().route) && document.getElementById(U().route);
    if (parte) setTimeout(() => parte.scrollIntoView({ block: "start" }), 60);
  }
  var temporadaRnt = () => new Date(Date.now() - 18e6).getUTCMonth() < 3;
  {
    const cab = document.querySelector("body > header.bar");
    if (cab && "true" !== document.body.dataset.ihaGlassBound) {
      document.body.dataset.ihaGlassBound = "true";
      const alto = () => {
          const h2 = cab.getBoundingClientRect().height;
          h2 > 0 && document.documentElement.style.setProperty("--iha-glass-h", Math.ceil(h2) + "px");
        },
        baja = () => document.body.classList.toggle("iha-glass-scrolled", scrollY > 24);
      alto();
      baja();
      addEventListener("resize", alto, { passive: true });
      addEventListener("scroll", baja, { passive: true });
      "undefined" != typeof ResizeObserver && new ResizeObserver(alto).observe(cab);
    }
  }
  (document.querySelectorAll("[data-legal]").forEach((e2) => {
    e2.hidden = false;
  }),
    window.addEventListener("hashchange", () => Za(false)),
    Za(true),
    Z.childElementCount || Ae());

})();
