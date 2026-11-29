/**
 * PORTAL DE ESTUDIO: COMUNICACIONES DE REDES
 * Plataforma interactiva diseñada para la preparación óptima del examen parcial.
 * Contiene los 7 módulos desglosados, Flashcards, Simulador de Parcial (50+ preguntas),
 * Carta de Smith interactiva y Taller de 9 Ejercicios Prácticos con Solucionario Paso a Paso.
 */

// =============================================================================
// BANCO DE DATOS COMPLETO (7 MÓDULOS TRANSCRITOS DE LOS APUNTES ORIGINALES)
// =============================================================================
const STUDY_MODULES = [
  {
    id: "01",
    name: "01 · Electricidad Básica y Ley de Ohm",
    photo: "../IMG_20261124_093328.jpg",
    questions: [
      {
        id: "01-a",
        q: "Definí tensión, corriente y resistencia, e indicá qué representa cada magnitud en la analogía del agua.",
        ans: "• Tensión (Voltaje - V): Es la fuerza que impulsa o permite el movimiento de electrones de un punto a otro a través de un conductor. Su unidad es el Voltio (V). En la analogía hidráulica representa la presión del agua.\n• Corriente (Intensidad - I): Es la cantidad o flujo de electrones que se desplazan por segundo a través de una sección del conductor. Su unidad es el Amperio (A). En el agua representa el caudal (litros por segundo).\n• Resistencia (R): Es la oposición o dificultad física que ofrecen los materiales al paso de la corriente. Su unidad es el Ohmio (Ω). En el agua representa el estrechamiento o fricción de la tubería.",
        teacherHint: "Para el examen oral: Voltaje = Presión (empuja), Corriente = Caudal (lo que circula), Resistencia = Grifo o caño angosto (lo que frena).",
        photo: "../IMG_20261124_093328.jpg"
      },
      {
        id: "01-b",
        q: "Explicá cómo se relacionan tensión, corriente y resistencia mediante la Ley de Ohm.",
        ans: "La Ley de Ohm establece que en un circuito eléctrico la corriente (I) es directamente proporcional a la tensión aplicada (V) e inversamente proporcional a la resistencia del circuito (R).\nFórmula fundamental: V = I · R  =>  I = V / R.",
        teacherHint: "Visualiza el triángulo de Ohm: tapa la letra que buscas para obtener la fórmula (tapa I y ves V sobre R).",
        photo: "../IMG_20261124_093328.jpg"
      },
      {
        id: "01-c",
        q: "¿Qué ocurre con la corriente si aumenta la tensión y la resistencia permanece constante? Justificá.",
        ans: "Si la tensión (V) aumenta y la resistencia (R) se mantiene fija, la corriente (I) aumenta en la misma proporción. Justificación: según I = V / R, I es directamente proporcional a V. Por ejemplo, si duplicamos la tensión a 2V, la corriente se duplicará a 2I.",
        teacherHint: "A mayor fuerza de empuje con el mismo freno, circularán más electrones.",
        photo: "../IMG_20261124_093328.jpg"
      },
      {
        id: "01-d",
        q: "¿Qué ocurre con la corriente si aumenta la resistencia y la tensión permanece constante? Justificá.",
        ans: "Si la resistencia (R) aumenta manteniendo la tensión (V) constante, la corriente (I) disminuye. Justificación: I es inversamente proporcional a R (I = V / R). A mayor resistencia u obstrucción, menor cantidad de electrones pueden circular.",
        teacherHint: "Si cierras más el grifo sin cambiar la presión del tanque, el caudal de agua baja.",
        photo: "../IMG_20261124_093328.jpg"
      },
      {
        id: "01-e",
        q: "Compará la corriente continua (DC) y la corriente alterna (AC) según su comportamiento en el tiempo.",
        ans: "• Corriente Continua (DC): La tensión y la corriente son constantes e invariables en el tiempo, manteniendo siempre la misma polaridad (por ejemplo, una pila o batería de 5V o 12V; su gráfico V vs t es una línea horizontal recta).\n• Corriente Alterna (AC): La magnitud y el sentido de la corriente varían de forma cíclica y periódica en el tiempo, subiendo a un valor positivo, bajando a cero y pasando a valores negativos (por ejemplo, la red eléctrica domiciliaria de 220V a 50Hz, cuya gráfica es una onda senoidal).",
        teacherHint: "DC viaja siempre en un solo sentido. AC oscila yendo y viniendo alternativamente.",
        photo: "../IMG_20261124_093328.jpg"
      },
      {
        id: "01-f",
        q: "¿Qué significan oscilación y ciclo? ¿En qué se diferencian?",
        ans: "• Oscilación: Es el movimiento repetitivo de vaivén ('ir y volver') de una magnitud o partícula alrededor de un punto central de equilibrio.\n• Ciclo: Es el recorrido completo de una oscilación repetitiva que inicia y finaliza en el mismo punto de fase (por ejemplo: parte de cero, sube al máximo, cruza por cero, baja al mínimo y regresa a cero).\n• Diferencia: Se aprecia en ondas no armónicas o pulsos aislados: pueden presentar oscilaciones sin tener un comportamiento cíclico perfectamente periódico.",
        teacherHint: "Un ciclo es la unidad completa que se repite; la oscilación es el acto físico de vibrar.",
        photo: "../IMG_20261124_093410.jpg"
      },
      {
        id: "01-g",
        q: "¿Qué representa la frecuencia de una señal? Indicá su unidad y el significado de kHz, MHz y GHz.",
        ans: "La frecuencia representa la cantidad de ciclos completos u oscilaciones que realiza una señal en un segundo. Su unidad en el Sistema Internacional es el Hertzio (Hz = 1 ciclo/segundo).\n• 1 kHz (Kilohertzio) = 1.000 Hz (10³ Hz)\n• 1 MHz (Megahertzio) = 1.000.000 Hz (10⁶ Hz)\n• 1 GHz (Gigahertzio) = 1.000.000.000 Hz (10⁹ Hz, mil millones de ciclos por segundo).",
        teacherHint: "En radio y redes celulares usamos MHz y GHz (Wi-Fi en 2.4 GHz y 5 GHz).",
        photo: "../IMG_20261124_093410.jpg"
      },
      {
        id: "01-h",
        q: "¿Qué es el período y qué relación tiene con la frecuencia?",
        ans: "El período (T) es el tiempo exacto que tarda una onda en completar un solo ciclo. Su unidad es el segundo (s). El período y la frecuencia son inversamente proporcionales: T = 1 / f y f = 1 / T. Si la frecuencia aumenta, el período disminuye.",
        teacherHint: "Si una señal oscila más rápido (f alta), cada ciclo dura menos tiempo (T bajo).",
        photo: "../IMG_20261124_093410.jpg"
      },
      {
        id: "01-i",
        q: "¿Qué representa la amplitud de una señal? ¿Puede variar sin que cambie su frecuencia?",
        ans: "La amplitud es el valor máximo o elongación pico que alcanza la señal con respecto a su posición de reposo o punto de equilibrio (0). Representa la intensidad, energía o potencia de la onda. Sí, la amplitud puede variar de forma totalmente independiente sin que la frecuencia cambie (este principio es la base de la modulación AM).",
        teacherHint: "En el dial de una radio AM, el volumen o potencia es la amplitud, mientras que la sintonía es la frecuencia.",
        photo: "../IMG_20261124_093410.jpg"
      },
      {
        id: "01-j",
        q: "Diferenciá frecuencia de velocidad de propagación de una onda.",
        ans: "• Frecuencia (f): Es la rapidez temporal con la que la fuente oscila en un punto fijo (cuántos ciclos hace por segundo, en Hz).\n• Velocidad de propagación (v): Es la rapidez espacial con la que la energía de la onda se desplaza a través del medio físico (en metros/segundo, calculada como v = λ · f).",
        teacherHint: "La frecuencia la define la fuente que genera la señal; la velocidad la define el medio donde viaja.",
        photo: "../IMG_20261124_093410.jpg"
      }
    ]
  },
  {
    id: "02",
    name: "02 · Física de Ondas y Perturbaciones",
    photo: "../IMG_20261124_093410.jpg",
    questions: [
      {
        id: "02-a",
        q: "En el ejemplo de la piedra que cae al agua, ¿por qué no debe confundirse el movimiento del agua con la propagación de la onda?",
        ans: "Porque las ondas transportan ENERGÍA e INFORMACIÓN, NO MATERIA. El agua no viaja hacia la orilla junto con la onda; las partículas de agua únicamente oscilan arriba y abajo en torno a su punto de equilibrio local, mientras que lo que realmente viaja y se expande radialmente es la perturbación energética.",
        teacherHint: "Un corcho en el agua no avanza con la ola, sólo sube y baja en el mismo sitio.",
        photo: "../IMG_20261124_093410.jpg"
      },
      {
        id: "02-b",
        q: "¿Cuál es la diferencia entre la velocidad de fase de la onda y la velocidad de cada partícula del medio?",
        ans: "• Velocidad de fase (v): Es la velocidad con la que se desplaza la forma de onda y su energía a través del espacio (en dirección horizontal en el caso del agua).\n• Velocidad de partícula: Es la velocidad instantánea con la que vibra cada elemento del medio arriba y abajo alrededor de su posición de reposo (en dirección vertical), cambiando continuamente de dirección.",
        teacherHint: "Velocidad de fase es constante hacia adelante; la velocidad de partícula se acelera y frena en vaivén.",
        photo: "../IMG_20261124_093410.jpg"
      },
      {
        id: "02-c",
        q: "Indicá los tres elementos necesarios para que se propague una onda mecánica.",
        ans: "1) Una fuente emisora o perturbación inicial.\n2) Un medio material elástico continuo que transporte la perturbación (agua, aire, cuerda, metal).\n3) Un mecanismo físico o fuerzas intermoleculares restauradoras que conecten las partículas entre sí y permitan transferir la energía.",
        teacherHint: "A diferencia de la luz o las ondas de radio (electromagnéticas), las ondas mecánicas NUNCA se propagan en el vacío.",
        photo: "../IMG_20261124_093422.jpg"
      },
      {
        id: "02-d",
        q: "Explicá la diferencia entre una onda transversal y una longitudinal usando ejemplos.",
        ans: "• Onda Transversal: Las partículas del medio oscilan en dirección perpendicular a la dirección de propagación de la onda. Ejemplo: un pulso en una cuerda tensa o las olas en la superficie del agua.\n• Onda Longitudinal: Las partículas oscilan en la misma dirección (paralela) en que viaja la onda, mediante compresiones y rarefacciones. Ejemplo: las ondas sonoras en el aire.",
        teacherHint: "Transversal = 90° (cuerda hacia arriba, onda hacia adelante). Longitudinal = 0° (resorte o sonido que comprime hacia adelante).",
        photo: "../IMG_20261124_093422.jpg"
      },
      {
        id: "02-e",
        q: "¿Qué es una vibración y alrededor de qué posición se produce?",
        ans: "Una vibración es un movimiento oscilatorio y repetitivo en el tiempo de una partícula o sistema físico alrededor de su posición central de equilibrio estable.",
        teacherHint: "Todo movimiento vibratorio necesita una fuerza que intente devolver la partícula al reposo.",
        photo: "../IMG_20261124_093422.jpg"
      },
      {
        id: "02-f",
        q: "Definí posición de equilibrio e indicá cuándo el desplazamiento es positivo, negativo o cero.",
        ans: "Es el estado de reposo natural de un cuerpo o partícula cuando sobre él no actúa ninguna fuerza neta o perturbación.\n• Desplazamiento = 0: En la posición de equilibrio central.\n• Desplazamiento positivo (+): Cuando la partícula se eleva o desplaza hacia un extremo (cresta o elongación positiva).\n• Desplazamiento negativo (-): Cuando se desplaza en sentido opuesto bajo la línea de equilibrio (valle o elongación negativa).",
        teacherHint: "Imagina el eje cartesiano Y: 0 en el medio, +A arriba y -A abajo.",
        photo: "../IMG_20261124_093422.jpg"
      },
      {
        id: "02-g",
        q: "¿Qué es una perturbación? Explicá cómo un pulso cambia su posición con el paso del tiempo.",
        ans: "Una perturbación es cualquier alteración transitoria del estado de equilibrio natural del medio. Un pulso es una perturbación única y aislada que se desplaza manteniendo su perfil a lo largo del tiempo, de modo que su posición espacial en función del tiempo x(t) avanza a una velocidad constante v según la ecuación x = v · t.",
        teacherHint: "Un solo sacudón a una cuerda es un pulso; sacudidas continuas crean una onda periódica.",
        photo: "../IMG_20261124_093422.jpg"
      },
      {
        id: "02-h",
        q: "¿Qué significa MAS? Explicá por separado las palabras movimiento, armónico y simple.",
        ans: "MAS significa Movimiento Armónico Simple:\n• Movimiento: Porque la posición de la partícula cambia continuamente en función del tiempo.\n• Armónico: Porque la ley matemática que describe su trayectoria se modela mediante funciones trigonométricas armónicas (senos y cosenos) de manera periódica y regular.\n• Simple: Porque se estudia en una sola dimensión espacial y sin considerar pérdidas por rozamiento o fricción (modelo físico ideal).",
        teacherHint: "Es el modelo matemático perfecto sobre el que se construye toda la teoría de ondas.",
        photo: "../IMG_20261124_093422.jpg"
      },
      {
        id: "02-i",
        q: "Describí las etapas de un movimiento periódico desde el equilibrio hasta completar una oscilación.",
        ans: "1. Parte de la posición de equilibrio (0).\n2. Se desplaza hasta alcanzar la amplitud máxima positiva (+A).\n3. Desciende cruzando nuevamente por la posición de equilibrio (0).\n4. Continúa descendiendo hasta alcanzar la amplitud mínima o máxima negativa (-A).\n5. Retorna finalmente a la posición de equilibrio (0), completando 1 ciclo de oscilación para reiniciar el proceso.",
        teacherHint: "Equilibrio -> Cresta -> Equilibrio -> Valle -> Equilibrio = 1 ciclo completo (360° o 2π radianes).",
        photo: "../IMG_20261124_093422.jpg"
      },
      {
        id: "02-j",
        q: "Explicá cómo se relacionan velocidad, longitud de onda y frecuencia, y cómo influyen la tensión y la masa por unidad de longitud en una cuerda.",
        ans: "• Relación cinemática fundamental: v = λ · f. La velocidad es el producto de la longitud de onda y la frecuencia.\n• En una cuerda tensa: la velocidad de propagación está determinada por las propiedades físicas del medio: v = √(Ft / μ), donde Ft es la fuerza de tensión de la cuerda y μ es la densidad lineal de masa (masa/longitud).\n• Conclusión clave: La velocidad de propagación depende EXCLUSIVAMENTE de las propiedades físicas del medio (tensión y masa), y NO depende de qué tan fuerte o rápido sacudas la cuerda.",
        teacherHint: "Pregunta trampa típica de examen: '¿Si muevo la cuerda con más fuerza va más rápido?' ¡FALSO! Solo aumentas la amplitud, la velocidad depende solo de la tensión y grosor de la cuerda.",
        photo: "../IMG_20261124_093422.jpg"
      }
    ]
  },
  {
    id: "03",
    name: "03 · Repaso Integrador de Radiofrecuencia",
    photo: "../IMG_20261124_093422.jpg",
    questions: [
      {
        id: "03-a",
        q: "Explicá cómo se distinguen tensión, corriente y resistencia usando la analogía hidráulica en RF.",
        ans: "• Tensión: Presión del agua que impulsa el flujo.\n• Corriente: Caudal de agua circulante por unidad de tiempo.\n• Resistencia: Obstrucción o reducción de sección que frena el caudal.",
        teacherHint: "En RF, la resistencia se generaliza al concepto de impedancia al incorporar la reactancia.",
        photo: "../IMG_20261124_093422.jpg"
      },
      {
        id: "03-b",
        q: "¿Qué enseña la Ley de Ohm acerca de los efectos de aumentar V o R sobre I?",
        ans: "• Aumentar V manteniendo R constante: aumenta I en forma lineal y directamente proporcional.\n• Aumentar R manteniendo V constante: disminuye I en forma inversamente proporcional.",
        teacherHint: "Fórmula de cabecera: I = V / R.",
        photo: "../IMG_20261124_093437.jpg"
      },
      {
        id: "03-c",
        q: "¿Cómo se diferencian una señal continua (DC) y una señal alterna (AC)?",
        ans: "• DC (Continua): Nivel de voltaje fijo y unidireccional en el tiempo (ej. pila de 5V o batería de 12V).\n• AC (Alterna): Voltaje oscilante senoidal que invierte periódicamente su polaridad y pasa por cero (ej. red de 220V 50Hz domiciliaria o 380V trifásica industrial).",
        teacherHint: "Las señales de telecomunicaciones y radiofrecuencia son siempre corrientes alternas de muy alta frecuencia.",
        photo: "../IMG_20261124_093437.jpg"
      },
      {
        id: "03-d",
        q: "¿Qué relación existe entre oscilación, ciclo y propagación de una onda?",
        ans: "Toda onda en telecomunicaciones integra estas tres propiedades:\n1) Oscilación: Movimiento físico de subir y bajar respecto al equilibrio.\n2) Ciclo: La unidad geométrica repetitiva completa que inicia y termina en el mismo punto.\n3) Propagación: La velocidad con la que la energía electromagnética viaja a través del espacio.",
        teacherHint: "Oscilación = vibración local; Ciclo = patrón repetitivo; Propagación = viaje de la energía.",
        photo: "../IMG_20261124_093437.jpg"
      },
      {
        id: "03-e",
        q: "¿Qué es el período? Explicá qué ocurre con T cuando aumenta f.",
        ans: "El período (T) es el tiempo en segundos para completar 1 ciclo. Si la frecuencia (f) aumenta, el período (T) disminuye porque T = 1 / f.",
        teacherHint: "A mayor número de oscilaciones por segundo, menos tiempo dura cada oscilación.",
        photo: "../IMG_20261124_093437.jpg"
      },
      {
        id: "03-f",
        q: "¿Por qué la amplitud y la frecuencia describen propiedades distintas de una señal?",
        ans: "Porque describen dos dimensiones físicas independientes:\n• La amplitud mide la magnitud o intensidad máxima (la potencia o altura de voltaje en Voltios).\n• La frecuencia mide la cadencia temporal (la rapidez con que se repiten los ciclos por segundo en Hertzios).",
        teacherHint: "Puedes tener una señal de 220V a 50Hz o de 12V a 50Hz: misma frecuencia pero diferente amplitud.",
        photo: "../IMG_20261124_093437.jpg"
      },
      {
        id: "03-g",
        q: "¿En qué se diferencia la velocidad de propagación de la frecuencia de oscilación?",
        ans: "• La velocidad (v en m/s) mide qué tan rápido viaja la energía a través del espacio o cable.\n• La frecuencia (f en Hz) mide el número de repeticiones temporales por segundo que oscila la onda.",
        teacherHint: "En el aire todas las señales de radio viajan a la misma velocidad (velocidad de la luz c), independientemente de su frecuencia.",
        photo: "../IMG_20261124_093437.jpg"
      },
      {
        id: "03-h",
        q: "¿Qué es la longitud de onda y cómo se relaciona con la frecuencia?",
        ans: "La longitud de onda (λ) es la distancia física espacial entre dos crestas o puntos equivalentes consecutivos de la onda (medida en metros o centímetros). Se relaciona de forma inversamente proporcional con la frecuencia: v = λ · f  =>  λ = v / f. A mayor frecuencia, menor longitud de onda.",
        teacherHint: "Antenas de alta frecuencia (como 5G o Wi-Fi) son muy pequeñas porque su longitud de onda es de apenas milímetros o centímetros.",
        photo: "../IMG_20261124_093437.jpg"
      }
    ]
  },
  {
    id: "04",
    name: "04 · ROE (VSWR), Pérdida de Retorno y Reflexión",
    photo: "../IMG_20261124_093445.jpg",
    questions: [
      {
        id: "04-a",
        q: "Describí el recorrido de la energía desde el transmisor hasta la carga en un sistema de RF.",
        ans: "En un sistema de RF, la energía generada en el Transmisor viaja como una 'onda incidente' a través de la Línea de Transmisión (cable coaxial) hacia la Carga (antena). Si la impedancia de la carga no está adaptada, parte de la energía rebota en la carga y viaja en sentido contrario hacia el transmisor como una 'onda reflejada'. La interacción entre la onda incidente y reflejada genera la onda estacionaria observada como ROE.",
        teacherHint: "Esquema mental: [Transmisor] ---> Onda Incidente ---> [Línea] ---> [Carga/Antena]\n                               <--- Onda Reflejada <---",
        photo: "../IMG_20261124_093445.jpg"
      },
      {
        id: "04-b",
        q: "¿Qué significa adaptar impedancias y qué ocurre si ZL es distinta de Z0?",
        ans: "• Adaptar impedancias significa igualar la impedancia de la carga a la impedancia característica de la línea de transmisión (ZL = Z0, comúnmente 50 Ω en telecomunicaciones) para lograr la máxima transferencia de potencia sin que se produzcan rebotes (0% de reflexión).\n• Si ZL ≠ Z0: El medio no es homogéneo eléctricamente, por lo que una fracción de la energía rebota hacia el generador generando ondas reflejadas y elevando la ROE.",
        teacherHint: "Impedancia es la resistencia compleja en corriente alterna. Si no coinciden, hay choque y rebote.",
        photo: "../IMG_20261124_093445.jpg"
      },
      {
        id: "04-c",
        q: "Explicá la analogía de la soga atada a una pared para interpretar una onda reflejada.",
        ans: "Si enviamos un pulso de energía por una soga y el extremo está atado firmemente a una pared rígida, la pared no puede absorber ni continuar el movimiento, por lo que la energía rebota y viaja de regreso hacia nuestras manos. Sentimos el tirón de vuelta: esa onda de regreso es exactamente análoga a la onda reflejada en una línea de RF cuando la carga no está adaptada.",
        teacherHint: "La soga es la línea de transmisión; la pared es una carga no adaptada que hace rebotar la onda.",
        photo: "../IMG_20261124_093445.jpg"
      },
      {
        id: "04-d",
        q: "Explicá por qué la ROE ideal es 1:1 y qué indica que su valor aumente.",
        ans: "• ROE 1:1 (Ideal): Expresa la relación entre el voltaje máximo y mínimo en la línea (Vmax : Vmin). Un valor 1:1 significa que Vmax = Vmin, es decir, no existe onda estacionaria ni onda reflejada (100% de la energía es absorbida e irradiada por la antena).\n• Si la ROE aumenta (ej. 1.5:1, 2:1, 3:1): Indica que un porcentaje creciente de la energía está rebotando. Valores entre 1:1 y 1.5:1 se consideran excelentes; 2:1 es el límite aceptable; valores mayores a 3:1 pueden recalentar y quemar los transistores finales de salida del transmisor.",
        teacherHint: "Fórmula matemática: ROE = (1 + |Γ|) / (1 - |Γ|). Para |Γ|=0, ROE = 1/1 = 1:1.",
        photo: "../IMG_20261124_093445.jpg"
      },
      {
        id: "04-e",
        q: "¿Qué es la pérdida de retorno (Return Loss - RL) y en qué unidad se expresa?",
        ans: "La Pérdida de Retorno (Return Loss) es una medida logarítmica de la atenuación de la señal reflejada en comparación con la señal incidente. Se expresa en decibeles (dB).\nFórmula: RL(dB) = -20 · log₁₀(|Γ|).\nIndica cuántos decibeles por debajo de la potencia incidente se encuentra la potencia reflejada.",
        teacherHint: "Dato clave de examen: Entre MÁS ALTO sea el RL en dB, MEJOR es la adaptación (menos se refleja).",
        photo: "../IMG_20261124_093453.jpg"
      },
      {
        id: "04-f",
        q: "Compará la interpretación de una ROE alta con la de una pérdida de retorno baja.",
        ans: "¡Ambas indican MALA ADAPTACIÓN pero con lecturas inversas!:\n• ROE Alta (ej. 3:1): Es malo, significa que hay mucha onda reflejada.\n• Return Loss Bajo (ej. 6 dB): Es malo, significa que la onda reflejada casi no fue atenuada y regresó con mucha potencia.\n• En cambio, un ROE bajo (1.1:1) y un Return Loss alto (26 dB) indican una adaptación excelente.",
        teacherHint: "Regla mnemotécnica del profesor: ROE lo quieres bajito (cerca de 1); RL lo quieres altísimo (más de 20 dB).",
        photo: "../IMG_20261124_093453.jpg"
      },
      {
        id: "04-g",
        q: "¿Qué relación conceptual existe entre Γ, ROE, pérdida de retorno y potencia reflejada?",
        ans: "El Coeficiente de Reflexión (Γ = (ZL - Z0)/(ZL + Z0)) es la variable madre que vincula todas las magnitudes:\n1. |Γ| determina la amplitud de la reflexión (de 0 a 1).\n2. ROE = (1 + |Γ|) / (1 - |Γ|).\n3. Return Loss (dB) = -20 · log₁₀(|Γ|).\n4. Potencia Reflejada (%) = |Γ|² · 100%.\nTodas miden el mismo fenómeno físico (el rebote de energía por desadaptación), pero expresado en distintas escalas.",
        teacherHint: "Si conoces |Γ|, puedes calcular inmediatamente el ROE, el RL y el porcentaje de potencia reflejada.",
        photo: "../IMG_20261124_093453.jpg"
      },
      {
        id: "04-h",
        q: "¿Cómo se realiza una medición de ROE o Return Loss en una instalación de RF?",
        ans: "Se intercala un medidor de ROE / vatímetro direccional (como un Bird 43) o un analizador de antenas / VNA entre el transmisor y la línea hacia la antena, midiendo la potencia incidente (hacia adelante) y la potencia reflejada.",
        teacherHint: "En campo moderno se usa un analizador vectorial portátil para barrer toda la banda de frecuencias.",
        photo: "../IMG_20261124_093453.jpg"
      },
      {
        id: "04-i",
        q: "Nombrá posibles causas de una ROE alta o una pérdida de retorno baja en antenas, cables y conectores.",
        ans: "1) Mala adaptación de impedancias de diseño (ej. antena de 100 Ω conectada a línea de 50 Ω).\n2) Conectores mal soldados, flojos o mal crimpeados.\n3) Deterioro y envejecimiento de materiales: óxido, corrosión o humedad ingresada al cable coaxial.\n4) Cable aplastado o doblado más allá de su radio de curvatura admisible, alterando su impedancia característica.\n5) Interferencia de objetos metálicos o cables de alta tensión cercanos a la antena.",
        teacherHint: "La humedad en el conector es el enemigo número uno de la ROE en instalaciones al aire libre.",
        photo: "../IMG_20261124_093453.jpg"
      },
      {
        id: "04-j",
        q: "¿Qué comprobaciones y criterios de diagnóstico se proponen ante una medición de mala adaptación?",
        ans: "1) Inspección visual de conectores y extremos del cable.\n2) Verificación de continuidad y aislamiento con multímetro.\n3) Medición con carga fantasma patrón de 50 Ω para aislar si la falla está en el cable o en la antena.\n4) Ajuste de sintonía o longitud de la antena.\n5) Mantenimiento preventivo periódico y sellado hermético con cinta autofundente.",
        teacherHint: "Aislar el problema por mitades: si con carga fantasma de 50 Ω la ROE da 1:1, el cable está sano y el problema es la antena.",
        photo: "../IMG_20261124_093453.jpg"
      }
    ]
  },
  {
    id: "05",
    name: "05 · Diagrama de Smith y Análisis de Cargas",
    photo: "../IMG_20261124_093500.jpg",
    questions: [
      {
        id: "05-a",
        q: "¿Para qué sirve el Diagrama de Smith en el estudio de líneas de transmisión y cargas de RF?",
        ans: "Es una herramienta gráfica de ingeniería que permite visualizar impedancias complejas, resolver problemas de adaptación en líneas de transmisión y calcular el coeficiente de reflexión sin tener que realizar cálculos algebraicos complejos y tediosos. Permite ver de un solo vistazo si una carga es inductiva (+), capacitiva (-), abierta o en cortocircuito.",
        teacherHint: "Convierte el plano infinito de impedancias (R + jX) en un círculo cerrado de radio unitario.",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-b",
        q: "¿Quién introdujo esta herramienta y qué problema práctico buscaba simplificar?",
        ans: "Fue introducida por el ingeniero estadounidense Phillip H. Smith en 1939 en los Laboratorios Bell. Buscaba simplificar los repetitivos y complejos cálculos matemáticos con números complejos y funciones hiperbólicas requeridos para sintonizar líneas de transmisión y antenas de radio.",
        teacherHint: "En la era antes de las calculadoras digitales, el Diagrama de Smith era la 'computadora gráfica' de los ingenieros de RF.",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-c",
        q: "Explicá qué representa la transformación del plano de impedancias al círculo de reflexión.",
        ans: "Representa una transformación bilineal conforme que mapea todo el semiplano derecho de impedancias con resistencia positiva (r ≥ 0) al interior de un círculo de radio 1 (el plano del coeficiente de reflexión complejo Γ). El eje horizontal representa la parte puramente real (resistencia), mientras que las curvas representan la parte imaginaria (reactancia).",
        teacherHint: "Cualquier carga física pasiva real queda confinada dentro del círculo de radio 1.",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-d",
        q: "¿Qué representan el centro, el extremo izquierdo y el extremo derecho del diagrama?",
        ans: "• Centro (0, 0): Representa el punto ideal de adaptación perfecta (z = 1 + j0, donde ZL = Z0, |Γ| = 0, ROE = 1:1).\n• Extremo Izquierdo (-1, 0): Representa el Cortocircuito (z = 0 + j0, ZL = 0 Ω, |Γ| = 1, ROE = ∞).\n• Extremo Derecho (+1, 0): Representa el Circuito Abierto (z = ∞, ZL = ∞ Ω, |Γ| = 1, ROE = ∞).",
        teacherHint: "Pregunta FIJA de parcial: ¡Memoriza estas 3 posiciones clave!",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-e",
        q: "¿Qué tipo de impedancias se ubican sobre el eje horizontal y cómo varía r de izquierda a derecha?",
        ans: "Sobre el eje horizontal se ubican únicamente impedancias resistivas puras (reactancia nula, x = 0). La resistencia normalizada r varía desde 0 (en el extremo izquierdo, cortocircuito) pasando por r = 1 (en el centro, adaptación) hasta r = ∞ (en el extremo derecho, circuito abierto).",
        teacherHint: "Cualquier punto sobre la línea recta ecuatorial no tiene bobina ni capacitor, es pura resistencia.",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-f",
        q: "¿Qué representan los círculos de resistencia constante y por qué son útiles?",
        ans: "Son círculos cuyos centros están sobre el eje horizontal y todos son tangentes al punto de circuito abierto (1, 0). En cada uno de estos círculos, la parte real de la impedancia normalizada (r) se mantiene fija e idéntica mientras varía la reactancia. Son útiles porque permiten ubicar inmediatamente cualquier componente resistivo de una impedancia compleja.",
        teacherHint: "El círculo que pasa exactamente por el centro del mapa es el círculo r = 1.",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-g",
        q: "¿Qué representan los arcos de reactancia constante?",
        ans: "Representan lugares geométricos donde la parte imaginaria normalizada (x) tiene un valor fijo constante. Son arcos de circunferencia que divergen desde el punto de circuito abierto hacia el borde exterior del diagrama.",
        teacherHint: "Si te mueves a lo largo de un arco, mantienes la reactancia y solo cambias la resistencia.",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-h",
        q: "¿Qué significan la mitad superior y la mitad inferior del diagrama respecto de la reactancia?",
        ans: "• Mitad Superior: Representa Reactancia Positiva (+jx) => Cargas Inductivas (comportamiento como bobina/inductor).\n• Mitad Inferior: Representa Reactancia Negativa (-jx) => Cargas Capacitivas (comportamiento como condensador/capacitor).",
        teacherHint: "Regla fácil: Cielo = Inductor (+jx arriba), Tierra = Capacitor (-jx abajo).",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-i",
        q: "¿Qué relación existe entre la distancia al centro del mapa, |Γ| y el grado de adaptación?",
        ans: "La distancia geométrica desde el centro del mapa hasta el punto graficado es directamente proporcional a la magnitud del Coeficiente de Reflexión |Γ|. Cuanto más cerca del centro se encuentre el punto, menor es |Γ| y mejor es la adaptación. Si está en el borde exterior (|Γ| = 1), la desadaptación y reflexión son totales.",
        teacherHint: "El centro es el blanco del tiro al blanco: apuntamos siempre a estar lo más cerca posible del centro.",
        photo: "../IMG_20261124_093500.jpg"
      },
      {
        id: "05-j",
        q: "¿Cómo se relacionan los círculos de igual |Γ| con la VSWR en una línea ideal sin pérdidas?",
        ans: "En una línea ideal sin pérdidas, al desplazarse a lo largo de la línea la impedancia describe un círculo concéntrico centrado en el origen del diagrama. Todos los puntos de ese círculo tienen el mismo valor de |Γ| y, por lo tanto, exactamente el mismo valor de ROE / VSWR (círculo de VSWR constante).",
        teacherHint: "Un círculo alrededor del centro representa cómo gira la impedancia a lo largo del cable.",
        photo: "../IMG_20261124_093509.jpg"
      },
      {
        id: "05-k",
        q: "¿Cómo puede recuperarse la impedancia a partir de Γ y qué información muestra una traza de un VNA?",
        ans: "• Para recuperar la impedancia: z = (1 + Γ) / (1 - Γ), y luego se desnormaliza multiplicando por la impedancia característica: ZL = Z0 · z.\n• Un VNA (Analizador de Redes Vectoriales) mide directamente el vector complejo Γ en múltiples frecuencias y dibuja en pantalla una 'traza' continua sobre la Carta de Smith que muestra cómo evoluciona la impedancia de la antena a lo largo de toda su banda operativa.",
        teacherHint: "La traza del VNA parece un lazo o bucle: la frecuencia donde el bucle pasa más cerca del centro es la de mejor sintonía.",
        photo: "../IMG_20261124_093509.jpg"
      }
    ]
  },
  {
    id: "06",
    name: "06 · Teoría de la Información (Claude Shannon)",
    photo: "../IMG_20261124_093509.jpg",
    questions: [
      {
        id: "06-a",
        q: "Identificá los elementos del modelo básico de comunicación de Shannon y describí la función de cada uno.",
        ans: "El modelo de Claude Shannon (1948) consta de 5 bloques fundamentales:\n1) Fuente de información: Produce el mensaje original que se desea transmitir (texto, voz, imagen).\n2) Transmisor: Codifica y modula el mensaje transformándolo en una señal física apta para el canal.\n3) Canal: Medio físico que transporta la señal (cable, fibra, aire) y que introduce perturbaciones (ruido).\n4) Receptor: Capta la señal, filtra el ruido, demodula y decodifica el mensaje para reconstruir el original.\n5) Destino: Entidad o persona final a la que va dirigido el mensaje.",
        teacherHint: "Esquema esencial: Fuente -> Transmisor -> [Canal con Ruido] -> Receptor -> Destino.",
        photo: "../IMG_20261124_093509.jpg"
      },
      {
        id: "06-b",
        q: "¿De qué manera el ruido puede alterar un mensaje y qué papel cumple la redundancia para detectar o corregir errores?",
        ans: "• El ruido añade perturbaciones aleatorias a la señal que pueden distorsionar los símbolos transmitidos, convirtiendo un '0' en un '1' o corrompiendo palabras.\n• La Redundancia agrega información adicional estructurada (como bits de paridad, códigos CRC o repetición de tramas) que permite al receptor comprobar matemáticamente si el mensaje recibido sufrió alteraciones y, en muchos casos, corregir los bits erróneos sin necesidad de retransmitir.",
        teacherHint: "Redundancia es 'seguridad adicional': si digo 'hola', pero el canal pierde la 'o', el contexto me permite deducir qué decía.",
        photo: "../IMG_20261124_093509.jpg"
      },
      {
        id: "06-c",
        q: "¿Por qué emisor y receptor necesitan compartir un código o alfabeto de símbolos?",
        ans: "Porque sin reglas sintácticas y semánticas compartidas, recibir una señal física no garantiza poder interpretar su significado. Si dos personas o sistemas informáticos no utilizan el mismo código (ej. protocolo ASCII, lenguaje TCP/IP o un mismo idioma), la señal recibida será interpretada como ruido ininteligible.",
        teacherHint: "El código es el diccionario común que asigna significado a los pulsos eléctricos o luminosos.",
        photo: "../IMG_20261124_093509.jpg"
      },
      {
        id: "06-d",
        q: "Explicá la relación entre información, incertidumbre, sorpresa y probabilidad de un suceso.",
        ans: "En la teoría matemática de Shannon:\n• La Información es la reducción o eliminación de la incertidumbre en el receptor.\n• La cantidad de información generada por un suceso es directamente proporcional a la SORPRESA que causa y es INVERSAMENTE proporcional a su probabilidad:\n- Suceso muy probable (P cercano a 1): Causa poca sorpresa, por lo que aporta poca o nula información (ej. saber que mañana saldrá el sol).\n- Suceso poco probable (P cercano a 0): Causa enorme sorpresa, por lo que aporta una gran cantidad de información (ej. ganar la lotería nacional).",
        teacherHint: "Premisa clave de Shannon: Menor probabilidad => Mayor sorpresa => Más bits de información.",
        photo: "../IMG_20261124_093509.jpg"
      },
      {
        id: "06-e",
        q: "Distinguí dato, información, conocimiento y sabiduría usando el esquema de jerarquía visto (Pirámide DIKW).",
        ans: "• Dato: Símbolo o cifra bruta aislada sin contexto (ej. '140 km/h').\n• Información: El dato procesado y situado dentro de un contexto significativo que disminuye la incertidumbre (ej. 'Un vehículo circula a 140 km/h en una avenida urbana cuya máxima es 60 km/h').\n• Conocimiento: La información analizada y cruzada con leyes, experiencia o reglas (ej. 'Comprender que circular a esa velocidad constituye una infracción gravísima y un riesgo de colisión inminente').\n• Sabiduría: La capacidad de evaluar consecuencias y tomar decisiones éticas y prácticas acertadas (ej. 'Frenar y reducir la velocidad para preservar vidas y respetar la ley').",
        teacherHint: "Dato = Cifra suelta | Información = Cifra con contexto | Conocimiento = Saber qué significa | Sabiduría = Saber cómo actuar.",
        photo: "../IMG_20261124_093517.jpg"
      },
      {
        id: "06-f",
        q: "¿Qué es la redundancia y qué ventajas y costos puede tener en un mensaje?",
        ans: "Es la presencia de información repetida o predecible que excede lo estrictamente necesario para expresar un mensaje.\n• Ventajas: Otorga robustez frente al ruido del canal, permite detectar y corregir errores de transmisión y facilita la comprensión aunque se pierdan paquetes.\n• Costos: Consume mayor ancho de banda, alarga los tiempos de transmisión y requiere mayor memoria y capacidad de cómputo en transmisores y receptores.",
        teacherHint: "Balance de ingeniería: mucha redundancia satura la red; poca redundancia hace vulnerable la conexión.",
        photo: "../IMG_20261124_093517.jpg"
      },
      {
        id: "06-g",
        q: "Escribí la expresión de autoinformación I(x) y explicá por qué un evento menos probable aporta más bits.",
        ans: "Expresión matemática: I(x) = log₂(1 / P(x)) = -log₂ P(x), expresada en bits.\n• Explicación: Dado que la función logaritmo en base 2 es monótona creciente, al dividir 1 por una probabilidad muy pequeña (ej. 1/8), el argumento se vuelve grande: I = log₂(8) = 3 bits. Para un evento seguro o muy probable como 1/2, I = log₂(2) = 1 bit.\nPor ende, los sucesos raros aportan más bits de información porque resuelven mayor incertidumbre.",
        teacherHint: "Ejemplo clásico: Moneda justa P=1/2 => I = 1 bit. Dado de 8 caras P=1/8 => I = 3 bits.",
        photo: "../IMG_20261124_093517.jpg"
      },
      {
        id: "06-h",
        q: "¿Cómo se calcula la información conjunta de dos sucesos independientes?",
        ans: "Para dos sucesos independientes A y B, la probabilidad conjunta de que ocurran ambos es el producto de sus probabilidades: P(A ∩ B) = P(A) · P(B).\nPor las propiedades de los logaritmos, la información conjunta es la suma directa de sus autoinformaciones individuales:\nI(A, B) = I(A) + I(B).\nEjemplo: Si P(A)=1/2 (1 bit) y P(B)=1/4 (2 bits), P(A ∩ B) = 1/8 y I(A, B) = log₂(8) = 3 bits (1 + 2 = 3).",
        teacherHint: "Las probabilidades independientes se multiplican; las informaciones en bits se suman.",
        photo: "../IMG_20261124_093517.jpg"
      },
      {
        id: "06-i",
        q: "Diferenciá el bit como unidad de información del dígito binario (binit) como símbolo de un alfabeto.",
        ans: "• Binit (Binary Digit): Es el contenedor físico o símbolo material de un alfabeto binario (un 0 o un 1 almacenado en un flip-flop o transmitido como un pulso de voltaje).\n• Bit (Unidad de Información de Shannon): Es una magnitud matemática abstracta que cuantifica la incertidumbre eliminada. Un binit solo contiene 1 bit de información si ambos estados (0 y 1) son igualmente probables (P = 0.5). Si el emisor transmite casi siempre '0' con P = 0.99, cada binit físico contiene mucha menos información que 1 bit.",
        teacherHint: "Binit es la caja física (el casillero); bit es el contenido de sorpresa que lleva adentro.",
        photo: "../IMG_20261124_093517.jpg"
      },
      {
        id: "06-j",
        q: "¿Cuál es la diferencia entre una fuente con memoria y otra sin memoria?",
        ans: "• Fuente sin memoria: La emisión de cada símbolo es estadísticamente independiente de los símbolos generados previamente (ej. el lanzamiento sucesivo de una moneda no trucada o un generador de ruido blanco).\n• Fuente con memoria: La probabilidad de emisión de cada símbolo depende de los símbolos que salieron antes (ej. el lenguaje humano escrito, donde tras una letra 'q' la probabilidad de que siga una 'u' es casi del 100%).",
        teacherHint: "La compresión de datos moderna (como ZIP) aprovecha justamente la memoria de las fuentes para reducir tamaño.",
        photo: "../IMG_20261124_093517.jpg"
      }
    ]
  },
  {
    id: "07",
    name: "07 · Telefonía Celular y Redes Móviles",
    photo: "../IMG_20261124_093526.jpg",
    questions: [
      {
        id: "07-a",
        q: "Describí la función del teléfono, la estación base, la red del operador y el destino durante una comunicación móvil.",
        ans: "• Teléfono móvil (UE): Digitaliza la voz/datos del usuario, los codifica, los modula en radiofrecuencia y los transmite por aire hacia la celda más próxima (y viceversa al recibir).\n• Estación Base (BTS/eNodeB/gNodeB): Actúa como interfaz radioeléctrica bidireccional entre los terminales móviles y la red fija terrestre.\n• Red del Operador (Core Network): Autentica al abonado, asigna frecuencias y canales, gestiona la movilidad (handover), enruta los paquetes y factura el servicio.\n• Destino: El equipo o servidor final que decodifica y entrega la información al destinatario.",
        teacherHint: "Camino de la llamada: Móvil --(Aire RF)--> Estación Base --(Fibra)--> Núcleo del Operador --> Destino.",
        photo: "../IMG_20261124_093526.jpg"
      },
      {
        id: "07-b",
        q: "¿Cómo se relacionan frecuencia, longitud de onda, amplitud, fase y modulación en una señal de radio?",
        ans: "• Frecuencia (f) y Longitud de onda (λ): Inversamente proporcionales por la velocidad de la luz c = λ · f.\n• Amplitud (A) y Fase (φ): Definen el estado instantáneo de la onda portadora (la amplitud da la potencia y la fase indica en qué punto angular del ciclo se encuentra la oscilación).\n• Modulación: Es el proceso técnico mediante el cual se modifican sistemáticamente la amplitud, la frecuencia o la fase de la onda portadora de alta frecuencia para incrustar la información que se desea transportar.",
        teacherHint: "La portadora es el camión de carga; la modulación es la forma en que acomodas los paquetes en el camión.",
        photo: "../IMG_20261124_093526.jpg"
      },
      {
        id: "07-c",
        q: "Explicá la diferencia entre una señal analógica y una digital en la telefonía móvil.",
        ans: "• Señal Analógica (1G): Es continua en tiempo y amplitud. Cualquier interferencia o ruido en el aire altera directamente la forma de onda degradando la calidad de audio de forma irreversible. No admite cifrado robusto.\n• Señal Digital (2G a 5G): Codifica la voz y datos en secuencias discretas de bits (0 y 1). Permite regenerar la señal limpia frente al ruido, comprimir datos para ahorrar espectro y cifrar las comunicaciones para máxima seguridad.",
        teacherHint: "Digital = Inmunidad al ruido + Seguridad cifrada + Mayor capacidad de usuarios.",
        photo: "../IMG_20261124_093526.jpg"
      },
      {
        id: "07-d",
        q: "¿Qué cambios principales presenta la evolución de las redes celulares de 1G a 5G?",
        ans: "• 1G: Analógica, exclusivamente voz, sin cifrado, baja capacidad y muy vulnerable a interferencias.\n• 2G (GSM): Digitalización de la voz, introducción de mensajes SMS, cifrado y primeros datos (GPRS/EDGE).\n• 3G (UMTS): Banda ancha móvil, navegación web real, correo y streaming de video inicial.\n• 4G (LTE): Arquitectura unificada Todo-IP, conmutación de paquetes a alta velocidad y baja latencia.\n• 5G (New Radio): Velocidades multi-gigabit por segundo, latencia ultrabaja (< 1 ms), antenas Massive MIMO y soporte masivo para Internet de las Cosas (IoT).",
        teacherHint: "1G Voz analógica -> 2G SMS digital -> 3G Web móvil -> 4G Todo IP -> 5G IoT masivo y latencia cero.",
        photo: "../IMG_20261124_093532.jpg"
      },
      {
        id: "07-e",
        q: "¿Por qué es necesario administrar el espectro radioeléctrico y organizarlo en canales?",
        ans: "Porque el espectro electromagnético es un RECURSO NATURAL FINITO Y COMPARTIDO. Si múltiples transmisores emitieran simultáneamente en la misma frecuencia y área geográfica, sus ondas colisionarían generando interferencia destructiva y bloqueando la comunicación. Organizarlo en canales regulados permite separar comunicaciones simultáneas y reutilizar las mismas frecuencias en celdas geográficamente distantes.",
        teacherHint: "El espectro es como una autopista con carriles: sin carriles ni turnos, todos chocarían entre sí.",
        photo: "../IMG_20261124_093532.jpg"
      },
      {
        id: "07-f",
        q: "¿Por qué los hexágonos utilizados para representar celdas no describen fronteras reales exactas de cobertura?",
        ans: "Porque el hexágono es un MODELO TEÓRICO GEOMÉTRICO idealizado para planificar el territorio sin dejar huecos ni superposiciones. En la realidad física, las ondas sufren atenuación irregular por edificios, cerros, follaje y clima, por lo que las celdas reales tienen bordes difusos y amorfos con áreas de solapamiento donde el teléfono recibe señal de múltiples antenas.",
        teacherHint: "En los papeles se dibujan hexágonos perfectos; en la calle la cobertura parece una mancha irregular de tinta.",
        photo: "../IMG_20261124_093532.jpg"
      },
      {
        id: "07-g",
        q: "Diferenciá los conceptos de sitio, estación base, antena, sector y celda.",
        ans: "• Sitio: El emplazamiento físico o inmueble donde se ubica la infraestructura (torre, mástil, terraza).\n• Estación Base: El gabinete con los equipos electrónicos de radio y procesamiento en banda base.\n• Antena: El dispositivo físico radiante montado en la torre que convierte señales eléctricas en ondas de radio.\n• Sector: La subdivisión angular del espacio (típicamente 3 sectores de 120° cubiertos por antenas direccionales).\n• Celda: La unidad lógica y geográfica de cobertura radioeléctrica identificada con un identificador unívoco de red (Cell ID).",
        teacherHint: "Sitio = La torre de metal | Estación base = La computadora de radio | Antena = El panel | Sector = El ángulo de 120° | Celda = La cobertura lógica.",
        photo: "../IMG_20261124_093532.jpg"
      },
      {
        id: "07-h",
        q: "¿Qué expresa una potencia medida en dBm y cómo deben compararse distintos valores de señal recibida?",
        ans: "El dBm es una unidad logarítmica de potencia absoluta referida a 1 milivatio (0 dBm = 1 mW):\nP(dBm) = 10 · log₁₀(P / 1 mW).\nEn telefonía celular, las potencias recibidas son de microvatios o picovatios, por lo que siempre se expresan en números negativos.\n• Comparación: Al ser números negativos, cuanto MENOS NEGATIVO sea el valor, MAYOR es la potencia recibida.\nEjemplo: -60 dBm (Excelente señal) > -80 dBm (Señal buena) > -105 dBm (Señal crítica/débil al borde de corte).",
        teacherHint: "¡Cuidado en el examen!: -70 dBm es una señal MUCHO MÁS POTENTE que -95 dBm.",
        photo: "../IMG_20261124_093556.jpg"
      },
      {
        id: "07-i",
        q: "Explicá cómo los obstáculos, la multitrayectoria y el desvanecimiento (fading) modifican la señal recibida.",
        ans: "• Obstáculos (edificios, cerros): Provocan absorción, sombra y difracción, debilitando la potencia de la onda.\n• Multitrayectoria (Multipath): La onda emitida choca con múltiples superficies y se bifurca en varios rayos que recorren caminos de diferente longitud hasta la antena del teléfono.\n• Desvanecimiento (Fading): Al llegar desfasadas en el tiempo, las múltiples ondas interfieren constructiva o destructivamente entre sí, generando fluctuaciones rápidas e impredecibles en el nivel de señal recibida.",
        teacherHint: "Cuando caminas dos pasos y de repente pasas de 4 barras a 1 barra de señal, estás sufriendo desvanecimiento por multitrayectoria.",
        photo: "../IMG_20261124_093556.jpg"
      },
      {
        id: "07-j",
        q: "¿Qué diferencias existen entre ruido e interferencia y cómo pueden afectar la conectividad?",
        ans: "• Ruido: Es una perturbación aleatoria originada por fuentes naturales o físicas (ruido térmico de los componentes, radiación cósmica o atmosférica).\n• Interferencia: Es una perturbación artificial generada por otros transmisores humanos en frecuencias cercanas (celdas vecinas, armónicos, inhibidores).\n• Efectos: Ambos degradan la relación señal-a-ruido (SNR/SINR), reduciendo drásticamente la tasa de bits, provocando errores en paquetes y causando cortes de llamada.",
        teacherHint: "Ruido = El murmullo natural del ambiente | Interferencia = Otra persona hablando fuerte al lado tuyo.",
        photo: "../IMG_20261124_093556.jpg"
      },
      {
        id: "07-k",
        q: "¿Qué es el handover (traspaso), cuáles son sus etapas y por qué no implica necesariamente que el teléfono se haya desplazado?",
        ans: "• Definición: Es el mecanismo continuo mediante el cual la red celular transfiere una llamada o sesión de datos activa de una celda a otra sin que el usuario sufra interrupción en el servicio.\n• Sus 3 etapas son:\n  1) Medición: El teléfono monitorea continuamente la potencia y calidad de su celda y de las celdas vecinas y envía reportes a la red.\n  2) Decisión: La red evalúa si otra celda ofrece mejores condiciones de señal según umbrales predefinidos.\n  3) Ejecución: La red reserva canales en la celda destino, conmuta el enlace y libera los recursos de la celda de origen.\n• Por qué ocurre sin desplazamiento: Puede ocurrir con el usuario totalmente quieto debido a una caída abrupta de señal por fading (un camión que bloquea la antena) o por balanceo de carga (la celda actual se satura de tráfico y la red deriva terminales a una celda vecina con menor uso).",
        teacherHint: "Pregunta clásica de examen: '¿El handover solo ocurre si te estás moviendo?' ¡NO! Puede ocurrir por balanceo de carga o desvanecimiento estando quieto.",
        photo: "../IMG_20261124_093556.jpg"
      },
      {
        id: "07-l",
        q: "¿Qué información aparece en un registro de tráfico celular (CDR) y cómo se distinguen línea, IMEI e IMSI?",
        ans: "Un registro CDR (Call Detail Record) documenta eventos técnicos de red: fecha, hora de inicio, duración, tipo de servicio (voz, SMS, datos), celda inicial y final (Cell ID) e identificadores del usuario:\n• Línea (MSISDN): Es el número telefónico público asignado al abonado (el que marcas para llamar, ej. +54 9 11...).\n• IMSI (International Mobile Subscriber Identity): Es el código único secreto grabado dentro de la tarjeta SIM que identifica la suscripción del usuario ante el núcleo de la red celular.\n• IMEI (International Mobile Equipment Identity): Es el número de serie único de fábrica de 15 dígitos que identifica al aparato físico celular (hardware).",
        teacherHint: "Diferencia de oro: MSISDN = Tu número de teléfono | IMSI = El chip SIM | IMEI = El aparato celular físico.",
        photo: "../IMG_20261124_093600.jpg"
      },
      {
        id: "07-m",
        q: "¿Por qué deben revisarse fecha, hora, duración, celda e identificadores antes de interpretar una secuencia de eventos?",
        ans: "1) Para evitar errores cronológicos o de correlación en auditorías de red o peritajes forenses.\n2) Para validar la consistencia física de los eventos (ej. descartar clonaciones si un mismo IMSI aparece en dos celdas distantes en milisegundos).\n3) Para distinguir entre eventos de usuario reales y señalizaciones automáticas de mantenimiento de la red.",
        teacherHint: "En redes y seguridad informática, un análisis sin correlación temporal exacta carece de validez técnica.",
        photo: "../IMG_20261124_093600.jpg"
      }
    ]
  }
];

// =============================================================================
// TALLER DE 9 EJERCICIOS PRÁCTICOS DE PARCIAL (4 DEL PDF + 5 ADICIONALES)
// =============================================================================
const PRACTICAL_EXERCISES = [
  {
    id: 1,
    title: "Ejercicio 1 · Cálculo Completo desde Impedancias (Z₀ y ZL)",
    topic: "ROE, VSWR & Reflexión",
    source: "Guía Oficial de Cátedra (PDF Pág. 1)",
    statement: `Se tiene un transmisor conectado a una línea de transmisión con una impedancia característica <strong>Z₀ = 50 Ω</strong>. La línea finaliza en una antena cuya impedancia medida es <strong>ZL = 100 Ω</strong> puramente resistiva.<br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Calcule el coeficiente de reflexión (|Γ|).</li>
      <li>Determine la ROE (VSWR) presente en la línea de transmisión.</li>
      <li>Calcule la Pérdida de Retorno (RL) expresada en decibeles (dB).</li>
      <li>Determine el porcentaje de potencia reflejada hacia el generador.</li>
      <li>Si el transmisor inyecta una potencia incidente de <strong>100 W</strong>, ¿cuántos Watts se pierden en la reflexión y cuántos se entregan efectivamente a la antena?</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Cálculo del Coeficiente de Reflexión (Γ)",
        math: "Γ = (ZL - Z₀) / (ZL + Z₀) = (100 - 50) / (100 + 50) = 50 / 150 = 1/3 ≈ 0.333",
        explanation: "Al ser ambas impedancias puramente resistivas (sin parte imaginaria j), el resultado es un número real positivo puro."
      },
      {
        title: "Paso 2: Relación de Onda Estacionaria (VSWR / ROE)",
        math: "VSWR = (1 + |Γ|) / (1 - |Γ|) = (1 + 0.333) / (1 - 0.333) = 1.333 / 0.667 = 2.00 : 1",
        explanation: "La ROE resultante es exactamente 2.0:1 (el voltaje máximo en la línea duplica al voltaje mínimo)."
      },
      {
        title: "Paso 3: Pérdida de Retorno (Return Loss en dB)",
        math: "RL(dB) = -20 · log₁₀(|Γ|) = -20 · log₁₀(0.333) = -20 · (-0.4771) ≈ 9.54 dB",
        explanation: "La onda reflejada se encuentra 9.54 dB por debajo de la onda transmitida hacia adelante."
      },
      {
        title: "Paso 4: Porcentaje de Potencia Reflejada (% Prefl)",
        math: "Prefl(%) = |Γ|² · 100 = (0.333)² · 100 = 0.1111 · 100 ≈ 11.11%",
        explanation: "Aproximadamente el 11.11% de la potencia electromagnética no entra a la antena y regresa por la línea."
      },
      {
        title: "Paso 5: Balance de Potencia en Watts (Pincidente = 100 W)",
        math: "• Prefl(W) = Pincidente · |Γ|² = 100 W · 0.1111 = 11.11 Watts\n• Pentregada = Pincidente - Prefl = 100 W - 11.11 W = 88.89 Watts",
        explanation: "88.89 Watts son irradiados exitosamente al espacio por la antena y 11.11 Watts rebotan hacia el equipo."
      }
    ],
    teacherAdvice: "En el examen recuerda siempre que si ZL > Z0 y no hay reactancia, |Γ| = (ZL - Z0)/(ZL + Z0). Verifica que las potencias sumen exactamente 100 W."
  },
  {
    id: 2,
    title: "Ejercicio 2 · De Pérdida de Retorno (RL) a ROE y Potencia",
    topic: "Mediciones con VNA & Retorno",
    source: "Guía Oficial de Cátedra (PDF Pág. 2)",
    statement: `Durante la prueba de un sistema radiante con un Analizador de Redes Vectorial (VNA), se mide una Pérdida de Retorno de <strong>RL = 16 dB</strong> en la frecuencia de operación.<br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Calcule el valor absoluto del coeficiente de reflexión (|Γ|).</li>
      <li>Obtenga el valor de la ROE (VSWR).</li>
      <li>Calcule el porcentaje de la potencia transmitida que regresa hacia el transmisor.</li>
      <li>Si la potencia de transmisión es de <strong>40 W</strong>, determine la potencia reflejada en Watts. ¿El valor obtenido resulta aceptable para operar sin riesgo?</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Despeje del Coeficiente de Reflexión (|Γ|) a partir de RL",
        math: "|Γ| = 10^(-RL / 20) = 10^(-16 / 20) = 10^(-0.8) ≈ 0.1585",
        explanation: "Aplicamos la función inversa del logaritmo decimal (base 10). Obtenemos un módulo de reflexión muy bajo (0.1585)."
      },
      {
        title: "Paso 2: Cálculo de la ROE (VSWR)",
        math: "VSWR = (1 + 0.1585) / (1 - 0.1585) = 1.1585 / 0.8415 ≈ 1.377 : 1 (≈ 1.38 : 1)",
        explanation: "Una relación de 1.38:1 está muy cerca del ideal 1:1, indicando una línea bien sintonizada."
      },
      {
        title: "Paso 3: Porcentaje de Potencia Reflejada",
        math: "Prefl(%) = |Γ|² · 100 = (0.1585)² · 100 = 0.0251 · 100 ≈ 2.51%",
        explanation: "Únicamente el 2.51% de la potencia inyectada sufre reflexión."
      },
      {
        title: "Paso 4: Potencia Reflejada en Watts y Diagnóstico Técnico",
        math: "• Prefl = 40 W · 0.0251 ≈ 1.004 Watts (≈ 1 W)",
        explanation: "Conclusión: Con una ROE de 1.38:1 y solo 1 Watt reflejado de 40 W, la instalación está muy por debajo del límite de seguridad típico (1.5:1 a 2.0:1). Es 100% segura y operativa."
      }
    ],
    teacherAdvice: "En el parcial recuerda que RL = 16 dB es una buena cifra. Si fuera menor a 10 dB estaríamos en problemas (ROE > 2:1)."
  },
  {
    id: 3,
    title: "Ejercicio 3 · De Coeficiente de Reflexión a Impedancia de Carga",
    topic: "Despeje Algebraico de ZL",
    source: "Guía Oficial de Cátedra (PDF Pág. 2)",
    statement: `Un sensor direccional instalado en una estación base detecta un coeficiente de reflexión con un módulo de <strong>|Γ| = 0.15</strong> en la línea de RF.<br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Calcule la VSWR resultante en la línea.</li>
      <li>Determine la Pérdida de Retorno (RL) en dB.</li>
      <li>Si el sistema está diseñado con una línea coaxial <strong>Z₀ = 50 Ω</strong> y se sabe que la carga es puramente resistiva y mayor que Z₀ (<strong>ZL > Z₀</strong>), ¿cuál es el valor exacto de la impedancia de carga ZL?</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Cálculo de la VSWR",
        math: "VSWR = (1 + 0.15) / (1 - 0.15) = 1.15 / 0.85 ≈ 1.353 : 1",
        explanation: "La onda estacionaria es de 1.353:1."
      },
      {
        title: "Paso 2: Cálculo de la Pérdida de Retorno (RL)",
        math: "RL = -20 · log₁₀(0.15) = -20 · (-0.8239) ≈ 16.48 dB",
        explanation: "Un RL de 16.48 dB confirma que la antena absorbe casi toda la señal incidente."
      },
      {
        title: "Paso 3: Despeje de ZL a partir de la fórmula de Γ",
        math: "Γ = (ZL - Z₀) / (ZL + Z₀) = 0.15\n=> 0.15 · (ZL + 50) = ZL - 50\n=> 0.15 ZL + 7.5 = ZL - 50\n=> 50 + 7.5 = ZL - 0.15 ZL\n=> 57.5 = 0.85 ZL\n=> ZL = 57.5 / 0.85 ≈ 67.65 Ω",
        explanation: "La impedancia real de la antena es de 67.65 Ohmios (apenas 17.65 Ohmios por encima de los 50 Ohmios nominales)."
      }
    ],
    teacherAdvice: "Atención al despeje: si te hubieran dicho que ZL < Z0, el signo de Γ sería negativo (-0.15). Como te aclararon ZL > Z0, es positivo."
  },
  {
    id: 4,
    title: "Ejercicio 4 · Diagnóstico de Fallas en Campo con Carga Fantasma",
    topic: "Procedimiento Técnico de Troubleshooting",
    source: "Guía Oficial de Cátedra (PDF Pág. 2)",
    statement: `Un transmisor de VHF de <strong>80 W</strong> está conectado a una antena comercial de 50 Ω a través de un tendido de cable coaxial de 30 metros (Z₀ = 50 Ω). Al realizar la medición de campo, la línea presenta una alarma con <strong>ROE = 2.5:1</strong>.<br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Calcule el coeficiente de reflexión (|Γ|) y la potencia reflejada hacia el transmisor en Watts.</li>
      <li>Si al desconectar la antena y conectar en su lugar una carga artificial patrón (dummy load) de <strong>50 Ω</strong> en el extremo del cable la ROE cae a <strong>1.05:1</strong>, ¿dónde se localiza exactamente la falla (transmisor, cable/conectores o antena)? Justifique su diagnóstico.</li>
      <li>¿Qué riesgos técnicos enfrenta la etapa final de potencia del transmisor si se continúa operando a 2.5:1?</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Cálculo de |Γ| y Potencia Reflejada en Watts",
        math: "• |Γ| = (VSWR - 1) / (VSWR + 1) = (2.5 - 1) / (2.5 + 1) = 1.5 / 3.5 ≈ 0.4286\n• Prefl(%) = (0.4286)² · 100 ≈ 18.37%\n• Prefl(Watts) = 80 W · 0.1837 ≈ 14.69 Watts",
        explanation: "Casi 15 Watts de potencia de radiofrecuencia están rebotando hacia los transistores finales de potencia."
      },
      {
        title: "Paso 2: Diagnóstico con Carga Fantasma (Dummy Load)",
        math: "Con carga patrón de 50 Ω en punta de cable => ROE = 1.05:1 (Casi ideal)",
        explanation: "Conclusión categórica: El transmisor, el cable coaxial y los conectores intermedios están sanos y adaptados. La falla se ubica indefectiblemente en la ANTENA (fuera de resonancia, varilla descalibrada, bobina dañada o ingreso de agua/humedad en su conector)."
      },
      {
        title: "Paso 3: Riesgos Técnicos en el Equipo Transmisor",
        math: "14.69 Watts regresando continuamente al amplificador de potencia (PA):",
        explanation: "1) Sobrecalentamiento severo de los transistores MOSFET/LDF del módulo final.\n2) Activación de los circuitos automáticos de protección de potencia (ALC/TPD) que reducen la potencia emitida para no quemarse.\n3) Pérdida de alcance del enlace y eventual destrucción por avalancha térmica de los componentes si la protección falla."
      }
    ],
    teacherAdvice: "Este es el método de descarte por excelencia en telecomunicaciones: 'probar el cable con carga fantasma de 50 Ohmios'. Si da bien, cambias la antena."
  },
  {
    id: 5,
    title: "Ejercicio 5 · Caso Carga Menor que Z₀ (Inversión de Fase de 180°)",
    topic: "Reflexión con Cargas de Baja Impedancia",
    source: "Problema Desarrollado por el Maestro",
    statement: `Una línea de transmisión coaxial de <strong>Z₀ = 50 Ω</strong> alimenta una antena dipolo experimental cuya impedancia medida en bornes es de <strong>ZL = 25 Ω</strong> (puramente resistiva, ZL < Z₀).<br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Calcule el Coeficiente de Reflexión (Γ) indicando su magnitud y su fase o signo algebraico.</li>
      <li>Determine el valor de la ROE (VSWR) y la Pérdida de Retorno (RL) en dB.</li>
      <li>¿Qué fenómeno físico ocurre con el voltaje en el punto de unión entre la línea y la carga?</li>
      <li>Compare este resultado con el Ejercicio 1 (donde ZL = 100 Ω) en cuanto a ROE y potencia reflejada.</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Cálculo del Coeficiente de Reflexión con Signo",
        math: "Γ = (ZL - Z₀) / (ZL + Z₀) = (25 - 50) / (25 + 50) = -25 / 75 = -1/3 ≈ -0.333 = 0.333 ∠ 180°",
        explanation: "Al ser ZL menor que Z0, el numerador es negativo. Esto significa que la onda reflejada regresa invertida en fase (180° de desfase respecto a la incidente)."
      },
      {
        title: "Paso 2: Cálculo de la ROE y Pérdida de Retorno",
        math: "• |Γ| = |-0.333| = 0.333\n• VSWR = (1 + 0.333) / (1 - 0.333) = 1.333 / 0.667 = 2.00 : 1\n• RL(dB) = -20 · log₁₀(0.333) ≈ 9.54 dB",
        explanation: "La ROE siempre toma el módulo positivo |Γ|, por lo que da exactamente 2:1."
      },
      {
        title: "Paso 3: Comportamiento del Voltaje en la Carga",
        math: "Vtotal = Vincidente + Vreflejada = Vincidente + (-0.333 · Vincidente) = 0.667 · Vincidente",
        explanation: "Al haber un desfase de 180°, las ondas se restan destructivamente, creando un MÍNIMO de voltaje (nodo de tensión) y un MÁXIMO de corriente justo en la carga."
      },
      {
        title: "Paso 4: Comparación Teórica con ZL = 100 Ω (Ejercicio 1)",
        math: "Tanto para ZL = 100 Ω (el doble de 50 Ω) como para ZL = 25 Ω (la mitad de 50 Ω), la ROE es idéntica (2:1) y la potencia reflejada es la misma (11.11%).",
        explanation: "La Carta de Smith refleja esta simetría perfecta: 25 Ω está a la izquierda del centro y 100 Ω a la derecha, pero ambos están a la misma distancia |Γ| = 0.333."
      }
    ],
    teacherAdvice: "Recuerda la regla de oro: Una carga con el doble de impedancia (100 Ω) o con la mitad (25 Ω) genera exactamente la misma ROE (2:1)."
  },
  {
    id: 6,
    title: "Ejercicio 6 · Carga Compleja en Carta de Smith (ZL = 50 + j50 Ω)",
    topic: "Normalización, Reactancia y Coordenadas en Smith",
    source: "Problema Desarrollado por el Maestro",
    statement: `Una línea de transmisión de <strong>Z₀ = 50 Ω</strong> alimenta una carga con componente inductivo: <strong>ZL = 50 + j50 Ω</strong>.<br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Calcule la impedancia normalizada (z = r + jx).</li>
      <li>Ubique conceptualmente el punto en el Diagrama de Smith (indique círculo de resistencia y arco de reactancia).</li>
      <li>Calcule analíticamente el Coeficiente de Reflexión complejo (Γ = Γre + jΓim) multiplicando por el complejo conjugado.</li>
      <li>Obtenga el módulo |Γ| y la ROE resultante.</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Normalización de Impedancia (z = ZL / Z₀)",
        math: "z = (50 + j50) / 50 = (50/50) + j(50/50) = 1 + j1",
        explanation: "La resistencia normalizada es r = 1 y la reactancia normalizada es x = +1."
      },
      {
        title: "Paso 2: Ubicación en el Diagrama de Smith",
        math: "• Círculo de resistencia r = 1 (el círculo grande que pasa exactamente por el centro del diagrama).\n• Arco de reactancia x = +1 (ubicado en la MITAD SUPERIOR por ser inductivo).",
        explanation: "El punto se ubica en la intersección del círculo r=1 con el arco superior x=1."
      },
      {
        title: "Paso 3: Cálculo Analítico del Coeficiente de Reflexión (Γ)",
        math: "Γ = (z - 1) / (z + 1) = (1 + j1 - 1) / (1 + j1 + 1) = j1 / (2 + j1)\nMultiplicamos numerador y denominador por el conjugado (2 - j1):\nΓ = [j1 · (2 - j1)] / [(2 + j1)(2 - j1)] = (j2 - j²) / (4 - j²) = (j2 - (-1)) / (4 - (-1))\nΓ = (1 + j2) / 5 = 0.2 + j0.4",
        explanation: "Obtenemos Γ en forma cartesiana: parte real = +0.2, parte imaginaria = +0.4."
      },
      {
        title: "Paso 4: Módulo de Reflexión |Γ| y ROE",
        math: "• |Γ| = √(0.2² + 0.4²) = √(0.04 + 0.16) = √0.20 ≈ 0.4472\n• VSWR = (1 + 0.4472) / (1 - 0.4472) = 1.4472 / 0.5528 ≈ 2.62 : 1",
        explanation: "El coeficiente de reflexión es de 0.447 y la ROE es de 2.62:1. La potencia reflejada es |Γ|² = 0.20 = 20%."
      }
    ],
    teacherAdvice: "En el examen siempre que tengas un número complejo en el denominador (a + jb), multiplica arriba y abajo por su conjugado (a - jb) para que el denominador sea puramente real (a² + b²)."
  },
  {
    id: 7,
    title: "Ejercicio 7 · Mediciones de Potencia en Telefonía Móvil (dBm y Watts)",
    topic: "Cálculo de Enlaces y Potencia de Señal Celular",
    source: "Problema Desarrollado por el Maestro",
    statement: `Un ingeniero de telecomunicaciones realiza mediciones de cobertura celular con un analizador de espectro y obtiene los siguientes dos registros de potencia de recepción (RSRP):<br>
    • Punto A (Cerca de la antena): <strong>P_A = -60 dBm</strong><br>
    • Punto B (Borde de celda / zona rural): <strong>P_B = -90 dBm</strong><br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Convierta ambas potencias de dBm a milivatios (mW) y a Watts (W).</li>
      <li>¿Cuántas veces más potente es la señal en el Punto A comparada con el Punto B?</li>
      <li>Si el receptor del módem del teléfono requiere un umbral mínimo de sensibilidad de <strong>-105 dBm</strong> para no cortar la conexión de datos, ¿cuál es el margen de desvanecimiento (fading margin) disponible en el Punto B?</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Conversión de dBm a mW mediante la fórmula inversa",
        math: "Fórmula: P(mW) = 10^(P(dBm) / 10)\n• Punto A (-60 dBm): P_A = 10^(-60/10) = 10^(-6) mW = 0.000001 mW = 1 nW = 10^(-9) Watts\n• Punto B (-90 dBm): P_B = 10^(-90/10) = 10^(-9) mW = 0.000000001 mW = 1 pW = 10^(-12) Watts",
        explanation: "Las potencias recibidas en telefonía celular son microscópicas: milmillonésimas (nW) o billonésimas de Watt (picoWatts)."
      },
      {
        title: "Paso 2: Relación de Potencias entre Punto A y Punto B",
        math: "Diferencia en dB: ΔP = P_A(dBm) - P_B(dBm) = -60 - (-90) = +30 dB\nFactor lineal = 10^(30 / 10) = 10³ = 1.000 veces",
        explanation: "La señal en el Punto A es 1.000 veces más potente en Watts que en el Punto B (cada 10 dB equivale a multiplicar por 10)."
      },
      {
        title: "Paso 3: Margen de Desvanecimiento (Fading Margin)",
        math: "Margen = P_B(dBm) - Sensibilidad_Mínima(dBm) = -90 dBm - (-105 dBm) = 15 dB",
        explanation: "El sistema tolera una caída adicional de hasta 15 dB causada por obstáculos o rebotes antes de que se pierda la conexión."
      }
    ],
    teacherAdvice: "Recuerda siempre la regla fácil de dB: +3 dB es el doble, +10 dB es 10 veces, +20 dB es 100 veces, +30 dB es 1.000 veces."
  },
  {
    id: 8,
    title: "Ejercicio 8 · Teoría de la Información de Shannon (Autoinformación y Entropía)",
    topic: "Medición Matemática de la Información",
    source: "Problema Desarrollado por el Maestro",
    statement: `Una estación meteorológica remota transmite periódicamente hacia la base central uno de cuatro posibles estados climáticos, con las siguientes probabilidades estadísticas ya calculadas:<br>
    • Estado 1 (Soleado): <strong>P₁ = 0.50 (1/2)</strong><br>
    • Estado 2 (Nublado): <strong>P₂ = 0.25 (1/4)</strong><br>
    • Estado 3 (Lluvia ligera): <strong>P₃ = 0.125 (1/8)</strong><br>
    • Estado 4 (Tormenta eléctrica severa): <strong>P₄ = 0.125 (1/8)</strong><br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Calcule la cantidad de autoinformación en bits I(x) para cada uno de los 4 estados climáticos.</li>
      <li>Explique según Claude Shannon por qué el reporte de 'Tormenta eléctrica' aporta más bits de información que el reporte de 'Soleado'.</li>
      <li>Calcule la Entropía de la fuente H(X) (el promedio ponderado de información que transmite la estación por mensaje).</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Cálculo de la Autoinformación I(x) = log₂(1 / P) = -log₂ P",
        math: "• I(Soleado) = log₂(1 / 0.5) = log₂(2) = 1 bit\n• I(Nublado) = log₂(1 / 0.25) = log₂(4) = 2 bits\n• I(Lluvia) = log₂(1 / 0.125) = log₂(8) = 3 bits\n• I(Tormenta) = log₂(1 / 0.125) = log₂(8) = 3 bits",
        explanation: "Recordar que log₂(2^n) = n bits."
      },
      {
        title: "Paso 2: Justificación Conceptual de Shannon (Sorpresa vs Probabilidad)",
        math: "P(Tormenta) = 0.125  <<  P(Soleado) = 0.50",
        explanation: "La información mide la reducción de incertidumbre. Saber que está 'Soleado' era altamente esperable (50% de probabilidad), por lo que aporta poca novedad (solo 1 bit). En cambio, la 'Tormenta eléctrica' es un evento raro e imprevisto (12.5% de probabilidad), generando una gran sorpresa y eliminando mucha más incertidumbre en el receptor (3 bits)."
      },
      {
        title: "Paso 3: Cálculo de la Entropía H(X) = Σ [P_i · I(x_i)]",
        math: "H(X) = (0.50 · 1 bit) + (0.25 · 2 bits) + (0.125 · 3 bits) + (0.125 · 3 bits)\nH(X) = 0.50 + 0.50 + 0.375 + 0.375 = 1.75 bits / mensaje",
        explanation: "En promedio, cada reporte emitido por la estación contiene 1.75 bits reales de información útil."
      }
    ],
    teacherAdvice: "En el examen recuerda que la base del logaritmo en teoría de la información es SIEMPRE base 2, porque la unidad fundamental de Shannon es el bit."
  },
  {
    id: 9,
    title: "Ejercicio 9 · Longitud de Onda, Antenas Celulares y Propagación 4G vs 5G",
    topic: "Dimensionamiento de Antenas y Bandas Móviles",
    source: "Problema Desarrollado por el Maestro",
    statement: `Una empresa de telecomunicaciones despliega dos portadoras de red móvil en una ciudad (asumiendo velocidad de la luz en el aire <strong>c = 3 × 10⁸ m/s</strong>):<br>
    • Frecuencia 1 (Banda 4G LTE baja): <strong>f₁ = 700 MHz</strong> (700 × 10⁶ Hz)<br>
    • Frecuencia 2 (Banda 5G New Radio media): <strong>f₂ = 3.5 GHz</strong> (3.5 × 10⁹ Hz)<br><br>
    <strong>Consignas a resolver:</strong>
    <ol>
      <li>Calcule la longitud de onda espacial (λ) para ambas frecuencias.</li>
      <li>Si las antenas de transmisión utilizan dipolos de media onda (<strong>L = λ / 2</strong>), calcule el tamaño físico en centímetros que debe tener el elemento radiante en 700 MHz y en 3.5 GHz.</li>
      <li>Explique técnicamente por qué en 3.5 GHz es posible incorporar tecnología <strong>Massive MIMO</strong> (decenas de antenas en un solo panel o dentro de un celular) mientras que en 700 MHz no es viable físicamente.</li>
      <li>¿Qué ventaja de cobertura ofrece la frecuencia de 700 MHz respecto a 3.5 GHz en penetración de interiores?</li>
    </ol>`,
    steps: [
      {
        title: "Paso 1: Cálculo de la Longitud de Onda (λ = c / f)",
        math: "• Para 700 MHz: λ₁ = (3 × 10⁸ m/s) / (700 × 10⁶ Hz) = 300 / 700 ≈ 0.4286 m = 42.86 cm\n• Para 3.5 GHz: λ₂ = (3 × 10⁸ m/s) / (3500 × 10⁶ Hz) = 300 / 3500 ≈ 0.0857 m = 8.57 cm",
        explanation: "A mayor frecuencia, la longitud de onda se reduce drásticamente (a 3.5 GHz es casi 5 veces más pequeña)."
      },
      {
        title: "Paso 2: Dimensionamiento del Dipolo de Media Onda (L = λ / 2)",
        math: "• Dipolo en 700 MHz: L₁ = 42.86 cm / 2 = 21.43 cm\n• Dipolo en 3.5 GHz: L₂ = 8.57 cm / 2 = 4.28 cm",
        explanation: "Un radiador en 700 MHz mide más de 21 cm, mientras que en 3.5 GHz apenas mide 4.3 centímetros."
      },
      {
        title: "Paso 3: Justificación de Massive MIMO en 5G",
        math: "Espaciamiento de antenas ≈ λ / 2",
        explanation: "En 3.5 GHz, como cada antena mide apenas 4.3 cm y se separan por unos pocos centímetros, un panel de tamaño estándar puede albergar un arreglo matricial de 64 o 128 antenas independientes (Massive MIMO) para conformación de haces directivos (beamforming). En 700 MHz, 64 antenas requerirían una estructura gigantesca de decenas de metros de ancho, inviable en una torre urbana o un smartphone."
      },
      {
        title: "Paso 4: Ventaja de Cobertura de las Bandas Bajas (700 MHz)",
        math: "Atenuación en espacio libre (Friis): Pérdida proporcional al cuadrado de la frecuencia (f²)",
        explanation: "Las ondas de 700 MHz sufren mucha menor atenuación al atravesar muros de concreto, ladrillos y follaje que las de 3.5 GHz, logrando celdas con radios de hasta 15-20 km y excelente cobertura bajo techo (indoor)."
      }
    ],
    teacherAdvice: "En telefonía móvil recuerda el principio sagrado de frecuencias: 'Bajas frecuencias dan gran COBERTURA; altas frecuencias dan gran CAPACIDAD y VELOCIDAD'."
  }
];

// =============================================================================
// BANCO EXPANDIDO DEL SIMULADOR DE EXAMEN (52 PREGUNTAS TÉCNICAS SIN REPETICIÓN)
// =============================================================================
const QUIZ_QUESTIONS = [
  // --- MÓDULO 01: ELECTRICIDAD ---
  {
    category: "01 · Electricidad",
    prompt: "Si la resistencia de un circuito se duplica y la tensión aplicada permanece constante, ¿qué ocurre con la corriente?",
    options: [
      "Se duplica debido a la Ley de Ohm.",
      "Se reduce a la mitad porque la corriente es inversamente proporcional a la resistencia.",
      "Permanece constante porque la tensión no cambió.",
      "Se cuadruplica por disipación de potencia."
    ],
    correct: 1,
    explanation: "Por la Ley de Ohm, I = V / R. Si R pasa a ser 2R, la nueva corriente es I' = V / (2R) = I / 2. Disminuye exactamente a la mitad."
  },
  {
    category: "01 · Electricidad",
    prompt: "En la analogía hidráulica del circuito eléctrico, ¿qué elemento se corresponde con la tensión o voltaje?",
    options: [
      "El caudal de agua en litros por segundo.",
      "La presión que ejerce el agua para circular por la tubería.",
      "El filtro o estrechamiento que frena el líquido.",
      "El volumen del tanque de almacenamiento."
    ],
    correct: 1,
    explanation: "La tensión es la fuerza electromotriz que impulsa a los electrones, análoga a la presión del agua."
  },
  {
    category: "01 · Electricidad",
    prompt: "¿Cuál es la diferencia fundamental en el tiempo entre la Corriente Continua (DC) y la Alterna (AC)?",
    options: [
      "DC cambia de polaridad periódicamente y AC siempre mantiene el mismo valor constante.",
      "DC mantiene siempre la misma polaridad constante, mientras que AC varía cíclicamente invirtiendo su polaridad.",
      "DC solo se transporta por el aire y AC exclusivamente por cables de cobre.",
      "No existe diferencia; ambas tienen una frecuencia fija de 50 Hz."
    ],
    correct: 1,
    explanation: "La corriente continua (DC) no varía de signo en el tiempo; la alterna (AC) oscila pasando por valores positivos, cero y negativos."
  },
  {
    category: "01 · Electricidad",
    prompt: "¿Cuántos Hertzios equivalen exactamente a una señal de 1 GHz?",
    options: [
      "1.000 Hz",
      "1.000.000 Hz",
      "1.000.000.000 Hz (mil millones de ciclos por segundo)",
      "100.000.000 Hz"
    ],
    correct: 2,
    explanation: "1 kHz = 10³ Hz; 1 MHz = 10⁶ Hz; 1 GHz = 10⁹ Hz (1.000.000.000 Hz)."
  },
  {
    category: "01 · Electricidad",
    prompt: "Si la frecuencia de una señal senoidal se triplica, ¿qué le sucede a su período (T)?",
    options: [
      "Se triplica también porque son directamente proporcionales.",
      "Se reduce a la tercera parte (T = 1 / (3f)).",
      "Permanece idéntico porque el período depende solo de la amplitud.",
      "Se vuelve nulo."
    ],
    correct: 1,
    explanation: "El período y la frecuencia son inversamente proporcionales: T = 1 / f. A mayor frecuencia, menor tiempo dura cada ciclo."
  },
  {
    category: "01 · Electricidad",
    prompt: "¿Puede modificarse la amplitud de una señal senoidal sin alterar su frecuencia de oscilación?",
    options: [
      "No, cambiar la amplitud siempre altera la frecuencia en la misma proporción.",
      "Sí, ambas magnitudes son físicamente independientes (principio aplicado en modulación AM).",
      "Solo en corriente continua pero nunca en radiofrecuencia.",
      "Solo si la resistencia del medio es nula."
    ],
    correct: 1,
    explanation: "Amplitud (nivel de voltaje o potencia) y frecuencia (ritmo de oscilación) son propiedades ortogonales e independientes."
  },
  {
    category: "01 · Electricidad",
    prompt: "¿Qué describe un ciclo completo en una onda periódica?",
    options: [
      "Únicamente el movimiento desde el equilibrio hasta la cresta máxima.",
      "El recorrido repetitivo completo que inicia y finaliza en el mismo punto de fase tras pasar por sus extremos.",
      "El tiempo que tarda en disiparse toda la energía en la carga.",
      "La distancia geométrica entre el transmisor y el receptor."
    ],
    correct: 1,
    explanation: "Un ciclo es la unidad que se repite periódicamente (cero -> máximo -> cero -> mínimo -> cero)."
  },

  // --- MÓDULO 02: FÍSICA DE ONDAS ---
  {
    category: "02 · Física de Ondas",
    prompt: "Al lanzar una piedra a un estanque de agua quieta, ¿por qué no debe decirse que 'el agua viaja hacia la orilla'?",
    options: [
      "Porque el agua se evapora con el impacto de la piedra.",
      "Porque las ondas mecánicas transportan energía e información, pero NO transportan materia neta.",
      "Porque la velocidad de fase es siempre imaginaria pura.",
      "Porque la gravedad impide que las moléculas de agua se muevan en ninguna dirección."
    ],
    correct: 1,
    explanation: "Las moléculas de agua solo oscilan verticalmente arriba y abajo en su lugar. Lo que viaja hacia la orilla es la perturbación energética."
  },
  {
    category: "02 · Física de Ondas",
    prompt: "¿Cuál es la diferencia geométrica entre una onda transversal y una onda longitudinal?",
    options: [
      "La transversal solo viaja en el vacío y la longitudinal en fluidos.",
      "En la transversal las partículas oscilan perpendicularmente a la propagación; en la longitudinal oscilan en la misma dirección (paralelas).",
      "La transversal no tiene longitud de onda y la longitudinal sí.",
      "La longitudinal no transporta energía."
    ],
    correct: 1,
    explanation: "Transversal = oscilación a 90° de la propagación (cuerda, luz). Longitudinal = oscilación a 0° paralela (sonido, compresiones)."
  },
  {
    category: "02 · Física de Ondas",
    prompt: "¿De qué depende exclusivamente la velocidad de propagación de un pulso en una cuerda elástica?",
    options: [
      "De la fuerza con la que el experimentador sacuda la cuerda.",
      "De la frecuencia de la oscilación y su amplitud máxima.",
      "De las propiedades físicas del medio: la tensión (Ft) y la masa por unidad de longitud (μ), según v = √(Ft / μ).",
      "Del tiempo transcurrido desde que se inició la perturbación."
    ],
    correct: 2,
    explanation: "La velocidad de una onda mecánica depende únicamente de las propiedades del medio (v = √(Ft / μ)). Sacudir más fuerte solo aumenta la amplitud."
  },
  {
    category: "02 · Física de Ondas",
    prompt: "¿Cuáles son los tres requisitos indispensables para que exista propagación de una onda mecánica?",
    options: [
      "Batería, conductor y antena.",
      "Fuente perturbadora, medio material elástico y fuerzas restauradoras entre partículas.",
      "Vacío absoluto, fuente luminosa y espejo reflector.",
      "Transmisor de radio, cable coaxial y receptor superheterodino."
    ],
    correct: 1,
    explanation: "Las ondas mecánicas no viajan en el vacío; requieren fuente, medio elástico continuo y mecanismo físico de enlace intermolecular."
  },
  {
    category: "02 · Física de Ondas",
    prompt: "¿Qué significa la sigla M.A.S. en física de oscilaciones?",
    options: [
      "Mecanismo de Amplificación Señalizada.",
      "Movimiento Armónico Simple.",
      "Modulación Analógica Síncrona.",
      "Medición de Amplitud Superior."
    ],
    correct: 1,
    explanation: "M.A.S.: Movimiento Armónico Simple (movimiento periódico modelado por funciones senoidales sin rozamiento)."
  },
  {
    category: "02 · Física de Ondas",
    prompt: "En un movimiento armónico, ¿dónde la partícula tiene aceleración máxima y velocidad instantánea nula?",
    options: [
      "En el punto de equilibrio (y = 0).",
      "En los puntos de elongación máxima o amplitud pico (+A y -A).",
      "A lo largo de toda la trayectoria por igual.",
      "Nunca; la velocidad siempre es constante."
    ],
    correct: 1,
    explanation: "En los extremos de la oscilación (+A y -A), la partícula se detiene por un instante para invertir el sentido (v = 0) y la fuerza restauradora es máxima."
  },
  {
    category: "02 · Física de Ondas",
    prompt: "¿En qué se diferencia la velocidad de fase de una onda de la velocidad de partícula del medio?",
    options: [
      "La velocidad de fase es constante hacia adelante en el espacio; la velocidad de partícula es variable y oscilatoria en vaivén.",
      "Son exactamente la misma magnitud física calculada de dos formas distintas.",
      "La velocidad de partícula viaja a la velocidad de la luz y la de fase es sónica.",
      "La velocidad de fase mide el voltaje y la de partícula los Ohmios."
    ],
    correct: 0,
    explanation: "La velocidad de fase es la rapidez con la que viaja la cresta de la onda; la velocidad de partícula es la vibración local del medio."
  },

  // --- MÓDULO 03: REPASO DE RADIOFRECUENCIA ---
  {
    category: "03 · Radiofrecuencia",
    prompt: "¿Cómo se calcula la longitud de onda (λ) de una señal de radio conociendo su frecuencia (f) y su velocidad (c)?",
    options: [
      "λ = c · f",
      "λ = c / f",
      "λ = f / c",
      "λ = √(c · f)"
    ],
    correct: 1,
    explanation: "La relación cinemática es c = λ · f, por lo que despejando la longitud de onda obtenemos λ = c / f."
  },
  {
    category: "03 · Radiofrecuencia",
    prompt: "Para una señal electromagnética de 300 MHz que viaja en el aire (c ≈ 300.000 km/s), ¿cuál es su longitud de onda?",
    options: [
      "10 metros.",
      "1 metro (300.000.000 m/s / 300.000.000 Hz = 1 m).",
      "0.1 metros.",
      "100 metros."
    ],
    correct: 1,
    explanation: "λ = (3 × 10⁸ m/s) / (300 × 10⁶ Hz) = 1 metro exacto."
  },
  {
    category: "03 · Radiofrecuencia",
    prompt: "A medida que la frecuencia de una señal de telecomunicaciones se eleva hacia las microondas, ¿qué ocurre con el tamaño físico de sus antenas resonantes?",
    options: [
      "Las antenas deben ser cada vez más gigantescas.",
      "Las antenas se hacen cada vez más pequeñas debido a la reducción de la longitud de onda (λ = c / f).",
      "El tamaño de la antena no depende en absoluto de la frecuencia.",
      "Las antenas dejan de ser conductoras y pasan a ser plásticas."
    ],
    correct: 1,
    explanation: "Como las antenas típicas miden λ/2 o λ/4, a mayor frecuencia menor longitud de onda y más compactas son las antenas."
  },
  {
    category: "03 · Radiofrecuencia",
    prompt: "¿Por qué en radiofrecuencia se utiliza el concepto de Impedancia (Z) en lugar de simple Resistencia (R)?",
    options: [
      "Porque los cables de RF no conducen electrones.",
      "Porque a altas frecuencias se manifiestan efectos reactivos inductivos y capacitivos (Z = R + jX) que desfasan tensión y corriente.",
      "Porque la impedancia solo existe en corriente continua.",
      "Por un mero convenio comercial sin fundamento físico."
    ],
    correct: 1,
    explanation: "En corriente alterna de alta frecuencia intervienen bobinas y capacitores parásitos que introducen reactancia compleja: Z = R + jX."
  },

  // --- MÓDULO 04: ROE, VSWR Y PÉRDIDA DE RETORNO ---
  {
    category: "04 · ROE y Reflexión",
    prompt: "¿Qué valor de Relación de Onda Estacionaria (ROE / VSWR) indica una adaptación perfecta sin ninguna reflexión de potencia?",
    options: [
      "0 : 1",
      "1 : 1",
      "50 : 1",
      "Infinito"
    ],
    correct: 1,
    explanation: "El valor ideal de ROE es 1:1, lo que significa que el voltaje máximo es igual al mínimo en la línea (Vmax = Vmin), indicando que el coeficiente de reflexión |Γ| es 0."
  },
  {
    category: "04 · ROE y Reflexión",
    prompt: "¿Cómo se interpreta una medición de Pérdida de Retorno (Return Loss) con un valor elevado de 30 dB?",
    options: [
      "Indica una pésima adaptación porque la pérdida de señal es enorme.",
      "Indica una adaptación excelente, ya que la onda reflejada está atenuada 30 dB respecto a la incidente.",
      "Indica un cortocircuito en la línea de transmisión.",
      "Significa que el 50% de la potencia regresa al transmisor."
    ],
    correct: 1,
    explanation: "A diferencia del ROE (donde buscamos el valor más bajo posible), en Return Loss un valor ALTO en decibeles significa que la reflexión es prácticamente nula y la adaptación es excelente."
  },
  {
    category: "04 · ROE y Reflexión",
    prompt: "Si una línea coaxial de Z₀ = 50 Ω se conecta a una antena puramente resistiva de ZL = 100 Ω, ¿cuánto vale el coeficiente de reflexión |Γ|?",
    options: [
      "|Γ| = 1.0",
      "|Γ| = 0.333 (1/3)",
      "|Γ| = 0.5",
      "|Γ| = 2.0"
    ],
    correct: 1,
    explanation: "|Γ| = |(100 - 50) / (100 + 50)| = 50 / 150 = 1/3 ≈ 0.333."
  },
  {
    category: "04 · ROE y Reflexión",
    prompt: "En la analogía de la soga para explicar ondas reflejadas, ¿qué representa la pared rígida donde está atada?",
    options: [
      "El generador de radiofrecuencia.",
      "Una carga no adaptada que no puede absorber la energía y la devuelve de rebote.",
      "El dieléctrico del cable coaxial.",
      "Un capacitor de desacoplo."
    ],
    correct: 1,
    explanation: "La pared fija no absorbe el pulso y hace que la energía rebote invertida hacia la mano, análogo a una carga desadaptada."
  },
  {
    category: "04 · ROE y Reflexión",
    prompt: "Si la potencia reflejada en una línea es del 25% (|Γ| = 0.5), ¿cuánto vale la ROE resultante?",
    options: [
      "ROE = 1.5 : 1",
      "ROE = 3.0 : 1 ((1 + 0.5) / (1 - 0.5) = 1.5 / 0.5 = 3)",
      "ROE = 2.0 : 1",
      "ROE = 0.5 : 1"
    ],
    correct: 1,
    explanation: "VSWR = (1 + |Γ|) / (1 - |Γ|) = (1 + 0.5) / (1 - 0.5) = 1.5 / 0.5 = 3.0:1."
  },
  {
    category: "04 · ROE y Reflexión",
    prompt: "¿Cuál es el principal peligro técnico de operar un transmisor de alta potencia con una ROE superior a 3:1?",
    options: [
      "Que el cable se vuelva superconductor.",
      "Que la potencia reflejada sobrecaliente y destruya los transistores finales de potencia del amplificador.",
      "Que la señal cambie su modulación de FM a AM espontáneamente.",
      "Que aumente la velocidad de la luz en la antena."
    ],
    correct: 1,
    explanation: "La energía que rebota regresa al módulo de salida, disipándose como calor extremo en los transistores finales hasta quemarlos."
  },
  {
    category: "04 · ROE y Reflexión",
    prompt: "Al diagnosticar una instalación con ROE alta, se conecta una carga fantasma de 50 Ω en el extremo del cable y la ROE baja a 1.05:1. ¿Dónde radica el problema?",
    options: [
      "En el transmisor.",
      "En el cable coaxial.",
      "En la antena (está desajustada, dañada o con agua).",
      "En la fuente de alimentación."
    ],
    correct: 2,
    explanation: "Si con carga fantasma de 50 Ω la ROE es perfecta, el cable y conectores están sanos. La falla está en la antena."
  },
  {
    category: "04 · ROE y Reflexión",
    prompt: "¿Cómo se calcula el porcentaje de potencia reflejada a partir del módulo del coeficiente de reflexión |Γ|?",
    options: [
      "Prefl(%) = |Γ| · 100",
      "Prefl(%) = |Γ|² · 100",
      "Prefl(%) = (1 / |Γ|) · 100",
      "Prefl(%) = 20 · log₁₀(|Γ|)"
    ],
    correct: 1,
    explanation: "La potencia es proporcional al cuadrado del voltaje: Prefl(%) = |Γ|² · 100%."
  },

  // --- MÓDULO 05: DIAGRAMA DE SMITH ---
  {
    category: "05 · Diagrama de Smith",
    prompt: "En el Diagrama de Smith, ¿qué representa el punto central del círculo (0, 0)?",
    options: [
      "Un cortocircuito con ZL = 0 Ω.",
      "Un circuito abierto con ZL = ∞.",
      "La adaptación perfecta donde ZL = Z0 (z normalizada = 1 + j0 y ROE = 1:1).",
      "Una carga puramente reactiva inductiva."
    ],
    correct: 2,
    explanation: "El centro de la Carta de Smith es la impedancia normalizada z = 1 + j0 (ZL = Z0), donde el coeficiente de reflexión es nulo (|Γ| = 0)."
  },
  {
    category: "05 · Diagrama de Smith",
    prompt: "Si una impedancia normalizada se ubica en la mitad superior de la Carta de Smith, ¿qué tipo de comportamiento tiene?",
    options: [
      "Capacitivo puro (-jx).",
      "Inductivo (+jx), comportándose de forma semejante a una bobina.",
      "Resistivo puro sin parte reactiva.",
      "Inestable y fuera de norma."
    ],
    correct: 1,
    explanation: "La mitad superior del Diagrama de Smith corresponde a reactancias positivas (+jx), es decir, comportamiento inductivo."
  },
  {
    category: "05 · Diagrama de Smith",
    prompt: "En el Diagrama de Smith, ¿qué representa el extremo derecho del eje horizontal (+1, 0)?",
    options: [
      "Circuito Abierto (ZL = ∞, |Γ| = 1).",
      "Cortocircuito (ZL = 0, |Γ| = 1).",
      "Adaptación óptima de 50 Ω.",
      "Resonancia paralela pura de 1 Ω."
    ],
    correct: 0,
    explanation: "El borde derecho representa resistencia infinita: circuito abierto."
  },
  {
    category: "05 · Diagrama de Smith",
    prompt: "En el Diagrama de Smith, ¿qué representa el extremo izquierdo del eje horizontal (-1, 0)?",
    options: [
      "Circuito Abierto (ZL = ∞).",
      "Cortocircuito (ZL = 0 Ω, r = 0, |Γ| = 1).",
      "El punto de máxima disipación de calor.",
      "El polo norte capacitivo."
    ],
    correct: 1,
    explanation: "El borde izquierdo representa resistencia nula: cortocircuito."
  },
  {
    category: "05 · Diagrama de Smith",
    prompt: "Para una línea de Z₀ = 50 Ω y una carga ZL = 50 + j25 Ω, ¿cuál es su impedancia normalizada (z)?",
    options: [
      "z = 50 + j25",
      "z = 1.0 + j0.5 (z = ZL / Z0 = 50/50 + j 25/50)",
      "z = 2.0 + j1.0",
      "z = 0.5 + j1.0"
    ],
    correct: 1,
    explanation: "z = ZL / Z0 = (50 + j25) / 50 = 1 + j0.5."
  },
  {
    category: "05 · Diagrama de Smith",
    prompt: "¿Qué propiedad geométrica tienen los círculos de resistencia constante en la Carta de Smith?",
    options: [
      "Todos están centrados en el origen (0,0).",
      "Todos sus centros descansan en el eje horizontal y son tangentes al punto de circuito abierto (1,0).",
      "Son concéntricos con el círculo exterior.",
      "Cruzan perpendicularmente al eje imaginario en el infinito."
    ],
    correct: 1,
    explanation: "Todos los círculos de r constante pasan tangencialmente por el punto de circuito abierto en el extremo derecho."
  },
  {
    category: "05 · Diagrama de Smith",
    prompt: "¿Qué instrumento moderno de laboratorio dibuja directamente la traza de impedancia sobre una Carta de Smith en pantalla?",
    options: [
      "Un osciloscopio analógico.",
      "Un Analizador de Redes Vectoriales (VNA - Vector Network Analyzer).",
      "Un multímetro digital RMS.",
      "Un frecuencímetro de banco."
    ],
    correct: 1,
    explanation: "El VNA mide el vector complejo de reflexión Γ y traza la curva de impedancia en la Carta de Smith a lo largo de la banda de frecuencias."
  },

  // --- MÓDULO 06: TEORÍA DE LA INFORMACIÓN (SHANNON) ---
  {
    category: "06 · Teoría de la Información",
    prompt: "Según Claude Shannon, si un evento meteorológico tiene una probabilidad P = 1 (evento 100% seguro), ¿cuánta información aporta su confirmación?",
    options: [
      "1 bit.",
      "0 bits de información, porque no elimina ninguna incertidumbre.",
      "Infinitos bits.",
      "Depende del ancho de banda del canal."
    ],
    correct: 1,
    explanation: "I(x) = -log₂(P) = -log₂(1) = 0 bits. Un suceso seguro no causa sorpresa ni elimina incertidumbre, por lo que aporta cero información."
  },
  {
    category: "06 · Teoría de la Información",
    prompt: "En la jerarquía DIKW, ¿cuál es la diferencia entre Dato e Información?",
    options: [
      "El dato es subjetivo y la información es matemática.",
      "El dato es una cifra aislada sin contexto; la información es el dato ubicado en un contexto que reduce la incertidumbre.",
      "Son exactamente sinónimos en telecomunicaciones.",
      "El dato requiere sabiduría para poder transmitirse."
    ],
    correct: 1,
    explanation: "Un dato como '140 km/h' no dice nada por sí solo. Al agregarle contexto ('vehículo en avenida con límite de 60 km/h') se convierte en información procesable."
  },
  {
    category: "06 · Teoría de la Información",
    prompt: "Si la probabilidad de que una moneda caiga en 'cara' es P = 1/2, ¿cuántos bits de autoinformación genera ese resultado?",
    options: [
      "0.5 bits.",
      "1 bit (log₂(1 / (1/2)) = log₂(2) = 1 bit).",
      "2 bits.",
      "0 bits."
    ],
    correct: 1,
    explanation: "I = log₂(1 / P) = log₂(2) = 1 bit de información."
  },
  {
    category: "06 · Teoría de la Información",
    prompt: "¿Cuál es el orden ascendente correcto de la pirámide del conocimiento?",
    options: [
      "Información -> Dato -> Sabiduría -> Conocimiento",
      "Dato -> Información -> Conocimiento -> Sabiduría",
      "Conocimiento -> Dato -> Información -> Sabiduría",
      "Dato -> Sabiduría -> Información -> Conocimiento"
    ],
    correct: 1,
    explanation: "Jerarquía DIKW: Data (Dato) -> Information (Información) -> Knowledge (Conocimiento) -> Wisdom (Sabiduría)."
  },
  {
    category: "06 · Teoría de la Información",
    prompt: "¿Cuál es la diferencia entre un Binit (Binary Digit) y un Bit de información?",
    options: [
      "El binit es la unidad de almacenamiento físico (0 ó 1); el bit es la medida matemática de incertidumbre reducida.",
      "Son idénticos en todos los casos teóricos y prácticos.",
      "El binit mide la frecuencia y el bit el voltaje.",
      "Un binit equivale siempre a 8 bits."
    ],
    correct: 0,
    explanation: "Binit es el dígito o celda física binaria. Bit es la cantidad abstracta de información (solo coinciden numéricamente si P(0)=P(1)=0.5)."
  },
  {
    category: "06 · Teoría de la Información",
    prompt: "Para dos sucesos independientes A y B, ¿cómo se calcula la información conjunta I(A, B)?",
    options: [
      "Multiplicando sus informaciones: I(A) · I(B)",
      "Sumando sus autoinformaciones individuales: I(A, B) = I(A) + I(B)",
      "Restando la entropía del canal.",
      "Dividiendo I(A) por I(B)."
    ],
    correct: 1,
    explanation: "Como las probabilidades independientes se multiplican (P(A∩B)=P(A)·P(B)), los logaritmos se suman: I(A,B) = I(A) + I(B)."
  },
  {
    category: "06 · Teoría de la Información",
    prompt: "¿Qué ventaja y qué costo principal tiene agregar redundancia a un mensaje en una red de datos?",
    options: [
      "Ventaja: elimina el ruido del ambiente. Costo: aumenta el voltaje.",
      "Ventaja: permite detectar y corregir errores. Costo: consume más ancho de banda y tiempo de transmisión.",
      "Ventaja: reduce el tamaño del archivo. Costo: disminuye la velocidad.",
      "No tiene ventajas, la redundancia siempre es perjudicial."
    ],
    correct: 1,
    explanation: "La redundancia protege los datos contra errores en canales ruidosos, pero agrega sobrecarga (overhead) de transmisión."
  },
  {
    category: "06 · Teoría de la Información",
    prompt: "¿Qué caracteriza a una fuente de información 'con memoria'?",
    options: [
      "Que almacena los datos en un disco rígido magnético.",
      "Que la probabilidad de emitir un símbolo depende de los símbolos emitidos previamente (ej. el lenguaje humano).",
      "Que nunca repite ningún símbolo.",
      "Que no genera entropía."
    ],
    correct: 1,
    explanation: "En fuentes con memoria (cadenas de Markov / texto), el pasado condiciona la probabilidad del siguiente símbolo (ej. tras 'q' casi seguro sigue 'u')."
  },

  // --- MÓDULO 07: TELEFONÍA CELULAR Y REDES MÓVILES ---
  {
    category: "07 · Telefonía Celular",
    prompt: "Al comparar potencias recibidas en telefonía móvil medidas en dBm, ¿cuál de las siguientes representa la mejor señal?",
    options: [
      "-110 dBm",
      "-95 dBm",
      "-65 dBm (al ser menos negativo, representa una potencia significativamente mayor)",
      "-1 dBm"
    ],
    correct: 2,
    explanation: "Al ser números negativos, -65 dBm es mucho mayor que -95 dBm o -110 dBm (está más cerca de 0 dBm = 1 mW). Indica un nivel de potencia recibida excelente."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿A qué potencia física en milivatios equivale exactamente una medición de 0 dBm?",
    options: [
      "0 Watts.",
      "1 milivatio (1 mW).",
      "10 Watts.",
      "0.1 microvatios."
    ],
    correct: 1,
    explanation: "Por definición: P(dBm) = 10 · log₁₀(P / 1 mW). Cuando P = 1 mW, log₁₀(1) = 0 dBm."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿Por qué puede producirse un Handover (traspaso) de celda si el usuario no se ha movido de su asiento?",
    options: [
      "Es imposible; el handover solo se activa por el sensor GPS del teléfono.",
      "Por fluctuaciones de señal debidas a desvanecimiento (fading) o por balanceo de carga de tráfico en celdas congestionadas.",
      "Porque se agotó la batería del teléfono.",
      "Por interferencia debida al protocolo SMS."
    ],
    correct: 1,
    explanation: "El handover puede dispararse sin movimiento si un obstáculo genera un desvanecimiento brusco o si la red traslada conexiones para no saturar una celda vecina."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿Cuáles son las tres etapas secuenciales del proceso de Handover en una red celular?",
    options: [
      "Marcación, Conexión y Facturación.",
      "Medición (por el móvil), Decisión (por la red) y Ejecución (conmutación de canal).",
      "Autenticación, Cifrado y Roaming.",
      "Modulación, Demodulación y Amplificación."
    ],
    correct: 1,
    explanation: "El teléfono mide periódicamente la señal, la red evalúa los umbrales para decidir el traspaso, y finalmente ejecuta la conmutación sin cortar la llamada."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿Cómo se distingue un IMEI de un IMSI en las redes móviles?",
    options: [
      "El IMEI identifica al usuario y el IMSI al teléfono.",
      "El IMEI identifica el hardware del aparato celular de fábrica; el IMSI identifica la suscripción del usuario grabada en la SIM.",
      "Ambos identifican la antena de la estación base.",
      "El IMEI es público y el IMSI es el número que figura en la guía telefónica."
    ],
    correct: 1,
    explanation: "IMEI = Identificador físico del equipo (hardware celular). IMSI = Identificador único del abonado en la tarjeta SIM."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿Qué es el número MSISDN en telefonía?",
    options: [
      "El código secreto de encriptación 4G.",
      "El número telefónico público asignado a la línea que los usuarios marcan para llamar.",
      "La dirección IP fija del nodo de conmutación.",
      "El identificador de sector de la celda."
    ],
    correct: 1,
    explanation: "MSISDN (Mobile Station International Subscriber Directory Number) es el número telefónico público convencional (+54 9...)."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿Por qué los hexágonos utilizados en la teoría de celdas no representan los límites reales de cobertura?",
    options: [
      "Porque las antenas no pueden emitir ondas geométricas.",
      "Porque el relieve del terreno, edificios y vegetación provocan atenuaciones irregulares, creando bordes amorfos y solapamientos.",
      "Porque las celdas siempre son cuadradas por norma internacional.",
      "Porque los operadores prefieren los círculos concéntricos."
    ],
    correct: 1,
    explanation: "El hexágono es un modelo matemático de teselación ideal. En la vida real, las ondas sufren difracción y desvanecimiento irregular."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿Qué fenómeno provoca que una onda de radio emitida por una antena llegue al celular desfasada en múltiples rayos?",
    options: [
      "La superconductividad del aire.",
      "La propagación por Multitrayectoria (Multipath) debido a rebotes en edificios y suelo.",
      "La modulación digital QAM.",
      "El protocolo TCP/IP."
    ],
    correct: 1,
    explanation: "Los edificios y el suelo reflejan la señal, haciendo que múltiples copias viajen por distintos caminos y distancias hasta la antena."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿Cuál es la diferencia conceptual entre Ruido e Interferencia en telecomunicaciones?",
    options: [
      "El ruido es de origen natural/térmico aleatorio; la interferencia es provocada por otras emisiones humanas artificiales.",
      "La interferencia solo ocurre en satélites y el ruido en cables.",
      "El ruido aumenta la velocidad de conexión y la interferencia la disminuye.",
      "No existe ninguna diferencia; son la misma perturbación física."
    ],
    correct: 0,
    explanation: "Ruido = fondo térmico y natural no deseado. Interferencia = emisiones artificiales en frecuencias compartidas o canales contiguos."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "¿Qué generación celular introdujo por primera vez una arquitectura unificada 'Todo-IP' basada exclusivamente en paquetes?",
    options: [
      "1G",
      "2G (GSM)",
      "3G (UMTS)",
      "4G (LTE)"
    ],
    correct: 3,
    explanation: "4G LTE eliminó por completo la conmutación de circuitos tradicional, migrando toda la red (voz y datos) a conmutación de paquetes IP pura."
  },
  {
    category: "07 · Telefonía Celular",
    prompt: "En un registro de tráfico de red móvil (CDR), ¿por qué es crítico validar la correlación horaria y de celda (Cell ID)?",
    options: [
      "Para que el teléfono gaste menos batería.",
      "Para garantizar consistencia técnica y descartar eventos anómalos o clonaciones de dispositivos en auditorías.",
      "Para cambiar automáticamente la contraseña del usuario.",
      "Para reiniciar la estación base a medianoche."
    ],
    correct: 1,
    explanation: "La correlación de hora, duración y Cell ID permite reconstruir con precisión forense y técnica la trayectoria y eventos reales cursados por la red."
  }
];

// =============================================================================
// INICIALIZACIÓN DE LA APLICACIÓN
// =============================================================================
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initStudyNav();
  renderGuideQuestions();
  initGuideSearchAndFilters();
  initFlashcardsEngine();
  initQuizSimulator();
  initSmithCalculator();
  initPracticosSection();
  initPhotoModal();
});

// =============================================================================
// 1. TEMA CLARO / OSCURO CON LOCALSTORAGE
// =============================================================================
function initTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("comms-theme") || "light";
  
  if (savedTheme === "dark") {
    document.body.classList.remove("theme-light");
    document.body.classList.add("theme-dark");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      if (document.body.classList.contains("theme-dark")) {
        document.body.classList.remove("theme-dark");
        document.body.classList.add("theme-light");
        localStorage.setItem("comms-theme", "light");
      } else {
        document.body.classList.remove("theme-light");
        document.body.classList.add("theme-dark");
        localStorage.setItem("comms-theme", "dark");
      }
    });
  }
}

// =============================================================================
// 2. NAVEGACIÓN ENTRE MODOS DE ESTUDIO (6 TABS)
// =============================================================================
function initStudyNav() {
  const navPills = document.querySelectorAll(".nav-pill");
  const panes = document.querySelectorAll(".study-pane");

  navPills.forEach(pill => {
    pill.addEventListener("click", () => {
      navPills.forEach(p => p.classList.remove("active"));
      panes.forEach(pane => pane.classList.remove("active"));

      pill.classList.add("active");
      const targetId = `pane-${pill.dataset.tab}`;
      const targetPane = document.getElementById(targetId);
      if (targetPane) {
        targetPane.classList.add("active");
        window.scrollTo({ top: 160, behavior: 'smooth' });
      }
    });
  });
}

// =============================================================================
// 3. RENDERIZADO DE LA GUÍA DE ESTUDIO (ACORDEÓN)
// =============================================================================
function renderGuideQuestions(filterMod = "all", searchTerm = "") {
  const container = document.getElementById("questionsContainer");
  if (!container) return;
  container.innerHTML = "";

  let totalRendered = 0;

  STUDY_MODULES.forEach(mod => {
    if (filterMod !== "all" && mod.id !== filterMod) return;

    const matchingQuestions = mod.questions.filter(item => {
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return item.q.toLowerCase().includes(term) ||
             item.ans.toLowerCase().includes(term) ||
             (item.teacherHint && item.teacherHint.toLowerCase().includes(term));
    });

    if (matchingQuestions.length === 0) return;

    totalRendered += matchingQuestions.length;

    const modBlock = document.createElement("div");
    modBlock.className = "q-module-block";
    modBlock.innerHTML = `
      <h3 class="q-module-title">
        <span>📘</span> ${escapeHtml(mod.name)}
      </h3>
    `;

    matchingQuestions.forEach((item) => {
      const card = document.createElement("div");
      card.className = "q-card";
      card.id = `q-${item.id}`;

      const formattedAns = escapeHtml(item.ans).replace(/\n/g, "<br>");

      card.innerHTML = `
        <div class="q-card-header">
          <div class="q-header-left">
            <span class="q-tag">${item.id.toUpperCase()}</span>
            <span class="q-title">${escapeHtml(item.q)}</span>
          </div>
          <span class="q-toggle-icon">▼</span>
        </div>
        <div class="q-card-body">
          <div class="answer-box">
            <p class="answer-lead">${formattedAns}</p>
          </div>
          ${item.teacherHint ? `
            <div class="teacher-callout">
              <span class="teacher-callout-icon">👨‍🏫</span>
              <div class="teacher-callout-content">
                <strong>Explicación del Maestro:</strong> ${escapeHtml(item.teacherHint)}
              </div>
            </div>
          ` : ""}
          <div class="q-footer-actions">
            <button class="btn-photo-link" onclick="openPhotoModal('${item.photo}', '${escapeHtml(item.q)}')">
              📷 Ver apunte manuscrito original
            </button>
          </div>
        </div>
      `;

      const header = card.querySelector(".q-card-header");
      header.addEventListener("click", () => {
        card.classList.toggle("open");
      });

      modBlock.appendChild(card);
    });

    container.appendChild(modBlock);
  });

  if (totalRendered === 0) {
    container.innerHTML = `
      <div class="card-clean" style="text-align:center; padding: 2.5rem 1rem;">
        <p style="color: var(--text-muted); font-size: 1rem;">No se encontraron preguntas que coincidan con "${escapeHtml(searchTerm)}".</p>
      </div>
    `;
  }
}

function initGuideSearchAndFilters() {
  const searchInput = document.getElementById("guideSearchInput");
  const modBtns = document.querySelectorAll(".mod-btn");

  let currentMod = "all";
  let currentSearch = "";

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      currentSearch = e.target.value.trim();
      renderGuideQuestions(currentMod, currentSearch);
    });
  }

  modBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      modBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentMod = btn.dataset.mod;
      renderGuideQuestions(currentMod, currentSearch);
    });
  });
}

// =============================================================================
// 4. MOTOR DE FLASHCARDS INTERACTIVAS
// =============================================================================
let flashcardDeck = [];
let currentCardIndex = 0;
let masteredCards = new Set(JSON.parse(localStorage.getItem("mastered-cards") || "[]"));

function initFlashcardsEngine() {
  const categorySelect = document.getElementById("fcCategorySelect");
  const cardBox = document.getElementById("flashcardBox");
  const btnFlip = document.getElementById("fcFlipBtn");
  const btnNext = document.getElementById("fcNextBtn");
  const btnPrev = document.getElementById("fcPrevBtn");
  const btnMastered = document.getElementById("fcMasteredBtn");
  const btnReview = document.getElementById("fcReviewBtn");

  updateMasteredCounter();
  buildFlashcardDeck("all");

  if (categorySelect) {
    categorySelect.addEventListener("change", (e) => {
      buildFlashcardDeck(e.target.value);
    });
  }

  function flipCard() {
    cardBox.classList.toggle("flipped");
  }

  if (cardBox) cardBox.addEventListener("click", flipCard);
  if (btnFlip) btnFlip.addEventListener("click", flipCard);

  if (btnNext) {
    btnNext.addEventListener("click", () => navigateCard(1));
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", () => navigateCard(-1));
  }

  if (btnMastered) {
    btnMastered.addEventListener("click", () => {
      const card = flashcardDeck[currentCardIndex];
      if (card) {
        masteredCards.add(card.id);
        localStorage.setItem("mastered-cards", JSON.stringify([...masteredCards]));
        updateMasteredCounter();
        navigateCard(1);
      }
    });
  }

  if (btnReview) {
    btnReview.addEventListener("click", () => {
      const card = flashcardDeck[currentCardIndex];
      if (card) {
        masteredCards.delete(card.id);
        localStorage.setItem("mastered-cards", JSON.stringify([...masteredCards]));
        updateMasteredCounter();
        navigateCard(1);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    const paneFlashcards = document.getElementById("pane-flashcards");
    if (!paneFlashcards || !paneFlashcards.classList.contains("active")) return;

    if (e.code === "Space") {
      e.preventDefault();
      flipCard();
    } else if (e.code === "ArrowRight") {
      navigateCard(1);
    } else if (e.code === "ArrowLeft") {
      navigateCard(-1);
    }
  });
}

function buildFlashcardDeck(category) {
  flashcardDeck = [];
  STUDY_MODULES.forEach(mod => {
    if (category === "all" || mod.id === category) {
      mod.questions.forEach(q => {
        flashcardDeck.push({
          ...q,
          modName: mod.name
        });
      });
    }
  });

  currentCardIndex = 0;
  displayCurrentCard();
}

function displayCurrentCard() {
  const cardBox = document.getElementById("flashcardBox");
  if (!cardBox || flashcardDeck.length === 0) return;

  cardBox.classList.remove("flipped");

  const card = flashcardDeck[currentCardIndex];
  const fcCounter = document.getElementById("fcCounter");
  const fcCatBadge = document.getElementById("fcCategoryBadge");
  const fcProgressFill = document.getElementById("fcProgressFill");
  const fcFrontNum = document.getElementById("fcFrontNum");
  const fcFrontText = document.getElementById("fcFrontText");
  const fcBackAnswer = document.getElementById("fcBackAnswer");
  const fcBackHint = document.getElementById("fcBackHint");

  if (fcCounter) fcCounter.textContent = `Tarjeta ${currentCardIndex + 1} de ${flashcardDeck.length}`;
  if (fcCatBadge) fcCatBadge.textContent = card.modName.split("·")[1]?.trim() || "Tema";
  if (fcProgressFill) {
    const pct = ((currentCardIndex + 1) / flashcardDeck.length) * 100;
    fcProgressFill.style.width = `${pct}%`;
  }

  const isMastered = masteredCards.has(card.id);
  if (fcFrontNum) {
    fcFrontNum.innerHTML = `${card.id.toUpperCase()} ${isMastered ? '<span style="color:#10b981;">(✓ Dominada)</span>' : ''}`;
  }
  if (fcFrontText) fcFrontText.textContent = card.q;
  if (fcBackAnswer) fcBackAnswer.innerHTML = escapeHtml(card.ans).replace(/\n/g, "<br>");
  if (fcBackHint) {
    fcBackHint.innerHTML = `<strong>Consejo del Maestro:</strong> ${escapeHtml(card.teacherHint || "Comprende la física y las variables de la ecuación.")}`;
  }
}

function navigateCard(direction) {
  if (flashcardDeck.length === 0) return;
  currentCardIndex += direction;
  if (currentCardIndex >= flashcardDeck.length) currentCardIndex = 0;
  if (currentCardIndex < 0) currentCardIndex = flashcardDeck.length - 1;
  displayCurrentCard();
}

function updateMasteredCounter() {
  const countEl = document.getElementById("masteredCount");
  if (countEl) countEl.textContent = masteredCards.size;
}

// =============================================================================
// 5. MOTOR DEL SIMULADOR DE EXAMEN PARCIAL (QUIZ CON 50+ PREGUNTAS ALEATORIAS)
// =============================================================================
let currentQuizQuestions = [];
let quizCurrentIndex = 0;
let quizScore = 0;

function initQuizSimulator() {
  const btnStartHero = document.getElementById("btnStartQuizHero");
  const btnStartTop = document.getElementById("btnStartQuiz");
  const btnRestart = document.getElementById("btnRestartQuiz");
  const btnNext = document.getElementById("quizNextBtn");

  if (btnStartHero) btnStartHero.addEventListener("click", startNewQuiz);
  if (btnStartTop) btnStartTop.addEventListener("click", startNewQuiz);
  if (btnRestart) btnRestart.addEventListener("click", startNewQuiz);
  if (btnNext) btnNext.addEventListener("click", advanceQuiz);
}

function startNewQuiz() {
  // Mezclar el banco ampliado de más de 50 preguntas y seleccionar 10
  const shuffled = [...QUIZ_QUESTIONS].sort(() => 0.5 - Math.random());
  currentQuizQuestions = shuffled.slice(0, 10);
  quizCurrentIndex = 0;
  quizScore = 0;

  document.getElementById("quizStartView").style.display = "none";
  document.getElementById("quizResultsView").style.display = "none";
  document.getElementById("quizPlayView").style.display = "block";

  renderQuizStep();
}

function renderQuizStep() {
  if (quizCurrentIndex >= currentQuizQuestions.length) {
    finishQuiz();
    return;
  }

  const q = currentQuizQuestions[quizCurrentIndex];
  document.getElementById("quizQuestionIndex").textContent = `Pregunta ${quizCurrentIndex + 1} de ${currentQuizQuestions.length}`;
  document.getElementById("quizScoreCurrent").textContent = `Aciertos: ${quizScore}`;
  
  const pct = ((quizCurrentIndex) / currentQuizQuestions.length) * 100;
  document.getElementById("quizProgressFill").style.width = `${pct}%`;

  document.getElementById("quizCategoryBadge").textContent = q.category;
  document.getElementById("quizQuestionPrompt").textContent = q.prompt;

  const optionsContainer = document.getElementById("quizOptionsList");
  optionsContainer.innerHTML = "";

  const feedbackBox = document.getElementById("quizFeedbackBox");
  feedbackBox.style.display = "none";

  const letters = ["A", "B", "C", "D"];

  q.options.forEach((optText, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option-btn";
    btn.innerHTML = `
      <span class="quiz-opt-letter">${letters[i]}</span>
      <span>${escapeHtml(optText)}</span>
    `;

    btn.addEventListener("click", () => {
      handleQuizAnswer(i, btn);
    });

    optionsContainer.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIndex, clickedBtn) {
  const q = currentQuizQuestions[quizCurrentIndex];
  const allBtns = document.querySelectorAll(".quiz-option-btn");
  allBtns.forEach(b => b.disabled = true);

  const feedbackBox = document.getElementById("quizFeedbackBox");
  const feedbackTitle = document.getElementById("quizFeedbackTitle");
  const feedbackText = document.getElementById("quizFeedbackExplanation");

  if (selectedIndex === q.correct) {
    quizScore++;
    clickedBtn.classList.add("correct");
    feedbackTitle.textContent = "🎉 ¡Excelente! Respuesta Correcta";
    feedbackTitle.style.color = "var(--success)";
  } else {
    clickedBtn.classList.add("wrong");
    allBtns[q.correct].classList.add("correct");
    feedbackTitle.textContent = "❌ Respuesta Incorrecta";
    feedbackTitle.style.color = "var(--danger)";
  }

  feedbackText.innerHTML = escapeHtml(q.explanation);
  feedbackBox.style.display = "block";
  document.getElementById("quizScoreCurrent").textContent = `Aciertos: ${quizScore}`;
}

function advanceQuiz() {
  quizCurrentIndex++;
  renderQuizStep();
}

function finishQuiz() {
  document.getElementById("quizPlayView").style.display = "none";
  const resultsView = document.getElementById("quizResultsView");
  resultsView.style.display = "block";

  const gradeText = document.getElementById("quizGradeText");
  const resultTitle = document.getElementById("quizResultTitle");
  const resultFeedback = document.getElementById("quizResultFeedback");
  const resultEmoji = document.getElementById("quizResultEmoji");

  gradeText.textContent = quizScore;

  if (quizScore >= 9) {
    resultEmoji.textContent = "🥇";
    resultTitle.textContent = "¡Sobresaliente! Estás listo para el Parcial";
    resultFeedback.textContent = "Has demostrado un dominio impecable tanto de las fórmulas como de los fundamentos físicos y conceptuales de la materia. ¡Vas a tener un examen excelente!";
  } else if (quizScore >= 7) {
    resultEmoji.textContent = "👍";
    resultTitle.textContent = "¡Muy Buen Trabajo! Examen Aprobado";
    resultFeedback.textContent = "Tienes una base sólida. Te recomiendo revisar las flashcards de aquellos módulos donde dudaste para asegurar un 10 rotundo en la mesa de examen.";
  } else if (quizScore >= 5) {
    resultEmoji.textContent = "📚";
    resultTitle.textContent = "Aprobado Justo • Necesitas Repaso";
    resultFeedback.textContent = "Comprendes los conceptos elementales, pero hubo vacíos en adaptaciones de RF, Smith o Telefonía Celular. Repasa la guía con los consejos pedagógicos.";
  } else {
    resultEmoji.textContent = "💪";
    resultTitle.textContent = "¡Ánimo! A estudiar con método";
    resultFeedback.textContent = "No te desanimes. Este simulador está diseñado para detectar errores antes del parcial real. Lee cada pregunta en la Guía de Estudio y luego vuelve a intentar.";
  }
}

// =============================================================================
// 6. CALCULADORA DE RF & DIAGRAMA DE SMITH INTERACTIVO
// =============================================================================
function initSmithCalculator() {
  const btnCalc = document.getElementById("btnCalculateSmith");
  const inputZ0 = document.getElementById("inputZ0");
  const inputR = document.getElementById("inputR");
  const inputX = document.getElementById("inputX");

  function calculateAndPlot() {
    const Z0 = parseFloat(inputZ0.value) || 50;
    const R = parseFloat(inputR.value) || 50;
    const X = parseFloat(inputX.value) || 0;

    const r = R / Z0;
    const x = X / Z0;

    const num_re = r - 1;
    const num_im = x;
    const den_re = r + 1;
    const den_im = x;

    const denom = den_re * den_re + den_im * den_im;
    const gamma_re = (num_re * den_re + num_im * den_im) / denom;
    const gamma_im = (num_im * den_re - num_re * den_im) / denom;

    const gamma_mag = Math.sqrt(gamma_re * gamma_re + gamma_im * gamma_im);

    let roe = 1;
    if (gamma_mag >= 0.9999) {
      roe = 99.9;
    } else {
      roe = (1 + gamma_mag) / (1 - gamma_mag);
    }

    let rl = 0;
    if (gamma_mag <= 0.0001) {
      rl = 50;
    } else {
      rl = -20 * Math.log10(gamma_mag);
    }

    const p_ref = gamma_mag * gamma_mag * 100;

    const xSign = x >= 0 ? "+" : "-";
    document.getElementById("outZnorm").textContent = `${r.toFixed(2)} ${xSign} j${Math.abs(x).toFixed(2)}`;
    
    let typeDesc = "Resistiva Pura (x = 0)";
    if (x > 0.001) typeDesc = "Inductiva (+jx) • Mitad Superior";
    else if (x < -0.001) typeDesc = "Capacitiva (-jx) • Mitad Inferior";
    document.getElementById("outType").textContent = typeDesc;

    document.getElementById("outGamma").textContent = gamma_mag.toFixed(3);
    document.getElementById("outROE").textContent = `${roe.toFixed(2)} : 1`;
    document.getElementById("outRL").textContent = `${rl.toFixed(1)} dB`;
    document.getElementById("outPref").textContent = `${p_ref.toFixed(1)} %`;

    const outDiag = document.getElementById("outDiag");
    if (roe < 1.25) {
      outDiag.textContent = "Excelente (ROE < 1.25:1) ✓";
      outDiag.className = "calc-val text-success";
    } else if (roe < 1.8) {
      outDiag.textContent = "Aceptable para Operación (ROE < 1.8:1)";
      outDiag.className = "calc-val text-success";
    } else if (roe < 2.5) {
      outDiag.textContent = "Advertencia: Requiere Sintonía (ROE > 2:1)";
      outDiag.className = "calc-val text-warning";
    } else {
      outDiag.textContent = "Peligro: Desadaptación Crítica";
      outDiag.className = "calc-val text-danger";
    }

    const ptGroup = document.getElementById("smithPointGroup");
    const vswrCircle = document.getElementById("smithVswrCircle");
    const statusText = document.getElementById("smithPlotStatus");

    if (ptGroup) {
      ptGroup.setAttribute("transform", `translate(${gamma_re.toFixed(4)}, ${(-gamma_im).toFixed(4)})`);
    }

    if (vswrCircle) {
      vswrCircle.setAttribute("r", gamma_mag.toFixed(4));
    }

    if (statusText) {
      statusText.textContent = `Punto: z = ${r.toFixed(2)} ${xSign} j${Math.abs(x).toFixed(2)}`;
    }
  }

  if (btnCalc) btnCalc.addEventListener("click", calculateAndPlot);
  calculateAndPlot();
}

// =============================================================================
// 7. SECCIÓN DE EJERCICIOS PRÁCTICOS (TALLER RESOLUTIVO PASO A PASO)
// =============================================================================
let currentPracticoIndex = 0;
let isSolutionVisible = false;

function initPracticosSection() {
  const pillsBar = document.getElementById("practicosPillsBar");
  const btnToggle = document.getElementById("btnToggleSolution");
  const btnPrev = document.getElementById("btnPrevPractico");
  const btnNext = document.getElementById("btnNextPractico");

  if (!pillsBar) return;

  // Renderizar los 9 botones selectores
  pillsBar.innerHTML = "";
  PRACTICAL_EXERCISES.forEach((ex, idx) => {
    const pill = document.createElement("button");
    pill.className = `practico-pill-btn ${idx === 0 ? "active" : ""}`;
    pill.textContent = `Ejer ${idx + 1}`;
    pill.dataset.index = idx;
    pill.addEventListener("click", () => {
      loadPractico(idx);
    });
    pillsBar.appendChild(pill);
  });

  if (btnToggle) {
    btnToggle.addEventListener("click", toggleSolution);
  }

  if (btnPrev) {
    btnPrev.addEventListener("click", () => {
      let newIdx = currentPracticoIndex - 1;
      if (newIdx < 0) newIdx = PRACTICAL_EXERCISES.length - 1;
      loadPractico(newIdx);
    });
  }

  if (btnNext) {
    btnNext.addEventListener("click", () => {
      let newIdx = currentPracticoIndex + 1;
      if (newIdx >= PRACTICAL_EXERCISES.length) newIdx = 0;
      loadPractico(newIdx);
    });
  }

  // Cargar el primer ejercicio
  loadPractico(0);
}

function loadPractico(index) {
  currentPracticoIndex = index;
  isSolutionVisible = false;

  const ex = PRACTICAL_EXERCISES[index];
  if (!ex) return;

  // Actualizar selector activo
  const allPills = document.querySelectorAll(".practico-pill-btn");
  allPills.forEach((p, i) => {
    p.classList.toggle("active", i === index);
  });

  // Contador
  const counter = document.getElementById("practicosCounter");
  if (counter) counter.textContent = `Ejercicio ${index + 1} de ${PRACTICAL_EXERCISES.length}`;

  // Título y metadatos
  document.getElementById("practicoTopicBadge").textContent = ex.topic;
  document.getElementById("practicoSourceBadge").textContent = ex.source;
  document.getElementById("practicoTitle").textContent = ex.title;

  // Enunciado
  document.getElementById("practicoStatement").innerHTML = ex.statement;

  // Resetear solucionario a oculto
  const solBox = document.getElementById("practicoSolutionBox");
  const iconSpan = document.getElementById("btnSolutionIcon");
  const textSpan = document.getElementById("btnSolutionText");

  solBox.style.display = "none";
  iconSpan.textContent = "👁️";
  textSpan.textContent = "Ver Solución Paso a Paso";

  // Renderizar pasos de la solución
  const stepsContainer = document.getElementById("practicoSolutionSteps");
  stepsContainer.innerHTML = "";

  ex.steps.forEach(step => {
    const stepEl = document.createElement("div");
    stepEl.className = "step-card";
    stepEl.innerHTML = `
      <div class="step-title">${escapeHtml(step.title)}</div>
      <div class="step-math">${escapeHtml(step.math)}</div>
      <div class="step-explanation">${escapeHtml(step.explanation)}</div>
    `;
    stepsContainer.appendChild(stepEl);
  });

  document.getElementById("practicoAdviceText").textContent = ex.teacherAdvice;
}

function toggleSolution() {
  const solBox = document.getElementById("practicoSolutionBox");
  const iconSpan = document.getElementById("btnSolutionIcon");
  const textSpan = document.getElementById("btnSolutionText");

  isSolutionVisible = !isSolutionVisible;

  if (isSolutionVisible) {
    solBox.style.display = "block";
    iconSpan.textContent = "🙈";
    textSpan.textContent = "Ocultar Solución";
    solBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } else {
    solBox.style.display = "none";
    iconSpan.textContent = "👁️";
    textSpan.textContent = "Ver Solución Paso a Paso";
  }
}

// =============================================================================
// 8. MODAL DE FOTO DEL APUNTE ORIGINAL
// =============================================================================
function initPhotoModal() {
  const modal = document.getElementById("photoModal");
  const closeBtn = document.getElementById("modalCloseBtn");

  if (closeBtn && modal) {
    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });
  }
}

window.openPhotoModal = function(photoPath, title) {
  const modal = document.getElementById("photoModal");
  const img = document.getElementById("modalPhotoImg");
  const titleEl = document.getElementById("modalPhotoTitle");

  if (!modal || !img) return;

  img.src = photoPath;
  if (titleEl) titleEl.textContent = title || "Apunte original del profesor";
  modal.style.display = "flex";
};

// =============================================================================
// UTILIDADES
// =============================================================================
function escapeHtml(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
}
