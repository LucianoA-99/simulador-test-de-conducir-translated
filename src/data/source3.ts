//https://tramitesonline.top/solo-tipo-B/
export const Source3 = {
	info: {
		name: "SIMULADOR ANT <br> Preguntas Tipo B",
		main: "<p>En este simulador vamos a repasar solo las preguntas Tipo B</p>",
		results: "<h5></h5><p></p>",
		level1: "1",
		level2: "2",
		level3: "3",
		level4: "4",
		level5: "5",
	},
	questions: [
		{
			q: { es: "¿Qué tipo de vehículos puede conducir una persona que posee licencia tipo B?", ru: "Какими транспортными средствами может управлять человек, имеющий права категории B?" },
			a: [
				{
					option: { es: "Automóviles y camionetas con acoplados de hasta 1,55 toneladas de carga útil o casas rodantes A", ru: "Легковые автомобили и фургоны с прицепами грузоподъемностью до 1,55 тонны или дома на колесах А" },
					correct: false,
				},
				{
					option: { es: "Automóviles y camionetas con acoplados de hasta 1,65 toneladas de carga útil o casas rodantes", ru: "Легковые автомобили и фургоны с прицепами грузоподъемностью до 1,65 тонны или дома на колесах" },
					correct: false,
				},
				{
					option: { es: "Automóviles y camionetas con acoplados de hasta 1,75 toneladas de carga útil o casas rodantes", ru: "Легковые автомобили и фургоны с прицепами грузоподъемностью до 1,75 тонны или дома на колесах" },
					correct: true,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Cuál es la manera más segura para llevar a un niño en el vehículo?", ru: "Как безопаснее всего перевозить ребенка в автомобиле?" },
			a: [
				{
					option: { es: "En cualquier asiento, siempre que lleve puesto el cinturón de seguridad para adultos", ru: "На любом сиденье, если вы пристегнуты ремнем безопасности для взрослых." },
					correct: false,
				},
				{
					option: { es: "En la falda de un adulto que va con su cinturón de seguridad", ru: "На коленях у взрослого, пристегнутого ремнем безопасности." },
					correct: false,
				},
				{
					option: { es: "En el asiento trasero, en una silla de seguridad", ru: "На заднем сиденье, на безопасном сиденье" },
					correct: true,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Para quién es obligatorio el uso del cinturón de seguridad?", ru: "Для кого использование ремня безопасности является обязательным?" },
			a: [
				{ option: { es: "Para todos los ocupantes del vehículo", ru: "Для всех пассажиров автомобиля" }, correct: true },
				{ option: { es: "Solamente para los pasajeros", ru: "Только для пассажиров" }, correct: false },
				{ option: { es: "Solamente para el conductor", ru: "Только для водителя" }, correct: false },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Cuál de las siguientes NO es una licencia de conducir de categoría profesional?", ru: "Что из перечисленного НЕ является водительским удостоверением профессиональной категории?" },
			a: [
				{ option: { es: "Tipo A1", ru: "Тип А1" }, correct: false },
				{ option: { es: "Tipo F", ru: "Тип Ф" }, correct: true },
				{ option: { es: "Tipo C", ru: "Тип С" }, correct: false },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "En carreteras, en curvas, ¿cuál es el límite máximo de velocidad en el que debe circular un vehículo considerado liviano?", ru: "На дорогах, на поворотах, какова максимальная скорость, с которой должно двигаться транспортное средство, считающееся легким?" },
			a: [
				{ option: { es: "60 Km/h", ru: "60 км/ч" }, correct: true },
				{ option: { es: "50 Km/h", ru: "50 км/ч" }, correct: false },
				{ option: { es: "70 Km/h", ru: "70 км/ч" }, correct: false },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Cuáles son los derechos de las personas con discapacidad?", ru: "Каковы права людей с ограниченными возможностями?" },
			a: [
				{
					option: { es: "Ser atendidos únicamente si presentan el carnet del CONADIS", ru: "Присутствуйте только при предъявлении карты CONADIS." },
					correct: false,
				},
				{
					option: { es: "Ser transportados en vehículos adecuados para sus necesidades específicas", ru: "Перевозиться на транспортных средствах, подходящих для ваших конкретных потребностей." },
					correct: true,
				},
				{
					option: { es: "Ser tratados con los mismos derechos de todas las personas", ru: "Обращаться с теми же правами, что и со всеми людьми" },
					correct: false,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Cuántas veces al año debe realizarse la Revisión Técnica Vehicular a un automotor particular?", ru: "Сколько раз в год следует проводить технический осмотр частного автомобиля?" },
			a: [
				{ option: { es: "Una vez", ru: "Один раз" }, correct: true },
				{ option: { es: "Dos veces (semestral)", ru: "Дважды (семестр)" }, correct: false },
				{ option: { es: "Ninguna de las anteriores", ru: "Ни один из вышеперечисленных" }, correct: false },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿A quién se otorga la licencia tipo F?", ru: "Кому выдаются права типа F?" },
			a: [
				{
					option: { es: "A las personas mayores de edad con discapacidad", ru: "Пожилым людям с ограниченными возможностями" },
					correct: true,
				},
				{
					option: { es: "A las personas mayores de edad que conducen vehículos comerciales", ru: "Совершеннолетним лицам, управляющим коммерческим транспортом" },
					correct: false,
				},
				{
					option: { es: "A las personas de 16 años que no cumplen la mayoría de edad", ru: "Лицам от 16 лет, не достигшим совершеннолетия" },
					correct: false,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Cuál de las siguientes opciones corresponden a un derecho de las personas con discapacidad?", ru: "Какой из следующих вариантов соответствует праву людей с ограниченными возможностями?" },
			a: [
				{
					option: { es: " Contar con infraestructura y señalización vial adecuadas a sus necesidades que garanticen su seguridad", ru: "Иметь инфраструктуру и дорожные знаки, соответствующие вашим потребностям и гарантирующие вашу безопасность." },
					correct: true,
				},
				{ option: { es: "Ninguna de las anteriores", ru: "Ни один из вышеперечисленных" }, correct: false },
				{
					option: { es: "Abstenerse de transitar por la vía pública cuando el vehículo no cuenta aún con los distintivos correspondientes", ru: "Воздержитесь от поездок по дорогам общего пользования, если на транспортном средстве еще нет соответствующей маркировки." },
					correct: false,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "En una vía perimetral, ¿cuál es el límite máximo de velocidad en el que debe circular un vehículo considerado liviano?", ru: "Какова максимальная скорость, с которой должно двигаться транспортное средство, считающееся легким, на дороге по периметру?" },
			a: [
				{ option: { es: "80 Km/h", ru: "80 км/ч" }, correct: false },
				{ option: { es: "95 Km/h", ru: "95 км/ч" }, correct: false },
				{ option: { es: "90 Km/h", ru: "90 км/ч" }, correct: true },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Cuándo una Licencia de conducir puede ser anulada?", ru: "Когда могут лишить водительских прав?" },
			a: [
				{ option: { es: "Cuando esté caducada.", ru: "Когда срок его действия истек." }, correct: false },
				{
					option: { es: "Cuando los exámenes correspondientes determinen la incapacidad física mental y psicológica de su titular.", ru: "Когда соответствующие экспертизы определяют физическую, умственную и психологическую недееспособность его обладателя." },
					correct: false,
				},
				{
					option: { es: "Cuando se detecte que éstas han sido otorgadas mediante un acto viciado por defectos de forma o falta de requisitos de fondo.", ru: "Когда обнаруживается, что они были предоставлены на основании акта, имеющего дефекты формы или отсутствия существенных требований." },
					correct: true,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Qué requisitos se debe cumplir para obtener por primera vez la licencia de categoría no profesional tipo B?", ru: "Каким требованиям необходимо соответствовать для получения лицензии непрофессиональной категории типа Б впервые?" },
			a: [
				{
					option: { es: "Aprobación de un curso de conducción de una escuela de conducción", ru: "Прохождение курса вождения в автошколе" },
					correct: false,
				},
				{
					option: { es: "Rendición y aprobación de pruebas psicosensométricas y teóricas", ru: "Сдача и одобрение психосенсометрических и теоретических тестов" },
					correct: false,
				},
				{ option: { es: "Todas las anteriores", ru: "Все вышеперечисленное" }, correct: true },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "En vías rectas, ¿A qué velocidad se considera que un vehículo liviano está circulando dentro del rango moderado?", ru: "На прямых дорогах какая скорость легкового автомобиля считается движущейся в пределах умеренного диапазона?" },
			a: [
				{ option: { es: "100 km/h hasta 135 Km/h", ru: "от 100 км/ч до 135 км/ч" }, correct: true },
				{ option: { es: "100 km/h hasta 130 km/h", ru: "от 100 км/ч до 130 км/ч" }, correct: false },
				{ option: { es: "100 Km/h hasta 125 Km/h", ru: "от 100 км/ч до 125 км/ч" }, correct: false },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Qué normas de seguridad deben cumplir los pasajeros menores de 12 años?", ru: "Какие правила безопасности должны соблюдать пассажиры до 12 лет?" },
			a: [
				{ option: { es: "Todas las anteriores", ru: "Все вышеперечисленное" }, correct: true },
				{
					option: { es: "Deben utilizar el asiento de seguridad o car seat adecuado", ru: "Они должны использовать подходящее детское кресло или автокресло." },
					correct: false,
				},
				{
					option: { es: " Deben ir sentados en el asiento posterior del vehículo", ru: "Они должны сидеть на заднем сиденье автомобиля." },
					correct: false,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "El conductor con licencia tipo B, ¿puede llevar pasajeros en el balde de una camioneta?", ru: "Может ли водитель с правами категории В перевозить пассажиров в ковше фургона?" },
			a: [
				{ option: { es: "No, nunca", ru: "Нет никогда" }, correct: true },
				{ option: { es: "Sí", ru: "Ага" }, correct: false },
				{ option: { es: "Sí, sólo si están dentro del área urbana", ru: "Да, только если они находятся в черте города." }, correct: false },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Por qué los niños no deben viajar en la parte delantera de un vehículo?", ru: "Почему детям нельзя ездить впереди автомобиля?" },
			a: [
				{ option: { es: "Para precautelar la seguridad de los niños", ru: "Чтобы обеспечить безопасность детей" }, correct: true },
				{ option: { es: "Porque el conductor puede ser sancionado", ru: "Потому что водителя могут оштрафовать" }, correct: false },
				{ option: { es: "Porque les molesta el ruido del motor", ru: "Потому что тебя беспокоит шум двигателя" }, correct: false },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "En una vía urbana, ¿A qué velocidad se considera que un vehículo liviano está circulando dentro del rango moderado?", ru: "Какая скорость легкового автомобиля на городской дороге считается умеренной?" },
			a: [
				{ option: { es: "40 Km/h hasta 50 Km/h", ru: "от 40 км/ч до 50 км/ч" }, correct: false },
				{ option: { es: "60 Km/h hasta 70 Km/h", ru: "от 60 км/ч до 70 км/ч" }, correct: false },
				{ option: { es: "50 Km/h hasta 60 Km/h", ru: "от 50 км/ч до 60 км/ч" }, correct: true },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Constituyen contravenciones de tránsito aquellas que sean detectadas y notificadas por medios electrónicos y tecnológicos?", ru: "Являются ли нарушения правил дорожного движения нарушениями правил дорожного движения, которые обнаруживаются и о которых сообщается с помощью электронных и технологических средств?" },
			a: [
				{
					option: { es: "Sí, solo si se muestra el rostro del presunto infractor", ru: "Да, только если показано лицо предполагаемого преступника." },
					correct: false,
				},
				{ option: { es: "No", ru: "Нет" }, correct: false },
				{ option: { es: "Sí, siempre", ru: "Да, всегда" }, correct: true },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Está permitido que los niños viajen en un vehículo, en cualquier asiento, sin ocupar el asiento de seguridad o car seat ?", ru: "Разрешено ли детям путешествовать в транспортном средстве на любом сиденье, не занимая детское сиденье или автокресло?" },
			a: [
				{ option: { es: "No, en ninguna circunstancia", ru: "Нет, ни при каких обстоятельствах" }, correct: true },
				{
					option: { es: "Sí, siempre que usted pueda ver sin problemas hacia atrás", ru: "Да, если вы можете видеть назад без проблем" },
					correct: false,
				},
				{
					option: { es: "No, a menos que los demás asientos estén ocupados", ru: "Нет, если другие места не заняты." },
					correct: false,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "En carreteras, en curvas, ¿A qué velocidad se considera que un vehículo liviano está circulando dentro del rango moderado?", ru: "На дорогах, на поворотах, с какой скоростью легковой автомобиль считается движущимся в пределах умеренного диапазона?" },
			a: [
				{ option: { es: "60 Km/h hasta 75 Km/h", ru: "от 60 км/ч до 75 км/ч" }, correct: true },
				{ option: { es: "60 Km/h hasta 70 Km/h", ru: "от 60 км/ч до 70 км/ч" }, correct: false },
				{ option: { es: "60 Km/h hasta 65 Km/h", ru: "от 60 км/ч до 65 км/ч" }, correct: false },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "En una vía perimetral, ¿A qué velocidad se considera que un vehículo liviano está circulando dentro del rango moderado?", ru: "На какой дороге легковой автомобиль считается движущимся по периметру дороги в пределах умеренного диапазона?" },
			a: [
				{ option: { es: "90 km/h hasta 100 Km/h", ru: "от 90 км/ч до 100 км/ч" }, correct: false },
				{ option: { es: "90 Km/h hasta 110 Km/h", ru: "от 90 км/ч до 110 км/ч" }, correct: false },
				{ option: { es: "90 Km/h hasta 120 Km/h", ru: "от 90 км/ч до 120 км/ч" }, correct: true },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "Según la normativa vigente ¿Cómo se define al conductor no profesional?", ru: "Как согласно действующим правилам определяется водитель-непрофессионал?" },
			a: [
				{
					option: { es: "Aquel que se encuentra legalmente autorizado para conducir vehículos a motor de hasta 3500 Kg de peso y 2.65 metros de ancho, sin percibir retribución económica alguna", ru: "Любой, кто по закону имеет право управлять транспортными средствами массой до 3500 кг и шириной 2,65 метра, без получения какой-либо финансовой компенсации." },
					correct: false,
				},
				{
					option: { es: "Aquel que se encuentra legalmente autorizado para conducir vehículos a motor de hasta 3000 Kg de peso y 2.55 metros de ancho, sin percibir retribución económica alguna", ru: "Любой, кто по закону имеет право управлять транспортными средствами массой до 3000 кг и шириной 2,55 метра, без получения какой-либо финансовой компенсации." },
					correct: false,
				},
				{
					option: { es: "Aquel que se encuentra legalmente autorizado para conducir vehículos a motor de hasta 3500 Kg de peso y 2.55 metros de ancho, sin percibir retribución económica alguna", ru: "Любой, кто по закону имеет право управлять транспортными средствами массой до 3500 кг и шириной 2,55 метра, без получения какой-либо финансовой компенсации." },
					correct: true,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "En una vía urbana, ¿cuál es el límite máximo de velocidad en el que debe circular un vehículo considerado liviano?", ru: "Какова максимальная скорость, с которой должно двигаться транспортное средство, считающееся легким, на городской дороге?" },
			a: [
				{ option: { es: "40 Km/h", ru: "40 км/ч" }, correct: false },
				{ option: { es: "60 Km/h", ru: "60 км/ч" }, correct: false },
				{ option: { es: "50 Km/h", ru: "50 км/ч" }, correct: true },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Qué tipo de sanción se aplica a la licencia de un conductor que es detenido por conducir un automotor durante el cometimiento de un delito?", ru: "Какой вид наказания применяется к удостоверению водителя, задержанного за управление автотранспортным средством во время совершения преступления?" },
			a: [
				{ option: { es: "Suspensión de la licencia por un año", ru: "Приостановление действия лицензии на один год" }, correct: false },
				{ option: { es: "Suspensión de la licencia por seis meses", ru: "Приостановление действия лицензии на шесть месяцев" }, correct: false },
				{
					option: { es: "Suspensión de la licencia por el tiempo que dure la condena", ru: "Приостановление действия лицензии на время отбывания наказания" },
					correct: true,
				},
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "En vías rectas, ¿cuál es el límite máximo de velocidad en el que debe circular un vehículo considerado liviano?", ru: "Какова максимальная скорость, с которой должно двигаться транспортное средство, считающееся легким, на прямых дорогах?" },
			a: [
				{ option: { es: "80 Km/h", ru: "80 км/ч" }, correct: false },
				{ option: { es: "90 Km/h", ru: "90 км/ч" }, correct: false },
				{ option: { es: "100 Km/h", ru: "100 км/ч" }, correct: true },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
		{
			q: { es: "¿Qué tiempo de vigencia tienen las licencias no profesional tipo B?", ru: "Каков срок действия непрофессиональных лицензий типа B?" },
			a: [
				{ option: { es: "4 años", ru: "4 года" }, correct: false },
				{ option: { es: "6 años", ru: "6 лет" }, correct: false },
				{ option: { es: "5 años", ru: "5 лет" }, correct: true },
			],
			correct: "<p><span>Correcto!</span></p>",
			incorrect: "<p><span>Incorrecto!</span></p>",
		},
	],
};
