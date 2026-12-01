export type Topic = [term: string, definition: string, scenario: string, objective: string];
export type Calculation = [prompt: string, correct: string, optionB: string, optionC: string, optionD: string];
export interface Formula { name: string; display: string; tokens: string[]; }
export interface SubjectQuestion {
  unit: 1 | 2 | 3 | 4;
  stem: string;
  choices: string[];
  correct: string;
  explanation: string;
}
export interface CodeQuestion {
  prompt: string;
  snippet: string;
  choices: string[];
  correct: string;
  explanation: string;
}
export interface Subject {
  name: string;
  description: string;
  topics: Topic[];
  calculations?: Record<number, Calculation>;
  formulas?: Record<number, Formula>;
  codeQuestions?: Record<number, CodeQuestion>;
  questions?: SubjectQuestion[];
}

export const subjects: Subject[] = [
      {
        name: "Administración y Emprendimiento",
        description: "Innovación, gestión empresarial, mercadeo, investigación de mercados y emprendimiento de software.",
        topics: [
          ["Emprendimiento", "Proceso de identificar una oportunidad, organizar recursos y crear valor asumiendo riesgos calculados.", "Una persona detecta una necesidad local, valida la idea y crea una solución sostenible.", "transformar oportunidades en una propuesta de valor viable"],
          ["Innovación", "Implementar una idea nueva o significativamente mejorada que genere valor para usuarios u organizaciones.", "Una empresa rediseña su servicio para reducir tiempos y resolver una necesidad real.", "llevar una idea mejorada a la práctica y producir valor"],
          ["Design Thinking", "Enfoque centrado en las personas que comprende necesidades, define problemas, idea, prototipa y prueba.", "Un equipo entrevista usuarios, formula el problema, crea prototipos y recoge comentarios.", "comprender a los usuarios antes de probar soluciones"],
          ["Lluvia de ideas", "Técnica para generar muchas ideas antes de evaluarlas, promoviendo participación y creatividad.", "El equipo propone opciones libremente y las clasifica después, sin juzgarlas al inicio.", "generar alternativas diversas en una sesión creativa"],
          ["SCAMPER", "Técnica creativa que guía mejoras mediante Sustituir, Combinar, Adaptar, Modificar, Poner en otros usos, Eliminar y Reordenar.", "El equipo explora si puede combinar funciones y eliminar pasos de un producto.", "transformar un producto existente con preguntas orientadoras"],
          ["Investigación de mercados", "Proceso sistemático de definir el problema, recopilar y analizar datos para apoyar decisiones comerciales.", "Antes de lanzar una aplicación, se estudian necesidades, competidores y disposición de pago.", "reducir incertidumbre sobre clientes y mercado con datos"],
          ["Segmentación de mercado", "División del mercado en grupos con características, necesidades o comportamientos similares.", "Una plataforma separa sus usuarios por tamaño de empresa y necesidades de gestión.", "agrupar clientes para adaptar la oferta"],
          ["Mezcla de mercadeo (4P)", "Producto, precio, plaza y promoción: variables coordinadas para llevar una oferta al mercado.", "Una empresa decide qué ofrecer, cuánto cobrar, dónde vender y cómo comunicarlo.", "coordinar producto, precio, distribución y promoción"],
          ["Propuesta de valor", "Beneficio concreto que explica a qué cliente se sirve, qué necesidad se resuelve y por qué la oferta es distinta.", "Una app promete reducir en la mitad el tiempo de programación de citas para clínicas.", "comunicar el beneficio diferencial para un cliente definido"],
          ["Modelo de negocio", "Lógica de cómo una organización crea, entrega y captura valor, incluyendo clientes, ingresos y costos.", "Un servicio define sus segmentos, canales, suscripción, actividades y estructura de costos.", "explicar cómo la empresa crea valor y obtiene ingresos"],
          ["Producto mínimo viable (MVP)", "Versión mínima que permite probar una hipótesis de valor con usuarios y aprender con recursos limitados.", "El equipo lanza una función básica a un grupo pequeño antes de ampliar el producto.", "validar una hipótesis con una versión inicial de bajo costo"],
          ["Análisis DOFA", "Herramienta que organiza fortalezas y debilidades internas, así como oportunidades y amenazas externas.", "Una empresa identifica su equipo experto, falta de capital, mercado creciente y nuevo competidor.", "relacionar factores internos y externos para orientar estrategias"],
          ["Factibilidad del proyecto", "Evaluación de viabilidad técnica, económica, operativa y de mercado antes de comprometer recursos.", "Se verifica que haya tecnología disponible, presupuesto, usuarios y capacidad de operación.", "determinar si una iniciativa puede ejecutarse y sostenerse"],
          ["Comercio electrónico", "Compra, venta o intercambio de bienes y servicios mediante redes y plataformas digitales.", "Un negocio recibe pedidos y pagos por su sitio web y coordina entregas.", "comercializar productos y servicios usando canales digitales"],
          ["Planeación administrativa", "Definir objetivos y cursos de acción, anticipar recursos y establecer cómo medir resultados.", "La dirección establece metas trimestrales, responsables, presupuesto e indicadores.", "establecer objetivos y acciones antes de ejecutar"],
          ["Organización empresarial", "Coordinar tareas, recursos, responsabilidades y relaciones de autoridad para lograr objetivos.", "Una empresa asigna funciones y define a quién reporta cada área.", "estructurar cargos y recursos para realizar el trabajo"],
          ["Liderazgo emprendedor", "Capacidad de orientar, motivar y coordinar personas para avanzar hacia una visión compartida.", "La fundadora escucha al equipo, explica prioridades y elimina obstáculos.", "movilizar al equipo hacia objetivos comunes"],
          ["Mejora continua", "Ciclo repetido de medir procesos, identificar oportunidades, aplicar cambios y verificar resultados.", "Tras revisar errores de entrega, el equipo modifica el flujo y vuelve a medirlos.", "mejorar procesos gradualmente con evidencia"],
          ["Punto de equilibrio", "Nivel de ventas en el que los ingresos totales igualan los costos totales y no hay utilidad ni pérdida.", "El negocio quiere saber cuántas licencias debe vender para cubrir sus costos.", "identificar el nivel de ventas que cubre los costos"],
          ["Retorno sobre la inversión (ROI)", "Indicador que compara el beneficio neto de una inversión con los recursos que se destinaron a ella.", "La gerencia compara la ganancia obtenida con el capital invertido.", "evaluar el beneficio obtenido frente a los recursos invertidos"]
        ],
      },
      {
        name: "Seguridad de Software",
        description: "Principios de seguridad, redes, desarrollo seguro, pruebas y mitigación de vulnerabilidades.",
        topics: [
          ["Confidencialidad, integridad y disponibilidad", "La tríada CIA protege la información contra divulgación, alteración y falta de acceso no autorizadas.", "Una solución cifra datos, detecta cambios indebidos y mantiene copias recuperables.", "proteger datos, mantener su exactitud y asegurar el acceso"],
          ["Autenticación", "Verificación de la identidad declarada por una persona, dispositivo o servicio.", "El sistema valida la identidad antes de iniciar una sesión.", "confirmar quién solicita acceso"],
          ["Autorización", "Determinación de las acciones y recursos permitidos a una identidad ya autenticada.", "Después de iniciar sesión, un usuario solo puede consultar sus propios registros.", "definir qué puede hacer cada identidad"],
          ["Mínimo privilegio", "Conceder únicamente los permisos necesarios para realizar las tareas autorizadas.", "Una cuenta de servicio no recibe permisos de administrador si solo lee datos.", "reducir permisos al mínimo requerido"],
          ["Autenticación multifactor", "Uso de dos o más factores distintos, como conocimiento, posesión o inherencia, para verificar identidad.", "Además de una contraseña, el acceso solicita una clave temporal del dispositivo.", "añadir factores independientes a la verificación de identidad"],
          ["Hash de contraseñas con sal", "Almacenar verificadores mediante una función lenta y adaptativa con sal única, no texto plano ni cifrado reversible.", "La base guarda hashes salados y usa un algoritmo diseñado para contraseñas.", "dificultar la recuperación masiva de contraseñas filtradas"],
          ["TLS", "Protocolo que protege comunicaciones en tránsito mediante cifrado y mecanismos de autenticación e integridad.", "Un navegador establece una conexión HTTPS autenticada para enviar datos.", "proteger la comunicación entre cliente y servidor"],
          ["Consultas parametrizadas", "Separar datos de entrada y estructura SQL para que los valores no se interpreten como instrucciones.", "El repositorio envía una consulta fija y pasa los valores como parámetros.", "mitigar inyección SQL al tratar entradas como datos"],
          ["Cross-Site Scripting (XSS)", "Vulnerabilidad donde contenido no confiable se ejecuta en el navegador de otros usuarios.", "Una aplicación muestra comentarios sin codificarlos según el contexto.", "evitar que datos no confiables se ejecuten como contenido activo"],
          ["Cross-Site Request Forgery (CSRF)", "Ataque que induce al navegador autenticado de una víctima a enviar una acción no deseada.", "Una acción sensible carece de token impredecible y controles de origen.", "verificar que las acciones sensibles fueron iniciadas intencionalmente"],
          ["Control de intentos", "Límite de frecuencia, demoras progresivas y monitoreo reducen abuso automatizado de autenticación.", "Tras varios intentos fallidos, el sistema aplica límites y alertas proporcionadas.", "reducir intentos automatizados sin bloquear usuarios legítimos"],
          ["Defensa en profundidad", "Uso de controles complementarios en varias capas para que una falla no comprometa por sí sola el sistema.", "La aplicación combina validación, permisos, monitoreo, segmentación y copias seguras.", "evitar depender de un único control de seguridad"],
          ["OWASP", "Comunidad abierta que publica recursos y guías para mejorar la seguridad de aplicaciones.", "El equipo consulta recomendaciones reconocidas para revisar riesgos web.", "apoyar el desarrollo seguro con recursos comunitarios"],
          ["Análisis estático (SAST)", "Examen automatizado del código o artefactos sin ejecutar la aplicación.", "El pipeline revisa el código fuente antes de desplegarlo.", "buscar patrones de riesgo analizando el código sin ejecutarlo"],
          ["Análisis dinámico (DAST)", "Evaluación de una aplicación en ejecución desde su interfaz observable, dentro de un alcance autorizado.", "En un entorno de prueba, el equipo revisa respuestas de la aplicación desplegada.", "evaluar el comportamiento de una aplicación en ejecución"],
          ["Validación de entrada", "Comprobar tipo, formato, longitud y rango de los datos conforme a reglas esperadas.", "Un formulario acepta fechas válidas y rechaza valores fuera de rango.", "rechazar o normalizar entradas que incumplen el contrato"],
          ["Copias de seguridad", "Copias verificadas y protegidas que permiten restaurar datos tras pérdida o incidente.", "La organización prueba restauraciones y mantiene copias aisladas del entorno principal.", "recuperar información y servicios tras una pérdida"],
          ["Gestión de parches", "Proceso de priorizar, probar y aplicar actualizaciones que corrigen defectos y vulnerabilidades.", "El responsable evalúa una actualización, la prueba y programa su instalación.", "reducir exposición mediante actualizaciones controladas"],
          ["Riesgo esperado (ALE)", "Estimación de la pérdida que podría acumularse durante un año por una amenaza y su frecuencia.", "Se estima la pérdida por evento y cuántas veces podría ocurrir al año.", "estimar el impacto anual de un riesgo para priorizar controles"],
          ["Tiempo de vida (TTL) de IP", "Campo que limita el número de saltos de un paquete para evitar que circule indefinidamente.", "Cada router reduce el TTL al reenviar el paquete.", "limitar los saltos de un paquete en la red"]
        ],
      },
      {
        name: "Sistemas de Información Gerencial",
        description: "SIG, sistemas de apoyo a decisiones, inteligencia de negocios, infraestructura y gestión de datos.",
        topics: [
          ["Sistema de Información Gerencial (SIG)", "Sistema integrado que transforma datos en información útil para apoyar operaciones, control y decisiones gerenciales.", "Una gerencia consulta informes de ventas, inventario y tendencias para planear.", "convertir datos organizacionales en información útil para decisiones"],
          ["Dato e información", "Un dato es un hecho registrado; la información son datos procesados y contextualizados para un propósito.", "Una lista de cifras se resume por región y periodo para explicar resultados.", "dar contexto y significado a datos para apoyar una decisión"],
          ["Sistema de procesamiento de transacciones (TPS)", "Registra y procesa operaciones rutinarias, detalladas y repetitivas de la organización.", "El sistema registra cada venta, pago y actualización de inventario.", "capturar las transacciones diarias del negocio"],
          ["Sistema de información gerencial (MIS)", "Produce informes periódicos y resumidos que apoyan el seguimiento y control de la gerencia.", "Un jefe recibe un resumen semanal de ventas reales frente al presupuesto.", "entregar informes organizados para monitoreo gerencial"],
          ["Sistema de apoyo a decisiones (DSS)", "Combina datos y modelos para apoyar decisiones semiestructuradas y comparar alternativas.", "Un analista modifica supuestos de demanda para comparar escenarios.", "analizar alternativas con datos y modelos"],
          ["Sistema de información ejecutiva (EIS)", "Presenta indicadores y tendencias resumidas para apoyar decisiones estratégicas de alta dirección.", "La dirección consulta un tablero con metas, excepciones y tendencias.", "ofrecer una visión estratégica resumida a ejecutivos"],
          ["Sistema de apoyo a decisiones grupales (GDSS)", "Facilita colaboración, generación de ideas y evaluación estructurada de decisiones de un grupo.", "Varios directivos aportan opciones y votan sobre prioridades en una sesión compartida.", "mejorar decisiones colaborativas de un grupo"],
          ["ETL", "Proceso de extraer datos de fuentes, transformarlos y cargarlos en un destino analítico.", "Datos de ventas se limpian y estandarizan antes de cargarlos al almacén.", "preparar datos de varias fuentes para su análisis"],
          ["Inteligencia de negocios (BI)", "Prácticas y herramientas para analizar datos y comunicar hallazgos que apoyan decisiones.", "El equipo crea tableros para identificar cambios en ventas y clientes.", "convertir datos en análisis e indicadores accionables"],
          ["Almacén de datos", "Repositorio integrado, histórico y orientado al análisis de información de distintas fuentes.", "La organización consulta años de operaciones sin sobrecargar sus sistemas transaccionales.", "analizar datos históricos integrados de varias áreas"],
          ["Calidad de datos", "Adecuación de los datos a su uso, considerando exactitud, completitud, consistencia y oportunidad.", "Se corrigen duplicados y campos faltantes antes de preparar informes.", "asegurar que los datos sean confiables para el propósito"],
          ["Indicador clave de desempeño (KPI)", "Medida cuantificable vinculada a un objetivo que permite evaluar progreso o resultado.", "El área mide el porcentaje de pedidos entregados a tiempo frente a su meta.", "medir el avance hacia un objetivo definido"],
          ["Retroalimentación gerencial", "Uso de resultados y mediciones para ajustar decisiones, procesos y acciones futuras.", "Tras observar retrasos, el área cambia la planificación y vuelve a medir.", "usar resultados para corregir y mejorar decisiones"],
          ["CRM", "Gestión de relaciones con clientes para organizar interacciones, oportunidades, ventas y servicio.", "El equipo registra contactos y solicitudes para dar seguimiento coherente.", "coordinar la relación y atención de clientes"],
          ["ERP", "Sistema integrado que coordina procesos y datos de áreas como finanzas, compras e inventario.", "Una transacción actualiza inventario y contabilidad dentro de procesos conectados.", "integrar procesos empresariales y compartir datos comunes"],
          ["Infraestructura de TI", "Conjunto de hardware, software, redes, datos y servicios que sostienen los sistemas de información.", "Se planifican servidores, conectividad, almacenamiento y soporte para un SIG.", "proveer la base tecnológica y operativa de los sistemas"],
          ["Decisión estructurada", "Decisión rutinaria y repetible que puede seguir reglas o procedimientos definidos.", "El sistema reordena inventario cuando una cantidad cae bajo un umbral establecido.", "resolver situaciones repetitivas con reglas conocidas"],
          ["Decisión no estructurada", "Decisión novedosa o compleja que requiere juicio, experiencia y análisis de información.", "La dirección evalúa entrar a un mercado nuevo sin una regla única establecida.", "combinar análisis y criterio ante situaciones no rutinarias"],
          ["Productividad", "Relación entre productos o resultados obtenidos y recursos empleados en un periodo.", "El área compara unidades procesadas con horas de trabajo utilizadas.", "relacionar resultados obtenidos con recursos utilizados"],
          ["Retorno de un SIG", "Indicador que compara los beneficios netos atribuibles a un sistema con los recursos invertidos en él.", "La organización compara ahorros verificables con el costo de implantar una plataforma.", "evaluar los beneficios obtenidos frente a los recursos invertidos"]
        ],
      },
      {
        name: "Ingeniería Económica",
        description: "Interés, equivalencia del dinero en el tiempo, evaluación de alternativas, costos y rentabilidad.",
        topics: [
          ["Interés simple", "El interés se calcula solo sobre el capital inicial: I = P × i × n.", "Un préstamo no capitaliza intereses y se calcula sobre el principal original.", "calcular intereses sin capitalizarlos en periodos posteriores"],
          ["Interés compuesto", "Cada periodo el interés se suma al capital: F = P(1 + i)^n.", "Un depósito reinvierte los intereses al cierre de cada periodo.", "considerar intereses ganados sobre intereses anteriores"],
          ["Valor presente (pago único)", "Equivalente actual de un monto futuro: P = F / (1 + i)^n.", "Se descuenta un pago esperado para compararlo con dinero disponible hoy.", "descontar un flujo futuro a una fecha de referencia"],
          ["Valor futuro (pago único)", "Monto equivalente en el futuro: F = P(1 + i)^n.", "Se proyecta cuánto acumulará hoy una inversión con tasa periódica constante.", "capitalizar una suma presente durante varios periodos"],
          ["Anualidad vencida: valor presente", "Para pagos iguales al final de cada periodo: P = A[1 − (1+i)^−n] / i.", "Se comparan cuotas mensuales uniformes pagadas al final de cada mes.", "convertir una serie uniforme de pagos en su equivalente presente"],
          ["Anualidad vencida: valor futuro", "Para pagos iguales al final del periodo: F = A[(1+i)^n − 1] / i.", "Se calcula el saldo que acumulan depósitos uniformes al final de cada periodo.", "acumular una serie uniforme de pagos"],
          ["Tasa nominal y periódica", "La tasa periódica se obtiene dividiendo la tasa nominal anual por el número de capitalizaciones anuales: i = j/m.", "Una tasa nominal anual se capitaliza mensualmente.", "convertir una tasa nominal anual a tasa por periodo"],
          ["Tasa efectiva anual", "Con tasa nominal j capitalizable m veces: i efectiva = (1 + j/m)^m − 1.", "Se comparan dos ofertas con distintas frecuencias de capitalización.", "hallar el rendimiento anual que incorpora capitalización"],
          ["Tasa real e inflación", "Aproximación: tasa real ≈ tasa nominal − inflación; exacta: (1+i)/(1+f) − 1.", "Se quiere expresar el rendimiento descontando el aumento general de precios.", "separar el rendimiento nominal del efecto de inflación"],
          ["Valor Presente Neto (VPN)", "VPN = suma de flujos netos descontados − inversión inicial; acepta valor positivo bajo los supuestos.", "Se descuenta cada flujo de un proyecto y se resta el desembolso inicial.", "medir el valor creado en dinero de hoy por una alternativa"],
          ["Tasa Interna de Retorno (TIR)", "Tasa que hace que el VPN de los flujos de una inversión sea cero.", "Se busca la tasa que iguala el valor presente de ingresos y egresos del proyecto.", "encontrar la tasa de equilibrio del VPN"],
          ["Periodo de recuperación simple", "Tiempo requerido para que los flujos acumulados igualen la inversión inicial, sin descuento.", "La gerencia estima cuándo los ingresos acumulados recuperan el desembolso.", "estimar cuánto tarda en recuperarse el capital inicial"],
          ["Relación beneficio-costo", "Cociente entre valor presente de beneficios y valor presente de costos; una razón mayor que uno indica beneficios superiores.", "Se comparan beneficios descontados con costos descontados usando una misma base.", "comparar beneficios y costos en valor presente"],
          ["Depreciación lineal", "Cargo periódico uniforme: (costo inicial − valor residual) / vida útil.", "Un equipo pierde valor contable de manera uniforme durante su vida estimada.", "asignar el costo depreciable en partes iguales por periodo"],
          ["Costo de oportunidad", "Valor de la mejor alternativa sacrificada al elegir una opción.", "Al usar un local propio para el proyecto se renuncia al alquiler que podría recibirse.", "considerar el beneficio de la mejor opción no elegida"],
          ["Costo de capital", "Rendimiento mínimo requerido que refleja el costo de financiar una inversión y su riesgo.", "Un proyecto debe superar la tasa mínima definida por las fuentes de financiación.", "establecer el rendimiento mínimo para evaluar una inversión"],
          ["Gradiente aritmético", "Serie de flujos que aumenta o disminuye en una cantidad monetaria constante por periodo.", "Los costos de mantenimiento suben $100 cada año.", "modelar cambios periódicos de igual magnitud monetaria"],
          ["Amortización de préstamo", "Distribución de pagos periódicos entre intereses del saldo y reducción del principal.", "Cada cuota cancela intereses del saldo y abona la parte restante al capital.", "describir cómo se paga una deuda durante el tiempo"],
          ["Punto de equilibrio", "Cantidad donde ingresos igualan costos; Q = costos fijos / (precio unitario − costo variable unitario).", "Una empresa estima cuántas unidades debe vender antes de obtener utilidad.", "hallar el volumen que cubre costos fijos y variables"],
          ["Análisis incremental", "Comparación de alternativas basada en diferencias de costos y beneficios relevantes.", "Se decide entre dos equipos comparando únicamente los flujos que cambian.", "evaluar diferencias económicas entre opciones excluyentes"]
        ],
        calculations: {
          0: ["Capital $1.000.000, tasa simple 12% anual, 2 años. ¿Cuánto interés se causa?", "240000", "120000", "254400", "2240000"],
          1: ["Capital $1.000.000, 10% anual compuesto durante 2 años. ¿Valor futuro?", "$1.210.000", "$1.200.000", "$1.100.000", "$1.020.000"],
          2: ["Valor futuro $1.210.000 en 2 años, tasa 10% anual. ¿Valor presente?", "$1.000.000", "$1.100.000", "$1.210.000", "$900.000"],
          3: ["Se invierten $500.000 al 8% compuesto anual durante 3 años. ¿Valor futuro aproximado?", "$629.856", "$620.000", "$540.000", "$648.000"],
          4: ["Pagos de $100.000 al final de cada año por 2 años, tasa 10%. ¿Valor presente aproximado?", "$173.554", "$200.000", "$190.000", "$165.289"],
          5: ["Se depositan $100.000 al final de cada año por 2 años al 10%. ¿Valor futuro?", "$210.000", "$220.000", "$200.000", "$121.000"],
          6: ["Tasa nominal anual 12% capitalizable mensualmente. ¿Tasa periódica mensual?", "1%", "12%", "0,12%", "6%"],
          7: ["Tasa nominal 12% capitalizable mensualmente. ¿Tasa efectiva anual aproximada?", "12,68%", "12,00%", "13,00%", "1,00%"],
          8: ["Tasa nominal 10% e inflación 4%. ¿Tasa real exacta aproximada?", "5,77%", "6,00%", "14,00%", "4,00%"],
          9: ["Inversión inicial $1.000.000; entradas $600.000 al final de cada año por 2 años; i=10%. ¿VPN aproximado?", "$41.322", "$200.000", "$0", "$100.000"],
          10: ["Flujos: −$100.000 hoy y +$110.000 en un año. ¿TIR?", "10%", "11%", "5%", "0%"],
          11: ["Inversión $900.000; entradas uniformes $300.000 por año. ¿Recuperación simple?", "3 años", "2 años", "4 años", "0,33 años"],
          12: ["VP de beneficios $1.200.000; VP de costos $1.000.000. ¿Relación B/C?", "1,2", "0,83", "2,2", "200"],
          13: ["Equipo $1.000.000, residual $100.000, vida 3 años. ¿Depreciación anual lineal?", "$300.000", "$333.333", "$900.000", "$100.000"],
          14: ["Se usa un espacio propio que podría alquilarse por $800.000 al mes. ¿Costo de oportunidad mensual?", "$800.000", "$0", "$1.600.000", "$400.000"],
          15: ["Una inversión de $2.000.000 produce $240.000 anuales. ¿Rendimiento anual sobre el capital?", "12%", "8,3%", "24%", "120%"],
          16: ["Un gradiente inicia con $100 en el año 1 y aumenta $20 cada año. ¿Flujo del año 4?", "$160", "$140", "$180", "$80"],
          17: ["Cuota $500.000; interés del periodo $120.000. ¿Abono al principal?", "$380.000", "$620.000", "$120.000", "$500.000"],
          18: ["Costos fijos $600.000; precio $20.000; costo variable $12.000. ¿Punto de equilibrio?", "75 unidades", "60 unidades", "100 unidades", "50 unidades"],
          19: ["Alternativa A cuesta $1.000.000; B cuesta $1.150.000 y ahorra $200.000. ¿Ahorro incremental neto de B?", "$50.000", "$200.000", "$150.000", "$350.000"]
        },
        formulas: {
          0: { name: "Interés simple", display: "I = P × i × n", tokens: ["I", "=", "P", "×", "i", "×", "n"] },
          1: { name: "Interés compuesto", display: "F = P × (1 + i)ⁿ", tokens: ["F", "=", "P", "×", "(", "1", "+", "i", ")", "^", "n"] },
          2: { name: "Valor presente", display: "P = F ÷ (1 + i)ⁿ", tokens: ["P", "=", "F", "÷", "(", "1", "+", "i", ")", "^", "n"] },
          3: { name: "Valor futuro", display: "F = P × (1 + i)ⁿ", tokens: ["F", "=", "P", "×", "(", "1", "+", "i", ")", "^", "n"] },
          4: { name: "Anualidad vencida · valor presente", display: "P = A × [1 − (1 + i)⁻ⁿ] ÷ i", tokens: ["P", "=", "A", "×", "[1", "−", "(", "1", "+", "i", ")", "^", "−n", "]", "÷", "i"] },
          5: { name: "Anualidad vencida · valor futuro", display: "F = A × [(1 + i)ⁿ − 1] ÷ i", tokens: ["F", "=", "A", "×", "[(", "1", "+", "i", ")", "^", "n", "−", "1]", "÷", "i"] },
          6: { name: "Tasa periódica", display: "i = j ÷ m", tokens: ["i", "=", "j", "÷", "m"] },
          7: { name: "Tasa efectiva anual", display: "iₑ = (1 + j ÷ m)ᵐ − 1", tokens: ["ie", "=", "(", "1", "+", "j", "÷", "m", ")", "^", "m", "−", "1"] },
          8: { name: "Tasa real", display: "iᵣ = (1 + i) ÷ (1 + f) − 1", tokens: ["ir", "=", "(", "1", "+", "i", ")", "÷", "(", "1", "+", "f", ")", "−", "1"] },
          9: { name: "Valor Presente Neto", display: "VPN = Σ [FCₜ ÷ (1 + i)ᵗ] − I₀", tokens: ["VPN", "=", "Σ", "[FCt", "÷", "(", "1", "+", "i", ")", "^", "t]", "−", "I0"] },
          10: { name: "Tasa Interna de Retorno", display: "VPN(i = TIR) = 0", tokens: ["VPN", "(", "i", "=", "TIR", ")", "=", "0"] },
          11: { name: "Recuperación simple", display: "Periodo = inversión inicial ÷ flujo anual", tokens: ["Periodo", "=", "inversión", "÷", "flujo anual"] },
          12: { name: "Relación beneficio-costo", display: "B/C = VP beneficios ÷ VP costos", tokens: ["B/C", "=", "VP beneficios", "÷", "VP costos"] },
          13: { name: "Depreciación lineal", display: "D = (C − VR) ÷ n", tokens: ["D", "=", "(", "C", "−", "VR", ")", "÷", "n"] },
          14: { name: "Costo de oportunidad", display: "Costo = valor de la mejor alternativa no elegida", tokens: ["Costo", "=", "valor", "de", "la", "mejor", "alternativa", "no elegida"] },
          15: { name: "Rendimiento sobre capital", display: "Rendimiento = beneficio anual ÷ capital × 100%", tokens: ["Rendimiento", "=", "beneficio anual", "÷", "capital", "×", "100%"] },
          16: { name: "Gradiente aritmético", display: "Aₜ = A₁ + (t − 1) × G", tokens: ["At", "=", "A1", "+", "(", "t", "−", "1", ")", "×", "G"] },
          17: { name: "Abono a capital", display: "Abono = cuota − interés del periodo", tokens: ["Abono", "=", "cuota", "−", "interés"] },
          18: { name: "Punto de equilibrio", display: "Qₑ = CF ÷ (P − CVᵤ)", tokens: ["Qe", "=", "CF", "÷", "(", "P", "−", "CVu", ")"] },
          19: { name: "Análisis incremental", display: "Beneficio incremental neto = ahorro adicional − costo adicional", tokens: ["Beneficio neto", "=", "ahorro adicional", "−", "costo adicional"] }
        }
      },
    ];
