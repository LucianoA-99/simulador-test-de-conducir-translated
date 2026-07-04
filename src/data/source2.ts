//https://examendeconducir.com.ar/simulador-examen-de-manejo-preguntas-categoriaB-caba
export const quizJSON = {
	info: {
		name: "Categoria B",
		main: "<p>(Automóviles, camionetas y utilitarios)</p>",
		results: "",
		level1: "Aprobado/a !!, ya estas listo para rendir el examen teórico.",
		level2: "Desaprobado/a por muy poco, sigue practicando.",
		level3: "Desaprobado, sigue practicando.",
		level4: "Desaprobado, sigue practicando.",
		level5: "Desaprobado, sigue practicando.",
	},
	questions: [
		{
			q: { es: "¿Qué es un carril de circulación vehicular?", ru: "Что такое полоса движения автотранспорта?" },
			i: "",
			a: [
				{ option: { es: "Banquina de la izquierda.", ru: "Левое плечо." }, correct: false },
				{ option: { es: "Banquina de la derecha.", ru: "Правое плечо." }, correct: false },
				{
					option: { es: "Franja de la calzada por donde circulan los vehículos en una fila.", ru: "Полоса дороги, по которой автомобили движутся в ряд." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Franja de la calzada por donde circulan los vehículos en una fila.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/97.jpg" />',
			a: [
				{ option: { es: "No avanzar.", ru: "Не продвигайтесь вперед." }, correct: false },
				{ option: { es: "Comienzo de doble mano.", ru: "Двойной ручной старт." }, correct: false },
				{
					option: { es: "Sentido de circulación (comienzo de sentido único).", ru: "Направление обращения (начало одностороннее)." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sentido de circulación (comienzo de sentido único).</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/88.jpg" />',
			a: [
				{ option: { es: "Límite de velocidad mínima.", ru: "Минимальный предел скорости." }, correct: false },
				{ option: { es: "Velocidad controlada por radar.", ru: "Скорость контролируется радаром." }, correct: false },
				{ option: { es: "Límite máximo de velocidad.", ru: "Ограничение максимальной скорости." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Límite máximo de velocidad.</p>",
		},
		{
			q: { es: "En materia de responsabilidad Penal, ¿puede ésta transferirse de una persona (por ejemplo, el conductor del vehículo que provoca el accidente) a otra (por ejemplo, el dueño del vehículo)?", ru: "С точки зрения уголовной ответственности, может ли она передаваться с одного лица (например, водителя транспортного средства, ставшего причиной ДТП) на другое (например, владельца транспортного средства)?" },
			i: "",
			a: [
				{
					option: { es: "No, porque la responsabilidad penal es intransferible.", ru: "Нет, потому что уголовная ответственность не подлежит передаче." },
					correct: true,
				},
				{
					option: { es: "Sí, y de éste último también puede transferirse a la Compañía de Seguros.", ru: "Да и из последнего его тоже можно передать Страховой компании." },
					correct: false,
				},
				{
					option: { es: "El Juez resolverá en función de la gravedad del accidente y sus consecuencias.", ru: "Судья выносит решение, исходя из тяжести происшествия и его последствий." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, porque la responsabilidad penal es intransferible.</p>",
		},
		{
			q: { es: "En un automóvil ¿cuál es la profundidad mínima que debe tener el dibujo de las cubiertas?", ru: "Какова минимальная глубина протектора шины на автомобиле?" },
			i: "",
			a: [
				{ option: { es: "0,5 mm.", ru: "0,5 мм." }, correct: false },
				{ option: { es: "1,0 mm.", ru: "1,0 мм" }, correct: false },
				{ option: { es: "1,6 mm.", ru: "1,6 мм" }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 1,6 mm.</p>",
		},
		{
			q: { es: "Según la Ley Nro 24.449, ¿qué indica un cordón pintado de color rojo?", ru: "Согласно Закону № 24449, что означает шнур, окрашенный в красный цвет?" },
			i: "",
			a: [
				{
					option: { es: "Que está prohibido estacionar, pudiendo efectuarse la detención para ascenso y descenso de pasajeros.", ru: "Парковка запрещена, и при посадке и высадке пассажиров могут быть задержаны." },
					correct: false,
				},
				{
					option: { es: "Que ese un espacio reservado al estacionamiento exclusivo de vehículos destinados a servicio de emergencia.", ru: "Это место, отведенное для исключительной парковки автомобилей, предназначенных для экстренных служб." },
					correct: false,
				},
				{
					option: { es: "Que está prohibido estacionar o detenerse al costado de la acera.", ru: "Парковка или остановка на обочине тротуара запрещены." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que está prohibido estacionar o detenerse al costado de la acera.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/69.jpg" />',
			a: [
				{ option: { es: "Cruce de peatones.", ru: "Пешеходный переход." }, correct: true },
				{ option: { es: "Peatones a la izquierda.", ru: "Пешеходы слева." }, correct: false },
				{ option: { es: "Prohibición de circular.", ru: "Запрет на циркуляцию." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Cruce de peatones.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/53.jpg" />',
			a: [
				{ option: { es: "Rotonda.", ru: "Карусель." }, correct: false },
				{ option: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, correct: true },
				{ option: { es: "Inicio doble mano.", ru: "Двойной ручной старт." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Calzada dividida.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/73.jpg" />',
			a: [
				{ option: { es: "Vientos fuertes laterales.", ru: "Сильный боковой ветер." }, correct: false },
				{ option: { es: "Estrechamiento.", ru: "Сужение." }, correct: false },
				{ option: { es: "Atención.", ru: "Внимание." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Atención.</p>",
		},
		{
			q: { es: "¿Cuál es la velocidad máxima permitida en avenidas, salvo señalización que indique lo contrario?", ru: "Какова максимальная скорость, разрешенная на проспектах, если знаки не указывают иное?" },
			i: "",
			a: [
				{ option: { es: "80 km/h.", ru: "80 км/ч." }, correct: false },
				{ option: { es: "60 km/h.", ru: "60 км/ч." }, correct: true },
				{ option: { es: "40 km/h.", ru: "40 км/ч." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 60 km/h.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/54.jpg" />',
			a: [
				{ option: { es: "Estrechamiento (en una mano).", ru: "Сужение (в одной руке)." }, correct: false },
				{ option: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, correct: false },
				{ option: { es: "Estrechamiento (en las dos manos).", ru: "Сужение (в обеих руках)." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Estrechamiento (en las dos manos).</p>",
		},
		{
			q: { es: "Un triángulo pintado en la calzada, ¿qué significa?", ru: "Нарисованный на дороге треугольник, что он означает?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/tri.jpg" />',
			a: [
				{ option: { es: "Advierte de la proximidad de un peligro.", ru: "Предупреждает о близости опасности." }, correct: false },
				{
					option: { es: "La obligación de ceder el paso en el cruce.", ru: "Обязанность уступить дорогу на перекрестке." },
					correct: true,
				},
				{ option: { es: "La prioridad de paso en el cruce.", ru: "Приоритет проезда на перекрестке." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> La obligación de ceder el paso en el cruce.</p>",
		},
		{
			q: { es: "En cualquier circunstancia o situación posible, durante la circulación, ¿a qué le prestaría atención Ud. a fin de aumentar su seguridad y la de otros?", ru: "В любых возможных обстоятельствах или ситуациях во время вождения на что бы вы обратили внимание, чтобы повысить свою безопасность и безопасность других?" },
			i: "",
			a: [
				{
					option: { es: "El estado del pavimento, del auto y el clima.", ru: "Состояние асфальта, машины и погоды." },
					correct: false,
				},
				{
					option: { es: "Las condiciones en que se encuentra el automóvil, las condiciones relativas a infraestructura vial, las condiciones climáticas y el estado del conductor.", ru: "Состояние автомобиля, условия, связанные с дорожной инфраструктурой, погодные условия и состояние водителя." },
					correct: true,
				},
				{
					option: { es: "Las condiciones en que se encuentra el conductor, caudal de tránsito y tipo de cubiertas.", ru: "Условия, в которых находится водитель, транспортный поток и тип шин." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Las condiciones en que se encuentra el automóvil, las condiciones relativas a infraestructura vial, las condiciones climáticas y el estado del conductor.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/85.jpg" />',
			a: [
				{ option: { es: "Cruce ferroviario.", ru: "Железнодорожный переезд." }, correct: true },
				{ option: { es: "Estación ferroviaria.", ru: "Железнодорожная станция." }, correct: false },
				{ option: { es: "Circulación exclusiva (ferrocarril).", ru: "Эксклюзивное обращение (железнодорожное)." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Cruce ferroviario.</p>",
		},
		{
			q: { es: "¿Qué nos indica en un semáforo, el encendido solamente de la luz roja, de manera intermitente?", ru: "О чем нам говорит периодическое включение только красного света на светофоре?" },
			i: "",
			a: [
				{
					option: { es: "Que el semáforo está funcionando parcialmente y que nos aproximamos a un cruce peligroso, debiendo detener la marcha y reiniciándola sólo cuando se observe que no hay riesgo para continuar.", ru: "Что светофор частично работает и что мы приближаемся к опасному перекрестку, и должны останавливаться и возобновлять движение только тогда, когда будет замечено, что риска продолжать движение нет." },
					correct: true,
				},
				{ option: { es: "Que el semáforo funciona mal.", ru: "Что светофор неисправен." }, correct: false },
				{ option: { es: "Que va a cambiar a verde.", ru: "Который изменится на зеленый." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que el semáforo está funcionando parcialmente y que nos aproximamos a un cruce peligroso, debiendo detener la marcha y reiniciándola sólo cuando se observe que no hay riesgo para continuar.</p>",
		},
		{
			q: { es: "De acuerdo a lo que establece la Ley Nro 2148, ¿estaría permitido agregar al vehículo luces adicionales?", ru: "Согласно тому, что установлено Законом № 2148, можно ли будет устанавливать на транспортное средство дополнительные фары?" },
			i: "",
			a: [
				{
					option: { es: "Está prohibido el agregado de luces o faros adicionales que no sean los descritos en esa misma ley, excepto el agregado de dos faros rompenieblas y de hasta dos faros elevados con luces de freno.", ru: "Запрещается установка дополнительных огней или фар, отличных от предусмотренных этим же законом, за исключением установки двух противотуманных фар и до двух приподнятых фар со стоп-сигналами." },
					correct: true,
				},
				{
					option: { es: "No está prohibido agregar luces ya que cuanto más capacidad de iluminación tenga el automóvil, mejor visibilidad tiene el conductor.", ru: "Добавлять фары не запрещено, поскольку чем больше светосила у автомобиля, тем лучше обзорность для водителя." },
					correct: false,
				},
				{
					option: { es: "No está permitido agregar ningún tipo de luz, solo eventualmente se podrá reponer las que traiga de fábrica en caso de destrucción.", ru: "Не разрешается добавлять какие-либо светильники, заменять можно только заводские светильники, если они вышли из строя." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Está prohibido el agregado de luces o faros adicionales que no sean los descritos en esa misma ley, excepto el agregado de dos faros rompenieblas y de hasta dos faros elevados con luces de freno.</p>",
		},
		{
			q: { es: "¿Qué es una ciclovía?", ru: "Что такое велосипедная дорожка?" },
			i: "",
			a: [
				{
					option: { es: "Sector señalizado especialmente en la calzada para la circulación con carácter preferente de ciclorodados.", ru: "Специально обозначенная зона на дороге для преимущественного движения велосипедов." },
					correct: false,
				},
				{
					option: { es: "Sector de la calzada señalizado especialmente con una separación que permita la circulación  exclusiva de ciclorodados.", ru: "Участок дороги специально обозначен разделителем, позволяющим исключительное движение велосипедов." },
					correct: true,
				},
				{
					option: { es: "Sector señalizado y especialmente acondicionado en aceras y espacios verdes para la circulación de ciclorodados.", ru: "Обозначенная территория, специально оборудованная тротуарами и зелеными насаждениями для движения велосипедов." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sector de la calzada señalizado especialmente con una separación que permita la circulación  exclusiva de ciclorodados.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/101.jpg" />',
			a: [
				{ option: { es: "Curva.", ru: "Изгиб." }, correct: false },
				{ option: { es: "Giro obligatorio (izquierda).", ru: "Обязательный поворот (налево)." }, correct: false },
				{ option: { es: "Giro obligatorio (derecha).", ru: "Обязательный поворот (направо)." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Giro obligatorio (derecha).</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/66.jpg" />',
			a: [
				{ option: { es: "Proyección de piedras.", ru: "Каменная проекция." }, correct: false },
				{ option: { es: "Zona de derrumbe.", ru: "Зона коллапса." }, correct: true },
				{ option: { es: "Calzada resbaladiza.", ru: "Скользкая дорога." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Zona de derrumbe.</p>",
		},
		{
			q: { es: "La Ley Nro 2148 establece como norma general que en las avenidas de doble sentido de circulación está prohibido estacionar vehículos:", ru: "Закон № 2148 устанавливает общее правило, что парковка транспортных средств на проспектах с двусторонним движением запрещается:" },
			i: "",
			a: [
				{
					option: { es: "Junto a ambas aceras los días hábiles entre las 7 y las 21 horas.", ru: "Рядом с обоими тротуарами в будние дни с 7:00 до 21:00." },
					correct: true,
				},
				{
					option: { es: "Junto a la acera derecha los días hábiles entre las 7 y las 21 horas.", ru: "Рядом с правым тротуаром в будние дни с 7.00 до 21.00." },
					correct: false,
				},
				{
					option: { es: "Junto a la acera izquierda los días hábiles entre las 7 y las 21 horas.", ru: "Рядом с левым тротуаром в будние дни с 7.00 до 21.00." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Junto a ambas aceras los días hábiles entre las 7 y las 21 horas.</p>",
		},
		{
			q: { es: "En caso de niebla ¿es mejor parar en la banquina?", ru: "В случае тумана лучше остановиться на обочине?" },
			i: "",
			a: [
				{ option: { es: "Cuando la niebla es muy cerrada; sí.", ru: "Когда туман совсем близко; Ага." }, correct: false },
				{
					option: { es: "Nunca, si no hay otra posibilidad, debe alejarse lo más posible de la calzada y de la banquina.", ru: "Никогда, если нет другой возможности, не следует отходить как можно дальше от дороги и обочины." },
					correct: true,
				},
				{ option: { es: "Cuando la niebla no es muy cerrada; sí.", ru: "Когда туман не очень близок; Ага." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Nunca, si no hay otra posibilidad, debe alejarse lo más posible de la calzada y de la banquina.</p>",
		},
		{
			q: { es: "¿Qué debe hacer si observa que un vehículo está a punto de alcanzarlo y pasarlo?", ru: "Что делать, если вы заметили, что вас собирается догнать и обогнать транспортное средство?" },
			i: "",
			a: [
				{
					option: { es: "Ceñirse bien a la derecha, y si es necesario, bajar la velocidad.", ru: "Держитесь правой стороны и при необходимости снизьте скорость." },
					correct: true,
				},
				{ option: { es: "Aumentar la velocidad.", ru: "Увеличьте скорость." }, correct: false },
				{
					option: { es: "Es indiferente la velocidad de su vehículo.", ru: "Скорость вашего автомобиля не имеет значения." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ceñirse bien a la derecha, y si es necesario, bajar la velocidad.</p>",
		},
		{
			q: { es: "Ante la presencia de bancos de niebla y a fin de reducir riesgos, ¿qué es lo que se recomienda?", ru: "Что рекомендуется при наличии туманных берегов и в целях снижения рисков?" },
			i: "",
			a: [
				{
					option: { es: "Utilizar las luces rompeniebla, lo cual es suficiente porque permite ampliar la visibilidad del conductor.", ru: "Используйте противотуманные фары, этого достаточно, поскольку они позволяют улучшить видимость для водителя." },
					correct: false,
				},
				{
					option: { es: "Conducir con ambas manos en el volante, reducir la velocidad, aumentar la distancia entre vehículos y utilizar las luces del vehículo correspondientes.", ru: "Держитесь за руль обеими руками, снизьте скорость, увеличьте расстояние между транспортными средствами и используйте соответствующие фары транспортного средства." },
					correct: true,
				},
				{
					option: { es: "Detenerse en la banquina hasta que levante el banco de niebla.", ru: "Остановитесь на обочине, пока не поднимется туман." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Conducir con ambas manos en el volante, reducir la velocidad, aumentar la distancia entre vehículos y utilizar las luces del vehículo correspondientes.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/85.jpg" />',
			a: [
				{ option: { es: "Cruce ferroviario.", ru: "Железнодорожный переезд." }, correct: true },
				{ option: { es: "Estación ferroviaria.", ru: "Железнодорожная станция." }, correct: false },
				{ option: { es: "Circulación exclusiva (ferrocarril).", ru: "Эксклюзивное обращение (железнодорожное)." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Cruce ferroviario.</p>",
		},
		{
			q: { es: "¿Cuál de la tres señales indica que la ruta es nacional?", ru: "Какой из трех знаков указывает на то, что маршрут является национальным?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/escudosreg.jpg" />',
			a: [
				{ option: { es: "La señal A.", ru: "Сигнал А." }, correct: false },
				{ option: { es: "La señal B.", ru: "Сигнал Б." }, correct: true },
				{ option: { es: "La señal C.", ru: "Сигнал С." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> La señal B.</p>",
		},
		{
			q: { es: "¿Qué distancia debe dejarse entre el cordón de la acera y el vehículo, al estacionar en forma paralela al mismo?", ru: "Какое расстояние следует оставлять между бордюром и автомобилем при парковке параллельно ему?" },
			i: "",
			a: [
				{ option: { es: "50 cm.", ru: "50см." }, correct: false },
				{ option: { es: "10 cm.", ru: "10 см." }, correct: false },
				{ option: { es: "20 cm.", ru: "20 см." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 20 cm.</p>",
		},
		{
			q: { es: "Todos los cristales de un vehículo deben garantizar visibilidad:", ru: "Все окна в транспортном средстве должны обеспечивать видимость:" },
			i: "",
			a: [
				{
					option: { es: "Solamente desde dentro del automóvil hacia fuera.", ru: "Только изнутри машины наружу." },
					correct: false,
				},
				{
					option: { es: "De adentro hacia fuera y de afuera hacia adentro (ambas direcciones).", ru: "Изнутри наружу и снаружи внутрь (в обоих направлениях)." },
					correct: true,
				},
				{
					option: { es: "El único cristal que debe garantizar plena y total visibilidad es el parabrisas.", ru: "Единственное стекло, которое должно гарантировать полную и полную видимость, — это лобовое стекло." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> De adentro hacia fuera y de afuera hacia adentro (ambas direcciones).</p>",
		},
		{
			q: { es: "¿Cuál es el nivel máximo de alcoholemia admitido para conducir un automóvil particular?", ru: "Какой максимальный уровень алкоголя в крови разрешен для управления личным автомобилем?" },
			i: "",
			a: [
				{ option: { es: "0,8 gr. por litro de sangre.", ru: "0,8 гр. за литр крови." }, correct: false },
				{ option: { es: "0,5 gr. por litro de sangre.", ru: "0,5 гр. за литр крови." }, correct: true },
				{ option: { es: "1,5 gr. por litro de sangre.", ru: "1,5 гр. за литр крови." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 0,5 gr. por litro de sangre.</p>",
		},
		{
			q: { es: " ¿Qué indica el cruce verde en las intersecciones?", ru: "Что означает зеленый крест на перекрестках?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/cruceverde.jpg" />',
			a: [
				{
					option: { es: "Advierte a los conductores sobre la existencia de un punto de cruce de ciclovía.", ru: "Предупреждает водителей о наличии пункта пересечения велосипедной полосы." },
					correct: false,
				},
				{
					option: { es: "Advierte a los conductores sobre la existencia de un punto de cruce de bicisenda.", ru: "Предупреждает водителей о наличии пункта пересечения велосипедной полосы." },
					correct: false,
				},
				{ option: { es: "Ambas son correctas.", ru: "Оба верны." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ambas son correctas.</p>",
		},
		{
			q: { es: "Según el Manual del Conductor, cuando la luz naranja del semáforo peatonal se torna intermitente ¿Qué conducta debe tomar el peatón que espera para cruzar?", ru: "Как следует вести себя пешеходу, ожидающему перехода, согласно «Руководству для водителя», если оранжевый свет на пешеходном светофоре начинает мигать?" },
			i: "",
			a: [
				{ option: { es: "No comenzar a cruzar la calzada.", ru: "Не начинайте переходить дорогу." }, correct: false },
				{
					option: { es: "Si está cruzando, finalizar el cruce con mucha precaución.", ru: "Если вы переходите дорогу, совершайте переход с большой осторожностью." },
					correct: false,
				},
				{ option: { es: "Ambas respuestas (a y b) son correctas.", ru: "Оба ответа (а и б) верны." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ambas respuestas (a y b) son correctas.</p>",
		},
		{
			q: { es: "¿Quién es el responsable civil por un accidente de tránsito producido por un menor de edad poseedor de una licencia de conductor?", ru: "Кто несет гражданскую ответственность за дорожно-транспортное происшествие, произошедшее по вине несовершеннолетнего владельца водительских прав?" },
			i: "",
			a: [
				{ option: { es: "El que lo acompaña.", ru: "Тот, кто его сопровождает." }, correct: false },
				{
					option: { es: "El que firmó la autorización para obtener la licencia.", ru: "Тот, кто подписал доверенность на получение лицензии." },
					correct: true,
				},
				{ option: { es: "El que le autorizó el uso del vehículo.", ru: "Тот, кто разрешил использование транспортного средства." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El que firmó la autorización para obtener la licencia.</p>",
		},
		{
			q: { es: "Si a los costados de la ruta observa una señal triangular como la que a continuación se presenta, ¿qué debe interpretarse?", ru: "Если вы видите на обочине дороги треугольный знак, подобный изображенному ниже, что следует интерпретировать?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/70.jpg" />',
			a: [
				{
					option: { es: "Peligro por la proximidad de una zona de la vía en la que la calzada se estrecha por el lado de la derecha.", ru: "Опасность из-за близости участка дороги, на котором дорога сужается с правой стороны." },
					correct: false,
				},
				{
					option: { es: "Peligro por la proximidad de una curva peligrosa hacia la derecha.", ru: "Опасность из-за близости опасного поворота справа." },
					correct: true,
				},
				{
					option: { es: "Peligro por la existencia de un tramo de vía con fuerte pendiente ascendente.", ru: "Опасность из-за наличия участка дороги с крутым подъемом." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Peligro por la proximidad de una curva peligrosa hacia la derecha.</p>",
		},
		{
			q: { es: "En la ciudad, ¿está permitido usar la bocina de su vehículo para advertir al conductor del vehículo que circula delante que va a ser adelantado?", ru: "Разрешается ли в городе использовать звуковой сигнал автомобиля, чтобы предупредить водителя идущего впереди автомобиля о том, что вас собираются обгонять?" },
			i: "",
			a: [
				{
					option: { es: "Sí, siempre que sea a intervalos cortos y el sonido emitido no sea estridente.", ru: "Да, при условии, что это происходит через короткие промежутки времени и издаваемый звук не резкий." },
					correct: false,
				},
				{
					option: { es: "Sí, salvo prohibición expresa mediante la correspondiente señal.", ru: "Да, если это прямо не запрещено соответствующим знаком." },
					correct: false,
				},
				{
					option: { es: "No, porque no es uno de los usos admitidos.", ru: "Нет, потому что это не одно из поддерживаемых применений." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, porque no es uno de los usos admitidos.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/59.jpg" />',
			a: [
				{ option: { es: "Curva (común).", ru: "Кривая (общая)." }, correct: false },
				{ option: { es: "Curva (en S).", ru: "Кривая (S)." }, correct: true },
				{ option: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Curva (en S).</p>",
		},
		{
			q: { es: "En zona rural, cuando un peatón transita por la banquina ¿por qué lado debe caminar?", ru: "В сельской местности, если пешеход идет по обочине, с какой стороны ему следует идти?" },
			i: "",
			a: [
				{
					option: { es: "Caminar en sentido contrario al tránsito que viene hacia él.", ru: "Идите в направлении, противоположном движению транспорта, идущего навстречу вам." },
					correct: true,
				},
				{ option: { es: "Transitar lo más próximo a la ruta.", ru: "Двигайтесь как можно ближе к маршруту." }, correct: false },
				{
					option: { es: "Caminar en el mismo sentido que el tránsito.", ru: "Идите в том же направлении, что и движение транспорта." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Caminar en sentido contrario al tránsito que viene hacia él.</p>",
		},
		{
			q: { es: "Si el conductor de un vehículo toca repetidamente la bocina y el acompañante saca el brazo agitando un pañuelo. ¿Qué están indicando?", ru: "Если водитель транспортного средства неоднократно подает звуковой сигнал, а пассажир вытягивает руку и машет платком. Что они обозначают?" },
			i: "",
			a: [
				{ option: { es: "Que el vehículo tiene un desperfecto.", ru: "Что автомобиль имеет дефект." }, correct: false },
				{
					option: { es: "Que transportan a una persona grave a un hospital.", ru: "Тяжелого человека везут в больницу." },
					correct: true,
				},
				{
					option: { es: "Al exceso de velocidad y a la violación de luz roja.", ru: "Нарушение скорости и проезда на красный свет." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que transportan a una persona grave a un hospital.</p>",
		},
		{
			q: { es: "En un automóvil ¿cuál es la profundidad mínima que debe tener el dibujo de las cubiertas?", ru: "Какова минимальная глубина протектора шины на автомобиле?" },
			i: "",
			a: [
				{ option: { es: "0,5 mm.", ru: "0,5 мм." }, correct: false },
				{ option: { es: "1,0 mm.", ru: "1,0 мм" }, correct: false },
				{ option: { es: "1,6 mm.", ru: "1,6 мм" }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 1,6 mm.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/76.jpg" />',
			a: [
				{ option: { es: "Prohibido adelantarse.", ru: "Обгон запрещен." }, correct: false },
				{ option: { es: "No ruidos molestos (bocina).", ru: "Никаких раздражающих шумов (гудок)." }, correct: true },
				{ option: { es: "Prohibición de luz alta.", ru: "Запрет дальнего света." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No ruidos molestos (bocina).</p>",
		},
		{
			q: { es: "¿Por dónde tienen permitida la circulación los ciclistas?", ru: "Где разрешено ездить велосипедистам?" },
			i: "",
			a: [
				{
					option: { es: "En los tramos de arterias con ciclocarriles o ciclovías deben circular exclusivamente por ellas.", ru: "На участках артерий с велосипедными полосами или велосипедными дорожками необходимо передвигаться исключительно по ним." },
					correct: false,
				},
				{
					option: { es: "Pueden circular por cualquier arteria de la Ciudad a excepción de autopistas y otras vías rápidas.", ru: "Они могут перемещаться по любой артерии города, за исключением автомагистралей и других скоростных автомагистралей." },
					correct: false,
				},
				{ option: { es: "Ambas son correctas.", ru: "Оба верны." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ambas son correctas.</p>",
		},
		{
			q: { es: "¿Qué identifica la Cruz de San Andrés?", ru: "Что идентифицирует Крест Святого Андрея?" },
			i: "",
			a: [
				{ option: { es: "Cruce de caminos.", ru: "Перекресток." }, correct: false },
				{ option: { es: "Cruce de vías férreas.", ru: "Железнодорожный переезд." }, correct: true },
				{ option: { es: "Cruce de peatones.", ru: "Пешеходный переход." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Cruce de vías férreas.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/96.jpg" />',
			a: [
				{ option: { es: "Curva (común)", ru: "Кривая (общая)" }, correct: false },
				{ option: { es: "Sentido de circulación (izquierda)", ru: "Направление обращения (слева)" }, correct: true },
				{ option: { es: "Encrucijada (cruce)", ru: "Перекресток (перекресток)" }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sentido de circulación (izquierda)</p>",
		},
		{
			q: { es: "En los vehículos que poseen cinturones de seguridad ¿es obligatorio usarlos?", ru: "Обязательно ли пользоваться ремнями безопасности в транспортных средствах, оснащенных ремнями безопасности?" },
			i: "",
			a: [
				{ option: { es: "Sí, todos sin excepción.", ru: "Да, все без исключения." }, correct: true },
				{
					option: { es: "Sólo los que ocupen el asiento delantero, siendo opcional para los demás.", ru: "Только те, кто занимает переднее сиденье, будучи необязательным для остальных." },
					correct: false,
				},
				{
					option: { es: "Sí, pero únicamente cuando circulen en rutas o autopistas.", ru: "Да, но только при движении по маршрутам или автомагистралям." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sí, todos sin excepción.</p>",
		},
		{
			q: { es: "¿Qué señales verticales (carteles) nos indican que no tenemos prioridad de paso en un cruce o bocacalle sin semáforo?", ru: "Какие вертикальные знаки (знаки) говорят нам о том, что у нас нет приоритета проезда на перекрестке или переулке без светофора?" },
			i: "",
			a: [
				{ option: { es: "Señal de Pare o Ceda el Paso.", ru: "Знак остановки или выхода." }, correct: true },
				{ option: { es: "Señal de Prohibido Retomar.", ru: "Нет знака возврата." }, correct: false },
				{
					option: { es: "Señal de Contramano o Dirección Obligatoria.", ru: "Противоположный или обязательный знак направления." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Señal de Pare o Ceda el Paso.</p>",
		},
		{
			q: { es: "A la vista de la señal circular que se observa en la fotografía, ¿qué vehículo tendrá preferencia de paso si, en este tramo de vía, por su estrechez, es imposible el cruce de ambos vehículos?", ru: "Учитывая круглый знак, изображенный на фотографии, какое транспортное средство будет иметь преимущество, если на этом участке дороги из-за его узости невозможно пересечь дорогу обоим транспортным средствам?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/103.jpg" />',
			a: [
				{ option: { es: "El automóvil.", ru: "Автомобиль." }, correct: false },
				{
					option: { es: "El vehículo que tenga más facilidad de maniobrar.", ru: "Транспортное средство, которым легче всего маневрировать." },
					correct: false,
				},
				{ option: { es: "C. El camión.", ru: "С. Грузовик." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> C. El camión.</p>",
		},
		{
			q: { es: "La ubicación y posición de las placas de identificación del vehículo (chapas patente) pueden sufrir algún tipo de modificación o cambio:", ru: "Расположение и положение идентификационных табличек транспортного средства (патентных табличек) могут подвергаться некоторым модификациям или изменениям:" },
			i: "",
			a: [
				{
					option: { es: "Sólo eventualmente pueden amplificarse para mejorar su visibilidad.", ru: "Лишь со временем их можно будет усилить, чтобы улучшить их видимость." },
					correct: false,
				},
				{
					option: { es: "De ninguna manera, deben estar colocadas en posición y forma normal en los lugares reglamentarios.", ru: "Ни при каких обстоятельствах их нельзя размещать в нормальном положении и порядке в нормативных местах." },
					correct: true,
				},
				{
					option: { es: "Sólo está prohibido modificar la placa de identificación delantera, no así la posterior.", ru: "Запрещается изменять только переднюю идентификационную табличку, но не заднюю." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> De ninguna manera, deben estar colocadas en posición y forma normal en los lugares reglamentarios.</p>",
		},
		{
			q: { es: "Durante la circulación, la prohibición del uso de telefonía celular afecta también al acompañante:", ru: "Запрет на использование мобильного телефона во время движения затрагивает и пассажира:" },
			i: "",
			a: [
				{
					option: { es: "en condiciones normales, no; pero sí cuando la circulación se realiza en condiciones de máximo peligro.", ru: "в нормальных условиях нет; но да, когда движение осуществляется в условиях максимальной опасности." },
					correct: false,
				},
				{
					option: { es: "La prohibición del uso de telefonía celular afecta sólo al conductor del vehículo.", ru: "Запрет на использование сотовых телефонов касается только водителя транспортного средства." },
					correct: true,
				},
				{ option: { es: "Ambas respuestas (a y b) son correctas.", ru: "Оба ответа (а и б) верны." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> La prohibición del uso de telefonía celular afecta sólo al conductor del vehículo.</p>",
		},
		{
			q: { es: "Ud. observa que una ambulancia se aproxima con las luces especiales encendidas ¿debe facilitarle el paso?", ru: "Вы замечаете, что приближается машина скорой помощи с включенными специальными огнями. Стоит ли облегчить его прохождение?" },
			i: "",
			a: [
				{
					option: { es: "No, porque sólo advierten de su presencia, pero no significa que estén realizando un servicio urgente.", ru: "Нет, потому что они лишь предупреждают о своем присутствии, но это не значит, что они выполняют срочную услугу." },
					correct: true,
				},
				{
					option: { es: "Sí, porque debo entender que circula en servicio de urgencia.", ru: "Да, потому что я должен понимать, что он циркулирует в экстренных службах." },
					correct: false,
				},
				{
					option: { es: "Sí, sólo cuando se advierta que está trasladando pacientes.", ru: "Да, только тогда, когда заметят, что вы переводите пациентов." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, porque sólo advierten de su presencia, pero no significa que estén realizando un servicio urgente.</p>",
		},
		{
			q: { es: "Adelantarse en una curva está permitido:", ru: "Обгон на повороте разрешен:" },
			i: "",
			a: [
				{ option: { es: "Solo si la curva no es muy cerrada.", ru: "Только если кривая не очень резкая." }, correct: false },
				{
					option: { es: "Solo si no viene un vehículo en sentido contrario.", ru: "Только в том случае, если со встречной стороны не движется транспортное средство." },
					correct: false,
				},
				{ option: { es: "No, está prohibido.", ru: "Нет, это запрещено." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, está prohibido.</p>",
		},
		{
			q: { es: "Cuando no hay senda peatonal marcada en el piso ¿por dónde debemos cruzar las calles?", ru: "Когда на земле нет обозначенной пешеходной дорожки, где нам следует переходить улицу?" },
			i: "",
			a: [
				{ option: { es: "A mitad de cuadra.", ru: "На полпути вниз по кварталу." }, correct: false },
				{
					option: { es: "En coincidencia con las paradas de transporte.", ru: "Приурочено к остановкам транспорта." },
					correct: false,
				},
				{
					option: { es: "En la esquina, por la prolongación de la vereda sobre la calle.", ru: "На углу, вдоль продолжения тротуара над улицей." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> En la esquina, por la prolongación de la vereda sobre la calle.</p>",
		},
		{
			q: { es: "¿Está permitido en los vehículos agregar en los paragolpes aditamentos (defensas, etc.) de cualquier naturaleza, que puedan considerarse peligrosos para personas u otros vehículos?", ru: "Разрешено ли на транспортных средствах добавлять к бамперам аксессуары (крылья и т.п.) любого характера, которые могут считаться опасными для людей или других транспортных средств?" },
			i: "",
			a: [
				{
					option: { es: "No está permitido modificar paragolpes originales de fábrica agregándoles elementos que puedan considerarse peligrosos o agresivos.", ru: "Запрещается модифицировать оригинальные заводские бамперы путем добавления элементов, которые могут считаться опасными или агрессивными." },
					correct: true,
				},
				{
					option: { es: "Pueden agregarse defensas en vehículos pequeños.", ru: "Бамперы можно установить на небольшие транспортные средства." },
					correct: false,
				},
				{ option: { es: "Depende de la zona donde se circule.", ru: "Это зависит от региона, где вы циркулируете." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No está permitido modificar paragolpes originales de fábrica agregándoles elementos que puedan considerarse peligrosos o agresivos.</p>",
		},
		{
			q: { es: "¿Qué significa el término hidroplaneo (acuaplaning)?", ru: "Что означает термин аквапланирование?" },
			i: "",
			a: [
				{
					option: { es: "Que las cubiertas comienzan a desplazarse únicamente sobre una película de aceite.", ru: "Что шины начинают двигаться только по масляной пленке." },
					correct: false,
				},
				{
					option: { es: "Que las cubiertas comienzan a desplazarse únicamente sobre una película de agua.", ru: "Что крышки начинают двигаться только по пленке воды." },
					correct: true,
				},
				{ option: { es: "Es el plazo de vida útil del vehículo.", ru: "Это срок полезного использования автомобиля." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que las cubiertas comienzan a desplazarse únicamente sobre una película de agua.</p>",
		},
		{
			q: { es: "Ud. conduce su vehículo por esta calzada. A la vista de la señalización que se observa en la fotografía ¿le está permitido adelantar al automóvil rojo?", ru: "Вы ведете свой автомобиль по этой дороге. Разрешается ли вам обогнать красную машину, учитывая знаки на фотографии?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/104.jpg" />',
			a: [
				{ option: { es: "Sí.", ru: "Ага." }, correct: false },
				{
					option: { es: "Únicamente cuando no venga ningún vehículo en sentido contrario.", ru: "Только тогда, когда с противоположной стороны не движется ни один автомобиль." },
					correct: false,
				},
				{ option: { es: "No.", ru: "Нет." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No.</p>",
		},
		{
			q: { es: "Cuando un semáforo cambia de luz roja a verde, nos habilita a reiniciar la marcha, no obstante ello, ¿qué precauciones o limitaciones debemos adoptar?", ru: "Когда цвет светофора меняется с красного на зеленый, это позволяет нам возобновить поездку, однако какие меры предосторожности или ограничения нам следует принять?" },
			i: "",
			a: [
				{
					option: { es: "No iniciar el cruce si no hay espacio para acomodar el vehículo del otro lado sin obstruir la circulación transversal.", ru: "Не начинайте переезд, если на другой стороне нет места для размещения транспортного средства, не создавая препятствий для перекрестного движения." },
					correct: false,
				},
				{ option: { es: "No está permitido trasponerla.", ru: "Транспонировать его запрещено." }, correct: false },
				{
					option: { es: "Permitir, antes de avanzar, que complete el cruce otro vehículo o peatón que lo está haciendo.", ru: "Прежде чем двигаться вперед, позвольте другому транспортному средству или пешеходу завершить переход." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Permitir, antes de avanzar, que complete el cruce otro vehículo o peatón que lo está haciendo.</p>",
		},
		{
			q: { es: "¿Cómo se debe dejar un vehículo durante el estacionamiento, en un terreno sin pendiente?", ru: "Как следует оставлять автомобиль при парковке на ровной местности?" },
			i: "",
			a: [
				{ option: { es: "Con el motor detenido.", ru: "С остановленным двигателем." }, correct: false },
				{ option: { es: "Con el motor detenido y sin cambio.", ru: "С остановленным двигателем и без передачи." }, correct: true },
				{
					option: { es: "Con el motor detenido y las ruedas delanteras transversales a la acera.", ru: "При остановленном двигателе и поперек передних колес по тротуару." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Con el motor detenido y sin cambio.</p>",
		},
		{
			q: { es: "El vehículo que se observa en la fotografía lleva una señal de color naranja con reborde negro, compuesta por dos rectángulos y números en su interior ¿qué significa?", ru: "Автомобиль, изображенный на фотографии, имеет оранжевый знак с черной рамкой, состоящий из двух прямоугольников и цифр внутри. Что это значит?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/65.jpg" />',
			a: [
				{
					option: { es: "Que el vehículo transporta mercancía peligrosas determinadas por los números.", ru: "То, что транспортное средство перевозит опасные грузы, определяется по номерам." },
					correct: true,
				},
				{
					option: { es: "Que el vehículo excede en masas y dimensiones.", ru: "Что транспортное средство превосходит по массе и габаритам." },
					correct: false,
				},
				{
					option: { es: "Que el vehículo lleva una patente extranjera.", ru: "Наличие у транспортного средства иностранного номера." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que el vehículo transporta mercancía peligrosas determinadas por los números.</p>",
		},
		{
			q: { es: "Ud. circula conduciendo su vehículo por una vía urbana. ¿Debe llevar abrochado el cinturón de seguridad?", ru: "Вы едете на своем автомобиле по городской дороге. Стоит ли пристегиваться ремнем безопасности?" },
			i: "",
			a: [
				{ option: { es: "Sí, en todos los casos.", ru: "Да, во всех случаях." }, correct: true },
				{
					option: { es: "No, porque sólo se exige utilizar el cinturón en vías interurbanas.", ru: "Нет, потому что пристегиваться ремнем безопасности необходимо только на междугородных дорогах." },
					correct: false,
				},
				{ option: { es: "No, si voy a poca velocidad.", ru: "Нет, если я еду на низкой скорости." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sí, en todos los casos.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/87.jpg" />',
			a: [
				{ option: { es: "Inicio de doble mano.", ru: "Двойной ручной старт." }, correct: false },
				{ option: { es: "Estrechamiento (en una sola mano).", ru: "Сужение (только в одной руке)." }, correct: false },
				{ option: { es: "Encrucijada (bifurcación).", ru: "Перекресток (развилка)." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Encrucijada (bifurcación).</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/84.jpg" />',
			a: [
				{ option: { es: "Inicio de doble mano.", ru: "Двойной ручной старт." }, correct: false },
				{ option: { es: "Estrechamiento (en una sola mano).", ru: "Сужение (только в одной руке)." }, correct: false },
				{ option: { es: "Encrucijada (bifurcación).", ru: "Перекресток (развилка)." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Encrucijada (bifurcación).</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/56.jpg" />',
			a: [
				{ option: { es: "Encrucijada.", ru: "Перекресток." }, correct: false },
				{ option: { es: "Camino lateral.", ru: "Боковая дорога." }, correct: false },
				{ option: { es: "Incorporación de tránsito lateral.", ru: "Включение бокового движения." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Incorporación de tránsito lateral.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/75.jpg" />',
			a: [
				{ option: { es: "Paso obligado (derecha).", ru: "Обязательный шаг (справа)." }, correct: true },
				{ option: { es: "Paso obligado (izquierda).", ru: "Обязательный проход (слева)." }, correct: false },
				{ option: { es: "Encrucijada (cruce).", ru: "Перекресток (перекресток)." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Paso obligado (derecha).</p>",
		},
		{
			q: { es: "¿Esta permitido estacionar el vehículo sobre la acera (vereda) para bajar a abrir o cerrar el acceso a un garaje?", ru: "Разрешено ли парковать автомобиль на тротуаре, чтобы спуститься и открыть или закрыть доступ в гараж?" },
			i: "",
			a: [
				{ option: { es: "No.", ru: "Нет." }, correct: true },
				{ option: { es: "Solo por poco tiempo.", ru: "Только на короткое время." }, correct: false },
				{ option: { es: "Solo si la acera es ancha", ru: "Только если тротуар широкий" }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No.</p>",
		},
		{
			q: { es: "Circula detrás de otros vehículos por una vía urbana. Si al llegar a una intersección prevé que va a quedar detenido en la misma obstruyendo la circulación transversal, ¿qué debe hacer?", ru: "Двигайтесь позади других транспортных средств по городской дороге. Если, подъехав к перекрестку, вы ожидаете, что вас там остановят, что затруднит перекрестное движение, что вам следует делать?" },
			i: "",
			a: [
				{ option: { es: "Pasar si tengo preferencia de paso.", ru: "Пройдите, если у меня есть право проезда." }, correct: false },
				{
					option: { es: "Intentar atravesar la intersección en el caso de que la luz esté en verde.", ru: "Попробуйте пересечь перекресток, если горит зеленый свет." },
					correct: false,
				},
				{
					option: { es: "No penetrar en la intersección hasta estar seguro de que voy a poder franquearla sin ser un obstáculo.", ru: "Не выезжайте на перекрёсток, пока не буду уверен, что смогу пересечь его, не являясь препятствием." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No penetrar en la intersección hasta estar seguro de que voy a poder franquearla sin ser un obstáculo.</p>",
		},
		{
			q: { es: "En caso de barrera baja ¿a qué distancia de ella se debe detener el vehículo si no hay línea de pare que lo indique?", ru: "В случае низкого барьера, на каком расстоянии от него должно остановиться транспортное средство, если на него нет стоп-линии?" },
			i: "",
			a: [
				{ option: { es: "7 metros.", ru: "7 метров." }, correct: false },
				{ option: { es: "5 metros.", ru: "5 метров." }, correct: true },
				{ option: { es: "2 metros.", ru: "2 метра." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 5 metros.</p>",
		},
		{
			q: { es: "¿Qué vehículo tiene prioridad para adelantarse, cuando varios circulan encolumnados?", ru: "Какой автомобиль имеет приоритет на обгон, если несколько машин движутся колоннами?" },
			i: "",
			a: [
				{ option: { es: "El que lo intente primero.", ru: "Кто первый попробует." }, correct: false },
				{ option: { es: "El último de la fila.", ru: "Последний в очереди." }, correct: false },
				{
					option: { es: "El que circula primero detrás del vehículo que se desea adelantar.", ru: "Тот, который движется первым за автомобилем, который вы хотите обогнать." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El que circula primero detrás del vehículo que se desea adelantar.</p>",
		},
		{
			q: { es: "¿Qué requisito básico debe reunir una vía de circulación para ser considerada una autopista?", ru: "Каким основным требованиям должна соответствовать дорога, чтобы считаться шоссе?" },
			i: "",
			a: [
				{ option: { es: "No tener cruces a nivel con otras vías.", ru: "Не иметь переездов с другими дорогами." }, correct: true },
				{ option: { es: "Tener muchos carriles para circular.", ru: "Имейте много полос для движения." }, correct: false },
				{ option: { es: "Tener que pagar peaje para circular.", ru: "Приходится платить за проезд." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No tener cruces a nivel con otras vías.</p>",
		},
		{
			q: { es: "¿Cuál es la velocidad máxima permitida en autopistas, según la Ley 24.449?", ru: "Какая максимальная скорость разрешена на автомагистралях согласно Закону 24449?" },
			i: "",
			a: [
				{ option: { es: "60 km./h.", ru: "60 км/ч." }, correct: false },
				{ option: { es: "80 km./h.", ru: "80 км/ч." }, correct: false },
				{ option: { es: "130 km./h.", ru: "130 км/ч." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 130 km./h.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/92.jpg" />',
			a: [
				{ option: { es: "Puente móvil.", ru: "Мобильный мост." }, correct: true },
				{ option: { es: "Puente angosto.", ru: "Узкий мост." }, correct: false },
				{ option: { es: "Pendiente (descendente)", ru: "Наклон (нисходящий)" }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Puente móvil.</p>",
		},
		{
			q: { es: "La Ley Nro 2148 establece como norma general que en las calles con sentido único de circulación está prohibido estacionar vehículos:", ru: "Закон № 2148 устанавливает по общему правилу, что парковка транспортных средств запрещается на улицах с односторонним движением:" },
			i: "",
			a: [
				{
					option: { es: "Junto a la acera derecha los días hábiles durante las 24 horas.", ru: "Рядом с правым тротуаром в будние дни, 24 часа в сутки." },
					correct: false,
				},
				{
					option: { es: "Junto a la acera izquierda los días hábiles de 7 a 21 horas.", ru: "Рядом с левым тротуаром в будние дни с 7.00 до 21.00." },
					correct: false,
				},
				{
					option: { es: "Junto a la acera izquierda todos los días durante las 24 horas.", ru: "Рядом с левым тротуаром каждый день в течение 24 часов." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Junto a la acera izquierda todos los días durante las 24 horas.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/57.jpg" />',
			a: [
				{ option: { es: "Ceda el paso.", ru: "Урожай." }, correct: true },
				{ option: { es: "Atención.", ru: "Внимание." }, correct: false },
				{ option: { es: "Carril exclusivo de colectivos.", ru: "Эксклюзивная автобусная полоса." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ceda el paso.</p>",
		},
		{
			q: { es: "Las balizas portátiles que es obligatorio llevar en los vehículos ¿deben ser los conocidos triángulos reflectivos o pueden ser de otro tipo?", ru: "Должны ли переносные маяки, которые необходимо возить в транспортных средствах, представлять собой известные светоотражающие треугольники или они могут быть другого типа?" },
			i: "",
			a: [
				{
					option: { es: "Deben ser únicamente los triángulos reflectivos.", ru: "Это должны быть только светоотражающие треугольники." },
					correct: false,
				},
				{
					option: { es: "Pueden ser otras, incluso eléctricas, pero deben ser de igual o mayor eficacia que los triángulos.", ru: "Они могут быть и другие, даже электрические, но они должны быть равной или большей эффективности, чем треугольники." },
					correct: true,
				},
				{ option: { es: "Depende de la zona donde se circule.", ru: "Это зависит от региона, где вы циркулируете." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Pueden ser otras, incluso eléctricas, pero deben ser de igual o mayor eficacia que los triángulos.</p>",
		},
		{
			q: { es: "Todo usuario de la vía pública debe, como premisa básica:", ru: "Каждый пользователь дорог общего пользования должен в первую очередь:" },
			i: "",
			a: [
				{
					option: { es: "asumir la obligación de no generar peligro innecesario.", ru: "принять на себя обязательство не создавать ненужной опасности." },
					correct: true,
				},
				{
					option: { es: "acreditar experiencia de manejo en vehículos, que por su categoría de licencia le corresponda, no menor a un año.", ru: "доказать стаж вождения на транспортных средствах, соответствующих вашей категории прав, не менее одного года." },
					correct: false,
				},
				{
					option: { es: "concurrir a cursos de actualización en temática vial, con una frecuencia no mayor a seis meses.", ru: "проходить курсы повышения квалификации по дорожным вопросам, с периодичностью не более шести месяцев." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> asumir la obligación de no generar peligro innecesario.</p>",
		},
		{
			q: { es: "Si para adelantar debe invadir un carril exclusivo para colectivos y taxis ¿le está permitido realizar la maniobra?", ru: "Если для обгона вам необходимо занять выделенную полосу для автобусов и такси, разрешено ли вам выполнять этот маневр?" },
			i: "",
			a: [
				{
					option: { es: "No, porque está prohibido utilizar dicho carril.", ru: "Нет, потому что пользоваться этой полосой запрещено." },
					correct: true,
				},
				{
					option: { es: "Sí, cuando la línea longitudinal del lado exterior de este carril sea discontinua.", ru: "Да, если продольная линия с внешней стороны этой полосы прерывистая." },
					correct: false,
				},
				{
					option: { es: "Sí, porque sólo se permite su utilización para realizar alguna maniobra.", ru: "Да потому, что его разрешено использовать только для совершения какого-то маневра." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, porque está prohibido utilizar dicho carril.</p>",
		},
		{
			q: { es: "¿Qué significa el término 'culposo' en materia de accidentes de tránsito?", ru: "Что означает термин «виновник» в дорожно-транспортном происшествии?" },
			i: "",
			a: [
				{
					option: { es: "Que es responsable por actuar con intención de provocar un daño.", ru: "Он несет ответственность за действия с намерением причинить вред." },
					correct: false,
				},
				{
					option: { es: "Que no obró con intención de provocar un daño.", ru: "Что он действовал не с намерением причинить вред." },
					correct: true,
				},
				{ option: { es: "Que no estaba habilitado para conducir.", ru: "Что ему не разрешено водить машину." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que no obró con intención de provocar un daño.</p>",
		},
		{
			q: { es: "El camión de la fotografía está detenido por un tiempo indeterminado en doble fila durante el reparto de la mercancía, ¿es correcta su posición en la calzada?", ru: "Грузовик на фотографии стоит на неопределенный срок в двойном ряду во время раздачи товара. Правильно ли его положение на дороге?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/64.jpg" />',
			a: [
				{ option: { es: "Si.", ru: "Ага." }, correct: false },
				{ option: { es: "No.", ru: "Нет." }, correct: true },
				{
					option: { es: "Sí, siempre que lo haga en el horario permitido para carga y descarga.", ru: "Да, если вы делаете это в разрешенные часы погрузки и разгрузки." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No.</p>",
		},
		{
			q: { es: "Ud. ha adelantado a otro vehículo en una intersección. ¿Es correcto su comportamiento?", ru: "Вы обогнали другое транспортное средство на перекрестке. Ваше поведение правильное?" },
			i: "",
			a: [
				{
					option: { es: "Sí, porque en este caso tengo prioridad de paso en la intersección.", ru: "Да, потому что в этом случае у меня есть право проезда на перекрестке." },
					correct: false,
				},
				{
					option: { es: "No, porque en las intersecciones siempre está prohibido adelantar.", ru: "Нет, потому что обгон на перекрестках всегда запрещен." },
					correct: true,
				},
				{
					option: { es: "No, porque sólo está permitido adelantar en las intersecciones con rotonda.", ru: "Нет, потому что обгон разрешен только на перекрестках с круговым движением." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, porque en las intersecciones siempre está prohibido adelantar.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/72.jpg" />',
			a: [
				{ option: { es: "Túnel.", ru: "Туннель." }, correct: true },
				{ option: { es: "Puente angosto.", ru: "Узкий мост." }, correct: false },
				{ option: { es: "Altura mínima.", ru: "Минимальная высота." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Túnel.</p>",
		},
		{
			q: { es: "La Ley C.A.B.A. 2148, establece la obligatoriedad de denunciar a la brevedad cualquier cambio de los datos consignados en la licencia de conducir. De no denunciarse dicho cambio, al cabo de cuánto tiempo caduca la misma?", ru: "C.A.B.A. Закон 2148 устанавливает обязанность незамедлительно сообщать о любых изменениях данных, зафиксированных в водительских правах. Если об указанном изменении не сообщается, через сколько времени оно истечет?" },
			i: "",
			a: [
				{ option: { es: "60 días.", ru: "60 дней." }, correct: false },
				{ option: { es: "90 días.", ru: "90 дней." }, correct: true },
				{ option: { es: "120 días.", ru: "120 дней." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 90 días.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/70.jpg" />',
			a: [
				{ option: { es: "Curva cerrada.", ru: "Замкнутая кривая." }, correct: true },
				{ option: { es: "Curva (común).", ru: "Кривая (общая)." }, correct: false },
				{ option: { es: "Calzada resbaladiza.", ru: "Скользкая дорога." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Curva cerrada.</p>",
		},
		{
			q: { es: "Si la luz verde del semáforo nos da paso en un cruce de calles y por la transversal aún avanza algún vehículo ¿qué debemos hacer?", ru: "Если на перекрестке улиц зеленый свет светофора уступает нам дорогу, а по перекрестку продолжает двигаться транспортное средство, что делать?" },
			i: "",
			a: [
				{
					option: { es: "No iniciar el cruce, hasta que los demás vehículos hayan completado el suyo.", ru: "Не начинайте переезд, пока другие транспортные средства не завершат свой переход." },
					correct: true,
				},
				{
					option: { es: "Avanzar, la prioridad es nuestra porque tenemos luz verde.", ru: "Двигайтесь вперед, приоритет наш, потому что нам зеленый свет." },
					correct: false,
				},
				{ option: { es: "Esperar hasta que se reinicie el verde.", ru: "Подождите, пока зеленый цвет не перезагрузится." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No iniciar el cruce, hasta que los demás vehículos hayan completado el suyo.</p>",
		},
		{
			q: { es: "¿Qué vehículo puede realizar el remolque de otro vehículo averiado en la vía pública?", ru: "Какое транспортное средство может буксировать другое транспортное средство с ограниченными возможностями по дорогам общего пользования?" },
			i: "",
			a: [
				{
					option: { es: "Cualquier vehículo que posea potencia suficiente para remolcar a otro vehículo y un elemento para asirlo firmemente sin riesgo alguno.", ru: "Любое транспортное средство, имеющее достаточную мощность для буксировки другого транспортного средства и элемент, позволяющий надежно удерживать его без какого-либо риска." },
					correct: false,
				},
				{
					option: { es: "Cualquier vehículo que posea al menos algún tipo de elemento para asirlo firmemente sin riesgo.", ru: "Любое транспортное средство, имеющее хотя бы какой-то элемент, позволяющий надежно и без риска удерживать его." },
					correct: false,
				},
				{ option: { es: "Sólo los vehículos destinados a ese fin.", ru: "Только транспортные средства, предназначенные для этой цели." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sólo los vehículos destinados a ese fin.</p>",
		},
		{
			q: { es: "¿Qué significa la doble línea continua amarilla?", ru: "Что означает двойная сплошная желтая линия?" },
			i: "",
			a: [
				{
					option: { es: "Es una señalización que se utiliza únicamente para dividir los sentidos de circulación.", ru: "Это знак, который используется только для разделения направлений движения." },
					correct: false,
				},
				{
					option: { es: "Indica, para ambos sentidos de circulación, que no debe ser traspasada ni se puede circular sobre ella.", ru: "Для обоих направлений движения он указывает, что его нельзя пересекать и по нему нельзя передвигаться." },
					correct: true,
				},
				{
					option: { es: "Significa que solo pueden circular vehículos particulares.", ru: "Это означает, что передвигаться могут только частные автомобили." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Indica, para ambos sentidos de circulación, que no debe ser traspasada ni se puede circular sobre ella.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/82.jpg" />',
			a: [
				{ option: { es: "Limitación largo de vehículo.", ru: "Ограничение длины автомобиля." }, correct: false },
				{
					option: { es: "Circulación exclusiva (transporte público).", ru: "Эксклюзивное движение (общественный транспорт)." },
					correct: true,
				},
				{ option: { es: "Tránsito pesado a la derecha.", ru: "Плотное движение справа." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Circulación exclusiva (transporte público).</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/55.jpg" />',
			a: [
				{ option: { es: "Limitación de altura.", ru: "Ограничение по высоте." }, correct: true },
				{ option: { es: "Limitación de ancho.", ru: "Ограничение ширины." }, correct: false },
				{ option: { es: "Limitación de peso.", ru: "Ограничение по весу." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Limitación de altura.</p>",
		},
		{
			q: { es: "Según las Ley Nro 2148, un vehículo que no está destinado al servicio de emergencia, en caso de extrema necesidad ¿puede realizar un servicio similar al que efectúan estos últimos?", ru: "Согласно Закону № 2148, может ли транспортное средство, не предназначенное для экстренного обслуживания, в случае крайней необходимости выполнять работу, аналогичную той, которую выполняет последнее?" },
			i: "",
			a: [
				{
					option: { es: "Sí, debiendo advertirlo encendiendo las luces, empleando la bocina en forma intermitente y agitando un paño.", ru: "Да, вы должны предупредить об этом, включив свет, периодически подавая звуковой сигнал и размахивая тряпкой." },
					correct: true,
				},
				{
					option: { es: "Sí, el conductor de dicho vehículo deberá sacar un brazo por la ventanilla y agitarlo reiteradamente para indicarle al resto de los usuarios de la vía la situación en la que se encuentra.", ru: "Да, водитель указанного транспортного средства должен вытянуть одну руку из окна и несколько раз помахать ею, чтобы указать остальным участникам дорожного движения на ситуацию, в которой они находятся." },
					correct: false,
				},
				{
					option: { es: "No, los servicios de emergencia sólo pueden ser efectuados por los vehículos habilitados para ese fin.", ru: "Нет, аварийно-спасательные услуги могут оказываться только уполномоченными для этой цели транспортными средствами." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sí, debiendo advertirlo encendiendo las luces, empleando la bocina en forma intermitente y agitando un paño.</p>",
		},
		{
			q: { es: "¿Cree Ud. que puede ser encandilado por las luces de otro vehículo que circula detrás del suyo?", ru: "Думаете ли вы, что вас могут ослепить фары другого автомобиля, едущего позади вашего?" },
			i: "",
			a: [
				{
					option: { es: "No, el deslumbramiento únicamente lo produce un vehículo en sentido contrario.", ru: "Нет, ослепление создается только транспортным средством, движущимся навстречу." },
					correct: false,
				},
				{
					option: { es: "Sí, siempre que lleve encendida la luz de largo alcance o alta.", ru: "Да, пока включен дальний свет или дальний свет." },
					correct: false,
				},
				{
					option: { es: "Sí, cuando el vehículo lleva encendidas las luces altas o, incluso, las luces bajas y por las características de la vía o porque las luces están desalineadas y circula próximo a mi vehículo existe la posibilidad de encandilamiento.", ru: "Да, когда в автомобиле включен дальний свет или даже ближний свет, а также из-за особенностей дороги или из-за того, что фары не выровнены и он едет близко к моему автомобилю, существует вероятность ослепления." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sí, cuando el vehículo lleva encendidas las luces altas o, incluso, las luces bajas y por las características de la vía o porque las luces están desalineadas y circula próximo a mi vehículo existe la posibilidad de encandilamiento.</p>",
		},
		{
			q: { es: "¿Cómo norma general, cuál es la velocidad máxima permitida en autopistas, en el ámbito de la Ciudad Autónoma de Buenos Aires?", ru: "Как правило, какая максимальная скорость разрешена на автомагистралях в автономном городе Буэнос-Айрес?" },
			i: "",
			a: [
				{ option: { es: "70 km/h.", ru: "70 км/ч." }, correct: false },
				{ option: { es: "100 km/h.", ru: "100 км/ч." }, correct: true },
				{ option: { es: "120 km/h.", ru: "120 км/ч." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 100 km/h.</p>",
		},
		{
			q: { es: "Según la Ley Nro 2148, los vehículos destinados al servicio de emergencia, en cumplimiento de su función, tienen la prioridad de paso sobre todos los demás vehículos, además de esta ¿están exentos de cumplir otras normas?", ru: "Согласно Закону № 2148, транспортные средства, предназначенные для экстренных служб, в соответствии со своим назначением имеют приоритет проезда перед всеми другими транспортными средствами. Помимо этого, освобождены ли они от соблюдения других правил?" },
			i: "",
			a: [
				{
					option: { es: "Sí, al ser vehículos destinados la servicio de emergencia la ley los exceptúa del cumplimiento de otras normas.", ru: "Да, поскольку это транспортные средства, предназначенные для экстренных служб, закон освобождает их от соблюдения других правил." },
					correct: false,
				},
				{
					option: { es: "Sí, están exentos de cumplir otras normas excepto las indicaciones de los agentes de control de tránsito.", ru: "Да, они освобождены от соблюдения других правил, кроме указаний диспетчеров." },
					correct: true,
				},
				{
					option: { es: "No, aun siendo vehículos destinados al servicio de emergencia, al circular por la vía pública están obligados a respetar las normas como el resto de los vehículos.", ru: "Нет, хотя это транспортные средства, предназначенные для экстренных служб, при движении по дорогам общего пользования они обязаны соблюдать правила, как и остальные транспортные средства." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sí, están exentos de cumplir otras normas excepto las indicaciones de los agentes de control de tránsito.</p>",
		},
		{
			q: { es: "En una autopista, ¿está permitido remolcar con su vehículo a otro que se encuentra descompuesto?", ru: "Разрешено ли на шоссе буксировать своим автомобилем другое транспортное средство с ограниченными возможностями?" },
			i: "",
			a: [
				{
					option: { es: "Sí, pero sólo hasta el lugar más próximo donde pueda quedar inmovilizado.", ru: "Да, но только до ближайшего места, где его можно обездвижить." },
					correct: false,
				},
				{
					option: { es: "Sí, pero sólo si soy titular de un permiso que autoriza a conducir vehículos con remolque.", ru: "Да, но только если у меня есть разрешение на вождение транспортных средств с прицепом." },
					correct: false,
				},
				{ option: { es: "No, porque está prohibido.", ru: "Нет, потому что это запрещено." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, porque está prohibido.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/74.jpg" />',
			a: [
				{ option: { es: "No estacionar.", ru: "Парковка запрещена." }, correct: false },
				{ option: { es: "Estacionamiento exclusivo.", ru: "Эксклюзивная парковка." }, correct: true },
				{ option: { es: "No estacionar ni detenerse.", ru: "Не паркуйтесь и не останавливайтесь." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Estacionamiento exclusivo.</p>",
		},
		{
			q: { es: "Ud. está llegando a un cruce de calles sin semáforos ni policía, una persona está cruzando por la senda peatonal, Ud. debe:", ru: "Вы подъезжаете к перекрестку без светофора и полиции, человек переходит пешеходную дорожку, необходимо:" },
			i: "",
			a: [
				{ option: { es: "Disminuir la marcha y tener cuidado.", ru: "Сбавьте скорость и будьте осторожны." }, correct: false },
				{ option: { es: "Parar y cederle el paso al peatón.", ru: "Остановитесь и уступите дорогу пешеходу." }, correct: true },
				{
					option: { es: "Seguir y atravesar el cruce, porque tiene prioridad.", ru: "Продолжайте движение и пересеките перекресток, потому что он имеет приоритет." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Parar y cederle el paso al peatón.</p>",
		},
		{
			q: { es: "¿Qué utilidad tienen los cinturones de seguridad?", ru: "Какая польза от ремней безопасности?" },
			i: "",
			a: [
				{ option: { es: "Son útiles sólo para altas velocidades.", ru: "Они полезны только для высоких скоростей." }, correct: false },
				{ option: { es: "Sirven para proteger a los menores.", ru: "Они служат для защиты несовершеннолетних." }, correct: false },
				{
					option: { es: "Evitan y/o disminuyen los daños físicos a las personas, en caso de accidentes.", ru: "Они предотвращают и/или уменьшают физический ущерб людям в случае несчастных случаев." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Evitan y/o disminuyen los daños físicos a las personas, en caso de accidentes.</p>",
		},
		{
			q: { es: "¿Cuál de las siguientes imágenes muestra una bicisenda?", ru: "На каком из следующих изображений изображена велосипедная дорожка?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/triplefinal.jpg" />',
			a: [
				{ option: { es: "Opción 1", ru: "Вариант 1" }, correct: false },
				{ option: { es: "Opción 2", ru: "Вариант 2" }, correct: true },
				{ option: { es: "Opción 3", ru: "Вариант 3" }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Opción 2</p>",
		},
		{
			q: { es: "¿Debe Ud. ceder el paso a una fila de escolares que circula por la calzada?", ru: "Стоит ли уступать дорогу идущей по дороге очереди школьников?" },
			i: "",
			a: [
				{ option: { es: "No.", ru: "Нет." }, correct: false },
				{ option: { es: "Sí.", ru: "Ага." }, correct: true },
				{
					option: { es: "Solo si advierto la existencia de un colegio cercano.", ru: "Только если замечу наличие поблизости школы." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sí.</p>",
		},
		{
			q: { es: "Como norma de carácter general, ¿quién tiene prioridad de paso en una encrucijada o bocacalle?", ru: "Как правило, кто имеет право проезда на перекрестке или в переулке?" },
			i: "",
			a: [
				{ option: { es: "Los vehículos de transporte de pasajero.", ru: "Пассажирские транспортные средства." }, correct: false },
				{ option: { es: "El vehículo de menor tamaño.", ru: "Самый маленький автомобиль." }, correct: false },
				{
					option: { es: "El vehículo que se presenta por el lado derecho.", ru: "Автомобиль представлен справа." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El vehículo que se presenta por el lado derecho.</p>",
		},
		{
			q: { es: "Antes de iniciar un giro, ¿a qué distancia mínima del cruce debe estar ubicado el vehículo sobre el carril más próximo al cordón del lado que va a doblar?", ru: "На каком минимальном расстоянии от перекрестка перед началом поворота транспортное средство должно находиться на ближайшей к бордюру полосе со стороны поворота?" },
			i: "",
			a: [
				{ option: { es: "10 metros.", ru: "10 метров." }, correct: false },
				{ option: { es: "20 metros.", ru: "20 метров." }, correct: false },
				{ option: { es: "30 metros.", ru: "30 метров." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 30 metros.</p>",
		},
		{
			q: { es: "¿Qué es una arteria de doble mano?", ru: "Что такое двусторонняя артерия?" },
			i: "",
			a: [
				{ option: { es: "Una vía ancha que se cruza con otra vía.", ru: "Широкая дорога, пересекающаяся с другой дорогой." }, correct: false },
				{
					option: { es: "Una vía donde se circula en ambos sentidos de tránsito.", ru: "Дорога, по которой движение движется в обоих направлениях." },
					correct: true,
				},
				{
					option: { es: "Una vía reservada al uso de transporte público.", ru: "Дорога, предназначенная для общественного транспорта." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Una vía donde se circula en ambos sentidos de tránsito.</p>",
		},
		{
			q: { es: "¿Cuál es la velocidad mínima permitida en calles?", ru: "Какая минимальная скорость разрешена на улицах?" },
			i: "",
			a: [
				{ option: { es: "30 km/h.", ru: "30 км/ч." }, correct: false },
				{ option: { es: "20 km/h.", ru: "20 км/ч." }, correct: true },
				{ option: { es: "25 km/h.", ru: "25 км/ч." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 20 km/h.</p>",
		},
		{
			q: { es: "En la ciudad ¿está permitido circular marcha atrás?", ru: "В городе разрешено ли движение задним ходом?" },
			i: "",
			a: [
				{
					option: { es: "Sólo para estacionar, entrar o salir de un garaje (cuando no hay otra posibilidad) o salvar un obstáculo.", ru: "Только для парковки, въезда или выезда из гаража (когда нет другой возможности) или преодоления препятствия." },
					correct: true,
				},
				{ option: { es: "Cuando es por pocos metros.", ru: "Когда это на несколько метров." }, correct: false },
				{ option: { es: "Solamente de día.", ru: "Только в течение дня." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sólo para estacionar, entrar o salir de un garaje (cuando no hay otra posibilidad) o salvar un obstáculo.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/81.jpg" />',
			a: [
				{ option: { es: "Animales sueltos.", ru: "Свободные животные." }, correct: true },
				{ option: { es: "Zona Rural.", ru: "Сельская местность." }, correct: false },
				{ option: { es: "Zoológico.", ru: "Зоологический." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Animales sueltos.</p>",
		},
		{
			q: { es: "Para advertir a otros conductores que va a realizar una maniobra con su vehículo, preferentemente lo hará con:", ru: "Чтобы предупредить других водителей о том, что вы собираетесь совершить маневр на своем автомобиле, желательно сделать это с помощью:" },
			i: "",
			a: [
				{ option: { es: "El brazo.", ru: "Рука." }, correct: false },
				{ option: { es: "La señalización luminosa del vehículo.", ru: "Световая сигнализация автомобиля." }, correct: true },
				{ option: { es: "La señalización acústica del vehículo.", ru: "Звуковая сигнализация автомобиля." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> La señalización luminosa del vehículo.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/pangosto.jpg" />',
			a: [
				{ option: { es: "Estrechamiento en las dos manos.", ru: "Трясет обеими руками." }, correct: false },
				{ option: { es: "Puente angosto.", ru: "Узкий мост." }, correct: true },
				{ option: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Puente angosto.</p>",
		},
		{
			q: { es: "A la vista de las señales de la fotografía, Ud. debe:", ru: "Учитывая знаки на фотографии, необходимо:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/102.jpg" />',
			a: [
				{
					option: { es: "Pasar por el lado que indica la flecha, porque hacia el lado izquierdo la entrada está prohibida.", ru: "Идите в сторону, указанную стрелкой, потому что с левой стороны вход запрещен." },
					correct: true,
				},
				{
					option: { es: "Pasar por el lado que indica la flecha, porque hacia el lado izquierdo la circulación está prohibida en ambos sentidos de la marcha.", ru: "Проезжайте со стороны, указанной стрелкой, поскольку движение влево в обе стороны запрещено." },
					correct: false,
				},
				{
					option: { es: "Pasar por el lado que indica la flecha, aunque podría pasar por el lado izquierdo si observo que no se aproxima ningún vehículo en sentido contrario.", ru: "Проезжайте со стороны, указанной стрелкой, хотя я мог бы проехать с левой стороны, если вижу, что с противоположной стороны не приближается ни одна машина." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Pasar por el lado que indica la flecha, porque hacia el lado izquierdo la entrada está prohibida.</p>",
		},
		{
			q: { es: "El que conduce un vehículo ¿qué documentación personal debe llevar consigo?", ru: "Кто управляет транспортным средством, какие личные документы он должен иметь при себе?" },
			i: "",
			a: [
				{ option: { es: "La licencia de conductor es suficiente.", ru: "Водительского удостоверения достаточно." }, correct: false },
				{
					option: { es: "La licencia de conductor y su documento de identidad.", ru: "Водительское удостоверение и документ, удостоверяющий личность." },
					correct: true,
				},
				{
					option: { es: "La licencia de conductor, su documento de identidad y la cédula verde.", ru: "Водительские права, документ, удостоверяющий личность, и зеленая карта." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> La licencia de conductor y su documento de identidad.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/77.jpg" />',
			a: [
				{ option: { es: "Camino de cornisa.", ru: "Карнизная дорожка." }, correct: false },
				{ option: { es: "Pendiente de ingreso.", ru: "Ожидается доход." }, correct: false },
				{ option: { es: "Pendiente descendente.", ru: "Наклон вниз." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Pendiente descendente.</p>",
		},
		{
			q: { es: "Según la Ley Nro 24.449, ¿qué indica un cordón pintado de color amarillo?", ru: "Согласно Закону № 24449, что означает шнур, окрашенный в желтый цвет?" },
			i: "",
			a: [
				{
					option: { es: "Indica que sólo está prohibido estacionar, pudiendo efectuarse detenciones para ascenso y descenso de carga y pasajeros.", ru: "В нем указано, что запрещена только стоянка, а также разрешены остановки для погрузки и выгрузки грузов и пассажиров." },
					correct: true,
				},
				{
					option: { es: "Indica que es un lugar reservado para el estacionamiento exclusivo de vehículos destinados al transporte de pasajeros.", ru: "Оно указывает на то, что это место, отведенное исключительно для стоянки транспортных средств, предназначенных для перевозки пассажиров." },
					correct: false,
				},
				{
					option: { es: "Indica que está prohibido estacionar o detenerse al costado de la acera.", ru: "Указывает, что парковка или остановка на обочине тротуара запрещены." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Indica que sólo está prohibido estacionar, pudiendo efectuarse detenciones para ascenso y descenso de carga y pasajeros.</p>",
		},
		{
			q: { es: "Cuando usted llega a esta intersección. ¿De qué lado espera que aparezca un vehículo?", ru: "Когда вы доберетесь до этого перекрестка. С какой стороны, по вашему мнению, появится транспортное средство?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/intersec.jpg" />',
			a: [
				{ option: { es: "Solo de la derecha.", ru: "Только справа." }, correct: false },
				{ option: { es: "Solo de la izquierda.", ru: "Только слева." }, correct: false },
				{ option: { es: "De ambos lados.", ru: "С обеих сторон." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Opción 2</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/99.jpg" />',
			a: [
				{ option: { es: "Permitido retomar.", ru: "Разрешено возобновить." }, correct: false },
				{ option: { es: "Camino sinuoso.", ru: "Извилистая дорога." }, correct: false },
				{ option: { es: "No girar en U (no retomar).", ru: "Не делайте разворот (не возобновляйте движение)." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No girar en U (no retomar).</p>",
		},
		{
			q: { es: "Los vehículos de emergencia ¿Cuándo tienen prioridad de paso?", ru: "В каких случаях автомобили скорой помощи имеют приоритет проезда?" },
			i: "",
			a: [
				{ option: { es: "Siempre.", ru: "Всегда." }, correct: false },
				{
					option: { es: "Cuando están en una situación de emergencia.", ru: "Когда они находятся в чрезвычайной ситуации." },
					correct: true,
				},
				{
					option: { es: "Cuando están en situación de emergencia y circulan por una avenida.", ru: "Когда они попали в чрезвычайную ситуацию и едут по проспекту." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Cuando están en una situación de emergencia.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/contra.jpg" />',
			a: [
				{ option: { es: "Contramano.", ru: "Контрамано." }, correct: true },
				{ option: { es: "Rotonda.", ru: "Карусель." }, correct: false },
				{ option: { es: "Puesto de control.", ru: "КПП." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Contramano.</p>",
		},
		{
			q: { es: "¿Está permitido detener un vehículo sobre una senda peatonal?", ru: "Разрешено ли останавливать транспортное средство на пешеходной дорожке?" },
			i: "",
			a: [
				{ option: { es: "No.", ru: "Нет." }, correct: true },
				{ option: { es: "Si.", ru: "Ага." }, correct: false },
				{ option: { es: "Según los casos.", ru: "По делам." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/100.jpg" />',
			a: [
				{ option: { es: "No girar en U.", ru: "Не делайте разворот." }, correct: false },
				{ option: { es: "Prohibido girar a la izquierda.", ru: "Поворот налево запрещен." }, correct: true },
				{ option: { es: "Giro a la izquierda.", ru: "Левый поворот." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Prohibido girar a la izquierda.</p>",
		},
		{
			q: { es: "Por norma general, las luces traseras de los vehículos deben ser de color rojo (de posición y freno) y amarillas (giros) ¿por qué la luz de marcha atrás debe ser blanca?", ru: "Как правило, задние фонари транспортных средств должны быть красного цвета (габаритные и стоп-сигналы) и желтого цвета (повороты). Почему фонарь заднего хода должен быть белым?" },
			i: "",
			a: [
				{
					option: { es: "Porque así se las diferencia de las luces de freno, de posición y de las luces de giro.", ru: "Потому что именно этим они отличаются от стоп-сигналов, габаритных огней и указателей поворота." },
					correct: false,
				},
				{
					option: { es: "Porque indica el sentido de circulación. La luz blanca significa que el vehículo circula en sentido contrario al nuestro.", ru: "Потому что это указывает направление циркуляции. Белый свет означает, что транспортное средство движется в противоположном нам направлении." },
					correct: true,
				},
				{
					option: { es: "Porque por su color blanco se obtiene mejor visión cuando la maniobra de retroceso se deba realizar de noche o en condiciones de poca visibilidad.", ru: "Потому что его белый цвет обеспечивает лучшую видимость, когда обратный маневр необходимо выполнить ночью или в условиях плохой видимости." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Porque indica el sentido de circulación. La luz blanca significa que el vehículo circula en sentido contrario al nuestro. </p>",
		},
		{
			q: { es: "¿Qué debe entenderse por bocacalle?", ru: "Что следует понимать под перекрестком улиц?" },
			i: "",
			a: [
				{
					option: { es: "La zona de la calzada común a dos o más arterias, incluidas las sendas o pasos peatonales.", ru: "Площадь проезжей части, общая для двух и более артерий, включая дорожки или пешеходные переходы." },
					correct: true,
				},
				{
					option: { es: "El lugar donde se cruzan una calle con una avenida.", ru: "Место пересечения улицы и проспекта." },
					correct: false,
				},
				{ option: { es: "El lugar donde se cruzan dos autopistas.", ru: "Место пересечения двух автомагистралей." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> La zona de la calzada común a dos o más arterias, incluidas las sendas o pasos peatonales.</p>",
		},
		{
			q: { es: "Al efectuar un giro en una bocacalle estando encendida la luz verde del semáforo, entre el conductor y el peatón ¿Quién tiene prioridad de paso?", ru: "Кто имеет преимущество при повороте на переулок при включенном зеленом сигнале светофора между водителем и пешеходом?" },
			i: "",
			a: [
				{ option: { es: "El peatón.", ru: "Пешеход" }, correct: true },
				{ option: { es: "El conductor.", ru: "Водитель." }, correct: false },
				{ option: { es: "Es indistinto.", ru: "Это нечетко." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El peatón.</p>",
		},
		{
			q: { es: "Si circula con su vehículo en un día de niebla ¿qué precaución, entre otras, debe tomar?", ru: "Если вы управляете автомобилем в туманный день, какие меры предосторожности, помимо прочего, вам следует принять?" },
			i: "",
			a: [
				{
					option: { es: "Adaptar la velocidad del vehículo a la visibilidad de la vía.", ru: "Адаптируйте скорость автомобиля к видимости дороги." },
					correct: true,
				},
				{
					option: { es: "Dejar una distancia mínima de 50 metros respecto del vehículo que circula delante.", ru: "Соблюдайте дистанцию ​​не менее 50 метров от впереди идущего автомобиля." },
					correct: false,
				},
				{ option: { es: "No efectuar ninguna maniobra.", ru: "Не совершайте никаких маневров." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span><strong>Respuesta correcta:</strong> Adaptar la velocidad del vehículo a la visibilidad de la vía.</p>",
		},
		{
			q: { es: "A las placas de identificación de dominio (chapas patente) ¿está permitido ubicarlas en la luneta trasera del vehículo u otro lugar que nosotros deseamos?", ru: "Можно ли размещать доменные идентификационные таблички (патентные таблички) на заднем стекле транспортного средства или в другом месте по нашему желанию?" },
			i: "",
			a: [
				{ option: { es: "Si, siempre que sean bien visibles.", ru: "Да, если они хорошо видны." }, correct: false },
				{ option: { es: "Sí, pero solo la placa trasera.", ru: "Да, но только задняя панель." }, correct: false },
				{
					option: { es: "No, las placas deben ubicarse en los lugares indicados para ello, sin excepción.", ru: "Нет, таблички должны располагаться в указанных для этого местах без исключения." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, las placas deben ubicarse en los lugares indicados para ello, sin excepción.</p>",
		},
		{
			q: { es: "Cuando se debe cruzar la acera (vereda) para salir a la vía pública ¿de quién se presume que es la responsabilidad si se produce un accidente con un peatón u otro vehículo?", ru: "Если вам необходимо перейти тротуар, чтобы выйти на дорогу общего пользования, кто будет нести ответственность, если произойдет авария с пешеходом или другим транспортным средством?" },
			i: "",
			a: [
				{
					option: { es: "Del peatón, por no tomar la precaución al llegar a una salida de vehículos.", ru: "От пешехода за несоблюдение мер предосторожности при выходе из транспортного средства." },
					correct: false,
				},
				{
					option: { es: "Del conductor del otro vehículo, por no tener cuidado.", ru: "От водителя другого автомобиля за неосторожность." },
					correct: false,
				},
				{
					option: { es: "Del conductor del vehículo que sale a la vía pública.", ru: "Водителя транспортного средства, выезжающего на дороги общего пользования." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta :</strong> Del conductor del vehículo que sale a la vía pública.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/95.jpg" />',
			a: [
				{ option: { es: "No girar en U (no retomar).", ru: "Не делайте разворот (не возобновляйте движение)." }, correct: false },
				{ option: { es: "No avanzar.", ru: "Не продвигайтесь вперед." }, correct: true },
				{ option: { es: "Puesto de control.", ru: "КПП." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No avanzar.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/62.jpg" />',
			a: [
				{ option: { es: "Estrechamiento (en dos manos).", ru: "Сужение (в две руки)." }, correct: false },
				{ option: { es: "Estrechamiento (en una mano).", ru: "Сужение (в одной руке)." }, correct: true },
				{ option: { es: "Puente angosto.", ru: "Узкий мост." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Estrechamiento (en una mano).</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/60.jpg" />',
			a: [
				{ option: { es: "Limitación de altura.", ru: "Ограничение по высоте." }, correct: false },
				{ option: { es: "Limitación de peso.", ru: "Ограничение по весу." }, correct: true },
				{ option: { es: "Limitación de ancho.", ru: "Ограничение ширины." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Limitación de peso.</p>",
		},
		{
			q: { es: "¿Cuál es la velocidad máxima permitida en un cruce a nivel ferroviario sin barreras ni semáforos?", ru: "Какая максимальная скорость разрешена на железнодорожном переезде без шлагбаумов и светофоров?" },
			i: "",
			a: [
				{ option: { es: "10 km./h.", ru: "10 км/ч." }, correct: false },
				{ option: { es: "20 km./h.", ru: "20 км/ч." }, correct: true },
				{ option: { es: "30 km./h.", ru: "30 км/ч." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 20 km./h.</p>",
		},
		{
			q: { es: "Entre los efectos que produce el alcohol en el conductor se encuentra la:", ru: "Среди последствий, которые алкоголь оказывает на водителя, выделяют:" },
			i: "",
			a: [
				{
					option: { es: "Incorrecta apreciación de distancias y velocidades.", ru: "Неправильная оценка расстояний и скоростей." },
					correct: true,
				},
				{ option: { es: "Ampliación del campo visual.", ru: "Расширение поля зрения." }, correct: false },
				{ option: { es: "Disminución de la distancia de frenado.", ru: "Уменьшение тормозного пути." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Incorrecta apreciación de distancias y velocidades.</p>",
		},
		{
			q: { es: "Según la Ley Nro 2148, en una autopista está prohibido:", ru: "Согласно Закону № 2148, на автомобильной дороге запрещено:" },
			i: "",
			a: [
				{ option: { es: "sobrepasar a otros vehículos.", ru: "обгонять другие транспортные средства." }, correct: false },
				{ option: { es: "detenerse por causas de fuerza mayor.", ru: "остановиться в связи с форс-мажорными обстоятельствами." }, correct: false },
				{ option: { es: "circular marcha atrás.", ru: "ехать задним ходом." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> circular marcha atrás.</p>",
		},
		{
			q: { es: "Esta señal indica que ha finalizado:", ru: "Этот сигнал указывает на то, что процесс завершен:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/19.jpg" />',
			a: [
				{ option: { es: "Una obligación anterior.", ru: "Предыдущее обязательство." }, correct: false },
				{ option: { es: "Una recomendación anterior.", ru: "Предыдущая рекомендация." }, correct: false },
				{ option: { es: "Una prohibición anterior.", ru: "Предыдущий запрет." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Una prohibición anterior. </p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/80.jpg" />',
			a: [
				{ option: { es: "Velocidad máxima.", ru: "Максимальная скорость." }, correct: false },
				{ option: { es: "Velocidad mínima.", ru: "Минимальная скорость." }, correct: true },
				{ option: { es: "Velocidad controlada por radar.", ru: "Скорость контролируется радаром." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Velocidad mínima.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/58.jpg" />',
			a: [
				{ option: { es: "Contramano.", ru: "Контрамано." }, correct: false },
				{ option: { es: "No avanzar.", ru: "Не продвигайтесь вперед." }, correct: false },
				{ option: { es: "Pare.", ru: "Останавливаться." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Pare.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/50.jpg" />',
			a: [
				{ option: { es: "Prohibición de estacionar.", ru: "Запрет на парковку." }, correct: false },
				{ option: { es: "No estacionar ni detenerse.", ru: "Не паркуйтесь и не останавливайтесь." }, correct: true },
				{ option: { es: "Estacionamiento exclusivo.", ru: "Эксклюзивная парковка." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No estacionar ni detenerse.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/83.jpg" />',
			a: [
				{ option: { es: "Prohibición de circular (bicicletas).", ru: "Запрет передвижения (велосипедов)." }, correct: false },
				{ option: { es: "Ciclistas.", ru: "Велосипедисты." }, correct: true },
				{ option: { es: "Prohibición de circular (motos).", ru: "Запрет на вождение (мотоциклы)." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ciclistas.</p>",
		},
		{
			q: { es: "Al estacionar su vehículo observa que no deja espacio suficiente para el paso de otros vehículos, por lo que estaciona ocupando parte de la acera ¿es correcto su comportamiento?", ru: "При парковке автомобиля вы замечаете, что он не оставляет достаточно места для проезда других транспортных средств, поэтому вы паркуетесь, занимая часть тротуара. Ваше поведение правильное?" },
			i: "",
			a: [
				{ option: { es: "No.", ru: "Нет." }, correct: true },
				{
					option: { es: "Sí, siempre que no obstaculice el paso de los peatones por la acera.", ru: "Да, если это не мешает проходу пешеходов по тротуару." },
					correct: false,
				},
				{
					option: { es: "Sí, pero únicamente por la noche, que es cuando menos tránsito de peatones hay.", ru: "Да, но только ночью, когда пешеходов меньше." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No.</p>",
		},
		{
			q: { es: "Usted ha sufrido un desperfecto en su vehículo y lo ha dejado inmovilizado en la banquina. ¿Debe señalizarlo?", ru: "У вас сломался автомобиль, и вы оказались прикованы к плечу. Стоит ли это отмечать?" },
			i: "",
			a: [
				{
					option: { es: "No, porque el vehículo no está en la calzada.", ru: "Нет, потому что автомобиля нет на дороге." },
					correct: false,
				},
				{
					option: { es: "Sí, con los triángulos de señalización de peligro.", ru: "Да, с треугольниками, предупреждающими об опасности." },
					correct: false,
				},
				{
					option: { es: "Sí, con las balizas encendidas, los triángulos de señalización de peligro y con las luces de posición.", ru: "Да, с включенными маячками, треугольниками аварийной сигнализации и габаритными огнями." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sí, con las balizas encendidas, los triángulos de señalización de peligro y con las luces de posición.</p>",
		},
		{
			q: { es: "De acuerdo a lo que establece la Ley Nacional (24.449) y su reglamentación, con respecto al vehículo ¿qué documentación debe llevar?", ru: "Согласно тому, что установлено Национальным законом (24 449) и его положениями, в отношении транспортного средства какую документацию оно должно иметь?" },
			i: "",
			a: [
				{ option: { es: "Recibo de pago de patente y cédula verde.", ru: "Квитанция об оплате патента и грин-карты." }, correct: false },
				{
					option: { es: "Recibo de pago de patente y comprobante de pago del seguro.", ru: "Квитанция об оплате патента и подтверждение страховой выплаты." },
					correct: false,
				},
				{
					option: { es: "Recibo de pago de patente, comprobante de pago del seguro, cédula verde, y cuando correspondiera (taxi, remis, etc.) comprobante de verificación técnica del vehículo y habilitación.", ru: "Квитанция об оплате номерного знака, подтверждение страховой выплаты, грин-карта и, если применимо (такси, ремис и т. д.), подтверждение технической проверки транспортного средства и разрешения." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Recibo de pago de patente, comprobante de pago del seguro, cédula verde, y cuando correspondiera (taxi, remis, etc.) comprobante de verificación técnica del vehículo y habilitación.</p>",
		},
		{
			q: { es: "La instalación del airbag en un vehículo ¿sustituye la obligación de utilizar el cinturón de seguridad?", ru: "Заменяет ли установка подушки безопасности в автомобиле обязанность пользоваться ремнем безопасности?" },
			i: "",
			a: [
				{
					option: { es: "Sí, porque evita el impacto del conductor y pasajeros contra los elementos del vehículo.", ru: "Да потому, что он предотвращает удары водителя и пассажиров об элементы автомобиля." },
					correct: false,
				},
				{
					option: { es: "Sí, porque evita lesiones en el cabeza y cuello.", ru: "Да, потому что это предотвращает травмы головы и шеи." },
					correct: false,
				},
				{
					option: { es: "No, porque actúa complementando la protección que ofrece el cinturón de seguridad.", ru: "Нет, потому что он дополняет защиту, обеспечиваемую ремнем безопасности." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, porque actúa complementando la protección que ofrece el cinturón de seguridad.</p>",
		},
		{
			q: { es: "Para indicar las velocidades máximas a desarrollar en zonas donde es habitual la formación de bancos de niebla, se utilizan señales horizontales en forma de letra V invertida ¿cómo se saben o reconocen esas velocidades máximas?", ru: "Для обозначения максимальных скоростей, которые следует развивать в районах, где распространено образование туманных валов, используются горизонтальные знаки в форме перевернутой буквы V. Как известны или признаются эти максимальные скорости?" },
			i: "",
			a: [
				{
					option: { es: "Cuando un conductor alcanza a ver sólo una señal V invertida, la velocidad máxima no deberá superar los 40 km./h.", ru: "Когда водитель видит только перевернутый знак V, максимальная скорость не должна превышать 40 км/ч." },
					correct: false,
				},
				{
					option: { es: "Si alcanza a ver dos señales V invertidas, la velocidad máxima no deberá superar los 60 km./h.", ru: "Если вы видите два перевернутых знака V, максимальная скорость не должна превышать 60 км/ч." },
					correct: false,
				},
				{ option: { es: "Lo indicado en a y b.", ru: "Что указано в пунктах а и б." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Lo indicado en a y b.</p>",
		},
		{
			q: { es: "¿Cuál es la velocidad máxima permitida en calles?", ru: "Какая максимальная скорость разрешена на улицах?" },
			i: "",
			a: [
				{ option: { es: "30 km/h.", ru: "30 км/ч." }, correct: false },
				{ option: { es: "40 km/h.", ru: "40 км/ч." }, correct: true },
				{ option: { es: "50 km/h.", ru: "50 км/ч." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 40 km/h.</p>",
		},
		{
			q: { es: "En los casos de doble línea, compuesta una por un trazo continuo y otra por un trazo discontinuo ¿cuál es la conducta a seguir?", ru: "Какова процедура в случае двойных линий, одна из которых представляет собой непрерывную линию, а другая — прерывистую?" },
			i: "",
			a: [
				{
					option: { es: "Podemos cruzarlas o no, siempre que lo hagamos con precaución.", ru: "Мы можем пересечь их или нет, если будем делать это осторожно." },
					correct: false,
				},
				{ option: { es: "No está permitido trasponerla.", ru: "Транспонировать его запрещено." }, correct: false },
				{
					option: { es: "Debemos respetar lo que rige con respecto a la línea que está de nuestro lado (si es continua no cruzarla; si es discontinua está permitido cruzarla).", ru: "Мы должны уважать то, что управляет линией, которая находится на нашей стороне (если она непрерывна, не пересекайте ее; если она прерывиста, ей разрешено ее пересекать)." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Debemos respetar lo que rige con respecto a la línea que está de nuestro lado (si es continua no cruzarla; si es discontinua está permitido cruzarla).</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/68.jpg" />',
			a: [
				{ option: { es: "Zona de derrumbe.", ru: "Зона коллапса." }, correct: false },
				{ option: { es: "Calzada resbaladiza.", ru: "Скользкая дорога." }, correct: false },
				{ option: { es: "Proyección de piedras.", ru: "Каменная проекция." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Proyección de piedras.</p>",
		},
		{
			q: { es: "Ud. viene circulando por una avenida de doble mano, y al llegar a la bocacalle precisa efectuar un giro a su izquierda; de acuerdo a la Ley Nro 2148, ¿en qué condiciones puede efectuar esa maniobra?", ru: "Вы едете по улице с двусторонним движением и, доехав до перекрестка, должны повернуть налево; Согласно Закону № 2148, при каких условиях можно осуществлять этот маневр?" },
			i: "",
			a: [
				{
					option: { es: "Sólo si hay semáforo de giro que me habilite o, en su defecto, si no hubiera ningún tipo de semáforo.", ru: "Только если есть разрешающий мне поворотник или, в случае его отсутствия, вообще нет светофора." },
					correct: true,
				},
				{
					option: { es: "Si mi semáforo de circulación está en verde, tomando las debidas precauciones y mirando atentamente a ambos lados.", ru: "Если у меня горит зеленый свет светофора, принимайте необходимые меры предосторожности и внимательно смотрите по обе стороны." },
					correct: false,
				},
				{
					option: { es: "Es absolutamente indispensable que no venga ningún vehículo por la mano de circulación contraria a la de mi avance.", ru: "Совершенно важно, чтобы ни один автомобиль не приближался с направления движения, противоположного тому, по которому я двигаюсь." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sólo si hay semáforo de giro que me habilite o, en su defecto, si no hubiera ningún tipo de semáforo.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/79.jpg" />',
			a: [
				{ option: { es: "Girar a la izquierda.", ru: "Поверните налево." }, correct: false },
				{ option: { es: "Proximidad de obstáculo.", ru: "Близость препятствия." }, correct: false },
				{ option: { es: "Rotonda.", ru: "Карусель." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Rotonda.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/67.jpg" />',
			a: [
				{ option: { es: "Camino sinuoso.", ru: "Извилистая дорога." }, correct: false },
				{ option: { es: "Calzada resbaladiza.", ru: "Скользкая дорога." }, correct: true },
				{ option: { es: "Curva y contracurva.", ru: "Кривая и противокривая." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Calzada resbaladiza.</p>",
		},
		{
			q: { es: "Con carácter general, cuando nos encontramos con una señal de 'PROHIBIDO ESTACIONAR' ¿está permitido parar para subir o bajar pasajeros de un automóvil?", ru: "Вообще, когда мы видим знак «ПАРКОВКА ЗАПРЕЩЕНА», можно ли останавливаться для посадки или высадки пассажиров из автомобиля?" },
			i: "",
			a: [
				{ option: { es: "Si.", ru: "Ага." }, correct: true },
				{ option: { es: "No.", ru: "Нет." }, correct: false },
				{ option: { es: "Según la hora.", ru: "В зависимости от времени." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Si.</p>",
		},
		{
			q: { es: "Si una calle de sentido único posee isletas, usted podrá circular por:", ru: "Если на улице с односторонним движением есть острова, вы сможете передвигаться по:" },
			i: "",
			a: [
				{ option: { es: "El centro.", ru: "Центр." }, correct: false },
				{ option: { es: "La parte derecha de la calzada.", ru: "Правая сторона дороги." }, correct: false },
				{ option: { es: "Cualquiera de los dos lados.", ru: "Любая сторона." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Cualquiera de los dos lados.</p>",
		},
		{
			q: { es: "El vehiculo que circule por el carril obligatorio para transito lento, ¿puede abandonarlo para adelantar a otro mas lento?", ru: "Может ли транспортное средство, движущееся по обязательной полосе для медленного движения, оставить его для обгона другого, более медленного?" },
			i: "",
			a: [
				{ option: { es: "No, nunca.", ru: "Нет никогда." }, correct: false },
				{
					option: { es: "Si, siempre que se respete la velocidades establecidas en las señales.", ru: "Да, при условии соблюдения скоростей, установленных на знаках." },
					correct: true,
				},
				{ option: { es: "Es indistinto.", ru: "Это нечетко." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Si, siempre que se respete la velocidades establecidas en las señales.</p>",
		},
		{
			q: { es: "¿Cuáles son los números de emergencia que todo usuario de la vía pública debe conocer con el objetivo de poder llamar y pedir ayuda ante un accidente de cualquier índole?", ru: "Какие номера экстренных служб должен знать каждый участник дорожного движения, чтобы иметь возможность позвонить и попросить о помощи в случае любого ДТП?" },
			i: "",
			a: [
				{ option: { es: "211 y/o 109.", ru: "211 и/или 109." }, correct: false },
				{ option: { es: "112 y/o 110.", ru: "112 и/или 110." }, correct: false },
				{ option: { es: "911 y/o 107.", ru: "911 и/или 107." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 911 y/o 107.</p>",
		},
		{
			q: { es: "¿Qué significa la doble línea continua amarilla?", ru: "Что означает двойная сплошная желтая линия?" },
			i: "",
			a: [
				{
					option: { es: "Es una señalización que se utiliza únicamente para dividir los sentidos de circulación.", ru: "Это знак, который используется только для разделения направлений движения." },
					correct: false,
				},
				{
					option: { es: "Indica, para ambos sentidos de circulación, que no debe ser traspasada ni se puede circular sobre ella.", ru: "Для обоих направлений движения он указывает, что его нельзя пересекать и по нему нельзя передвигаться." },
					correct: true,
				},
				{
					option: { es: "Significa que solo pueden circular vehículos particulares.", ru: "Это означает, что передвигаться могут только частные автомобили." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Indica, para ambos sentidos de circulación, que no debe ser traspasada ni se puede circular sobre ella.</p>",
		},
		{
			q: { es: "Con carácter general, cuando nos encontramos con una señal de PROHIBIDO ESTACIONAR ¿está permitido parar para subir o bajar pasajeros de un automóvil?", ru: "Вообще, когда мы видим знак «ПАРКОВКА ЗАПРЕЩЕНА», можно ли остановиться, чтобы посадить или высадить пассажиров из автомобиля?" },
			i: "",
			a: [
				{ option: { es: "Si.", ru: "Ага." }, correct: true },
				{ option: { es: "No.", ru: "Нет." }, correct: false },
				{ option: { es: "Según la hora.", ru: "В зависимости от времени." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Si.</p>",
		},
		{
			q: { es: "Con carácter general, ¿está prohibido en zona urbana el uso de bocina en los vehículos?", ru: "В целом, запрещено ли использование звуковых сигналов на транспортных средствах в городских условиях?" },
			i: "",
			a: [
				{ option: { es: "No, está permitido.", ru: "Нет, это разрешено." }, correct: false },
				{ option: { es: "Si, está prohibido.", ru: "Да, это запрещено." }, correct: false },
				{
					option: { es: "Está prohibido el uso indebido de la bocina.", ru: "Неправильное использование звукового сигнала запрещено." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Está prohibido el uso indebido de la bocina.</p>",
		},
		{
			q: { es: "¿Dónde deben llevarse las balizas portátiles?", ru: "Где следует брать переносные маяки?" },
			i: "",
			a: [
				{ option: { es: "En la guantera.", ru: "В бардачке." }, correct: false },
				{
					option: { es: "En el interior del habitáculo, debidamente sujetas.", ru: "Внутри кабины надежно закреплено." },
					correct: false,
				},
				{ option: { es: "En un lugar accesible.", ru: "В доступном месте." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> En un lugar accesible.</p>",
		},
		{
			q: { es: "Una línea de trazo discontinuo demarcada sobre la calzada en forma paralela a su eje (a lo largo) ¿qué nos indica?", ru: "О чем нам говорит пунктирная линия, разграниченная на дороге параллельно ее оси (вдоль)?" },
			i: "",
			a: [
				{
					option: { es: "Indica que la misma no puede ser traspasada, debiendo conservar su lugar el vehículo que circula contiguo a ella.", ru: "Он указывает на то, что его нельзя пересекать, а транспортное средство, курсирующее рядом с ним, должно сохранять свое место." },
					correct: false,
				},
				{
					option: { es: "Indica que puede ser traspasada para adelantar a otro vehículo.", ru: "Указывает на возможность обгона другого транспортного средства." },
					correct: true,
				},
				{
					option: { es: "Que el asfalto se encuentra en mal estado de conservación.", ru: "Что асфальт в плохом состоянии." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Indica que puede ser traspasada para adelantar a otro vehículo.</p>",
		},
		{
			q: { es: "Ud. está llegando a un cruce de calles sin semáforos ni policía, una persona está cruzando por la senda peatonal, Ud. debe:", ru: "Вы подъезжаете к перекрестку без светофора и полиции, человек переходит пешеходную дорожку, необходимо:" },
			i: "",
			a: [
				{ option: { es: "Disminuir la marcha y tener cuidado.", ru: "Сбавьте скорость и будьте осторожны." }, correct: false },
				{ option: { es: "Parar y cederle el paso al peatón.", ru: "Остановитесь и уступите дорогу пешеходу." }, correct: true },
				{
					option: { es: "Seguir y atravesar el cruce, porque tiene prioridad.", ru: "Продолжайте движение и пересеките перекресток, потому что он имеет приоритет." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Parar y cederle el paso al peatón.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/78.jpg" />',
			a: [
				{ option: { es: "Prohibido adelantarse.", ru: "Обгон запрещен." }, correct: true },
				{ option: { es: "Prohibición de circular.", ru: "Запрет на циркуляцию." }, correct: false },
				{ option: { es: "Circulación exclusiva de bicicletas.", ru: "Эксклюзивный тираж велосипедов." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Prohibido adelantarse.</p>",
		},
		{
			q: { es: "¿En condiciones normales, a qué distancia mínima en tiempo debe circular en relación al vehículo que lo antecede?", ru: "На какое минимальное расстояние во времени вам следует проехать относительно идущего впереди транспортного средства в нормальных условиях?" },
			i: "",
			a: [
				{
					option: { es: "A una separación en tiempo de cinco segundos (5').", ru: "С временным интервалом пять секунд (5 минут)." },
					correct: false,
				},
				{
					option: { es: "A una separación en tiempo de dos segundos (2').", ru: "С интервалом в две секунды (2 минуты)." },
					correct: true,
				},
				{
					option: { es: "A una separación en tiempo de tres segundos (3').", ru: "С временным интервалом в три секунды (3 минуты)." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> A una separación en tiempo de dos segundos (2').</p>",
		},
		{
			q: { es: "¿Qué distancia debe dejarse libre cuando se va a estacionar frente a la entrada de hospitales, escuelas, templos u otros organismos públicos?", ru: "Какое расстояние следует оставлять свободным при парковке перед входом в больницы, школы, храмы или другие общественные организации?" },
			i: "",
			a: [
				{ option: { es: "10 metros de cada lado de la entrada.", ru: "10 метров с каждой стороны входа." }, correct: true },
				{ option: { es: "Todo el frente del edificio.", ru: "Весь фасад здания." }, correct: false },
				{ option: { es: "5 metros de cada lado de la entrada.", ru: "5 метров с каждой стороны входа." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 10 metros de cada lado de la entrada.</p>",
		},
		{
			q: { es: "¿Qué distancia debe dejarse entre el cordón de la acera y el vehículo, al estacionar en forma paralela al mismo?", ru: "Какое расстояние следует оставлять между бордюром и автомобилем при парковке параллельно ему?" },
			i: "",
			a: [
				{ option: { es: "50 cm.", ru: "50см." }, correct: false },
				{ option: { es: "10 cm.", ru: "10 см." }, correct: false },
				{ option: { es: "20 cm.", ru: "20 см." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 20 cm.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/71.jpg" />',
			a: [
				{ option: { es: "Puesto de control.", ru: "КПП." }, correct: true },
				{ option: { es: "Contramano.", ru: "Контрамано." }, correct: false },
				{ option: { es: "No avanzar.", ru: "Не продвигайтесь вперед." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Puesto de control.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/89.jpg" />',
			a: [
				{ option: { es: "Niños.", ru: "Дети." }, correct: false },
				{ option: { es: "Escolares.", ru: "Школьники." }, correct: true },
				{ option: { es: "Cruce de peatones.", ru: "Пешеходный переход." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Escolares.</p>",
		},
		{
			q: { es: "Ingerir alimentos antes de conducir puede afectar negativamente a la conducción. Por tanto, antes de iniciar un viaje y para evitar la aparición de sueño debe:", ru: "Прием пищи перед вождением автомобиля может отрицательно повлиять на вождение. Поэтому перед началом поездки и во избежание сонливости следует:" },
			i: "",
			a: [
				{
					option: { es: "Abstenerse de ingerir alimentos para viajar en ayunas.", ru: "Воздержитесь от приема пищи и путешествуйте натощак." },
					correct: false,
				},
				{
					option: { es: "Ingerir alimentos de alto contenido en grasas, que dan mayor vitalidad.", ru: "Ешьте продукты с высоким содержанием жиров, которые придают большую жизненную силу." },
					correct: false,
				},
				{
					option: { es: "Ingerir alimentos ligeros, de bajo poder calórico, que son de fácil digestión.", ru: "Ешьте легкую, низкокалорийную пищу, которая легко переваривается." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ingerir alimentos ligeros, de bajo poder calórico, que son de fácil digestión.</p>",
		},
		{
			q: { es: "¿Qué debe hacer el conductor que transita por una calle de doble sentido de circulación y encuentra ante él su mano obstruída en el momento que se aproxima otro vehículo por la mano contraria?", ru: "Что должен делать водитель, едущий по улице с двусторонним движением, и обнаруживший, что его рука заблокирована перед ним в момент приближения другого транспортного средства с противоположной стороны?" },
			i: "",
			a: [
				{ option: { es: "Debe ceder el paso al otro vehículo.", ru: "Вы должны уступить дорогу другому транспортному средству." }, correct: true },
				{ option: { es: "Tiene derecho a pasar primero.", ru: "Вы имеете право идти первым." }, correct: false },
				{ option: { es: "No existe preferencia.", ru: "Нет никаких предпочтений." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Debe ceder el paso al otro vehículo.</p>",
		},
		{
			q: { es: "La Ley Nro 2148 establece como norma general la prohibición de detenerse:", ru: "Закон № 2148 устанавливает по общему правилу запрет на остановку:" },
			i: "",
			a: [
				{
					option: { es: "En doble fila, excepto como detención para el ascenso o descenso de pasajeros.", ru: "В двухрядном исполнении, кроме как в качестве остановки для посадки или высадки пассажиров." },
					correct: false,
				},
				{
					option: { es: "En doble fila, excepto como detención previa a la maniobra de estacionamiento.", ru: "В двухрядном режиме, за исключением остановки перед парковочным маневром." },
					correct: true,
				},
				{ option: { es: "En doble fila, sin ninguna excepción.", ru: "В двойной ряд, без исключения." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> En doble fila, excepto como detención previa a la maniobra de estacionamiento.</p>",
		},
		{
			q: { es: "¿Cuando se estaciona en proximidad de una esquina ¿qué línea no debe superarse?", ru: "Какую линию нельзя пересекать при парковке возле угла?" },
			i: "",
			a: [
				{ option: { es: "La línea peatonal.", ru: "Пешеходная линия." }, correct: false },
				{
					option: { es: "La línea imaginaria de prolongación de ochava.", ru: "Воображаемая удлиненная линия октавы." },
					correct: true,
				},
				{ option: { es: "La línea de edificación transversal.", ru: "Поперечная линия здания." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> La línea imaginaria de prolongación de ochava.</p>",
		},
		{
			q: { es: "Al pretender abandonar una autopista o semiautopista, ¿cuándo se debe reducir la velocidad?", ru: "В каких случаях следует снизить скорость при попытке выехать с шоссе или полумагистрали?" },
			i: "",
			a: [
				{
					option: { es: "Cuando se haya entrado en el carril de desaceleración.", ru: "Когда вы выехали на полосу замедления." },
					correct: true,
				},
				{
					option: { es: "A la entrada de la nueva vía de circulación.", ru: "При въезде на новую полосу движения." },
					correct: false,
				},
				{ option: { es: "Poco antes de abandonar la misma.", ru: "Незадолго до выхода из него." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Cuando se haya entrado en el carril de desaceleración.</p>",
		},
		{
			q: { es: "Uso de auriculares y celulares: ¿Está permitido el uso de auriculares o celulares al conducir?", ru: "Использование наушников и мобильных телефонов: разрешено ли использование наушников или мобильных телефонов во время вождения?" },
			i: "",
			a: [
				{
					option: { es: "Sí, pero sólo para los conductores de automotores.", ru: "Да, но только для водителей автомобилей." },
					correct: false,
				},
				{
					option: { es: "Sí, pero sólo para los conductores de ciclorodados.", ru: "Да, но только для водителей велосипедов." },
					correct: false,
				},
				{
					option: { es: "No, está prohibido para todos los conductores en general.", ru: "Нет, это запрещено вообще всем водителям." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, está prohibido para todos los conductores en general.</p>",
		},
		{
			q: { es: "Cuando vemos las luces rojas de un vehículo ¿qué significado tienen en cuanto al sentido de dirección de marcha del mismo?", ru: "Когда мы видим красные огни транспортного средства, какое значение они имеют с точки зрения направления движения транспортного средства?" },
			i: "",
			a: [
				{
					option: { es: "Que esta ubicado para circular en la misma dirección que nosotros.", ru: "Который расположен циркулировать в том же направлении, что и мы." },
					correct: true,
				},
				{ option: { es: "Que viene hacia nosotros.", ru: "Это приближается к нам." }, correct: false },
				{ option: { es: "Que esta descompuesto.", ru: "Это сломано." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que esta ubicado para circular en la misma dirección que nosotros.</p>",
		},
		{
			q: { es: "En zona urbana, cuando es obligatorio llevar encendidas las luces de un vehículo ¿cuáles debemos utilizar?", ru: "Какие фары следует использовать в городских районах, когда включение фар транспортного средства является обязательным?" },
			i: "",
			a: [
				{ option: { es: "Las luces de posición y las altas.", ru: "Поворотный и дальний свет." }, correct: false },
				{ option: { es: "Las del interior del vehículo.", ru: "Те, кто находится внутри автомобиля." }, correct: false },
				{ option: { es: "Las luces de posición y las bajas.", ru: "Положение и низкий свет." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Las luces de posición y las bajas.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/61.jpg" />',
			a: [
				{ option: { es: "Limitación de ancho.", ru: "Ограничение ширины." }, correct: true },
				{ option: { es: "Limitación de altura.", ru: "Ограничение по высоте." }, correct: false },
				{ option: { es: "Puente angosto.", ru: "Узкий мост." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Limitación de ancho.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/vfuertes.jpg" />',
			a: [
				{ option: { es: "Proximidad de bosques.", ru: "Близость к лесу." }, correct: false },
				{ option: { es: "Zonas de palmeras.", ru: "Пальмовые зоны." }, correct: false },
				{ option: { es: "Vientos fuertes laterales.", ru: "Сильный боковой ветер." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Vientos fuertes laterales.</p>",
		},
		{
			q: { es: "¿Cuál es la velocidad mínima permitida en avenidas?", ru: "Какая минимальная скорость разрешена на проспектах?" },
			i: "",
			a: [
				{ option: { es: "40 km/h.", ru: "40 км/ч." }, correct: false },
				{ option: { es: "20 km/h.", ru: "20 км/ч." }, correct: false },
				{ option: { es: "30 km/h.", ru: "30 км/ч." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> 30 km/h.</p>",
		},
		{
			q: { es: "En algunas vías de tránsito podemos encontrar marcas en el piso o bien carteles con signos similares a una V invertida ¿qué significados tienen esos signos o marcas?", ru: "На некоторых маршрутах движения можно встретить разметку на полу или знаки со знаками, похожими на перевернутую букву V. Какое значение имеют эти знаки или отметки?" },
			i: "",
			a: [
				{
					option: { es: "Que estamos en una zona donde frecuentemente hay niebla.", ru: "Мы находимся в районе, где часто бывает туман." },
					correct: true,
				},
				{
					option: { es: "Que estamos en una zona de velocidad controlada (radar).", ru: "Что мы находимся в зоне контролируемой скорости (радар)." },
					correct: false,
				},
				{ option: { es: "Que estamos en una zona que se inunda.", ru: "Мы находимся в районе, который затопляется." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que estamos en una zona donde frecuentemente hay niebla.</p>",
		},
		{
			q: { es: "Para realizar una maniobra de 'ingreso a.../egreso de...' un garage o estacionamiento, el conductor debe cruzar la acera; si al hacerlo se encuentra con un transeúnte (peatón), ¿qué conducta debe adoptar el conductor?", ru: "Чтобы выполнить маневр «вход в.../выход из...» в гараже или на парковке, водитель должен пересечь тротуар; Если при этом он встретит прохожего (пешехода), какое поведение должен принять водитель?" },
			i: "",
			a: [
				{
					option: { es: "Priorizar la marcha del peatón, indefectiblemente.", ru: "Обязательно отдавайте приоритет пешеходному движению." },
					correct: true,
				},
				{
					option: { es: "Realizar una guiñada para advertir su preferencia de avance.", ru: "Отклонение от курса, чтобы указать ваше предпочтение вперед." },
					correct: false,
				},
				{
					option: { es: "Completar la maniobra como sea posible, para evitar su mayor exposición por encontrarse maniobrando en la vía de circulación.", ru: "Завершите маневр как можно дольше, чтобы избежать большего воздействия из-за маневрирования на полосе движения." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Priorizar la marcha del peatón, indefectiblemente.</p>",
		},
		{
			q: { es: "Durante la circulación, el uso de telefonía celular está prohibida para el conductor porque en tanto factor de riesgo:", ru: "Во время вождения водителю запрещено пользоваться мобильными телефонами, поскольку это фактор риска:" },
			i: "",
			a: [
				{
					option: { es: "disminuye su capacidad atencional y limita el sentido de la audición, aumentando el tiempo de reacción.", ru: "Это уменьшает концентрацию внимания и ограничивает слух, увеличивая время реакции." },
					correct: false,
				},
				{
					option: { es: "Debido a que el conductor debe mantener ambas manos comprometidas en la acción de conducir, el equipo celular reduciría la capacidad para maniobrar.", ru: "Поскольку во время вождения водителю приходится держать обе руки задействованными, сотовое оборудование снижает его способность маневрировать." },
					correct: false,
				},
				{ option: { es: "Ambas respuestas (a y b) son correctas.", ru: "Оба ответа (а и б) верны." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ambas respuestas (a y b) son correctas.</p>",
		},
		{
			q: { es: "Se considera a la niebla un factor de riesgo porque:", ru: "Туман считается фактором риска, потому что:" },
			i: "",
			a: [
				{
					option: { es: "Reduce el alcance de la visibilidad, produce condiciones resbaladizas en la calzada e induce a calcular mal las distancias.", ru: "Это ухудшает видимость, делает дорогу скользкой и неправильно оценивает расстояние." },
					correct: true,
				},
				{
					option: { es: "Aumenta la percepción de objetos pero se modifica la percepción de la distancia.", ru: "Восприятие объектов усиливается, но изменяется восприятие расстояния." },
					correct: false,
				},
				{
					option: { es: "Ambas respuestas, la a y la b, son correctas.", ru: "Оба ответа а и б верны." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Reduce el alcance de la visibilidad, produce condiciones resbaladizas en la calzada e induce a calcular mal las distancias.</p>",
		},
		{
			q: { es: "Según la Ley Nro 2148, en lo que respecta a las prioridades de paso, en encrucijadas sin semáforos ¿cuál es el orden jerárquico (de importancia) de las distintas arterias?", ru: "Согласно Закону № 2148, в отношении очередности проезда на перекрестках без светофора каков иерархический порядок (важность) различных артерий?" },
			i: "",
			a: [
				{ option: { es: "pasaje, calle, avenida.", ru: "проезд, улица, проспект." }, correct: false },
				{ option: { es: "calle, avenida, pasaje.", ru: "улица, проспект, проезд." }, correct: false },
				{ option: { es: "avenida, calle, pasaje.", ru: "проспект, улица, проезд." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> avenida, calle, pasaje.</p>",
		},
		{
			q: { es: "¿Quién tiene prioridad de paso en una rotonda?", ru: "Кто имеет право проезда на круговом перекрестке?" },
			i: "",
			a: [
				{
					option: { es: "El vehículo que circula por la rotonda sobre el que intenta ingresar; y el vehículo que egresa sobre el que intenta ingresar o continúa circulando.", ru: "Транспортное средство, проезжающее по кольцевой развязке, на которую вы пытаетесь въехать; и транспортное средство, которое выезжает над тем, которое пытается въехать или продолжает циркулировать." },
					correct: true,
				},
				{
					option: { es: "El vehículo que quiere ingresar a la rotonda por sobre el que quiere egresar de la misma.", ru: "Транспортное средство, которое хочет въехать на круговую развязку, опережает транспортное средство, которое хочет с него выехать." },
					correct: false,
				},
				{
					option: { es: "El vehículo que quiere ingresar a la rotonda sobre el que está circulando en la misma.", ru: "Транспортное средство, которое хочет въехать на кольцевую развязку поверх того, что движется по ней." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El vehículo que circula por la rotonda sobre el que intenta ingresar; y el vehículo que egresa sobre el que intenta ingresar o continúa circulando.</p>",
		},
		{
			q: { es: "¿Cuándo se considera que un vehículo está detenido?", ru: "Когда транспортное средство считается остановленным?" },
			i: "",
			a: [
				{
					option: { es: "Se considera detención a la permanencia en un sector de la vía pública de un vehículo por circunstancias de la circulación o por causas de fuerza mayor.", ru: "Задержанием считается пребывание транспортного средства на участке дороги общего пользования вследствие дорожно-транспортных обстоятельств или обстоятельств непреодолимой силы." },
					correct: false,
				},
				{
					option: { es: "Se considera detención a la permanencia de un vehículo junto a la acera por un tiempo estrictamente necesario para casos de control de tránsito realizado por autoridad competente, ascenso o descenso de pasajeros o para carga y descarga.", ru: "Задержанием считается пребывание транспортного средства рядом с тротуаром на время, строго необходимое для случаев регулирования дорожного движения, осуществляемого компетентным органом, погрузки или высадки пассажиров или для погрузки и выгрузки." },
					correct: true,
				},
				{ option: { es: "Lo indicado en a y b.", ru: "Что указано в пунктах а и б." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Se considera detención a la permanencia de un vehículo junto a la acera por un tiempo estrictamente necesario para casos de control de tránsito realizado por autoridad competente, ascenso o descenso de pasajeros o para carga y descarga.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/95.jpg" />',
			a: [
				{ option: { es: "No girar en U (no retomar).", ru: "Не делайте разворот (не возобновляйте движение)." }, correct: false },
				{ option: { es: "No avanzar.", ru: "Не продвигайтесь вперед." }, correct: true },
				{ option: { es: "Puesto de control.", ru: "КПП." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No avanzar.</p>",
		},
		{
			q: { es: "Una línea de trazo discontinuo demarcada sobre la calzada en forma paralela a su eje (a lo largo) ¿qué nos indica?", ru: "О чем нам говорит пунктирная линия, разграниченная на дороге параллельно ее оси (вдоль)?" },
			i: "",
			a: [
				{
					option: { es: "Indica que la misma no puede ser traspasada, debiendo conservar su lugar el vehículo que circula contiguo a ella.", ru: "Он указывает на то, что его нельзя пересекать, а транспортное средство, курсирующее рядом с ним, должно сохранять свое место." },
					correct: false,
				},
				{
					option: { es: "Indica que puede ser traspasada para adelantar a otro vehículo.", ru: "Указывает на возможность обгона другого транспортного средства." },
					correct: true,
				},
				{
					option: { es: "Que el asfalto se encuentra en mal estado de conservación.", ru: "Что асфальт в плохом состоянии." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Indica que puede ser traspasada para adelantar a otro vehículo.</p>",
		},
		{
			q: { es: "Cuando un conductor realiza la maniobra de circulación en reversa (marcha atrás), ¿cuál es la distancia establecida que puede recorrer en la realización dicha maniobra?", ru: "При выполнении водителем маневра обратного движения (задним ходом) какое установленное расстояние можно преодолеть при выполнении указанного маневра?" },
			i: "",
			a: [
				{ option: { es: "Mínimamente 20 metros.", ru: "Минимум 20 метров." }, correct: false },
				{ option: { es: "No más de 20 metros.", ru: "Не более 20 метров." }, correct: false },
				{ option: { es: "El recorrido mínimo e indispensable.", ru: "Минимальный и необходимый маршрут." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El recorrido mínimo e indispensable.</p>",
		},
		{
			q: { es: "¿Está permitido el estacionamiento de vehículos en las ciclovías?", ru: "Разрешена ли парковка автомобилей на велосипедных дорожках?" },
			i: "",
			a: [
				{
					option: { es: "Sí, únicamente si se trata del frente de mi domicilio.", ru: "Да, только если он находится напротив моего дома." },
					correct: false,
				},
				{
					option: { es: "No, está prohibido en carácter general estacionar sobre las sendas para ciclorodados.", ru: "Нет, парковаться на велосипедных дорожках вообще запрещено." },
					correct: true,
				},
				{ option: { es: "Sí, sólo con autorización especial.", ru: "Да, только по специальному разрешению." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, está prohibido en carácter general estacionar sobre las sendas para ciclorodados.</p>",
		},
		{
			q: { es: "Cuando un vehículo circula por una arteria ubicada al costado de una vía férrea ¿es obligatorio ceder el paso a otro que sale del paso a nivel?", ru: "При движении транспортного средства по артерии, расположенной рядом с железнодорожным путем, обязательно ли уступать дорогу другому транспортному средству, выходящему с железнодорожного переезда?" },
			i: "",
			a: [
				{ option: { es: "Sí, si viene desde la derecha.", ru: "Да, если оно исходит справа." }, correct: false },
				{ option: { es: "No, si viene desde la izquierda.", ru: "Нет, если оно исходит слева." }, correct: false },
				{
					option: { es: "Debe cedérsele el paso, venga de la izquierda o de la derecha.", ru: "Вы должны уступить ему дорогу, независимо от того, идет ли он слева или справа." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Debe cedérsele el paso, venga de la izquierda o de la derecha.</p>",
		},
		{
			q: { es: "Si Ud. sale de un estacionamiento paralelo al cordón, previamente debe:", ru: "Если вы выезжаете с парковки параллельно бордюру, необходимо в первую очередь:" },
			i: "",
			a: [
				{
					option: { es: "Tocar bocina e incorporarse al tránsito pasante.", ru: "Посигнальте и вливайтесь в проезжающий транспорт." },
					correct: false,
				},
				{
					option: { es: "Salir con precaución cuando no haya tránsito pasante y colocar la luz de giro.", ru: "Осторожно выйдите из дома при отсутствии попутного транспорта и включите указатель поворота." },
					correct: true,
				},
				{
					option: { es: "Salir lo más rápido posible porque tiene prioridad.", ru: "Уходите как можно быстрее, потому что это имеет приоритет." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Salir con precaución cuando no haya tránsito pasante y colocar la luz de giro.</p>",
		},
		{
			q: { es: "En materia de señalamiento horizontal o demarcación horizontal ¿qué se entiende por 'isleta'?", ru: "Что подразумевается под «островком» с точки зрения горизонтальной маркировки или горизонтальной демаркации?" },
			i: "",
			a: [
				{
					option: { es: "Son las marcas canalizadoras y orientadoras de tránsito. No se puede traspasar o circular sobre ellas.", ru: "Это бренды, направляющие и направляющие трафик. Вы не можете пройти сквозь них или циркулировать над ними." },
					correct: true,
				},
				{
					option: { es: "Son marcas en la calzada que indican lugares donde está permitido detenerse.", ru: "Это разметка на дороге, обозначающая места, где разрешена остановка." },
					correct: false,
				},
				{
					option: { es: "Son marcas en la calzada que indican lugares donde está permitido estacionarse y/o detenerse.", ru: "Это знаки на дороге, обозначающие места, где разрешена парковка и/или остановка." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Son las marcas canalizadoras y orientadoras de tránsito. No se puede traspasar o circular sobre ellas.</p>",
		},
		{
			q: { es: "¿Cuál es la forma correcta de adelantarse a otro vehículo?", ru: "Как правильно обгонять другое транспортное средство?" },
			i: "",
			a: [
				{ option: { es: "Por la derecha.", ru: "Справа." }, correct: false },
				{ option: { es: "Por la banquina.", ru: "На плече." }, correct: false },
				{
					option: { es: "Por la izquierda, haciendo las señales respectivas.", ru: "Слева делаем соответствующие знаки." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Por la izquierda, haciendo las señales respectivas.</p>",
		},
		{
			q: { es: "La niebla, como factor de riesgo produce modificaciones en:", ru: "Туман, как фактор риска, вызывает изменения в:" },
			i: "",
			a: [
				{
					option: { es: "el campo visual del conductor y su percepción del entorno, la capacidad lumínica del vehículo como la adherencia de sus cubiertas y la respuesta del pavimento.", ru: "поле зрения водителя и его восприятие окружающей среды, светосила транспортного средства, например, сцепление его шин и реакция дорожного покрытия." },
					correct: true,
				},
				{
					option: { es: "El campo visual del conductor y el estado del pavimento.", ru: "Поле зрения водителя и состояние дорожного покрытия." },
					correct: false,
				},
				{
					option: { es: "Sólo afecta la capacidad lumínica del vehículo y la respuesta de sus cubiertas en el avance.", ru: "Он влияет только на светосилу автомобиля и реакцию его шин при движении вперед." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> el campo visual del conductor y su percepción del entorno, la capacidad lumínica del vehículo como la adherencia de sus cubiertas y la respuesta del pavimento.</p>",
		},
		{
			q: { es: "¿Cómo debe indicar a un vehículo que pretende sobrepasar al suyo que no debe hacerlo?", ru: "Как следует указать транспортному средству, намеревающемуся обогнать ваше, что ему не следует этого делать?" },
			i: "",
			a: [
				{ option: { es: "Encendiendo las luces llamadas balizas.", ru: "Включение света, называемого маяками." }, correct: false },
				{
					option: { es: "Accionando la luz indicadora de giro a la izquierda.", ru: "Включение указателя левого поворота." },
					correct: true,
				},
				{
					option: { es: "Accionando la luz indicadora de giro a la derecha.", ru: "Включение указателя правого поворота." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Accionando la luz indicadora de giro a la izquierda.</p>",
		},
		{
			q: { es: "En esta intersección ¿qué vehículo pasa en primer lugar?", ru: "Какой автомобиль проедет на этом перекрестке первым?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/cruze.jpg" />',
			a: [
				{ option: { es: "El automóvil rojo.", ru: "Красная машина." }, correct: true },
				{ option: { es: "El ciclomotor.", ru: "Мопед." }, correct: false },
				{ option: { es: "La furgoneta amarilla.", ru: "Желтый фургон." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El automóvil rojo.</p>",
		},
		{
			q: { es: "Con carácter general ¿qué vehículo tiene prioridad de paso en una pendiente?", ru: "Вообще, какое транспортное средство имеет приоритет проезда на уклоне?" },
			i: "",
			a: [
				{
					option: { es: "Los vehículos que ascienden por sobre los que descienden.", ru: "Транспортные средства, которые поднимаются над теми, которые спускаются." },
					correct: true,
				},
				{
					option: { es: "Los vehículos que descienden por sobre los que ascienden.", ru: "Транспортные средства, которые опускаются, над теми, которые поднимаются." },
					correct: false,
				},
				{
					option: { es: "Depende lo que indique la señal correspondiente.", ru: "Это зависит от того, что обозначает соответствующий знак." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Los vehículos que ascienden por sobre los que descienden.</p>",
		},
		{
			q: { es: "La Ley Nro 2148 establece como norma general que en las avenidas con sentido único de circulación está prohibido estacionar vehículos:", ru: "Закон № 2148 устанавливает по общему правилу, что парковка транспортных средств запрещена на проспектах с односторонним движением:" },
			i: "",
			a: [
				{
					option: { es: "Junto a la acera izquierda los días hábiles durante las 24 horas.", ru: "Рядом левый тротуар в будние дни, круглосуточно." },
					correct: false,
				},
				{
					option: { es: "Junto a la acera izquierda los días hábiles entre las 7 y las 21 horas.", ru: "Рядом с левым тротуаром в будние дни с 7.00 до 21.00." },
					correct: true,
				},
				{
					option: { es: "Junto a la acera derecha los días hábiles de 7 a 21 horas.", ru: "Рядом с правым тротуаром в будние дни с 7.00 до 21.00." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Junto a la acera izquierda los días hábiles entre las 7 y las 21 horas.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/91.jpg" />',
			a: [
				{ option: { es: "Zona montañosa.", ru: "гористая местность." }, correct: false },
				{ option: { es: "Perfil irregular.", ru: "Нестандартный профиль." }, correct: true },
				{ option: { es: "Cruce ferroviario.", ru: "Железнодорожный переезд." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Perfil irregular.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/51.jpg" />',
			a: [
				{ option: { es: "Inicio de doble circulación.", ru: "Начало двойной циркуляции." }, correct: true },
				{ option: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, correct: false },
				{ option: { es: "Camino sinuoso.", ru: "Извилистая дорога." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Inicio de doble circulación.</p>",
		},
		{
			q: { es: "¿Qué es un carril de aceleración?", ru: "Что такое полоса ускорения?" },
			i: "",
			a: [
				{ option: { es: "Es el carril derecho de una autopista.", ru: "Это правая полоса шоссе." }, correct: false },
				{
					option: { es: "Es el carril de incorporación a una autopista.", ru: "Это переулок, выходящий на шоссе." },
					correct: true,
				},
				{ option: { es: "Es el carril izquierdo de una autopista.", ru: "Это левая полоса шоссе." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Es el carril de incorporación a una autopista.</p>",
		},
		{
			q: { es: "Cuando Ud. se acerca a un paso a nivel la barrera comienza a bajar para atravesarse en la calzada ¿debe Ud. cruzar el paso a nivel?", ru: "Когда вы приближаетесь к железнодорожному переезду, шлагбаум начинает опускаться, чтобы пересечь дорогу, следует ли вам пересекать железнодорожный переезд?" },
			i: "",
			a: [
				{
					option: { es: "Sí, siempre que observe que no se aproxima ningún vehículo que circule sobre raíles.", ru: "Да, при условии, что вы заметили, что ни одно транспортное средство, движущееся по рельсам, не приближается." },
					correct: false,
				},
				{ option: { es: "No, en ningún caso.", ru: "Нет, ни в коем случае." }, correct: true },
				{ option: { es: "Tener que pagar peaje para circular.", ru: "Приходится платить за проезд." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, en ningún caso.</p>",
		},
		{
			q: { es: "Si el conductor de un vehículo circula con las balizas encendidas, toca repetidamente la bocina y el acompañante saca el brazo agitando un pañuelo. ¿Qué están indicando?", ru: "Если водитель транспортного средства едет с включенными маячками, он неоднократно сигналит, а пассажир вытягивает руку и машет носовым платком. Что они обозначают?" },
			i: "",
			a: [
				{ option: { es: "Que el vehículo tiene un desperfecto.", ru: "Что автомобиль имеет дефект." }, correct: false },
				{
					option: { es: "Que transportan a una persona grave a un hospital.", ru: "Тяжелого человека везут в больницу." },
					correct: true,
				},
				{
					option: { es: "Al exceso de velocidad y a la violación de luz roja.", ru: "Нарушение скорости и проезда на красный свет." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que transportan a una persona grave a un hospital.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/90.jpg" />',
			a: [
				{ option: { es: "Curva cerrada", ru: "замкнутая кривая" }, correct: false },
				{ option: { es: "Giro obligatorio (izquierda).", ru: "Обязательный поворот (налево)." }, correct: true },
				{ option: { es: "Curva.", ru: "Изгиб." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Giro obligatorio (izquierda).</p>",
		},
		{
			q: { es: "Usted circula con su vehículo por una calle con ciclovía en la cual transita un ciclista. Llegando ambos a la intersección sin semáforo, usted decide girar a la izquierda. ¿Quién tienen prioridad de paso?", ru: "Вы едете на автомобиле по улице с велосипедной полосой, по которой едет велосипедист. Когда вы оба доезжаете до перекрестка без светофора, вы решаете повернуть налево. Кто имеет приоритет прохода?" },
			i: "",
			a: [
				{ option: { es: "Usted.", ru: "Ты." }, correct: false },
				{ option: { es: "El que circule más rápido.", ru: "Тот, который циркулирует быстрее всего." }, correct: false },
				{ option: { es: "El ciclista.", ru: "Велосипедист." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El ciclista.</p>",
		},
		{
			q: { es: "Según la Ley Nro 24.449, ¿qué indica un cordón pintado de color rojo?", ru: "Согласно Закону № 24449, что означает шнур, окрашенный в красный цвет?" },
			i: "",
			a: [
				{
					option: { es: "Que está prohibido estacionar, pudiendo efectuarse la detención para ascenso y descenso de pasajeros.", ru: "Парковка запрещена, и при посадке и высадке пассажиров могут быть задержаны." },
					correct: false,
				},
				{
					option: { es: "Que ese un espacio reservado al estacionamiento exclusivo de vehículos destinados a servicio de emergencia.", ru: "Это место, отведенное для исключительной парковки автомобилей, предназначенных для экстренных служб." },
					correct: false,
				},
				{
					option: { es: "Que está prohibido estacionar o detenerse al costado de la acera.", ru: "Парковка или остановка на обочине тротуара запрещены." },
					correct: true,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que está prohibido estacionar o detenerse al costado de la acera.</p>",
		},
		{
			q: { es: "Ante un eventual control de tránsito en vía pública, de constatar la Autoridad de Control algún tipo de falta por parte del conductor, el pago de la multa (sanción) podrá efectuarse:", ru: "При возможном регулировании дорожного движения на дорогах общего пользования, если Контролирующий орган установит какую-либо вину водителя, уплата штрафа (санкции) может быть произведена:" },
			i: "",
			a: [
				{
					option: { es: "En ese mismo momento y ante la autoridad de control si ésta lo requiere.", ru: "В тот же момент и перед контролирующим органом, если он этого потребует." },
					correct: false,
				},
				{
					option: { es: "Ante el Tribunal de Faltas que lo determina como sanción a aplicar.", ru: "Перед судом по делам о проступках, который определяет это как санкцию." },
					correct: true,
				},
				{ option: { es: "Ambas respuestas (a y b) son correctas.", ru: "Оба ответа (а и б) верны." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Ante el Tribunal de Faltas que lo determina como sanción a aplicar.</p>",
		},
		{
			q: { es: "Con carácter general, en los cruces sin semáforo, ¿Quién tiene la prioridad de paso?", ru: "Вообще на перекрестках без светофора кто имеет преимущество?" },
			i: "",
			a: [
				{ option: { es: "El automotor.", ru: "Автомобиль." }, correct: false },
				{ option: { es: "El peatón.", ru: "Пешеход" }, correct: true },
				{ option: { es: "El transporte público.", ru: "Общественный транспорт." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> El peatón.</p>",
		},
		{
			q: { es: "La negativa a realizar una prueba de alcoholemia ¿constituye una falta?", ru: "Является ли отказ от прохождения алкотестера правонарушением?" },
			i: "",
			a: [
				{
					option: { es: "Sólo si se ha incurrido en una infracción o participado en un accidente.", ru: "Только если вы совершили нарушение или участвовали в несчастном случае." },
					correct: false,
				},
				{ option: { es: "No.", ru: "Нет." }, correct: false },
				{ option: { es: "Siempre.", ru: "Всегда." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Siempre.</p>",
		},
		{
			q: { es: "En cuánto al grado de tono o color que pueden tener los cristales de un automóvil, qué establece la Ley Nro 2148, con respecto a su control en vía pública?", ru: "Что касается степени тона или цвета, который могут иметь стекла автомобиля, что устанавливает Закон № 2148 в отношении контроля за ним на дорогах общего пользования?" },
			i: "",
			a: [
				{
					option: { es: "Para medir el grado de tonalidad debe efectuarse una prueba colorimétrica mediante un dispositivo portátil reglamentado debidamente", ru: "Для измерения степени оттенка необходимо провести колориметрический тест с использованием правильно отрегулированного портативного устройства." },
					correct: false,
				},
				{
					option: { es: "Se deben distinguir los ocupantes del vehículo a corta distancia.", ru: "Пассажиров автомобиля необходимо различать с близкого расстояния." },
					correct: true,
				},
				{
					option: { es: "A 15 (quince) metros de distancia (medida de referencia) se debiera poder divisar las facciones del conductor.", ru: "На расстоянии 15 (пятнадцати) метров (эталонные измерения) вы сможете увидеть черты лица водителя." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Se deben distinguir los ocupantes del vehículo a corta distancia.</p>",
		},
		{
			q: { es: "¿Qué indica la siguiente señal?", ru: "Что означает следующий знак?" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/bici.jpg" />',
			a: [
				{
					option: { es: "Sistema de Transporte Público en Bicicleta.", ru: "Система общественного велосипедного транспорта." },
					correct: false,
				},
				{ option: { es: "Permitido estacionar bicicletas.", ru: "Разрешена парковка для велосипедов." }, correct: false },
				{ option: { es: "Circulación exclusiva para bicicletas.", ru: "Эксклюзивный тираж для велосипедов." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Circulación exclusiva para bicicletas.</p>",
		},
		{
			q: { es: "Según la Ley Nro 2148, los vehículos afectados al control del tránsito ¿pueden detenerse en cualquier parte de la vía pública?", ru: "Могут ли, согласно Закону № 2148, транспортные средства, попавшие под регулирование дорожного движения, останавливаться где-либо на дорогах общего пользования?" },
			i: "",
			a: [
				{
					option: { es: "No, sólo pueden hacerlo en los lugares en donde esté permitido detenerse.", ru: "Нет, они могут это сделать только в тех местах, где разрешена остановка." },
					correct: false,
				},
				{
					option: { es: "Sí, cuando realicen tareas de control, siempre que no constituyan un obstáculo peligroso para otros vehículos.", ru: "Да, при выполнении задач управления, если они не представляют собой опасного препятствия для других транспортных средств." },
					correct: true,
				},
				{
					option: { es: "Sí, porque al ser un servicio de emergencia las restricciones en cuanto a la detención en la vía pública no los abarcan.", ru: "Да, потому что, будучи экстренной службой, ограничения по задержанию на дорогах общего пользования на них не распространяются." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sí, cuando realicen tareas de control, siempre que no constituyan un obstáculo peligroso para otros vehículos.</p>",
		},
		{
			q: { es: "¿Qué debe hacer cuando el automóvil que está adelante suyo, está esperando para doblar a la izquierda?", ru: "Что делать, если впереди идущая машина ждет поворота налево?" },
			i: "",
			a: [
				{
					option: { es: "Realizar el sobrepaso por la derecha colocando luz de giro y observando por los espejos.", ru: "Обгоняйте справа, используя поворотник и глядя в зеркала." },
					correct: true,
				},
				{
					option: { es: "Realizar el sobrepaso con cuidado por la izquierda.", ru: "Осторожно осуществите обгон слева." },
					correct: false,
				},
				{ option: { es: "Tocar bocina para indicarle que siga.", ru: "Посигнальте, чтобы дать ему сигнал продолжать." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Realizar el sobrepaso por la derecha colocando luz de giro y observando por los espejos.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/52.jpg" />',
			a: [
				{ option: { es: "Altura limitada (máxima).", ru: "Ограниченная высота (максимум)." }, correct: true },
				{ option: { es: "Ancho limitado.", ru: "Ограниченная ширина." }, correct: false },
				{ option: { es: "Puente angosto.", ru: "Узкий мост." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Altura limitada (máxima).</p>",
		},
		{
			q: { es: "¿Cuándo está permitido estacionar en ángulo con el cordón de la acera derecha y/o izquierda?", ru: "Когда разрешается парковаться под углом к ​​правому и/или левому бордюру?" },
			i: "",
			a: [
				{ option: { es: "Sólo cuando la calle es ancha.", ru: "Только когда улица широкая." }, correct: false },
				{ option: { es: "Sólo cuando el señalamiento lo indica.", ru: "Только когда знак указывает на это." }, correct: true },
				{ option: { es: "Sólo cuando es de un lado solamente.", ru: "Только когда оно только с одной стороны." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Sólo cuando el señalamiento lo indica.</p>",
		},
		{
			q: { es: "Todo vehículo debe estar cubierto por un seguro ¿qué daños debe cubrir el mismo?", ru: "Каждое транспортное средство должно быть застраховано. Какой ущерб она должна покрывать?" },
			i: "",
			a: [
				{
					option: { es: "Debe cubrir eventuales daños causados a terceros transportados o no.", ru: "Он должен покрывать любой ущерб, причиненный транспортируемым или нет третьим лицам." },
					correct: true,
				},
				{
					option: { es: "Debe cubrir eventuales daños causados a terceros transportados únicamente.", ru: "Он должен покрывать только любой ущерб, причиненный транспортируемым третьим лицам." },
					correct: false,
				},
				{
					option: { es: "Debe cubrir los daños causados a los vehículos únicamente.", ru: "Он должен охватывать только ущерб, причиненный транспортным средствам." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Debe cubrir eventuales daños causados a terceros transportados o no.</p>",
		},
		{
			q: { es: "¿Qué distintivo deben llevar colocado, en la parte interior del parabrisas y luneta del vehículo, los conductores principiantes?", ru: "Какой значок начинающим водителям следует разместить на внутренней стороне лобового и заднего стекла автомобиля?" },
			i: "",
			a: [
				{
					option: { es: "Están obligados a llevar, durante un período de seis (6) meses, un distintivo con la letra P en color blanco sobre fondo verde.", ru: "Они обязаны носить в течение шести (6) месяцев значок с буквой P белого цвета на зеленом фоне." },
					correct: true,
				},
				{
					option: { es: "Están obligados a llevar, durante un período de tres (3) meses, un distintivo con la letra P en color blanco sobre fondo verde.", ru: "Они обязаны в течение трех (3) месяцев носить значок с буквой Р белого цвета на зеленом фоне." },
					correct: false,
				},
				{
					option: { es: "Están obligados a llevar, durante un período de doce (12) meses, un distintivo con la letra P en color blanco sobre fondo verde.", ru: "Они обязаны носить в течение двенадцати (12) месяцев значок с буквой Р белого цвета на зеленом фоне." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Están obligados a llevar, durante un período de seis (6) meses, un distintivo con la letra P en color blanco sobre fondo verde.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/93.jpg" />',
			a: [
				{ option: { es: "Curva.", ru: "Изгиб." }, correct: true },
				{ option: { es: "Giro obligatorio.", ru: "Обязательный поворот." }, correct: false },
				{ option: { es: "Camino sinuoso.", ru: "Извилистая дорога." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Curva.</p>",
		},
		{
			q: { es: "Según el Manual del Conductor, en un incidente de tránsito ¿qué significa que el conductor es considerado responsable por impericia?", ru: "Что, согласно Руководству водителя, при дорожно-транспортном происшествии означает, что водитель несет ответственность за халатность?" },
			i: "",
			a: [
				{
					option: { es: "Que no ha respondido adecuadamente a una circunstancia del tránsito por falta de conocimiento o práctica en la conducción.", ru: "Кто не отреагировал должным образом на дорожную ситуацию из-за отсутствия знаний или опыта вождения." },
					correct: true,
				},
				{
					option: { es: "Que ha realizado un acto con su vehículo que las reglas de prudencia indican no hacer, o sea, que ha actuado peligrosamente.", ru: "Что вы совершили с вашим транспортным средством действие, которое правила благоразумия предписывают не совершать, то есть вы действовали опасно." },
					correct: false,
				},
				{
					option: { es: "Que ha tenido una conducta negligente al circular con un vehículo en mal estado.", ru: "Что он проявил халатность при управлении транспортным средством в плохом состоянии." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Que no ha respondido adecuadamente a una circunstancia del tránsito por falta de conocimiento o práctica en la conducción.</p>",
		},
		{
			q: { es: "¿Qué requisitos debe reunir una vía de circulación (a diferencia de una autopista) para ser considerada una semiautopista (autovia) ?", ru: "Каким требованиям должна соответствовать дорога (в отличие от шоссе), чтобы считаться полуавтомагистралью (шоссе)?" },
			i: "",
			a: [
				{ option: { es: "Tener cruces a nivel.", ru: "Иметь железнодорожные переезды." }, correct: true },
				{ option: { es: "Tener semáforos y peaje.", ru: "Есть светофоры и платные дороги." }, correct: false },
				{ option: { es: "Ser elevadas y con dos carriles por mano.", ru: "Быть возвышенным и иметь две полосы движения с каждой стороны." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Tener cruces a nivel.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/98.jpg" />',
			a: [
				{ option: { es: "Prohibición de adelantarse.", ru: "Запрет на обгон." }, correct: false },
				{ option: { es: "Circulación exclusiva (motos).", ru: "Эксклюзивное обращение (мотоциклы)." }, correct: false },
				{ option: { es: "Prohibición de circular (autos).", ru: "Запрет на движение (автомобилей)." }, correct: true },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Prohibición de circular (autos).</p>",
		},
		{
			q: { es: "Si al aproximarse a una bocacalle sin semáforo, Ud. advierte que un peatón pretende efectuar el cruce desde su izquierda hacia su derecha, ¿qué deberá hacer?", ru: "Если, подъезжая к переулку без светофора, вы заметили, что пешеход собирается перейти слева от вас направо, что вам делать?" },
			i: "",
			a: [
				{
					option: { es: "cederle el paso, pues el peatón tiene prioridad.", ru: "Уступите дорогу, поскольку приоритет имеет пешеход." },
					correct: true,
				},
				{
					option: { es: "avanzar a velocidad precautoria, pues sólo tiene prioridad aquel que viene por la derecha.", ru: "Двигайтесь с осторожной скоростью, поскольку приоритет имеют только те, кто движется справа." },
					correct: false,
				},
				{
					option: { es: "la prioridad de paso es del vehículo ya que su marcha es más difícil de controlar.", ru: "Приоритет проезда принадлежит транспортному средству, поскольку его движение сложнее контролировать." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> cederle el paso, pues el peatón tiene prioridad.</p>",
		},
		{
			q: { es: "En materia de responsabilidad Civil, ¿qué es lo que se considera como factor determinante para dar inicio a una demanda?", ru: "С точки зрения гражданской ответственности, что считается определяющим фактором для возбуждения иска?" },
			i: "",
			a: [
				{ option: { es: "la intención de la conducta dañosa;", ru: "цель вредного поведения;" }, correct: false },
				{
					option: { es: "la existencia de un daño real que afecte a algún particular, provocado como consecuencia del accidente.", ru: "наличие реального ущерба, причиненного физическому лицу, причиненного в результате несчастного случая." },
					correct: true,
				},
				{
					option: { es: "la edad de la persona que provoca el daño.", ru: "возраст лица, причинившего ущерб." },
					correct: false,
				},
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> la existencia de un daño real que afecte a algún particular, provocado como consecuencia del accidente.</p>",
		},
		{
			q: { es: "El alcohol produce en el conductor:", ru: "Алкоголь производит в драйвере:" },
			i: "",
			a: [
				{ option: { es: "Un aumento del campo visual.", ru: "Увеличение поля зрения." }, correct: false },
				{
					option: { es: "Un estado de euforia y de falsa seguridad en sí mismo.", ru: "Состояние эйфории и ложной самоуверенности." },
					correct: true,
				},
				{ option: { es: "Una reducción del tiempo de reacción.", ru: "Сокращение времени реакции." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> Un estado de euforia y de falsa seguridad en sí mismo.</p>",
		},
		{
			q: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
			i: '<img src="https://examendeconducir.com.ar/images/simulador/caba/categoriaB/94.jpg" />',
			a: [
				{ option: { es: "Carril de emergencia.", ru: "Аварийный переулок." }, correct: false },
				{ option: { es: "No estacionar.", ru: "Парковка запрещена." }, correct: true },
				{ option: { es: "Carril exclusivo.", ru: "Эксклюзивный переулок." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No estacionar.</p>",
		},
		{
			q: { es: "En el vehículo que Ud. conduce va a viajar como pasajero su hijo de ocho años ¿está permitido que lo haga en el asiento delantero del mismo?", ru: "В автомобиле, которым вы управляете, ваш восьмилетний сын будет путешествовать в качестве пассажира. Разрешено ли ему делать это на переднем сиденье автомобиля?" },
			i: "",
			a: [
				{ option: { es: "No, en ningún caso.", ru: "Нет, ни в коем случае." }, correct: true },
				{
					option: { es: "No, salvo que utilice asientos de seguridad o dispositivos debidamente homologados para este fin.", ru: "Нет, если вы не используете сиденья безопасности или устройства, должным образом одобренные для этой цели." },
					correct: false,
				},
				{ option: { es: "Sí, en todos los casos.", ru: "Да, во всех случаях." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No, en ningún caso.</p>",
		},
		{
			q: { es: "Al atravesar túneles o puentes en una ruta ¿está permitido adelantarse a otro vehículo?", ru: "Разрешается ли обгон другого транспортного средства при проезде через туннели или мосты на маршруте?" },
			i: "",
			a: [
				{ option: { es: "Sí.", ru: "Ага." }, correct: false },
				{ option: { es: "No.", ru: "Нет." }, correct: true },
				{ option: { es: "Según los días y horas.", ru: "В зависимости от дней и часов." }, correct: false },
			],
			correct: "<p><span>CORRECTO</span></p>",
			incorrect:
				"<p><span>INCORRECTO</span> <strong>Respuesta correcta:</strong> No.</p>",
		},
	],
};
