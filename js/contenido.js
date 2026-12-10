/* Bajo la Lupa · contenido.js: todo el texto del juego (contrato 6.1), sin lógica. Fuentes: revisiones/VERIFICACION_FUENTES.md. */
(function (raiz) {
 "use strict";
 var BLL = raiz.BLL = raiz.BLL || {};
  function L(u) { return "<a href=\"" + u + "\" target=\"_blank\" rel=\"noopener noreferrer\">" + u + "</a>"; }

 BLL.contenido = {

  meta: {
   titulo: "Bajo la Lupa",
   subtitulo: "El misterio de las noticias falsas",
   lema: "Si no puedo comprobarlo, no lo comparto",
   autoras: [
    "Tatiana Andrea Villamizar Delgado",
    "Anyeli Vanessa Ramírez Núñez",
    "Melissa Yasira Hernández Rodríguez"
   ],
   programa: "Licenciatura en Humanidades y Lengua Castellana",
   universidad: "Universidad de Pamplona",
   asignatura: "Lengua Castellana y Didáctica Virtual",
   docente: "Juan Carlos Bermúdez",
   anio: 2026,
   tipo: "Recurso Educativo Abierto (REA), juego serio de navegador",
   area: "Lengua Castellana; educación básica secundaria (9.º) y media (10.º y 11.º).",
   requisitos: "Navegador actualizado; no requiere conexión, instalación ni cuenta.",
   privacidad: "El recurso no recopila ni envía datos. El nombre o alias y las respuestas permanecen en el dispositivo y se eliminan al cerrar la pestaña o al reiniciar.",
   licencia: "Esta obra está bajo una licencia Creative Commons Atribución/Reconocimiento-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0). Puedes usarla, adaptarla y distribuirla sin fines comerciales, citando a las autoras y compartiendo las obras derivadas con la misma licencia.",
   licenciaUrl: "https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es",
   declaracionIA: "La estructura web, el código interactivo y las ilustraciones se desarrollaron con apoyo de asistentes de IA (2026), con supervisión y validación pedagógica de las autoras. Las escenas tridimensionales se modelaron y renderizaron para este recurso. La ilustración del caso 2 es una recreación: no reproduce la fotografía original.",
   comoCitar: "Villamizar Delgado, T. A., Ramírez Núñez, A. V., y Hernández Rodríguez, M. Y. (2026). <em>Bajo la Lupa: El misterio de las noticias falsas</em> [Recurso educativo abierto]. Universidad de Pamplona.",
   pie: "Bajo la Lupa · Recurso Educativo Abierto · Universidad de Pamplona, 2026 · CC BY-NC-SA 4.0"
  },

  ui: {
   ingreso: {
    eyebrow: "UNIDAD DE VERIFICACIÓN",
    titulo: "Abre tu expediente",
    texto: "En esta unidad no adivinamos: observamos, contrastamos y decidimos con evidencia. Tienes cinco casos por resolver. Las pistas no te darán la respuesta; te dirán dónde mirar.",
    campoEtiqueta: "Nombre o alias",
    campoAyuda: "Aparecerá en tu expediente final. No se envía a ningún lugar: se queda en este dispositivo y se borra al cerrar la pestaña o al reiniciar.",
    campoMax: 60,
    campoError: "Escribe un nombre o alias para abrir tu expediente.",
    botonPrimario: "Abrir el primer caso",
    botonSecundario: "Cómo funciona",
    sesionGuardada: "Tienes un expediente en curso a nombre de {nombre}.",
    continuar: "Continuar",
    borrarYEmpezar: "Borrar y empezar de nuevo"
   },
   dialogos: {
    comoFunciona: "Cómo funciona",
    glosario: "Glosario",
    ficha: "Ficha y referencias",
    cerrar: "Cerrar"
   },
   hud: {
    credibilidad: "Credibilidad {n} de 3",
    credibilidadAccesible: "Credibilidad: {n} de 3",
    puntaje: "Puntaje {p} de 5,00",
    progreso: "Caso {n} de 5",
    mapa: "Mapa",
    glosario: "Glosario",
    sonidoOff: "Sonido: desactivado",
    sonidoOn: "Sonido: activado",
    tema: "Tema",
    temaClaro: "Tema claro",
    temaOscuro: "Tema oscuro",
    reiniciar: "Reiniciar"
   },
   mapa: {
    eyebrow: "TABLERO DE CASOS",
    titulo: "Ruta de la investigación",
    contador: "{n} de 5 casos cerrados",
    analista: "Analista: {nombre}",
    estados: {
     disponible: "Disponible",
     enCurso: "En curso",
     cerrado: "Cerrado · {puntos}",
     bloqueado: "Bloqueado: cierra antes el caso {n}"
    },
    bloqueadoAviso: "Cierra el caso {n} para abrir este.",
    puntosCardinales: ["N", "E", "S", "O"]
   },
   micro: {
    comprobar: "Comprobar decisión",
    sinSeleccion: "Elige una opción antes de comprobar.",
    retroAcierto: "Acierto",
    retroPista: "Pista",
    retroAviso: "Aviso",
    yaDescartada: "Ya la descartaste",
    casoCerrado: "CASO CERRADO",
    volverMapa: "Volver al mapa",
    abrirSiguiente: "Abrir el caso {n}",
    simulado: "Material simulado con fines didácticos",
    casoReal: "Caso real · Colombia"
   },
   reinicio: {
    titulo: "¿Reiniciar la investigación?",
    texto: "Se borrarán el nombre, las respuestas, el argumento y las reflexiones de este dispositivo. No se puede deshacer.",
    confirmar: "Sí, borrar todo",
    cancelar: "Cancelar"
   },
   pausa: {
    eyebrow: "CASO SUSPENDIDO",
    cierre: "Método repasado. Recuperas 2 puntos de credibilidad. La pausa queda registrada en tu expediente.",
    retomar: "Retomar el caso"
   },
   resultados: {
    eyebrow: "INVESTIGACIÓN TERMINADA",
    titulo: "Expediente de {nombre}",
    puntaje: "{total} de 5,00",
    provisional: "Incluye {x} provisionales del argumento del caso 4, que tu docente confirma con la rúbrica.",
    medallaDistincion: "Con distinción",
    medallaNoObtenida: "No obtenida: cerraste el caso al tercer intento o después.",
    medallaQuizNoObtenida: "No obtenida: se necesitan al menos 4 de 5 aciertos.",
    medallaObtenida: "Obtenida",
    reflexionAyuda: "Tu docente leerá estas respuestas en el expediente.",
    reflexionTitulo: "Reflexión final",
    acciones: {
     copiar: "Copiar expediente",
     descargar: "Descargar (.txt)",
     imprimir: "Imprimir o guardar como PDF",
     compartir: "Compartir expediente",
     reiniciar: "Reiniciar y borrar mis datos"
    },
    cuadroAyuda: "Si los botones no funcionan en tu navegador, selecciona este texto y cópialo.",
    avisoCopiado: "Expediente copiado.",
    avisoNoCopiado: "No se pudo copiar automáticamente. Selecciona el texto del cuadro y cópialo.",
    avisoDescarga: "Descarga iniciada."
   }
  },

  comoFunciona: [
   "Resuelve los cinco casos en orden. Cada uno se abre cuando cierras el anterior.",
   "En cada caso examinas pistas y tomas una decisión calificada. Si aciertas al primer intento obtienes 0,75. Cada intento fallido descuenta 0,25, hasta un mínimo de 0,25.",
   "Empiezas con 3 puntos de credibilidad. Cada decisión equivocada te cuesta uno. Si te quedas sin credibilidad, el caso se suspende y pasas por una pausa de método antes de continuar.",
   "En el caso 4 redactas un argumento que vale 1,00. Una parte se califica automáticamente y la otra queda como provisional hasta que tu docente la valore con la rúbrica.",
   "El caso 5 es una prueba de cinco preguntas con un solo intento.",
   "Al final recibes tu puntaje sobre 5,00, tu rango y un expediente que puedes copiar, descargar o imprimir."
  ],

  glosario: [
   { termino: "Alfabetización mediática e informacional (AMI)", definicion: "Competencias para buscar, evaluar, usar y crear información de forma crítica y ética (Wilson et al., 2011)." },
   { termino: "Desinformación", definicion: "Información falsa que se comparte a sabiendas para causar daño (Wardle y Derakhshan, 2017)." },
   { termino: "Información errónea", definicion: "Información falsa que se comparte sin intención de causar daño (Wardle y Derakhshan, 2017)." },
   { termino: "Contexto falso", definicion: "Contenido auténtico que se comparte con información contextual falsa, por ejemplo una foto real con fecha o lugar equivocados (Wardle y Derakhshan, 2017)." },
   { termino: "Lectura lateral", definicion: "Salir de la página o publicación para averiguar en otras fuentes quién está detrás y qué respaldo tiene (Wineburg y McGrew, 2019)." },
   { termino: "Búsqueda inversa de imágenes", definicion: "Buscar a partir de una imagen para encontrar dónde y cuándo se publicó antes." },
   { termino: "Fuente verificable", definicion: "La que identifica quién la emite, cuándo, y dónde puede consultarse." },
   { termino: "Verificación", definicion: "Proceso de comprobar un contenido con evidencia antes de darlo por cierto o compartirlo." }
  ],

  casos: {

   m1: {
    codigo: "CASO 1 · EXPEDIENTE 01",
    titulo: "El titular sospechoso",
    etiqueta: "Material simulado con fines didácticos",
    contexto: "Son las 9:40 p. m. En el grupo de mensajería del curso aparecen tres titulares reenviados en menos de un minuto. Nadie sabe de dónde salieron.",
    pregunta: "¿Cuál de estos titulares reúne más señales de desinformación?",
    titulares: [
     {
      id: "m1-t1",
      texto: "¡URGENTE! ¡COMPARTE ANTES DE QUE LO BORREN! Mañana cierran todos los colegios.",
      correcta: true,
      sub: {
       pregunta: "¿Qué rasgo explica mejor por qué este titular resulta sospechoso?",
       opciones: [
        { id: "m1-t1-a", texto: "Usa urgencia y mayúsculas sostenidas, y presiona para reenviar sin citar ninguna fuente.", coherente: true, pista: null },
        { id: "m1-t1-b", texto: "Incluye una fecha precisa, la entidad responsable y datos que cualquiera puede comprobar.", coherente: false, pista: "Vuelve a leer el titular palabra por palabra. ¿Dónde aparece la entidad que lo afirma? ¿Hay alguna fecha concreta además de “mañana”?" },
        { id: "m1-t1-c", texto: "Mantiene un tono neutral y mesurado, propio de un informe técnico o de un boletín oficial.", coherente: false, pista: "Fíjate en los signos de exclamación y en las mayúsculas. ¿Qué emoción busca provocar en quien lo lee?" }
       ]
      }
     },
     {
      id: "m1-t2",
      texto: "La Alcaldía publica el calendario de actividades culturales para el próximo mes.",
      correcta: false,
      sub: {
       pregunta: "¿Por qué este titular no tiene el tono de una cadena engañosa?",
       opciones: [
        { id: "m1-t2-a", texto: "Atribuye la información a una entidad identificable, sin presión ni alarma.", coherente: true, pista: null },
        { id: "m1-t2-b", texto: "Exige reenviarlo de inmediato a todos los contactos para no perder un beneficio.", coherente: false, pista: "Busca en el titular alguna orden dirigida a ti. ¿Te pide hacer algo con prisa?" },
        { id: "m1-t2-c", texto: "Usa mayúsculas sostenidas y signos de exclamación para generar miedo en quien lee.", coherente: false, pista: "Mira cómo está escrito, letra por letra. ¿Coincide con lo que afirma esta opción?" }
       ]
      }
     },
     {
      id: "m1-t3",
      texto: "El Ministerio de Educación presenta nuevas orientaciones para las instituciones educativas.",
      correcta: false,
      sub: {
       pregunta: "¿Cómo se caracteriza este titular frente a uno engañoso?",
       opciones: [
        { id: "m1-t3-a", texto: "Nombra a un actor institucional y describe una acción informativa, sin urgencia ni alarma.", coherente: true, pista: null },
        { id: "m1-t3-b", texto: "Es una cadena anónima que promete premios o lanza alertas para que la reenvíes cuanto antes.", coherente: false, pista: "¿El titular dice quién presenta las orientaciones? Entonces, ¿es anónimo?" },
        { id: "m1-t3-c", texto: "Anuncia un cierre masivo de instituciones sin citar ninguna fuente que se pueda verificar.", coherente: false, pista: "Revisa de qué habla este titular. ¿Menciona algún cierre?" }
       ]
      }
     }
    ],
    retro: {
     acierto: "Caso cerrado. Identificaste el patrón: urgencia artificial, mayúsculas sostenidas, llamado a reenviar y ninguna fuente. Estas señales no prueban por sí solas que un contenido sea falso, pero sí indican que debes detenerte y verificar antes de compartir.",
     coherenteNoCorrecta: "Tu lectura de este titular es acertada: nombra a quien emite la información y no presiona a nadie. Eso no lo hace verdadero, pero sí verificable. Por eso mismo no es el que reúne más señales de alerta. Compara de nuevo los tres: ¿cuál te pide actuar antes de pensar?"
    },
    senales: {
     titulo: "Marca las señales",
     enunciado: "Selecciona todas las señales de alerta que sí están en el titular.",
     resultado: "Identificaste {n} de 5 señales presentes.",
     items: [
      { id: "s1", texto: "Apelación a la urgencia", presente: true, explicacion: "Empieza con “¡URGENTE!” para que reacciones antes de pensar." },
      { id: "s2", texto: "Mayúsculas sostenidas", presente: true, explicacion: "Imitan un grito; buscan impacto, no claridad." },
      { id: "s3", texto: "Llamado a reenviar", presente: true, explicacion: "“Comparte antes de que lo borren” convierte a quien lee en distribuidor." },
      { id: "s4", texto: "Generalización sin matices", presente: true, explicacion: "“Todos los colegios”: ni cuáles, ni dónde, ni por decisión de quién." },
      { id: "s5", texto: "Ausencia de fuente", presente: true, explicacion: "No dice quién lo afirma ni dónde consultarlo." },
      { id: "s6", texto: "Cita a la entidad que tomó la decisión", presente: false, explicacion: "No aparece: el titular no nombra a ninguna entidad que haya tomado la decisión." },
      { id: "s7", texto: "Incluye un enlace a un comunicado", presente: false, explicacion: "No aparece: el titular no trae enlace ni remite a ningún comunicado." }
     ]
    }
   },

   m2: {
    codigo: "CASO 2 · EXPEDIENTE 02",
    titulo: "La imagen fuera de contexto",
    etiqueta: "Caso real · Colombia",
    contexto: "El 21 de noviembre de 2019, día de movilizaciones en Colombia, una fotografía de una avenida de Bogotá colmada de manifestantes empezó a circular en redes sociales como si se hubiera tomado ese mismo día.",
    pieImagen: "Recreación ilustrada. No es la fotografía original, que está protegida por derechos de autor.",
    fichaTitulo: "Ficha de archivo",
    ficha: [
     { campo: "Lugar", valor: "Bogotá, Colombia (calle 72 con carrera Séptima).", fuente: "El Espectador, 2019" },
     { campo: "Fecha original", valor: "4 de febrero de 2008.", fuente: "El Espectador, 2019; Semana, 2018" },
     { campo: "Evento", valor: "Marcha «Un millón de voces contra las FARC».", fuente: "Semana, 2018" },
     { campo: "Fuente fotográfica", valor: "Revista Semana; fotografía atribuida a Juan Carlos Sierra.", fuente: "El Espectador, 2019" },
     { campo: "Circulación engañosa", valor: "Se compartió en Twitter y Facebook el 21 de noviembre de 2019 como si mostrara las movilizaciones de ese día.", fuente: "El Espectador, 2019" },
     { campo: "Verificación publicada", valor: "El Espectador, 21 de noviembre de 2019.", fuente: "El Espectador, 2019" }
    ],
    pistasTitulo: "Pistas bajo la lupa",
    pistas: [
     { id: "p1", titulo: "El clima", texto: "En la imagen se ve un día soleado. El 21 de noviembre de 2019 hubo nubes y lluvia en Bogotá (Redacción Bogotá, 2019)." },
     { id: "p2", titulo: "El archivo", texto: "La misma fotografía acompaña textos de la revista Semana sobre la marcha del 4 de febrero de 2008 (Redacción Bogotá, 2019)." },
     { id: "p3", titulo: "La publicación", texto: "El mensaje viral no dice quién tomó la foto ni cuándo. Solo afirma que es “de hoy”." }
    ],
    decision: {
     pregunta: "Si alguien publica esta fotografía de 2008 afirmando que es de noviembre de 2019, ¿qué problema de información se presenta?",
     opciones: [
      { id: "m2-a", texto: "Contexto falso: la imagen es auténtica, pero se atribuye a otro momento.", correcta: true, pista: null },
      { id: "m2-b", texto: "Contenido fabricado: la fotografía fue creada o manipulada en 2019.", correcta: false, pista: "Revisa la ficha de archivo. ¿La imagen existía antes de 2019? Si existía, el problema no está en la foto, sino en lo que se dice de ella." },
      { id: "m2-c", texto: "Ninguno: una foto de una movilización sirve para ilustrar cualquier otra.", correcta: false, pista: "Piensa en quien la recibe. ¿La publicación la presenta como una ilustración o como prueba de lo que pasó ese día?" },
      { id: "m2-d", texto: "Sátira: la publicación solo busca hacer humor y no pretende engañar a nadie.", correcta: false, pista: "Lee otra vez cómo se presentó la imagen. ¿Hay alguna marca de humor o se ofrece como un hecho?" }
     ]
    },
    retro: {
     acierto: "Caso cerrado. La fotografía es auténtica; lo falso es el contexto. Wardle y Derakhshan (2017) llaman a esto “contexto falso”: contenido genuino que se comparte con información contextual falsa. Dos precisiones: quien la reenvió de buena fe difundió información errónea sin proponérselo, y que la foto sea de 2008 no dice nada sobre el tamaño de las movilizaciones de 2019; solo dice que esa imagen no sirve como prueba."
    },
    metodo: {
     titulo: "El método",
     pregunta: "¿Qué técnica te permitiría comprobar por tu cuenta la fecha de una imagen?",
     opciones: [
      { id: "m2-met-a", texto: "Hacer una búsqueda inversa para ver dónde y cuándo se publicó antes.", correcta: true, retro: "Es el cuarto movimiento del método: rastrear el contexto original (Caulfield, 2019)." },
      { id: "m2-met-b", texto: "Contar cuántas veces se ha compartido y cuántas reacciones acumula.", correcta: false, retro: "El alcance mide difusión, no veracidad." },
      { id: "m2-met-c", texto: "Preguntar en el mismo grupo de mensajería si alguien cree que es real.", correcta: false, retro: "Una opinión no es una comprobación. Necesitas una fuente externa a la cadena." }
     ]
    }
   },

   m3: {
    codigo: "CASO 3 · EXPEDIENTE 03",
    titulo: "El laberinto de las fuentes",
    etiqueta: "Material simulado con fines didácticos",
    contexto: "El rumor del caso 1 creció. Ahora hay dos piezas sobre la mesa y dicen cosas distintas.",
    piezas: {
     publicacion: {
      rotulo: "Pieza A · Publicación en red social",
      cuenta: "Noticias del Barrio 24/7",
      texto: "CONFIRMADO: desde el lunes no hay clases en ningún colegio del municipio. Pásalo.",
      compartido: "2.340 veces compartido",
      nota: "Sin enlace ni fuente."
     },
     circular: {
      rotulo: "Pieza B · Documento institucional",
      emisor: "Secretaría de Educación Municipal",
      numero: "Circular n.º 014",
      fecha: "Fecha de expedición: 3 de marzo",
      asunto: "Asunto: calendario académico",
      texto: "“Las clases continúan con normalidad en todas las instituciones educativas. El viernes habrá jornada pedagógica para docentes de 12:00 m. a 2:00 p. m.”",
      firma: "Firma: Secretaría de Educación",
      consulta: "Consulta: sitio web oficial de la Alcaldía."
     }
    },
    tablaTitulo: "Tabla de contraste",
    tablaEnunciado: "Para cada criterio, elige a qué pieza corresponde.",
    tablaOpciones: [
     { id: "publicacion", texto: "La publicación" },
     { id: "circular", texto: "La circular" },
     { id: "ambas", texto: "Ambas" },
     { id: "ninguna", texto: "Ninguna" }
    ],
    tabla: [
     { id: "c1", criterio: "Tiene un emisor identificable y responsable (entidad, cargo o firma).", respuesta: "circular", explicacion: "La publicación tiene un nombre de cuenta, pero nadie responde por ella." },
     { id: "c2", criterio: "Indica cuándo se expidió.", respuesta: "circular", explicacion: "La circular trae su fecha de expedición; la publicación no indica cuándo se produjo la información." },
     { id: "c3", criterio: "Puede consultarse en un canal oficial.", respuesta: "circular", explicacion: "La circular remite al sitio web oficial de la Alcaldía; la publicación no ofrece enlace ni fuente." },
     { id: "c4", criterio: "Llega a mucha gente en muy poco tiempo.", respuesta: "publicacion", explicacion: "Alcance no es fiabilidad: 2.340 personas pueden compartir un error." },
     { id: "c5", criterio: "Debe leerse completa y con sentido crítico.", respuesta: "ambas", explicacion: "Una fuente institucional también puede equivocarse o quedar desactualizada; la diferencia es que se le puede pedir cuentas." }
    ],
    decision: {
     pregunta: "¿Por qué un documento institucional que se puede consultar es clave frente a una afirmación que circula en redes?",
     opciones: [
      { id: "m3-a", texto: "Porque permite identificar emisor, fecha y contenido formal, y con eso contrastar lo que circula.", correcta: true, pista: null },
      { id: "m3-b", texto: "Porque todo lo que aparece en un documento oficial es verdadero y no necesita leerse completo.", correcta: false, pista: "Cuidado con la confianza automática. Piensa en lo que un documento te permite comprobar, no en lo que te obliga a creer." },
      { id: "m3-c", texto: "Porque evita que las personas hagan preguntas o pierdan tiempo verificando datos por su cuenta.", correcta: false, pista: "Verificar es hacer preguntas. Un documento con emisor y fecha, ¿cierra las preguntas o te da con qué responderlas?" },
      { id: "m3-d", texto: "Porque las instituciones siempre publican la información antes de que llegue a las redes sociales.", correcta: false, pista: "La rapidez no es el criterio. Vuelve a la tabla de contraste: ¿qué tenía la circular que no tenía la publicación?" }
     ]
    },
    retro: {
     acierto: "Caso cerrado. Un documento institucional no es verdadero por ser institucional: es verificable, porque tiene emisor, fecha y un canal donde consultarlo. Salir de la publicación para revisar qué dicen otras fuentes es lo que Wineburg y McGrew (2019) llaman lectura lateral."
    }
   },

   m4: {
    codigo: "CASO 4 · EXPEDIENTE 04",
    titulo: "El veredicto",
    etiqueta: "Material simulado con fines didácticos",
    caso: "En el salón circula un mensaje por celular que afirma que el colegio cambiará de horario la próxima semana. Aún no existe comunicado oficial ni documento verificable que lo respalde. Nadie sabe quién lo escribió primero.",
    decision: {
     pregunta: "¿Cuál es el veredicto más responsable?",
     opciones: [
      { id: "m4-a", texto: "No hay pruebas suficientes para confirmarlo ni para desmentirlo.", correcta: true, pista: null },
      { id: "m4-b", texto: "Es verdadero, porque varios compañeros ya lo leyeron y lo comentan.", correcta: false, pista: "Que muchas personas lo hayan leído indica alcance, no veracidad. ¿Qué evidencia hay, aparte del propio mensaje?" },
      { id: "m4-c", texto: "Es falso, porque el colegio todavía no ha dicho nada al respecto.", correcta: false, pista: "Para afirmar que algo es falso también necesitas evidencia. ¿Tienes algún comunicado que lo desmienta?" },
      { id: "m4-d", texto: "Es verdadero, porque los cambios de horario son frecuentes en el año.", correcta: false, pista: "Que algo sea posible no lo hace cierto. ¿Qué te falta para pasar de “podría ser” a “está confirmado”?" }
     ]
    },
    retro: {
     acierto: "Veredicto registrado. Suspender el juicio no es indecisión: es lo que corresponde cuando la evidencia no alcanza. Ahora susténtalo.",
     cierre: "Caso cerrado. Tu veredicto, la evidencia que elegiste y tu argumento quedaron en el expediente."
    },
    pasoA: {
     titulo: "Paso A · Evidencia",
     enunciado: "Selecciona las dos afirmaciones que sirven como evidencia para sostener tu veredicto."
    },
    evidencias: [
     { id: "e1", texto: "No existe un comunicado oficial del colegio que confirme el cambio.", valida: true, explicacion: null },
     { id: "e2", texto: "El mensaje no indica quién lo escribió ni de dónde salió la información.", valida: true, explicacion: null },
     { id: "e3", texto: "Varios compañeros lo reenviaron al grupo.", valida: false, explicacion: "Eso describe su difusión, no su veracidad." },
     { id: "e4", texto: "El mensaje está escrito con seguridad y sin errores.", valida: false, explicacion: "La forma del mensaje no prueba su contenido." },
     { id: "e5", texto: "El año pasado también hubo un cambio de horario.", valida: false, explicacion: "Un antecedente hace posible el rumor, pero no lo confirma." }
    ],
    pasoB: {
     titulo: "Paso B · Argumento escrito"
    },
    argumento: {
     enunciado: "Redacta tu argumento en un mínimo de 30 palabras. Incluye tu veredicto, la evidencia que lo sostiene y qué harías antes de compartir el mensaje.",
     ayuda: "Tu docente leerá este texto en el expediente y lo valorará con la rúbrica.",
     minPalabras: 30,
     lista: [
      "Tiene al menos 30 palabras y dos oraciones",
      "Menciona la evidencia (fuente, origen, comunicado o documento)",
      "Propone una acción de verificación (confirmar, consultar, contrastar, comprobar)"
     ],
     contador: "Palabras: {n} de 30",
     faltan: "Te faltan {n} palabras para el mínimo.",
     guardado: "Argumento guardado. Puntaje provisional: {x} de 0,60. Tu docente lo confirma o lo ajusta con la rúbrica."
    },
    accion: {
     titulo: "Tu siguiente paso",
     pregunta: "Y ahora, ¿qué haces?",
     opciones: [
      { id: "m4-acc-a", texto: "Consulto en coordinación o en el canal oficial y no lo reenvío mientras tanto.", correcta: true, retro: null },
      { id: "m4-acc-b", texto: "Lo reenvío al grupo con la nota “no sé si es cierto”, para que cada quien decida.", correcta: false, retro: "Aun con la advertencia, lo estás difundiendo." },
      { id: "m4-acc-c", texto: "Respondo en el grupo que es mentira, para que nadie más lo siga compartiendo.", correcta: false, retro: "Desmentir sin evidencia repite el mismo error en sentido contrario." }
     ]
    }
   },

   m5: {
    codigo: "CASO 5 · ACREDITACIÓN",
    titulo: "La acreditación",
    intro: "Cinco preguntas, un solo intento. No hay pistas ni se pierde credibilidad. Al calificar verás la explicación de cada una.",
    faltan: "Te falta responder: {lista}.",
    resultado: "Acreditación calificada: {n} de 5 aciertos · {puntos} de 1,00.",
    verExpediente: "Ver mi expediente",
    pares: [
     [
      { id: "q1a",
       pregunta: "¿Qué busca un mensaje que empieza con “¡URGENTE!”, usa mayúsculas sostenidas y pide reenviarlo de inmediato?",
       opciones: [
        { id: "q1a-1", texto: "Generar alarma y prisa para que lo compartas sin verificar.", correcta: true },
        { id: "q1a-2", texto: "Entregar un informe oficial que ya pasó por una verificación.", correcta: false },
        { id: "q1a-3", texto: "Mostrar la fecha, el emisor y la firma de una institución.", correcta: false }
       ],
       explicacion: "La urgencia y la presión por reenviar buscan que actúes antes de comprobar." },
      { id: "q1b",
       pregunta: "Una cadena dice: “Reenvía a 10 contactos antes de la medianoche o perderás tu cupo”. ¿Cuál es la señal de alerta más clara?",
       opciones: [
        { id: "q1b-1", texto: "La presión por actuar de inmediato, sin tiempo para comprobar.", correcta: true },
        { id: "q1b-2", texto: "Que el mensaje sea corto, directo y fácil de leer en el celular.", correcta: false },
        { id: "q1b-3", texto: "Que el mensaje trate sobre un trámite propio de la vida escolar.", correcta: false }
       ],
       explicacion: "El plazo artificial es la señal: nadie puede verificar en ese tiempo, y esa es la intención." }
     ],
     [
      { id: "q2a",
       pregunta: "Si una foto de la marcha del 4 de febrero de 2008 en Bogotá se presenta como si fuera de noviembre de 2019, ¿qué ocurre?",
       opciones: [
        { id: "q2a-1", texto: "Queda fuera de contexto: una imagen auténtica de archivo se usa para hablar de otro momento.", correcta: true },
        { id: "q2a-2", texto: "Queda demostrado que la escena ocurrió en noviembre de 2019, el día de las movilizaciones.", correcta: false },
        { id: "q2a-3", texto: "No pasa nada, porque no hace falta revisar la fecha de una foto antes de usarla como prueba.", correcta: false }
       ],
       explicacion: "Es un caso de contexto falso: la imagen es real, la fecha atribuida no." },
      { id: "q2b",
       pregunta: "Recibes una foto impactante “tomada hoy”. ¿Qué comprobación resuelve mejor la duda sobre su fecha?",
       opciones: [
        { id: "q2b-1", texto: "Una búsqueda inversa de la imagen para ver dónde y cuándo se publicó antes.", correcta: true },
        { id: "q2b-2", texto: "Revisar cuántas veces se ha compartido y cuántas reacciones ha recibido.", correcta: false },
        { id: "q2b-3", texto: "Preguntar en el mismo grupo de mensajería si a alguien le parece que es real.", correcta: false }
       ],
       explicacion: "Rastrear la primera publicación muestra si la imagen ya existía antes de “hoy”." }
     ],
     [
      { id: "q3a",
       pregunta: "¿Por qué conviene contrastar una afirmación de redes sociales con un documento institucional?",
       opciones: [
        { id: "q3a-1", texto: "Porque el documento permite verificar origen, fecha y respaldo formal.", correcta: true },
        { id: "q3a-2", texto: "Porque la popularidad en redes reemplaza a las pruebas y a los documentos.", correcta: false },
        { id: "q3a-3", texto: "Porque así se puede reenviar el mensaje sin leer su contenido completo.", correcta: false }
       ],
       explicacion: "Emisor, fecha y canal de consulta son lo que hace verificable a una fuente." },
      { id: "q3b",
       pregunta: "¿Qué hace verificable a una fuente?",
       opciones: [
        { id: "q3b-1", texto: "Que identifique quién la emite, cuándo, y dónde puede consultarse.", correcta: true },
        { id: "q3b-2", texto: "Que tenga una gran cantidad de seguidores y de comentarios.", correcta: false },
        { id: "q3b-3", texto: "Que confirme lo que tú ya pensabas antes de leerla con atención.", correcta: false }
       ],
       explicacion: "Sin emisor, fecha ni lugar de consulta no hay cómo comprobar nada. Preferir lo que confirma lo que ya creemos es sesgo de confirmación." }
     ],
     [
      { id: "q4a",
       pregunta: "Cuando no hay pruebas suficientes para confirmar ni para desmentir una información, ¿qué conviene hacer?",
       opciones: [
        { id: "q4a-1", texto: "Reconocer que faltan pruebas y no compartirla aún.", correcta: true },
        { id: "q4a-2", texto: "Elegir la versión que parezca más probable y difundirla.", correcta: false },
        { id: "q4a-3", texto: "Darla por verdadera y compartirla, por si acaso.", correcta: false }
       ],
       explicacion: "Ante evidencia insuficiente, lo responsable es suspender el juicio y no difundir." },
      { id: "q4b",
       pregunta: "Un compañero asegura que un rumor “es falso”, pero no muestra ninguna evidencia. ¿Qué puedes concluir?",
       opciones: [
        { id: "q4b-1", texto: "Que su afirmación tampoco está comprobada: desmentir también exige evidencia.", correcta: true },
        { id: "q4b-2", texto: "Que el rumor es falso, porque alguien de confianza ya lo negó en el grupo.", correcta: false },
        { id: "q4b-3", texto: "Que el rumor es verdadero, porque alguien insiste tanto en ocultarlo.", correcta: false }
       ],
       explicacion: "Afirmar y negar tienen la misma exigencia: evidencia." }
     ],
     [
      { id: "q5a",
       pregunta: "¿Cuál es la regla de oro de esta unidad de verificación?",
       opciones: [
        { id: "q5a-1", texto: "Si no puedo comprobarlo, no lo comparto.", correcta: true },
        { id: "q5a-2", texto: "Compartir primero y revisar si hay dudas.", correcta: false },
        { id: "q5a-3", texto: "Creer en lo que tenga muchos “me gusta”.", correcta: false }
       ],
       explicacion: "Es el lema del recurso: la verificación va antes de la difusión." },
      { id: "q5b",
       pregunta: "Antes de compartir un contenido, ¿qué pregunta resume mejor el método?",
       opciones: [
        { id: "q5b-1", texto: "¿Quién lo dice, cómo lo sabe y dónde puedo comprobarlo?", correcta: true },
        { id: "q5b-2", texto: "¿A cuántas personas de mi grupo les va a gustar o servir?", correcta: false },
        { id: "q5b-3", texto: "¿Coincide con lo que opinan mis amigos y mi familia?", correcta: false }
       ],
       explicacion: "Fuente, respaldo y posibilidad de comprobación: los tres pilares de la verificación." }
     ]
    ]
   }
  },

  pausa: {
   titulo: "Pausa de método",
   texto: "Te quedaste sin credibilidad. En una unidad de verificación, cuando eso pasa, se detiene el caso y se vuelve al método. Repasa los cuatro movimientos y responde dos preguntas para retomar la investigación con 2 puntos de credibilidad.",
   movimientos: [
    { titulo: "Detente", texto: "Si un contenido te alarma o te indigna, esa emoción es la primera señal para frenar." },
    { titulo: "Investiga la fuente", texto: "Averigua quién lo publica y qué respaldo tiene antes de leerlo a fondo." },
    { titulo: "Busca mejor cobertura", texto: "Sal de la publicación y revisa qué dicen otras fuentes confiables sobre lo mismo. A esto se le llama lectura lateral (Wineburg y McGrew, 2019)." },
    { titulo: "Rastrea el contexto original", texto: "Ubica dónde y cuándo apareció por primera vez la cita, el dato o la imagen." }
   ],
   preguntas: [
    { id: "r1", pregunta: "¿Qué conviene hacer primero ante un mensaje que te alarma?",
     opciones: [
      { id: "r1-a", texto: "Detenerte antes de reaccionar o compartir.", correcta: true, retro: null },
      { id: "r1-b", texto: "Reenviarlo con la nota “por si acaso”.", correcta: false, retro: "Eso es compartir sin verificar, con otra etiqueta." },
      { id: "r1-c", texto: "Buscar quién más lo compartió en tus grupos.", correcta: false, retro: "Saber quién lo difundió no te dice si es cierto." }
     ] },
    { id: "r2", pregunta: "¿Qué significa rastrear el contexto original de una imagen?",
     opciones: [
      { id: "r2-a", texto: "Averiguar dónde y cuándo se publicó por primera vez.", correcta: true, retro: null },
      { id: "r2-b", texto: "Revisar si tiene buena calidad y si se ve sin retoques.", correcta: false, retro: "La nitidez no dice nada sobre la fecha ni el lugar." },
      { id: "r2-c", texto: "Leer los comentarios que dejaron en la publicación.", correcta: false, retro: "Los comentarios son opiniones, no el origen." }
     ] }
   ]
  },

  rangos: [
   { min: 450, nombre: "Lupa de oro · Criterio experto", descripcion: "Analizas titulares, fechas, fuentes y evidencias con rigor antes de compartir. Tu reto ahora es enseñarle el método a alguien más." },
   { min: 350, nombre: "Lupa de plata · Análisis crítico", descripcion: "Reconoces la mayoría de las señales y verificas el contexto. Revisa los casos en los que necesitaste más de un intento." },
   { min: 200, nombre: "Lupa de bronce · Método en formación", descripcion: "Ya identificas varias pistas clave. Fortalece el contraste de fuentes y la búsqueda de evidencia." },
   { min: 0, nombre: "Lupa inicial · Primeras pistas", descripcion: "Diste los primeros pasos. Repasa los cuatro movimientos y vuelve a abrir los casos: cada intento afina tu criterio." }
  ],

  medallas: [
   { id: "med1", nombre: "Ojo de lince", caso: "m1" },
   { id: "med2", nombre: "Contexto en la mira", caso: "m2" },
   { id: "med3", nombre: "Contraste de fuentes", caso: "m3" },
   { id: "med4", nombre: "Veredicto prudente", caso: "m4" },
   { id: "med5", nombre: "Criterio crítico", caso: "m5" }
  ],

  reflexion: [
   "¿Qué señales te hicieron sospechar de un titular o de una cadena?",
   "¿Por qué importa comprobar la fecha y el contexto de una fotografía, como la de la marcha de 2008 en Bogotá?",
   "¿Qué harás antes de compartir un contenido en redes sociales?"
  ],

  expediente: {
   encabezado: "EXPEDIENTE · BAJO LA LUPA: EL MISTERIO DE LAS NOTICIAS FALSAS",
   analista: "Analista",
   fecha: "Fecha",
   puntaje: "PUNTAJE",
   de500: "{total} de 5,00",
   rango: "Rango",
   credibilidadFinal: "Credibilidad final",
   credibilidadDe: "{n} de 3",
   pausas: "Pausas de método",
   desglose: "DESGLOSE",
   intentos: "intentos",
   senales: "señales identificadas",
   tablaContraste: "tabla de contraste",
   aciertos: "aciertos",
   evidencia: "Evidencia seleccionada",
   argumentoProvisional: "Argumento (PROVISIONAL)",
   loConfirma: "lo confirma el docente con la rúbrica",
   medallas: "Medallas",
   argumentoTitulo: "ARGUMENTO DEL CASO 4 ({n} palabras)",
   reflexionTitulo: "REFLEXIÓN FINAL",
   sinResponder: "(Sin responder)",
   valoracion: "VALORACIÓN DOCENTE DEL ARGUMENTO (0,00 a 0,60): ____   PUNTAJE DEFINITIVO: ____",
   nombreArchivo: "Expediente_Bajo_la_Lupa_{alias}.txt"
  },

  referencias: [
   { html: "Caulfield, M. (2019, 19 de junio). <em>SIFT (the four moves)</em>. Hapgood. " + L("https://hapgood.us/2019/06/19/sift-the-four-moves/") },
   { html: "Creative Commons. (s. f.). <em>Atribución/Reconocimiento-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0)</em>. " + L("https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es") },
   { html: "Ireton, C., y Posetti, J. (Eds.). (2018). <em>Journalism, “fake news” &amp; disinformation: Handbook for journalism education and training</em>. UNESCO. " + L("https://unesdoc.unesco.org/ark:/48223/pf0000265552") },
   { html: "Ministerio de Educación Nacional. (2006). <em>Estándares básicos de competencias del lenguaje</em>. " + L("https://www.mineducacion.gov.co/1621/articles-116042_archivo_pdf1.pdf") },
   { html: "Ministerio de Educación Nacional. (2016). <em>Derechos básicos de aprendizaje: Lenguaje</em> (V.2). " + L("https://www.colombiaaprende.edu.co/sites/default/files/files_public/2026-05/dba_lenguaje-min.pdf") },
   { html: "Redacción Bogotá. (2019, 21 de noviembre). Falso, esta imagen de Bogotá no pertenece a la marcha del 21 de noviembre. <em>El Espectador</em>. " + L("https://www.elespectador.com/bogota/falso-esta-imagen-de-bogota-no-pertenece-a-la-marcha-del-21-de-noviembre-article-892256/") },
   { html: "Semana. (2018, 4 de febrero). Diez años del comienzo del fin de las Farc. <em>Semana</em>. " + L("https://www.semana.com/nacion/articulo/diez-anos-de-la-marcha-del-4-de-febrero-de-2008-contra-las-farc/555856") },
   { html: "Wardle, C., y Derakhshan, H. (2017). <em>Information disorder: Toward an interdisciplinary framework for research and policy making</em> (Informe DGI(2017)09). Consejo de Europa. " + L("https://rm.coe.int/information-disorder-toward-an-interdisciplinary-framework-for-researc/168076277c") },
   { html: "Wilson, C., Grizzle, A., Tuazon, R., Akyempong, K., y Cheung, C.-K. (2011). <em>Alfabetización mediática e informacional: Currículum para profesores</em>. UNESCO. " + L("https://unesdoc.unesco.org/ark:/48223/pf0000216099") },
   { html: "Wineburg, S., y McGrew, S. (2019). Lateral reading and the nature of expertise: Reading less and learning more when evaluating digital information. <em>Teachers College Record, 121</em>(11), 1–40. " + L("https://doi.org/10.1177/016146811912101102") }
  ]
 };

 if (typeof module !== "undefined" && module.exports) { module.exports = BLL.contenido; }
})(typeof window !== "undefined" ? window : globalThis);
