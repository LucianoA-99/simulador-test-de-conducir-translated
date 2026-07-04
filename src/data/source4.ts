/*
//https://test-conducir.yurkap.com/test-de-conducir/respuestas-correctas

//----------------------------
// DATA EXTRACTOR
//----------------------------

var questions = [];

$(".article").each( (i,_art)=>{

    const art = $(_art);
    const text = art.find(".text-question").text().trim();
    const img = art.find("img.img-thumbnail")[0]?.src;
    const options = [];
    const type = art.find("label").first().text().trim();

    if( type=="Preguntas Categoría B" || type=="Preguntas del examen teórico para todas las categorías" )
    {
        art.children(".form-group").each( (j, _option)=>{
            if( j<2 ) return;

            const option = $(_option)
            options.push({
                text        : option.text().trim(),
                correct     : option.find("img").toArray().findIndex( elem=>elem.src.indexOf("true.png")>0 )>-1
            })
        });

        questions.push({
            text, img, options 
        }) 
    } 

} );

console.log( JSON.stringify(questions) );
*/

export const Source4 = [
	{
		text: { es: "Según la Organización Mundial de la Salud, la siguiente problemática es categorizada como “pandemia” ya que constituye la décima causa de muerte en todo el mundo.", ru: "По данным Всемирной организации здравоохранения, следующая проблема классифицируется как «пандемия», поскольку она является десятой причиной смертности во всем мире." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_1_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero", ru: "А) Правда" }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Según las últimas estadísticas del Observatorio Vial de la Ciudad de Bs. As., ¿cuál es el rango etario con mayor número de víctimas lesionadas y fatales en siniestros viales?", ru: "Согласно последним статистическим данным Дорожной обсерватории города Буэнос-Айреса, в каком возрасте наблюдается наибольшее количество раненых и смертельных жертв в дорожно-транспортных происшествиях?" },
		options: [
			{ text: { es: "A) Niños menores de 15 años.", ru: "А) Дети до 15 лет." }, correct: false },
			{ text: { es: "B) Jóvenes y adultos de 15 a 34 años.", ru: "Б) Молодежь и взрослые от 15 до 34 лет." }, correct: true },
			{ text: { es: "C)  Adultos mayores de 35 años.", ru: "В) Взрослые старше 35 лет." }, correct: false },
		],
	},
	{
		text: { es: "Según las últimas estadísticas del Observatorio Vial de la Ciudad de Bs. As., la tasa más alta de víctimas fatales como consecuencia de incidentes de tránsito (luego de los peatones) son los usuarios de:", ru: "Согласно последним статистическим данным Дорожной обсерватории города Буэнос-Айреса, самый высокий уровень смертности в результате дорожно-транспортных происшествий (после пешеходов) приходится на пользователей:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_3_pregunta.jpg",
		options: [
			{ text: { es: "A)  Opción A.", ru: "А) Вариант А." }, correct: false },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: true },
			{ text: { es: "C) Opción C.", ru: "В) Вариант С." }, correct: false },
		],
	},
	{
		text: { es: "La Organización Mundial de la Salud manifiesta que el riesgo en la vía pública surge como resultado de diversos factores, ¿cuáles son?", ru: "Всемирная организация здравоохранения утверждает, что риск на дорогах общего пользования возникает в результате различных факторов. Каковы они?" },
		options: [
			{ text: { es: "A)  Vehicular y Ambiental.", ru: "А) Транспортные и экологические." }, correct: false },
			{ text: { es: "B) Humano y Vehicular.", ru: "Б) Человек и транспорт." }, correct: false },
			{ text: { es: "C) Humano, Vehicular y Ambiental.", ru: "C) Человек, транспорт и окружающая среда." }, correct: true },
		],
	},
	{
		text: { es: "¿A qué factor se deben la mayoría de los siniestros viales?", ru: "С каким фактором связано большинство дорожно-транспортных происшествий?" },
		options: [
			{ text: { es: "A)  Al humano.", ru: "А) Для человека." }, correct: true },
			{ text: { es: "B) Al vehicular.", ru: "Б) К транспортному средству." }, correct: false },
			{ text: { es: "C) Al ambiental.", ru: "В) К окружающей среде." }, correct: false },
		],
	},
	{
		text: { es: "A fin de aumentar la propia seguridad y la de los demás, ¿a qué se debería poner atención durante la circulación?", ru: "На что следует обратить внимание во время вождения, чтобы повысить свою безопасность и безопасность окружающих?" },
		options: [
			{
				text: { es: "A) Al estado del pavimento y al clima, en especial.", ru: "А) К состоянию дорожного покрытия и климата особенно." },
				correct: false,
			},
			{
				text: { es: "B) A las condiciones en que se encuentran: el automóvil, la infraestructura vial, las condiciones climáticas y el conductor.", ru: "Б) К условиям, в которых они находятся: автомобиль, дорожная инфраструктура, погодные условия и водитель." },
				correct: true,
			},
			{ text: { es: "C) Ninguna de las anteriores.", ru: "В) Ничего из вышеперечисленного." }, correct: false },
		],
	},
	{
		text: { es: "El factor ambiental es el principal factor de riesgo ya que las colisiones, en su mayoría, se deben a las condiciones meteorológicas o del camino.", ru: "Фактор окружающей среды является основным фактором риска, поскольку столкновения в основном происходят из-за погодных или дорожных условий." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "Por lo general, las fallas mecánicas se deben a conductas negligentes por parte de los propietarios de los vehículos, que no se ocupan de la verificación del estado de su automóvil", ru: "Как правило, механические неисправности происходят из-за халатного поведения владельцев транспортных средств, которые не заботятся о проверке состояния своего автомобиля." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿A qué se denomina incidente de tránsito o incidente vial?", ru: "Что называют дорожно-транспортным происшествием или дорожным происшествием?" },
		options: [
			{
				text: { es: "A) Hecho que puede ser evitado, en el cual se produce daño a persona o cosa, en ocasión de circulación en la vía pública.", ru: "А) Событие, которого можно избежать, при котором при движении по дорогам общего пользования причиняется вред человеку или вещи." },
				correct: true,
			},
			{
				text: { es: "B) Hecho impredecible e inevitable en ocasión de circulación en la vía pública.", ru: "Б) Непредсказуемое и неизбежное событие при движении по дорогам общего пользования." },
				correct: false,
			},
			{
				text: { es: "C) Hecho, evitable o no, que involucra daños a terceros.", ru: "C) Факт, предотвратимый или нет, который влечет за собой ущерб третьим лицам." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿De qué se trata el “Programa Visión Cero” creado en 1997 en Suecia?", ru: "В чем суть программы Vision Zero, созданной в 1997 году в Швеции?" },
		options: [
			{
				text: { es: "A) Principio ético que establece que no debería existir ningún vehículo particular circulando por calles, ni avenidas urbanas; ya que son los causantes de las víctimas fatales en siniestros de tránsito.", ru: "А) Этический принцип, устанавливающий, что по городским улицам и проспектам не должно передвигаться личное транспортное средство; поскольку они являются причиной гибели людей в дорожно-транспортных происшествиях." },
				correct: false,
			},
			{
				text: { es: "B) Principio ético que establece que nadie debería morir ni sufrir lesiones permanentes en siniestros de tránsito.", ru: "Б) Этический принцип, устанавливающий, что никто не должен погибать или получать необратимые травмы в результате дорожно-транспортных происшествий." },
				correct: true,
			},
			{
				text: { es: "C) Principio ético que busca mejorar la velocidad en el tránsito, al no encontrarse con imprevistos en la vía.", ru: "В) Этический принцип, направленный на повышение скорости движения за счет предотвращения непредвиденных событий на дороге." },
				correct: false,
			},
		],
	},
	{
		text: { es: "“Cada usuario de la vía pública es responsable de una parte del tránsito.” ¿Es correcta ésta premisa?", ru: "«Каждый участник дорожного движения несет ответственность за часть трафика». Верна ли эта предпосылка?" },
		options: [
			{
				text: { es: "A) No, porque los que tienen responsabilidad son aquellos que conducen cualquier tipo de vehículo.", ru: "А) Нет, потому что ответственность несут те, кто управляет любым типом транспортного средства." },
				correct: false,
			},
			{
				text: { es: "B) No, la responsabilidad la asumen aquellos que obtienen una licencia de conducir.", ru: "Б) Нет, ответственность берут на себя те, кто получает водительские права." },
				correct: false,
			},
			{
				text: { es: "C) Sí, porque se está obligado a no causar peligro ni entorpecer la circulación.", ru: "В) Да, потому что вы обязаны не создавать опасности и не препятствовать кровообращению." },
				correct: true,
			},
		],
	},
	{
		text: { es: "“Como usuarios de la vía pública estamos obligados a no entorpecer injustificadamente la circulación y a no causar peligro, perjuicios o molestias innecesarias a las personas o daños a los bienes.” ¿Es correcta esta premisa?", ru: "«Как пользователи дорог общего пользования мы обязаны не препятствовать неоправданному движению транспорта и не создавать опасности, вреда или ненужных неудобств людям или ущерба имуществу». Верна ли эта предпосылка?" },
		options: [
			{
				text: { es: "A) Sí, independientemente del tipo de movilidad elegido.", ru: "А) Да, независимо от выбранного типа мобильности." },
				correct: true,
			},
			{
				text: { es: "B) No, los peatones son usuarios de la vía pública y no están obligados.", ru: "Б) Нет, пешеходы являются пользователями дорог общего пользования и не обязаны это делать." },
				correct: false,
			},
			{
				text: { es: "C) Sí pero sólo si estamos conduciendo un vehículo.", ru: "В) Да, но только если мы едем на транспортном средстве." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Además de provocar víctimas fatales o lesionados graves, ¿qué otras consecuencias puede generar un siniestro de tránsito?", ru: "Какие еще последствия может вызвать дорожно-транспортное происшествие, помимо гибели или серьезных травм?" },
		options: [
			{
				text: { es: "A) Daños materiales, costos sanitarios y administrativos.", ru: "А) Материальный ущерб, медицинские и административные расходы." },
				correct: true,
			},
			{ text: { es: "B) Daños materiales y costos sanitarios.", ru: "Б) Материальный ущерб и затраты на здоровье." }, correct: false },
			{ text: { es: "C) Sólo daños materiales.", ru: "В) Только материальный ущерб." }, correct: false },
		],
	},
	{
		text: { es: "Todo usuario de la vía pública debe, como premisa básica…", ru: "Каждый пользователь дорог общего пользования должен, в первую очередь,..." },
		options: [
			{
				text: { es: "A) Asumir la obligación de no entorpecer la circulación y no causar peligro, perjuicios o molestias innecesarias a las personas o daños a los bienes.", ru: "А) Принять на себя обязательство не препятствовать обращению и не причинять опасности, вреда или ненужных неудобств людям, а также ущерба имуществу." },
				correct: true,
			},
			{
				text: { es: "B) Acreditar experiencia de manejo en vehículos por más de un año.", ru: "Б) Подтвердить стаж вождения автотранспортными средствами более одного года." },
				correct: false,
			},
			{
				text: { es: "C) Concurrir a cursos de actualización en temática vial, con una frecuencia no mayor a seis meses.", ru: "В) Посещать курсы повышения квалификации по дорожным вопросам, с периодичностью не более шести месяцев." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Los ciclistas no están obligados a respetar todas las normas de tránsito, ya que no utilizan un vehículo que genera altas velocidades.", ru: "Велосипедисты не обязаны соблюдать все правила дорожного движения, поскольку они не используют транспортные средства, развивающие высокую скорость." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "¿Qué Ley rige al momento de circular por la Ciudad de Buenos Aires?", ru: "Какой закон регулирует поездки по Буэнос-Айресу?" },
		options: [
			{ text: { es: "A) La Ley Nacional N°24.449.", ru: "А) Национальный закон № 24449." }, correct: false },
			{ text: { es: "B) La Ley de la Ciudad N°2.148.", ru: "Б) Городской закон № 2148." }, correct: false },
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿A qué se denomina Movilidad Sustentable?", ru: "Что называется устойчивой мобильностью?" },
		options: [
			{
				text: { es: "A) Forma de trasladarnos de manera más efectiva, priorizando el uso del vehículo particular.", ru: "А) Способ более эффективного передвижения, отдавая приоритет использованию личного автомобиля." },
				correct: false,
			},
			{
				text: { es: "B) Forma de trasladarnos de manera más rápida, independientemente del tipo de movilidad elegida.", ru: "Б) Способ более быстрого перемещения, независимо от выбранного типа мобильности." },
				correct: false,
			},
			{
				text: { es: "C) Forma de trasladarnos de manera rápida, segura y ordenada; haciendo hincapié en los peatones y ciclistas y contribuyendo a una mejor calidad ambiental.", ru: "В) Способ передвижения быстро, безопасно и организованно; уделяя особое внимание пешеходам и велосипедистам и способствуя улучшению качества окружающей среды." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Cuáles son los dos principios básicos de todo sistema de tránsito en el mundo?", ru: "Каковы два основных принципа любой транзитной системы в мире?" },
		options: [
			{ text: { es: "A) Velocidad y confort.", ru: "А) Скорость и комфорт." }, correct: false },
			{ text: { es: "B) Fluidez y seguridad.", ru: "Б) Гибкость и безопасность." }, correct: true },
			{ text: { es: "C) Comodidad y Agilidad.", ru: "В) Комфорт и маневренность." }, correct: false },
		],
	},
	{
		text: { es: "Indique cuál es la premisa correcta:", ru: "Укажите, какое положение верно:" },
		options: [
			{
				text: { es: "A) Al tener más alternativas de movilidad no motorizada, como el uso de bicicleta, mayor es la probabilidad de siniestralidad.", ru: "А) Наличие большего количества немоторизованных альтернатив передвижения, таких как использование велосипеда, увеличивает вероятность несчастных случаев." },
				correct: false,
			},
			{
				text: { es: "B) Al disminuir la cantidad de vehículos particulares, mayor es la probabilidad de siniestralidad.", ru: "Б) По мере уменьшения количества частных транспортных средств увеличивается вероятность аварий." },
				correct: false,
			},
			{
				text: { es: "C) A mayor cantidad de vehículos motorizados, mayor probabilidad de siniestralidad.", ru: "В) Чем больше количество автомобилей, тем больше вероятность аварий." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Indique cuál de las siguientes situaciones conlleva mayor probabilidad de siniestralidad", ru: "Укажите, какая из следующих ситуаций влечет за собой большую вероятность несчастных случаев" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_20_pregunta.jpg",
		options: [
			{ text: { es: "A) Opción A.", ru: "А) Вариант А." }, correct: false },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: true },
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: false },
		],
	},
	{
		text: { es: "Indique cuál de las siguientes situaciones conlleva mayor probabilidad de siniestralidad", ru: "Укажите, какая из следующих ситуаций влечет за собой большую вероятность несчастных случаев" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_21_pregunta.jpg",
		options: [
			{ text: { es: "A) Opción A.", ru: "А) Вариант А." }, correct: true },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: false },
			{ text: { es: "C) Es indistinto.", ru: "В) Неясно." }, correct: false },
		],
	},
	{
		text: { es: "Indique cuál es la premisa correcta:", ru: "Укажите, какое положение верно:" },
		options: [
			{
				text: { es: "A) A menor cantidad de vehículos, mayor probabilidad de siniestralidad.", ru: "А) Чем меньше количество транспортных средств, тем больше вероятность аварий." },
				correct: false,
			},
			{
				text: { es: "B) A mayor cantidad de vehículos, menor probabilidad de siniestralidad.", ru: "Б) Чем больше количество транспортных средств, тем ниже вероятность аварий." },
				correct: false,
			},
			{
				text: { es: "C) A menor cantidad de vehículos, menor probabilidad de siniestralidad.", ru: "в) Чем меньше количество транспортных средств, тем ниже вероятность аварий." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Cuál de las siguientes opciones representa a los usuarios de la vía, ordenados de más a menos vulnerable?", ru: "Что из перечисленного представляет участников дорожного движения в порядке убывания от наиболее до наименее уязвимых?" },
		options: [
			{
				text: { es: "A) Camión - Colectivo - Moto - Ciclista - Peatón - Taxi/Automóvil.", ru: "А) Грузовик – Автобус – Мотоцикл – Велосипедист – Пешеход – Такси/Автомобиль." },
				correct: false,
			},
			{
				text: { es: "B) Peatón - Ciclista - Moto - Colectivo - Taxi/Automóvil - Camión.", ru: "Б) Пешеход – Велосипедист – Мотоцикл – Автобус – Такси/Автомобиль – Грузовик." },
				correct: true,
			},
			{
				text: { es: "C) Peatón - Ciclista - Colectivo - Moto - Taxi/Automóvil - Camión.", ru: "В) Пешеход – Велосипедист – Автобус – Мотоцикл – Такси/Автомобиль – Грузовик." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿A qué medio de transporte corresponden todos los siguientes beneficios: ecológico, saludable, económico y rápido?", ru: "К каким видам транспорта применимы все следующие преимущества: экологический, здоровый, экономичный и быстрый?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_24_pregunta.jpg",
		options: [
			{ text: { es: "A) Opción A.", ru: "А) Вариант А." }, correct: true },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: false },
			{ text: { es: "C) Opción C.", ru: "В) Вариант С." }, correct: false },
		],
	},
	{
		text: { es: "¿Es aconsejable circular en bicicleta de esta manera?", ru: "Целесообразно ли ездить на велосипеде таким образом?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_25_pregunta.jpg",
		options: [
			{ text: { es: "A) Sí, porque está conduciendo correctamente.", ru: "А) Да, потому что вы ездите правильно." }, correct: false },
			{
				text: { es: "B) No, ya que utilizar auriculares es un factor de distracción que impide conectarse con lo que sucede alrededor.", ru: "Б) Нет, поскольку использование наушников является отвлекающим фактором, мешающим вам соединиться с происходящим вокруг." },
				correct: true,
			},
			{
				text: { es: "C) Sí, ya que tiene las medidas de seguridad necesarias y el uso de los auriculares permite mejorar la calidad del viaje.", ru: "В) Да, поскольку имеются необходимые меры безопасности, а использование наушников повышает качество поездки." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En cuanto a su indumentaria, ¿cuál de los dos ciclistas presenta menor riesgo de sufrir un siniestro vial?", ru: "Что касается одежды, какой из двух велосипедистов представляет наименьший риск попасть в дорожно-транспортное происшествие?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_26_pregunta.jpg",
		options: [
			{
				text: { es: "A) La opción A, ya que al tener ropa clara es más visible.", ru: "А) Вариант А, так как в легкой одежде заметнее." },
				correct: true,
			},
			{
				text: { es: "B) Opción B, ya que al tener ropa oscura no genera distracciones en los demás conductores.", ru: "Б) Вариант Б, поскольку темная одежда не отвлекает других водителей." },
				correct: false,
			},
			{
				text: { es: "C) Ambas opciones presentan el mismo riesgo por igual.", ru: "В) Оба варианта в равной степени представляют один и тот же риск." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Se puede circular en bicicleta por esta vía?", ru: "Можно ли ездить на велосипеде по этой дороге?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_27_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, siempre que se mantenga en el carril derecho.", ru: "А) Да, пока вы остаетесь в правой полосе." },
				correct: false,
			},
			{ text: { es: "B) No, está prohibido.", ru: "Б) Нет, это запрещено." }, correct: true },
			{
				text: { es: "C) Sí, mientras se respete la velocidad mínima de la arteria.", ru: "В) Да, при условии соблюдения минимальной скорости артерии." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué se debe evitar al circular en bicicleta?", ru: "Чего следует избегать при езде на велосипеде?" },
		options: [
			{
				text: { es: "A) Usar auriculares y dispositivos electrónicos, que afecten la concentración.", ru: "А) Используйте наушники и электронные устройства, влияющие на концентрацию." },
				correct: false,
			},
			{ text: { es: "B) Usar ropa oscura y suelta.", ru: "Б) Носите темную, свободную одежду." }, correct: false },
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "¿Está permitido llevar carga en una bicicleta?", ru: "Разрешается ли перевозить груз на велосипеде?" },
		options: [
			{
				text: { es: "A) Sí, lo único que se debe tener en cuenta es que no comprometa la visibilidad.", ru: "А) Да, единственное, о чем следует помнить, — это не ухудшать видимость." },
				correct: false,
			},
			{
				text: { es: "B) No, está prohibido ya que puede desestabilizar la bicicleta.", ru: "Б) Нет, это запрещено, так как может дестабилизировать велосипед." },
				correct: false,
			},
			{
				text: { es: "C) Sí, debe estar firmemente asegurada, permitiendo maniobrar y no perder la estabilidad.", ru: "В) Да, он должен быть прочно закреплен, позволяя маневрировать и не теряя устойчивости." },
				correct: true,
			},
		],
	},
	{
		text: { es: "El ciclista, ¿tiene permitido llevar un pasajero?", ru: "Разрешается ли велосипедисту перевозить пассажира?" },
		options: [
			{
				text: { es: "A) Sí, únicamente si no compromete la visibilidad", ru: "А) Да, только если это не ухудшает видимость" },
				correct: false,
			},
			{
				text: { es: "B) Sí, mientras que esté ubicado en un asiento adicional detrás del conductor.", ru: "Б) Да, если он расположен на дополнительном сиденье позади водителя." },
				correct: true,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son incorrectas.", ru: "В) Оба ответа А и Б неверны." }, correct: false },
		],
	},
	{
		text: { es: "¿Está permitido estacionar una bicicleta en este lugar?", ru: "Можно ли здесь парковать велосипед?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_31_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, los estacionamientos son exclusivos para usuarios de autos y motos.", ru: "О) Нет, парковки предназначены исключительно для владельцев автомобилей и мотоциклов." },
				correct: false,
			},
			{
				text: { es: "B) Sólo en algunos estacionamientos está permitido.", ru: "Б) Разрешено только на некоторых парковках." },
				correct: false,
			},
			{
				text: { es: "C) Sí, los estacionamientos están obligados a destinar un espacio para bicicletas.", ru: "В) Да, на парковках обязательно должно быть выделено место для велосипедов." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Un menor de 12 años puede circular en bicicleta por...", ru: "Ребенок до 12 лет может кататься на велосипеде..." },
		options: [
			{
				text: { es: "A) La calle, acompañado de un adulto mayor de 18 años.", ru: "А) На улице в сопровождении взрослого старше 18 лет." },
				correct: false,
			},
			{
				text: { es: "B) Por la vereda, a la menor velocidad posible.", ru: "Б) На тротуаре на минимально возможной скорости." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál es la velocidad máxima permitida para circular con una bicicleta con asistencia eléctrica?", ru: "Какая максимальная скорость разрешена для езды на велосипеде с электроприводом?" },
		options: [
			{
				text: { es: "A) La velocidad máxima permitida en la vía donde se encuentra la ciclovía.", ru: "А) Максимальная скорость, разрешенная на дороге, где расположена велосипедная полоса." },
				correct: false,
			},
			{ text: { es: "B) 25 km/h.", ru: "Б) 25 км/ч." }, correct: true },
			{ text: { es: "C) 30 km/h.", ru: "В) 30 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué distancia lateral debe dejar respecto de este ciclista en caso de querer adelantarlo?", ru: "Какое боковое расстояние вам следует оставить от этого велосипедиста, если вы хотите его обогнать?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_34_pregunta.jpg",
		options: [
			{ text: { es: "A) Al menos, un metro y medio.", ru: "А) Не менее полутора метров." }, correct: true },
			{ text: { es: "B) Al menos, medio metro.", ru: "Б) Не менее полуметра." }, correct: false },
			{ text: { es: "C) Lo suficiente para no tocarlo.", ru: "В) Достаточно не трогать его." }, correct: false },
		],
	},
	{
		text: { es: "¿Por dónde deben circular los ciclistas en esta calle?", ru: "Где должны ездить велосипедисты по этой улице?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_35_pregunta.jpg",
		options: [
			{
				text: { es: "A) No pueden hacerlo. Únicamente deben circular por ciclovías o bicisendas y los menores de 12 años por la vereda.", ru: "А) Они не могут этого сделать. Детям до 12 лет разрешается ездить только по велосипедным дорожкам или велосипедным дорожкам на тротуаре." },
				correct: false,
			},
			{ text: { es: "B) Cerca del borde derecho de la calzada.", ru: "Б) Около правого края дороги." }, correct: true },
			{ text: { es: "C) Cerca del borde izquierdo de la calzada.", ru: "В) Около левого края дороги." }, correct: false },
		],
	},
	{
		text: { es: "¿Por qué sector de una calle sin demarcación deben circular los ciclistas cuando no existen ciclovías o bicisendas?", ru: "По какому участку немаркированной улицы следует передвигаться велосипедистам, когда нет велодорожек или велодорожек?" },
		options: [
			{ text: { es: "A) Cerca del borde derecho de la calzada.", ru: "А) Около правого края дороги." }, correct: true },
			{ text: { es: "B) Cerca del borde izquierdo de la calzada.", ru: "Б) Около левого края дороги." }, correct: false },
			{
				text: { es: "C) No pueden circular. Únicamente pueden hacerlo por ciclovías o bicisendas y los menores de 12 años por la vereda.", ru: "В) Они не могут циркулировать. Они могут делать это только на велосипедных дорожках или велосипедных дорожках, а дети до 12 лет могут делать это на тротуаре." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Por dónde tienen permitida la circulación los ciclistas mayores de 12 años?", ru: "Где разрешено ездить велосипедистам старше 12 лет?" },
		options: [
			{
				text: { es: "A) Por bicisendas y ciclovías, en aquellos tramos de arterias donde estén presentes.", ru: "А) По велосипедным дорожкам и велосипедным дорожкам, на тех участках артерий, где они имеются." },
				correct: false,
			},
			{
				text: { es: "B) En aquellas vías sin ciclovías deben circular por el sector derecho de la calzada, a excepción de autopistas y otras vías rápidas, donde se encuentra prohibida su circulación.", ru: "Б) На дорогах без велосипедных полос необходимо двигаться по правой стороне дороги, за исключением автомагистралей и других скоростных автомагистралей, где движение запрещено." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta seña?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_38_pregunta.jpg",
		options: [
			{ text: { es: "A) Giro a la izquierda.", ru: "А) Поворот налево." }, correct: true },
			{ text: { es: "B) Adelantamiento por la izquierda.", ru: "Б) Обгон слева." }, correct: false },
			{ text: { es: "C) Detenerse.", ru: "В) Стоп." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta seña?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_39_pregunta.jpg",
		options: [
			{ text: { es: "A) Adelantamiento por la derecha.", ru: "А) Обгон справа." }, correct: false },
			{ text: { es: "B) Giro a la derecha.", ru: "Б) Поворот направо." }, correct: true },
			{ text: { es: "C) Detenerse.", ru: "В) Стоп." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta seña?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_40_pregunta.jpg",
		options: [
			{ text: { es: "A) Giro a la izquierda.", ru: "А) Поворот налево." }, correct: false },
			{ text: { es: "B) Adelantamiento por la izquierda.", ru: "Б) Обгон слева." }, correct: false },
			{ text: { es: "C) Detenerse.", ru: "В) Стоп." }, correct: true },
		],
	},
	{
		text: { es: "Si usted pretende cruzar esta intersección, ¿hacia qué lado debe mirar?", ru: "Если вы собираетесь пересечь этот перекресток, в какую сторону вам следует посмотреть?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_42_pregunta.jpg",
		options: [
			{ text: { es: "A) Hacia la derecha.", ru: "А) Вправо." }, correct: false },
			{ text: { es: "B) Hacia la izquierda.", ru: "Б) Влево." }, correct: false },
			{ text: { es: "C) Hacia ambos lados.", ru: "В) В обе стороны." }, correct: true },
		],
	},
	{
		text: { es: "¿Este ciclo rodado con pedaleo asistido eléctricamente (bicicleta eléctrica) puede circular por este carril?", ru: "Может ли этот колесный велосипед с электроприводом педалирования (электрический велосипед) передвигаться по этой полосе?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_43_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, ya que la circulación de este tipo de vehículos en la vía pública se encuentra prohibida.", ru: "А) Нет, поскольку движение данного типа транспортных средств по дорогам общего пользования запрещено." },
				correct: false,
			},
			{
				text: { es: "B) Sí, sólo si su potencia disminuye progresivamente hasta interrumpirse al alcanzar una velocidad máxima de 25 km/h.", ru: "Б) Да, только если его мощность постепенно снижается до тех пор, пока она не остановится при достижении максимальной скорости 25 км/ч." },
				correct: true,
			},
			{
				text: { es: "C) No, sólo pueden circular por vías donde no haya ciclovías.", ru: "В) Нет, они могут передвигаться только по дорогам, где нет велосипедных дорожек." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En esta situación, ¿es correcto que el vehículo avance?", ru: "Правильно ли в этой ситуации движение автомобиля вперед?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_45_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, porque por allí no circulan peatones y no hay peligro.", ru: "А) Да, потому что там нет пешеходов и нет опасности." },
				correct: false,
			},
			{
				text: { es: "B) No, porque aún hay peatones cruzando de un lado al otro de la arteria.", ru: "Б) Нет, потому что пешеходы все еще переходят с одной стороны артерии на другую." },
				correct: true,
			},
			{
				text: { es: "C) Sí, aunque haya peatones cruzando tiene el espacio suficiente para avanzar.", ru: "В) Да, даже если пешеходы переходят дорогу, места для движения вперед достаточно." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cómo debe proceder, si al llegar a esta intersección, se desea continuar en línea recta?", ru: "Как действовать, если, доехав до этого перекрестка, вы хотите продолжить движение по прямой?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_46_pregunta.jpg",
		options: [
			{
				text: { es: "A) Detener el vehículo para que el peatón termine de cruzar y, antes de avanzar, hacer contacto visual con los peatones que aún no comenzaron a cruzar, aun sabiendo que obstruiré por un momento la bocacalle.", ru: "А) Остановить транспортное средство, чтобы пешеход мог закончить переход, и, прежде чем двигаться вперед, установить визуальный контакт с пешеходами, которые еще не начали переходить дорогу, даже зная, что я на мгновение перекрою обочину улицы." },
				correct: true,
			},
			{
				text: { es: "B) Avanzar porque la luz verde del semáforo me habilita pero tocando bocina para que los peatones no se distraigan. Es importante no obstruir la bocacalle.", ru: "Б) Двигайтесь вперед, потому что зеленый свет на светофоре мне позволяет, но сигналом, чтобы пешеходы не отвлекались. Важно не загораживать вход с улицы." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Desde el punto de vista del conductor frente a esta situación, ¿cuál es la acción adecuada?", ru: "Какие действия следует предпринять в этой ситуации с точки зрения водителя?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_47_pregunta.jpg",
		options: [
			{
				text: { es: "A) Esquivar a la peatona y tocarle bocina para que no se distraiga.", ru: "А) Избегайте пешехода и сигнальте ей, чтобы она не отвлекалась." },
				correct: false,
			},
			{
				text: { es: "B) Frenar y esperar a que termine de cruzar la peatona, aun sabiendo que el vehículo pueda obstaculizar el flujo vehicular.", ru: "Б) Тормозите и ждите, пока пешеход закончит переход, даже зная, что транспортное средство может помешать движению транспорта." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Dadas las características de esta intersección, ¿el peatón también tiene prioridad?", ru: "Учитывая характеристики этого перекрестка, имеет ли пешеход также приоритет?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_48_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, pero si el peatón se encuentra cruzando, el conductor debe dejarlo pasar para no producir un siniestro vial.", ru: "А) Нет, но если пешеход переходит дорогу, водитель должен его пропустить, чтобы не вызвать дорожно-транспортное происшествие." },
				correct: false,
			},
			{ text: { es: "B) Sí, siempre.", ru: "Б) Да, всегда." }, correct: true },
		],
	},
	{
		text: { es: "Frente a la siguiente situación, ¿qué actitud debe tomar usted como conductor?", ru: "Какую позицию следует занять водителю, столкнувшись со следующей ситуацией?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_49_pregunta.jpg",
		options: [
			{
				text: { es: "A) Hacer contacto visual con la peatona y en el caso de que comience a cruzar cederle el paso.", ru: "А) Смотрите в глаза пешеходу и, если она начнет переходить дорогу, уступите ей дорогу." },
				correct: true,
			},
			{
				text: { es: "B) Avanzar ya que se tiene prioridad sobre la peatona por circular desde la derecha.", ru: "Б) Двигайтесь вперед, так как у вас есть приоритет перед пешеходами при движении справа." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son incorrectas.", ru: "В) Оба ответа А и Б неверны." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si ud. es el conductor del vehículo, ¿qué conducta debe adoptar en la siguiente situación?", ru: "Если вы являетесь водителем транспортного средства, какое поведение вам следует предпринять в следующей ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_50_pregunta.jpg",
		options: [
			{
				text: { es: "A) Priorizar la circulación del peatón, indefectiblemente.", ru: "А) Обязательно отдавайте приоритет пешеходному движению." },
				correct: true,
			},
			{
				text: { es: "B) Realizar una guiñada para advertir su preferencia de avance.", ru: "Б) Отклонение от курса, чтобы предупредить о вашем предпочтении вперед." },
				correct: false,
			},
			{
				text: { es: "C) Completar la maniobra como sea posible, para disminuir su tiempo de permanencia sobre la vereda.", ru: "В) Завершите маневр насколько это возможно, чтобы сократить время нахождения на тротуаре." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En esta intersección, ¿quién tiene prioridad de paso?", ru: "Кто имеет право проезда на этом перекрестке?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_51_pregunta.jpg",
		options: [
			{ text: { es: "A) El peatón.", ru: "А) Пешеход." }, correct: true },
			{ text: { es: "B) El conductor.", ru: "Б) Водитель." }, correct: false },
			{ text: { es: "C) Es indistinto.", ru: "В) Неясно." }, correct: false },
		],
	},
	{
		text: { es: "Cuando no hay demarcación de la senda peatonal, ¿por dónde deben cruzar los peatones?", ru: "Где пешеходы должны переходить дорогу, если нет разграничения пешеходной дорожки?" },
		options: [
			{
				text: { es: "A) Es indistinto, siempre que miren a ambos lados antes de hacerlo.", ru: "А) Оно нечеткое, пока перед тем, как это сделать, смотрят на обе стороны." },
				correct: false,
			},
			{
				text: { es: "B) En coincidencia con las paradas de transporte.", ru: "Б) Приурочено к остановкам транспорта." },
				correct: false,
			},
			{
				text: { es: "C) Por la esquina, por la prolongación longitudinal de la vereda sobre la calle.", ru: "В) На углу, по продольному продолжению тротуара над улицей." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Como conductor, observa que esta luz se encuentra intermitente, ¿qué debería esperar que haga el peatón?", ru: "Как водитель, вы замечаете, что этот свет мигает. Чего следует ожидать от пешехода?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_53_pregunta.jpg",
		options: [
			{ text: { es: "A) Que no comience a cruzar la calzada.", ru: "А) Не начинайте переходить дорогу." }, correct: false },
			{
				text: { es: "B) Si inició el cruce, que lo finalice con mucha precaución.", ru: "Б) Если вы начали переправу, заканчивайте ее с большой осторожностью." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B son correctas.", ru: "В) Оба ответа А и Б верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué vehículos pueden circular por el carril señalizado en la imagen?", ru: "Какие транспортные средства могут передвигаться по полосе, отмеченной на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_54_pregunta.jpg",
		options: [
			{ text: { es: "A) Todos los transportes de pasajeros.", ru: "А) Любой пассажирский транспорт." }, correct: false },
			{ text: { es: "B) Sólo colectivos entre las 07 h y las 21 h.", ru: "Б) Только автобусы с 7:00 до 21:00." }, correct: false },
			{
				text: { es: "C) Colectivos autorizados y vehículos destinados al servicio de emergencia en cumplimiento de sus funciones.", ru: "В) Уполномоченные группы и транспортные средства, предназначенные для оказания экстренной помощи в соответствии со своими функциями." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Además de colectivos, ¿quiénes pueden circular por este carril?", ru: "Кроме автобусов, кто может передвигаться по этой полосе?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_56_pregunta.jpg",
		options: [
			{ text: { es: "A) Taxis con pasajeros.", ru: "А) Такси с пассажирами." }, correct: false },
			{ text: { es: "B) Motos.", ru: "Б) Мотоциклы." }, correct: false },
			{
				text: { es: "C) Ambas respuestas, la A y la B, son incorrectas.", ru: "В) Оба ответа А и Б неверны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿La autoridad de tránsito puede retener la licencia de conducir al conductor de un vehículo, que no sea colectivo o de emergencia, por encontrarse circulando por este carril?", ru: "Может ли орган дорожного движения удержать у водителя транспортного средства, кроме коллективного или аварийного автомобиля, водительское удостоверение на движение по этой полосе?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_58_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que constituye una falta de tránsito que amerita esa sanción.", ru: "А) Да, поскольку это представляет собой нарушение правил дорожного движения, требующее такой санкции." },
				correct: true,
			},
			{
				text: { es: "B) Sólo si perjudica la circulación de los colectivos.", ru: "Б) Только если это вредит движению автобусов." },
				correct: false,
			},
			{
				text: { es: "C) Nunca, ya que la licencia de conducir es un documento personal. Sólo puede labrar un acta de infracción.", ru: "В) Никогда, поскольку водительское удостоверение является личным документом. Вы можете только подать заявление о нарушении." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indica la señal horizontal de color rojo que se encuentra demarcada sobre la calzada?", ru: "Что обозначает горизонтальный красный знак, установленный на дороге?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_59_pregunta.jpg",
		options: [
			{ text: { es: "A) Cruce de Metrobús.", ru: "А) Переезд Метробус." }, correct: true },
			{
				text: { es: "B) Cruce exclusivo de vehículos de emergencia.", ru: "Б) Эксклюзивный переезд для машин скорой помощи." },
				correct: false,
			},
			{ text: { es: "C) Cruce de bicicletas.", ru: "В) Велосипедный переход." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica la señal horizontal que se encuentra demarcada sobre la calzada?", ru: "Что обозначает горизонтальный знак, нанесенный на дороге?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_60_pregunta.jpg",
		options: [
			{ text: { es: "A) Carril exclusivo de colectivo de pasajeros.", ru: "А) Исключительная полоса для пассажирских автобусов." }, correct: true },
			{
				text: { es: "B) Cruce exclusivo de vehículos de emergencia.", ru: "Б) Эксклюзивный переезд для машин скорой помощи." },
				correct: false,
			},
			{ text: { es: "C) Ceda el paso.", ru: "В) Уступить дорогу." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué son los carriles exclusivos?", ru: "Что такое эксклюзивные полосы?" },
		options: [
			{ text: { es: "A) Vías con un único sentido de circulación.", ru: "А) Дороги с однонаправленным движением." }, correct: false },
			{
				text: { es: "B) Bandas longitudinales demarcadas en la calzada, destinadas a la circulación de determinados vehículos.", ru: "Б) Продольные полосы, разграниченные на дороге, предназначенные для движения определенных транспортных средств." },
				correct: true,
			},
			{
				text: { es: "C) Lugar por donde circulan ambulancias, bomberos y/o vehículos policiales, en cumplimiento o no de sus funciones.", ru: "В) Место, где ездят машины скорой помощи, пожарные и/или полицейские машины в соответствии или не со своими обязанностями." },
				correct: false,
			},
		],
	},
	{
		text: { es: "El auto señalizado con un círculo rojo, ¿tiene permitido girar a la derecha en el próximo cruce?", ru: "Разрешено ли автомобилю, отмеченному красным кружком, повернуть направо на следующем перекрестке?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_63_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, siempre que señalice la maniobra con anticipación.", ru: "А) Да, при условии, что вы заранее подадите сигнал о маневре." },
				correct: false,
			},
			{
				text: { es: "B) No, ya que para realizarlo debería invadir los carriles exclusivos.", ru: "Б) Нет, поскольку для этого вам придется вторгнуться на эксклюзивные линии." },
				correct: false,
			},
			{
				text: { es: "C)  Sólo si lo realiza fuera del horario de restricción de los carriles exclusivos.", ru: "C) Только если вы делаете это в нерабочие часы на эксклюзивных полосах." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué significa la demarcación horizontal que se visualiza en la imagen?", ru: "Что означает горизонтальная граница, изображенная на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_64_pregunta.jpg",
		options: [
			{
				text: { es: "A) Cruce peligroso por tener poca iluminación.", ru: "А) Опасный переход из-за плохого освещения." },
				correct: false,
			},
			{ text: { es: "B) Senda peatonal próxima a centros de salud.", ru: "Б) Пешеходная дорожка рядом с медицинскими центрами." }, correct: false },
			{ text: { es: "C) Senda peatonal próxima a zona escolar.", ru: "В) Пешеходная дорожка вблизи школьной зоны." }, correct: true },
		],
	},
	{
		text: { es: "¿Qué indica la demarcación horizontal que se visualiza en la imagen?", ru: "Что означает горизонтальная граница, показанная на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_65_pregunta.jpg",
		options: [
			{ text: { es: "A) Estacionamiento para micros escolares.", ru: "А) Парковка для школьных автобусов." }, correct: false },
			{
				text: { es: "B) Carril de detención para el ascenso y descenso de escolares.", ru: "Б) Полоса задержания для посадки и высадки школьников." },
				correct: true,
			},
			{
				text: { es: "C) Zona de ascenso y descenso de pasajeros de transporte público.", ru: "В) Зона посадки и высадки пассажиров общественного транспорта." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La siguiente imagen corresponde a:", ru: "Следующее изображение соответствует:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_66_pregunta.jpg",
		options: [
			{ text: { es: "A) Calle Prioridad Peatón.", ru: "А) Приоритетная пешеходная улица." }, correct: true },
			{ text: { es: "B) Calle con Intervención Peatonal.", ru: "Б) Улица с вмешательством пешеходов." }, correct: false },
			{ text: { es: "C) Calle con Bicisenda.", ru: "В) Улица с велосипедной дорожкой." }, correct: false },
		],
	},
	{
		text: { es: "Las intervenciones horizontales señaladas, sirven para...", ru: "Указанные горизонтальные вмешательства служат..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_67_pregunta.jpg",
		options: [
			{ text: { es: "A) Incrementar la seguridad de los peatones.", ru: "А) Повысить безопасность пешеходов." }, correct: true },
			{ text: { es: "B) Promover la movilidad vehicular.", ru: "Б) Содействие развитию автомобильной мобильности." }, correct: false },
			{ text: { es: "C) Colaborar con la rapidez en la movilidad.", ru: "C) Сотрудничать со скоростью в мобильности." }, correct: false },
		],
	},
	{
		text: { es: "¿Cómo se denomina la intervención de color amarillo que se visualiza en la imagen?", ru: "Как называется желтое вмешательство, изображенное на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_68_pregunta.jpg",
		options: [
			{ text: { es: "A) Intervención Peatonal.", ru: "А) Вмешательство пешеходов." }, correct: true },
			{ text: { es: "B) Intervención Vehicular.", ru: "Б) Автомобильное вмешательство." }, correct: false },
			{ text: { es: "C) Intervención de la Calzada.", ru: "В) Дорожное вмешательство." }, correct: false },
		],
	},
	{
		text: { es: "¿Para qué sirve la demarcación horizontal de color amarillo que se visualiza en la imagen?", ru: "Какова цель желтого горизонтального разграничения, отображаемого на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_69_pregunta.jpg",
		options: [
			{
				text: { es: "A) Ampliar la zona permitida de estacionamiento para motos.", ru: "А) Расширить разрешенную зону парковки для мотоциклов." },
				correct: false,
			},
			{
				text: { es: "B) Reducir la velocidad y radio de giro de los vehículos.", ru: "Б) Уменьшите скорость и радиус поворота транспортных средств." },
				correct: true,
			},
			{
				text: { es: "C) Ampliar la zona permitida de estacionamiento para vehículos de emergencia.", ru: "В) Расширить разрешенную парковку для автомобилей экстренных служб." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La señal que está presente en la imagen corresponde a las informativas que orientan al peatón.", ru: "Знак, присутствующий на изображении, соответствует информации, направляющей пешехода." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_70_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "En la imagen se muestra un cruce exclusivo para ciclistas.", ru: "На снимке изображен эксклюзивный переход для велосипедистов." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_71_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "¿Qué indica el siguiente cruce verde en las intersecciones?", ru: "Что означает следующий зеленый крест на перекрестках?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_72_pregunta.jpg",
		options: [
			{
				text: { es: "A) Advierte a los conductores sobre la existencia de un punto de cruce de ciclovía o bicisenda.", ru: "А) Предупреждает водителей о наличии велосипедной полосы или пункта пересечения велосипедной дорожки." },
				correct: true,
			},
			{
				text: { es: "B) Advierte a los conductores sobre la existencia de un establecimiento escolar cercano.", ru: "Б) Предупреждает водителей о существовании поблизости школы." },
				correct: false,
			},
			{
				text: { es: "C) Advierte a los conductores sobre un cruce peligroso por tener poca iluminación.", ru: "В) Предупреждает водителей об опасном перекрестке из-за плохого освещения." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta demarcación horizontal verde?", ru: "Что означает эта зеленая горизонтальная граница?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_73_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que en esa intersección hay una ciclovía o bicisenda.", ru: "А) Что на этом перекрестке есть велосипедная дорожка или велосипедная дорожка." },
				correct: true,
			},
			{ text: { es: "B) Que se aproxima a un cruce ferroviario.", ru: "Б) Он приближается к железнодорожному переезду." }, correct: false },
			{ text: { es: "C) Que es un cruce exclusivo de peatones.", ru: "В) Это эксклюзивный пешеходный переход." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál de las siguientes imágenes muestra una bicisenda?", ru: "На каком из следующих изображений изображена велосипедная дорожка?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_74_pregunta.jpg",
		options: [
			{ text: { es: "A) Opción A.", ru: "А) Вариант А." }, correct: false },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: true },
			{ text: { es: "C) Opción C.", ru: "В) Вариант С." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál de las siguientes imágenes muestra una ciclovía?", ru: "На каком из следующих изображений изображена велосипедная дорожка?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_75_pregunta.jpg",
		options: [
			{ text: { es: "A) Opción A.", ru: "А) Вариант А." }, correct: true },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: false },
			{ text: { es: "C) Opción C.", ru: "В) Вариант С." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es la principal diferencia entre bicisendas y ciclovías?", ru: "В чем основное отличие велосипедных дорожек от велосипедных дорожек?" },
		options: [
			{
				text: { es: "A) La bicisenda es de uso exclusivo de bicicletas y la ciclovía de uso preferencial.", ru: "А) Велосипедная дорожка предназначена исключительно для велосипедов, а велосипедная дорожка предназначена для преимущественного использования." },
				correct: false,
			},
			{
				text: { es: "B) La bicisenda se encuentra sobre la calzada y la ciclovía sobre la vereda.", ru: "Б) Велосипедная дорожка находится на дороге, а велосипедная дорожка — на тротуаре." },
				correct: false,
			},
			{
				text: { es: "C) La bicisenda se encuentra sobre la vereda y la ciclovía sobre la calzada", ru: "C) Велосипедная дорожка находится на тротуаре, а велосипедная дорожка — на дороге." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué es una ciclovía?", ru: "Что такое велосипедная дорожка?" },
		options: [
			{
				text: { es: "A) Sector señalizado especialmente en la calzada para la circulación con carácter preferente de ciclorodados (bicicletas) y dispositivos de movilidad personal.", ru: "А) Специально обозначенная зона на дороге для преимущественного движения велоколес (велосипедов) и индивидуальных средств передвижения." },
				correct: false,
			},
			{
				text: { es: "B) Sector de la calzada señalizado especialmente con una separación física o demarcación horizontal para la circulación exclusiva de ciclorodados (bicicletas) y dispositivos de movilidad personal.", ru: "Б) Участок дороги, специально обозначенный физическим разделением или горизонтальным разграничением для исключительного движения велосипедных колес (велосипедов) и индивидуальных средств передвижения." },
				correct: true,
			},
			{
				text: { es: "C) Sector señalizado y especialmente acondicionado en aceras y espacios verdes para la circulación de ciclorodados (bicicletas) y dispositivos de movilidad personal.", ru: "C) Обозначенная указателями и специально оборудованная зона на тротуарах и зеленых насаждениях для движения велосипедных колес (велосипедов) и персональных мобильных устройств." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En caso de siniestro, el orden de actuación recomendado es...", ru: "Рекомендуемый порядок действий в случае аварии:" },
		options: [
			{ text: { es: "A) Alertar - Socorrer - Proteger.", ru: "А) Оповещение-Помощь-Защита." }, correct: false },
			{ text: { es: "B) Proteger - Alertar - Socorrer.", ru: "Б) Защитить – Оповещение – Помощь." }, correct: true },
			{ text: { es: "C) Socorrer - Proteger - Alertar.", ru: "В) Помощь – Защита – Оповещение." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es el objetivo de la Verificación Técnica Vehicular?", ru: "Какова цель технической проверки транспортного средства?" },
		options: [
			{
				text: { es: "A) Reducir la contaminación y mejorar la calidad del medio ambiente.", ru: "А) Уменьшить загрязнение и улучшить качество окружающей среды." },
				correct: false,
			},
			{
				text: { es: "B) Garantizar el cumplimiento de las normas de seguridad de los vehículos.", ru: "Б) Гарантировать соблюдение норм безопасности транспортных средств." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En un procedimiento judicial de un siniestro vial, al ser convocados en carácter de testigo, no es obligatorio presentarse a declarar en la Fiscalía correspondiente.", ru: "В судебном производстве по делу о дорожно-транспортном происшествии при вызове в качестве свидетеля явка для дачи показаний в соответствующую прокуратуру не обязательна." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "La persona que se da a la fuga en un siniestro vial, dejando a alguien herido, puede ser juzgada por el delito de abandono de persona.", ru: "Лицо, которое скрылось в результате дорожно-транспортного происшествия, оставив кого-либо раненым, может быть привлечено к ответственности за преступление, связанное с оставлением человека." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "En caso de participar de un siniestro vial, ¿de cuánto tiempo se dispone para dar aviso sobre el hecho a la compañía aseguradora del vehículo?", ru: "Если вы попали в дорожно-транспортное происшествие, сколько времени у вас есть, чтобы уведомить страховую компанию о происшествии?" },
		options: [
			{ text: { es: "A) 24 horas.", ru: "А) 24 часа." }, correct: false },
			{ text: { es: "B) 48 horas.", ru: "Б) 48 часов." }, correct: false },
			{ text: { es: "C) 72 horas.", ru: "В) 72 часа." }, correct: true },
		],
	},
	{
		text: { es: "En caso de participar en un siniestro vial, en el que resultaron personas heridas, el personal policial que acuda al lugar se encargará de preservar la escena del hecho, brindando los medios para que los servicios de emergencia atiendan a los heridos y resguardando los vehículos y otras pruebas del incidente para una adecuada resolución del caso.", ru: "В случае участия в дорожно-транспортном происшествии, в результате которого пострадали люди, сотрудники полиции, выезжающие на место происшествия, будут нести ответственность за охрану места происшествия, предоставление экстренным службам возможности оказать помощь пострадавшим, а также обеспечить охрану транспортных средств и других доказательств происшествия для надлежащего разрешения дела." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "En caso de participar en un siniestro vial, ¿qué es recomendable hacer como primer paso?", ru: "Если вы попали в дорожно-транспортное происшествие, что рекомендуется сделать в первую очередь?" },
		options: [
			{
				text: { es: "A) Detenerse inmediatamente y permanecer en el lugar del hecho.", ru: "А) Немедленно остановиться и оставаться на месте происшествия." },
				correct: true,
			},
			{ text: { es: "B) Conducir hasta la comisaría más cercana.", ru: "Б) Поехать в ближайший полицейский участок." }, correct: false },
			{ text: { es: "C) Llamar al 911 y continuar el viaje.", ru: "В) Позвоните 911 и продолжайте поездку." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuáles son los números de emergencia que todo usuario de la vía pública debe conocer con el objetivo de poder llamar y pedir ayuda ante el acontecimiento de algún incidente?", ru: "Какие номера экстренных служб должен знать каждый участник дорожного движения, чтобы иметь возможность позвонить и попросить о помощи в случае происшествия?" },
		options: [
			{ text: { es: "A) 911 y 109.", ru: "А) 911 и 109." }, correct: false },
			{ text: { es: "B) 103 y 107.", ru: "Б) 103 и 107." }, correct: false },
			{ text: { es: "C) 107 y 911.", ru: "В) 107 и 911." }, correct: true },
		],
	},
	{
		text: { es: "En caso de participar en un siniestro vial, es recomendable que quien llame por teléfono al servicio de emergencias (107), indique con claridad:", ru: "Если вы попали в дорожно-транспортное происшествие, звонящему в службу экстренной помощи (107) рекомендуется четко указать:" },
		options: [
			{
				text: { es: "A) Lugar del hecho, características del incidente, cantidad y estado de las víctimas.", ru: "А) Место происшествия, характеристики происшествия, количество и состояние пострадавших." },
				correct: true,
			},
			{
				text: { es: "B) Lugar del hecho, número de dominio de los vehículos involucrados, cantidad y estado de las víctimas.", ru: "Б) Место происшествия, доменный номер задействованных транспортных средств, количество и состояние пострадавших." },
				correct: false,
			},
			{
				text: { es: "C) Únicamente lugar del hecho para ganar tiempo y que el servicio de emergencia llegue lo más rápido posible.", ru: "В) Сообщайте о происшествии только для того, чтобы сэкономить время и чтобы служба экстренной помощи прибыла как можно быстрее." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué obligaciones impone la ley a aquel conductor que participe de un siniestro?", ru: "Какие обязанности налагает закон на водителя, попавшего в ДТП?" },
		options: [
			{
				text: { es: "A) Detenerse inmediatamente, solicitar auxilio para atender a las víctimas si las hubiera y brindar su colaboración para evitar mayores daños para la circulación.", ru: "А) Немедленно остановитесь, попросите помощи для оказания помощи пострадавшим, если таковые имеются, и предложите свое сотрудничество, чтобы избежать дальнейшего ущерба дорожному движению." },
				correct: false,
			},
			{
				text: { es: "B) Suministrar sus datos personales, del vehículo, de la licencia de conducir y del seguro obligatorio a los demás siniestrados y a la autoridad interviniente.", ru: "Б) Предоставьте свои личные данные, транспортное средство, водительские права и обязательную страховку другим жертвам несчастного случая и вмешавшемуся органу." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "En materia de Responsabilidad Civil, ¿qué es lo que se considera como factor determinante para dar inicio a una demanda?", ru: "Что является определяющим фактором для возбуждения иска в вопросах гражданской ответственности?" },
		options: [
			{ text: { es: "A) La intención de la conducta dañosa.", ru: "А) Намерение вредного поведения." }, correct: false },
			{
				text: { es: "B) La existencia de un daño real, que afecte a algún particular, provocado como consecuencia del incidente.", ru: "Б) Наличие реального ущерба, причиненного физическому лицу, вследствие происшествия." },
				correct: true,
			},
			{
				text: { es: "C) Los antecedentes de la persona que provoca el daño.", ru: "в) Личность, причинившая ущерб." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Frente a un incidente de tránsito, ¿puede transferirse la Responsabilidad Penal del conductor de un vehículo al dueño de este?", ru: "Может ли в случае дорожно-транспортного происшествия перенести уголовную ответственность с водителя транспортного средства на собственника транспортного средства?" },
		options: [
			{
				text: { es: "A) No, porque la responsabilidad penal es intransferible.", ru: "А) Нет, поскольку уголовная ответственность не подлежит передаче." },
				correct: true,
			},
			{
				text: { es: "B) Sí. Además, del dueño también puede transferirse a la Compañía de Seguros.", ru: "Б) Да. Кроме того, он также может быть передан от владельца страховой компании." },
				correct: false,
			},
			{
				text: { es: "C) Lo resolverá el Juez, en función de la gravedad del incidente y sus consecuencias.", ru: "В) Судья решит это в зависимости от серьезности инцидента и его последствий." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En un incidente de tránsito, ¿qué significa que el conductor sea considerado responsable por negligencia?", ru: "Что означает привлечение водителя к ответственности за халатность в случае дорожно-транспортного происшествия?" },
		options: [
			{
				text: { es: "A) Que no ha respondido adecuadamente a una circunstancia del tránsito por falta de práctica en la conducción.", ru: "А) Вы не отреагировали адекватно на дорожную ситуацию из-за отсутствия опыта вождения." },
				correct: false,
			},
			{
				text: { es: "B) Que ha realizado un acto con su vehículo que las reglas de prudencia indican no hacer, o sea, que ha actuado peligrosamente.", ru: "Б) Что он совершил на своем транспортном средстве действие, которое правила благоразумия предписывают не совершать, то есть что он действовал опасно." },
				correct: false,
			},
			{
				text: { es: "C) Que ha actuado no conforme a las exigencias de la Ley.", ru: "В) Что он действовал не в соответствии с требованиями Закона." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Frente a un control de tránsito en CABA, si la autoridad realiza una infracción ante una falta cometida por un conductor, ¿dónde puede efectuarse el pago de la multa por dicha infracción?", ru: "Если столкнувшись с контролем дорожного движения в CABA, если орган власти совершает нарушение за правонарушение, совершенное водителем, где может быть уплачен штраф за указанное нарушение?" },
		options: [
			{
				text: { es: "A) En ese mismo momento y ante la Autoridad de Control si ésta lo requiere.", ru: "А) В тот же момент и перед Контролирующим органом, если он того потребует." },
				correct: false,
			},
			{
				text: { es: "B) Ante la oficina de la Dirección General de Administración de Infracciones que corresponda.", ru: "Б) Перед соответствующим отделением Главного управления по административным правонарушениям." },
				correct: true,
			},
			{ text: { es: "C) Ambas respuestas, la A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: false },
		],
	},
	{
		text: { es: "Al tener la licencia vencida, ¿por cuánto tiempo puede seguir conduciendo sin estar en infracción?", ru: "Если у вас истек срок действия водительских прав, как долго вы можете продолжать водить машину, не нарушая правил?" },
		options: [
			{ text: { es: "A) 30 días corridos desde su vencimiento.", ru: "А) 30 календарных дней с момента истечения срока действия." }, correct: false },
			{ text: { es: "B) Hasta las 00 horas del día de cumpleaños.", ru: "Б) До полуночи в день рождения." }, correct: false },
			{
				text: { es: "C) No está permitido conducir con la licencia vencida, excepto que el vencimiento fuese un día inhábil, en cuyo caso se traslada al día hábil siguiente.", ru: "В) Не разрешается управлять автомобилем с истекшим сроком действия прав, за исключением случаев, когда истечение срока действия приходится на нерабочий день, и в этом случае он переносится на следующий рабочий день." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En caso de comprobar una falta, ¿puede una gente de tránsito retener la licencia de conducir?", ru: "Если нарушение будет доказано, может ли сотрудник ГИБДД сохранить водительское удостоверение?" },
		options: [
			{ text: { es: "A) No, porque es un documento personal.", ru: "А) Нет, потому что это личный документ." }, correct: false },
			{
				text: { es: "B) Sólo en los casos que la normativa vigente así lo indique.", ru: "Б) Только в тех случаях, когда это предусмотрено действующим законодательством." },
				correct: true,
			},
			{
				text: { es: "C) Sólo en casos de incidentes que involucren a terceros.", ru: "В) Только в случаях инцидентов с участием третьих лиц." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Cuando se vence la licencia de conducir, ¿cuánto tiempo puede transcurrir para su renovación antes de que se necesite tramitarla como si fuese un otorgamiento?", ru: "Когда срок действия водительских прав истекает, сколько времени может занять их продление, прежде чем их нужно будет обработать так, как если бы они были выданы?" },
		options: [
			{ text: { es: "A) 30 días corridos desde su vencimiento.", ru: "А) 30 календарных дней с момента истечения срока действия." }, correct: false },
			{
				text: { es: "B) Para que se la pueda renovar, siempre debe hacerse antes de su vencimiento. Una vez vencida se la debe tramitar como licencia nueva.", ru: "Б) Чтобы его можно было продлить, это всегда нужно делать до истечения его срока действия. По истечении срока действия ее необходимо оформить как новую лицензию." },
				correct: false,
			},
			{
				text: { es: "C) No debe superar el año desde su vencimiento.", ru: "В) Срок действия не должен превышать одного года с момента истечения срока его действия." },
				correct: true,
			},
		],
	},
	{
		text: { es: "El certificado del seguro de responsabilidad civil es obligatorio llevarlo ÚNICAMENTE cuando se conduce por vías interurbanas.", ru: "Свидетельство страхования гражданской ответственности является обязательным ТОЛЬКО при движении по междугородным дорогам." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "Al sufrir la pérdida de la placa de dominio de un vehículo, ¿dónde se puede solicitar su reposición?", ru: "Если вы потеряли номерной знак автомобиля, где вы можете потребовать его замену?" },
		options: [
			{
				text: { es: "A) Se la puede solicitar en cualquier establecimiento comercial que la realice.", ru: "А) Вы можете запросить его в любом коммерческом учреждении, которое его осуществляет." },
				correct: false,
			},
			{
				text: { es: "B) Se la debe solicitar en el Registro Nacional de la Propiedad del Automotor que corresponde al vehículo.", ru: "Б) Его необходимо запросить в Национальном реестре автомобильной собственности, соответствующей транспортному средству." },
				correct: true,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La ubicación y posición de las placas de dominio del vehículo, ¿puede sufrir algún tipo de modificación?", ru: "Могут ли быть изменены расположение и положение номерных знаков транспортного средства?" },
		options: [
			{
				text: { es: "A) Sólo pueden, eventualmente, ampliarse para mejorar su visibilidad.", ru: "А) Со временем их можно будет расширить только для улучшения их видимости." },
				correct: false,
			},
			{
				text: { es: "B) No, deben estar colocadas en el lugar y deforma reglamentaria.", ru: "Б) Нет, они должны быть размещены на своем месте и в нормативном порядке." },
				correct: true,
			},
			{
				text: { es: "C) Sólo está prohibido modificar la placa de dominio trasera, no así la delantera.", ru: "В) Запрещается модифицировать только заднюю панель управления, но не переднюю." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuál de las siguientes opciones está directamente vinculada a la prevención y reducción de siniestros viales?", ru: "Какой из следующих вариантов напрямую связан с предотвращением и сокращением дорожно-транспортных происшествий?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_111_pregunta.jpg",
		options: [
			{ text: { es: "A) Opción A.", ru: "А) Вариант А." }, correct: false },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: true },
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: false },
		],
	},
	{
		text: { es: "¿En qué consiste el Sistema de Evaluación Permanente de Conductores (Scoring)?", ru: "Что такое постоянная система оценки водителей (подсчет баллов)?" },
		options: [
			{
				text: { es: "A) En la asignación de un puntaje para cada conductor, al que se le irá restando puntos por infracciones cometidas.", ru: "А) При присвоении каждому гонщику балла, из которого будут вычитаться баллы за допущенные нарушения." },
				correct: true,
			},
			{
				text: { es: "B) La obligación de los conductores a realizar un curso vial anual.", ru: "Б) Обязанность водителей проходить ежегодный дорожный курс." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son incorrectas.", ru: "В) Оба ответа А и Б неверны." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Consumir cuál de estas sustancias pueden afectar la capacidad para conducir?", ru: "Употребление каких из этих веществ может повлиять на способность управлять автомобилем?" },
		options: [
			{
				text: { es: "A) Las drogas ilegales y algunas legales (como el alcohol y algunos medicamentos).", ru: "А) Незаконные и некоторые легальные наркотики (например, алкоголь и некоторые лекарства)." },
				correct: true,
			},
			{ text: { es: "B) Sólo las drogas ilegales.", ru: "Б) Только нелегальные наркотики." }, correct: false },
			{
				text: { es: "C) Todo tipo de drogas (las legales e ilegales).", ru: "В) Все виды наркотиков (легальные и нелегальные)." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La persona que conduce bajo los efectos de estupefacientes...", ru: "Человек, управляющий автомобилем в состоянии наркотического опьянения..." },
		options: [
			{
				text: { es: "A) Se pone en grave riesgo a sí mismo y a todos los que lo rodean.", ru: "А) Он подвергает себя и всех окружающих серьезному риску." },
				correct: true,
			},
			{ text: { es: "B) Sólo pone en riesgo su propia vida.", ru: "Б) Он подвергает риску только свою жизнь." }, correct: false },
			{ text: { es: "C) Al estar desinhibido, asume menos riesgos.", ru: "В) Будучи раскованным, вы меньше рискуете." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál de estas sustancias pueden afectar negativamente la capacidad de conducir?", ru: "Какие из этих веществ могут отрицательно повлиять на способность управлять автомобилем?" },
		options: [
			{
				text: { es: "A) Todos los medicamentos, de venta libre, que no necesitan receta.", ru: "А) Все лекарства, отпускаемые без рецепта, не требующие рецепта." },
				correct: false,
			},
			{
				text: { es: "B) Todos los medicamentos con efectos sedantes.", ru: "Б) Все лекарства с седативным действием." },
				correct: true,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: false,
			},
		],
	},
	{
		text: { es: "El consumo de medicamentos, ¿puede afectar la capacidad de conducir?", ru: "Может ли прием лекарств повлиять на способность водить машину?" },
		options: [
			{ text: { es: "A) Siempre.", ru: "А) Всегда." }, correct: false },
			{ text: { es: "B) Nunca.", ru: "Б) Никогда." }, correct: false },
			{ text: { es: "C) Depende del tipo de medicamento.", ru: "В) Это зависит от типа лекарства." }, correct: true },
		],
	},
	{
		text: { es: "Por los efectos que provoca, el consumo de drogas ilegales no está permitido al momento de conducir; mientras que las drogas legales nunca afectan negativamente la capacidad de conducir.", ru: "Из-за эффектов, которые он вызывает, употребление запрещенных наркотиков во время вождения запрещено; в то время как легальные наркотики никогда негативно не влияют на способность водить машину." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "Cuando se consume alcohol, ¿se pueden producir alteraciones en la visión?", ru: "Могут ли произойти изменения зрения при употреблении алкоголя?" },
		options: [
			{ text: { es: "A) Sí.", ru: "Так." }, correct: true },
			{
				text: { es: "B) No, solamente afecta a la capacidad motora.", ru: "Б) Нет, это влияет только на двигательные способности." },
				correct: false,
			},
			{
				text: { es: "C) Sólo cuando se tiene más de 1 gramo de alcohol por litro de sangre.", ru: "В) Только если у вас более 1 грамма алкоголя на литр крови." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Una vez que dejó de ingerir alcohol, ¿qué sucede con la concentración de alcohol que tiene en su organismo?", ru: "Как только вы перестанете употреблять алкоголь, что произойдет с концентрацией алкоголя в вашем организме?" },
		options: [
			{ text: { es: "A) Comienza a disminuir de forma inmediata.", ru: "А) Сразу начинает уменьшаться." }, correct: false },
			{
				text: { es: "B) Continúa subiendo durante 1 hora y luego comienza a descender paulatinamente.", ru: "Б) Продолжает подниматься в течение 1 часа, а затем начинает постепенно опускаться." },
				correct: true,
			},
			{
				text: { es: "C) Se mantiene en el mismo valor durante 1 hora y luego comienza a descender.", ru: "В) Остается на одном и том же значении в течение 1 часа, а затем начинает уменьшаться." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Consumir cerveza influye en la conducción de un vehículo, haciendo que el conductor reduzca su capacidad de reacción y aumentando el tiempo necesario para responder ante un estímulo.", ru: "Употребление пива влияет на вождение автомобиля, вызывая у водителя снижение способности реакции и увеличивая время, необходимое для реагирования на раздражитель." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Conducir al día siguiente de una noche de consumo excesivo de alcohol es riesgoso porque:", ru: "Вождение автомобиля на следующий день после ночи, проведенной в пьяном виде, рискованно, потому что:" },
		options: [
			{
				text: { es: "A) Los efectos del alcohol no terminan con la ingesta, sino que se extienden hasta haberlo eliminado del organismo.", ru: "А) Действие алкоголя не заканчивается при приеме внутрь, а продолжается до тех пор, пока он не будет выведен из организма." },
				correct: false,
			},
			{
				text: { es: "B) Conducir con resaca es equiparable, por sus efectos en el organismo, a conducir alcoholizado.", ru: "Б) Вождение автомобиля в состоянии похмелья по своему воздействию на организм сравнимо с вождением автомобиля в нетрезвом виде." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿La resaca tiene efectos en el organismo que puedan afectar la conducción?", ru: "Оказывает ли похмелье воздействие на организм, которое может повлиять на вождение автомобиля?" },
		options: [
			{
				text: { es: "A) Sí, pero sólo cuando la bebida alcohólica que se ingirió tiene un alto grado de concentración.", ru: "А) Да, но только в том случае, если употребляемый алкогольный напиток имеет высокую степень концентрации." },
				correct: false,
			},
			{
				text: { es: "B) No, el nivel de alcohol se ve reducido en cuestión de horas, por ello conducir con resaca no altera las percepciones.", ru: "Б) Нет, уровень алкоголя снижается за считанные часы, поэтому вождение с похмелья не меняет восприятия." },
				correct: false,
			},
			{
				text: { es: "C) Sí, puede afectar la coordinación, la atención y el tiempo de reacción.", ru: "В) Да, это может повлиять на координацию, внимание и время реакции." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Es peligroso conducir con resaca?", ru: "Опасно ли водить машину с похмелья?" },
		options: [
			{
				text: { es: "A) Sí, es peligroso porque tiene efectos en el organismo.", ru: "А) Да, это опасно, поскольку оказывает воздействие на организм." },
				correct: true,
			},
			{
				text: { es: "B) No, ya que los efectos del alcohol aparecen durante las primeras horas de su ingesta.", ru: "Б) Нет, поскольку действие алкоголя проявляется в первые часы приема." },
				correct: false,
			},
			{
				text: { es: "C) No, ya que los efectos de la resaca no intervienen en la conducción.", ru: "В) Нет, поскольку последствия похмелья не мешают управлять автомобилем." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si un conductor de un automóvil particular obtiene el siguiente resultado en un control de alcoholemia realizado en la Ciudad Autónoma de Buenos Aires, ¿cómo debe proceder la autoridad de control de tránsito?", ru: "Если водитель частного автомобиля при проверке алкотестером, проведенной в автономном городе Буэнос-Айрес, получает следующий результат, как следует действовать органу управления дорожным движением?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_128_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sancionar la falta administrativa y contravencional, retener la licencia de conducir y remitir el vehículo.", ru: "А) Наказать административное правонарушение, сохранить водительское удостоверение и отправить транспортное средство." },
				correct: true,
			},
			{
				text: { es: "B) Esperar un tiempo prudencial y realizar una contraprueba, a la espera de que descienda la graduación alcohólica.", ru: "Б) Подождите разумное время и проведите контртест, ожидая снижения содержания алкоголя." },
				correct: false,
			},
			{
				text: { es: "C) Darle la opción al conductor de llamar a un tercero para que se haga responsable de la conducción del vehículo.", ru: "В) Предоставьте водителю возможность вызвать третье лицо, которое будет отвечать за управление транспортным средством." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si el conductor de un vehículo se niega a realizar este test, ¿constituye esto una falta?", ru: "Если водитель транспортного средства отказывается сдавать этот тест, является ли это правонарушением?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_129_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sólo si se ha participado de un siniestro vial.", ru: "А) Только если вы участвовали в дорожно-транспортном происшествии." },
				correct: false,
			},
			{
				text: { es: "B) No. Sólo la prueba positiva, efectivamente realizada, se considera una falta.", ru: "Б) Нет. Только фактически проведенный положительный тест считается ошибкой." },
				correct: false,
			},
			{
				text: { es: "C) Sí, la misma se toma como una presunción de alcoholemia positiva.", ru: "В) Да, это считается презумпцией положительного уровня алкоголя." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Frente a la negativa por parte del conductor a realizar una prueba de alcoholemia, ¿el agente de control podrá prohibirle continuar conduciendo?", ru: "Если водитель отказывается пройти алкотестер, может ли контролер запретить ему продолжать управлять автомобилем?" },
		options: [
			{
				text: { es: "A) Sí, ya que se presume el estado de alcoholemia positiva.", ru: "А) Да, поскольку предполагается положительный уровень алкоголя." },
				correct: false,
			},
			{
				text: { es: "B) Sí, deberá ordenar la remoción del vehículo.", ru: "Б) Да, вы должны заказать эвакуацию автомобиля." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Si se va a conducir por un largo tiempo, lo recomendable es dormir la noche anterior...", ru: "Если вы собираетесь ехать на долгое время, желательно поспать накануне..." },
		options: [
			{ text: { es: "A) Aproximadamente 8 horas.", ru: "А) Примерно 8 часов." }, correct: true },
			{ text: { es: "B) Al menos 4 horas.", ru: "Б) Не менее 4 часов." }, correct: false },
			{
				text: { es: "C) Algunas horas, su cantidad no influye en la conducción ya que lo importante es realizar paradas de descanso.", ru: "В) В некоторые часы их количество не влияет на вождение, поскольку главное – делать остановки для отдыха." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Estar 17 horas despierto provoca tener el mismo nivel de reacción que una persona con un nivel de alcohol en sangre mayor al permitido por Ley?", ru: "Вызывает ли у вас бодрствование в течение 17 часов такой же уровень реакции, как у человека, у которого уровень алкоголя в крови превышает разрешенный законом?" },
		options: [
			{
				text: { es: "A) Sí, ya que ambas condiciones aumentan el tiempo de reacción.", ru: "А) Да, поскольку оба условия увеличивают время реакции." },
				correct: true,
			},
			{
				text: { es: "B) No, ya que sólo tener alcoholemia positiva aumenta el tiempo de reacción.", ru: "Б) Нет, поскольку только положительный уровень алкоголя в крови увеличивает время реакции." },
				correct: false,
			},
			{
				text: { es: "C) No, el descanso no tiene nada que ver con el consumo de alcohol.", ru: "В) Нет, отдых не имеет ничего общего с употреблением алкоголя." },
				correct: false,
			},
		],
	},
	{
		text: { es: "El cansancio puede verse inducido por ingerir:", ru: "Усталость может быть вызвана приемом внутрь:" },
		options: [
			{ text: { es: "A) Bebidas alcohólicas.", ru: "А) Алкогольные напитки." }, correct: false },
			{ text: { es: "B) Comidas abundantes.", ru: "Б) Обильное питание." }, correct: false },
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Cuáles de éstos son los síntomas que advierten sobre la fatiga en la conducción?", ru: "Какие из перечисленных симптомов предупреждают об усталости во время вождения?" },
		options: [
			{ text: { es: "A) La sensación de euforia.", ru: "А) Чувство эйфории." }, correct: false },
			{
				text: { es: "B) La visión borrosa y el aumento del número y duración de parpadeos.", ru: "Б) Затуманивание зрения и увеличение количества и продолжительности морганий." },
				correct: true,
			},
			{
				text: { es: "C) No realizar movimientos en el asiento, ni cambios de postura.", ru: "В) Не делайте движений на сиденье и не меняйте позу." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Por qué es peligroso conducir cansado?", ru: "Почему опасно водить машину уставшим?" },
		options: [
			{
				text: { es: "A) Porque reduce la capacidad de reacción y aumenta el tiempo necesario para responder ante un estímulo.", ru: "А) Потому что это снижает способность реакции и увеличивает время, необходимое для реагирования на раздражитель." },
				correct: true,
			},
			{ text: { es: "B) Porque se circula más rápido.", ru: "Б) Потому что он циркулирует быстрее." }, correct: false },
			{ text: { es: "C) Porque el viaje dura más.", ru: "В) Потому что поездка длится дольше." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué consecuencias tiene conducir habiendo dormido pocas horas previamente?", ru: "Каковы последствия вождения автомобиля, если вы поспали всего несколько часов назад?" },
		options: [
			{
				text: { es: "A) Reduce la capacidad de reacción y el estado de alerta.", ru: "А) Снижает реакцию и внимательность." },
				correct: false,
			},
			{
				text: { es: "B) Predispone a tomar malas decisiones, poniendo en riesgo la vida.", ru: "Б) Предрасполагает вас к принятию неправильных решений, подвергая свою жизнь риску." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Para evitar o retrasar la aparición de la fatiga, es aconsejable que el conductor:", ru: "Чтобы избежать или отсрочить наступление усталости, водителю желательно:" },
		options: [
			{ text: { es: "A) Escuche música a alto volúmen.", ru: "А) Слушайте музыку на высокой громкости." }, correct: false },
			{
				text: { es: "B) Mantenga el interior del vehículo a una temperatura superior a 25 °C.", ru: "Б) Поддерживайте температуру в салоне автомобиля выше 25°C." },
				correct: false,
			},
			{
				text: { es: "C) Mantenga bien ventilado el interior del vehículo.", ru: "В) Обеспечьте хорошую вентиляцию салона автомобиля." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Puede afectar negativamente la conducción, si el acompañante comienza una discusión con el conductor o con otra persona de la vía pública?", ru: "Может ли это отразиться на вождении, если пассажир начнет спорить с водителем или другим человеком на дороге?" },
		options: [
			{
				text: { es: "A) Sólo si es con el conductor. Si la discusión es con otra persona, lo mantiene en alerta ya que la tensión evita la somnolencia.", ru: "А) Только если он с водителем. Если разговор ведется с другим человеком, это держит вас в напряжении, поскольку напряжение предотвращает сонливость." },
				correct: false,
			},
			{
				text: { es: "B) Sí, puede entorpecer su capacidad de atención al contexto, ya que las discusiones generan un estado de estrés.", ru: "Б) Да, это может помешать вам обратить внимание на контекст, поскольку дискуссии вызывают состояние стресса." },
				correct: true,
			},
			{
				text: { es: "C) No genera ningún efecto, siempre y cuando el conductor esté en condiciones legales para conducir.", ru: "В) Это не имеет никакого эффекта, пока водитель имеет законное право управлять автомобилем." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Bajo los efectos del estrés, la conducción se vuelve:", ru: "Под воздействием стресса вождение становится:" },
		options: [
			{ text: { es: "A) Más temeraria.", ru: "А) Более безрассудный." }, correct: false },
			{ text: { es: "B) Menos segura.", ru: "Б) Менее безопасно." }, correct: false },
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "El estrés no necesariamente puede alterar las capacidades para conducir de manera segura.", ru: "Стресс не обязательно может повлиять на способность безопасного вождения." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál es el tiempo promedio de reacción de un conductor desde que percibe un peligro hasta que acciona el freno?", ru: "Каково среднее время реакции водителя с момента ощущения опасности до момента нажатия на тормоз?" },
		options: [
			{ text: { es: "A) Aproximadamente 1 segundo.", ru: "А) Примерно 1 секунда." }, correct: true },
			{ text: { es: "B) Entre 2 y 3 segundos.", ru: "Б) От 2 до 3 секунд." }, correct: false },
			{
				text: { es: "C) Es inmediato, no transcurre tiempo entre estas acciones.", ru: "В) Немедленно, между этими действиями не проходит времени." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Durante esta situación, ¿es riesgoso que el conductor utilice el teléfono celular?", ru: "Опасно ли в этой ситуации водителю пользоваться мобильным телефоном?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_146_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, ya que no hay otros vehículos junto a él.", ru: "А) Нет, поскольку рядом с ним нет других транспортных средств." },
				correct: false,
			},
			{
				text: { es: "B) Sí, ya que a pesar de estar detenido, está en la vía de circulación y su atención no está dirigida al contexto.", ru: "Б) Да, поскольку, несмотря на остановку, он находится на полосе движения и его внимание не направлено на контекст." },
				correct: true,
			},
			{
				text: { es: "C) No, ya que el vehículo no está en movimiento.", ru: "В) Нет, поскольку транспортное средство не движется." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuál de estos sistemas de comunicación telefónica no es considerado riesgoso al momento de conducir un vehículo?", ru: "Какая из этих систем телефонной связи не считается опасной при управлении транспортным средством?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_146_pregunta.jpg",
		options: [
			{
				text: { es: "A) Opción A. Ya que al utilizar un sólo auricular la audición no se encuentra afectada.", ru: "А) Вариант А. Так как при использовании только одного наушника слух не страдает." },
				correct: false,
			},
			{
				text: { es: "B) Opción B. Ya que al activar el manos libres las manos quedan disponibles para la conducción.", ru: "Б) Вариант Б. Так как при активации громкой связи ваши руки доступны для вождения." },
				correct: false,
			},
			{ text: { es: "C) Ambos sistemas son riesgosos.", ru: "В) Обе системы рискованны." }, correct: true },
		],
	},
	{
		text: { es: "La siguiente acción del conductor, ¿es considerada un factor de riesgo?", ru: "Является ли следующее действие водителя фактором риска?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_147_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, ya que el conductor no está utilizando sus manos para mantener una comunicación telefónica.", ru: "А) Нет, поскольку водитель не использует руки для поддержания телефонной связи." },
				correct: false,
			},
			{
				text: { es: "B) Sí, sólo cuando circula a altas velocidades.", ru: "Б) Да, только при движении на высоких скоростях." },
				correct: false,
			},
			{
				text: { es: "C) Sí, porque interfiere en su atención al contexto.", ru: "В) Да, потому что это мешает вашему вниманию к контексту." },
				correct: true,
			},
		],
	},
	{
		text: { es: "La siguiente acción del conductor es riesgosa porque:", ru: "Следующие действия водителя являются рискованными, поскольку:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_148_pregunta.jpg",
		options: [
			{
				text: { es: "A) Disminuye su capacidad atencional, limita el sentido de la audición, reduce la capacidad de reacción y aumenta el tiempo necesario para responder ante un estímulo.", ru: "А) Это снижает способность внимания, ограничивает слух, снижает способность реакции и увеличивает время, необходимое для реакции на раздражитель." },
				correct: false,
			},
			{
				text: { es: "B) El conductor debe mantener ambas manos comprometidas en la acción de conducir y al manipularlo, reduciría su capacidad para maniobrar.", ru: "Б) Водитель должен держать обе руки во время вождения, и манипулирование ими может снизить способность водителя маневрировать." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Si un conductor necesita realizar una llamada de urgencia con el teléfono celular, ¿qué debe hacer para no generar una situación de riesgo en la vía pública?", ru: "Если водителю необходимо позвонить в службу экстренной помощи по мобильному телефону, что ему следует сделать, чтобы не создать опасную ситуацию на дорогах общего пользования?" },
		options: [
			{
				text: { es: "A) Colocar balizas y detenerse en un lugar donde esté permitido.", ru: "А) Установить маяки и остановиться в разрешенном месте." },
				correct: true,
			},
			{
				text: { es: "B) Ocupar el carril derecho, para circular a baja velocidad, y utilizar las balizas.", ru: "Б) Займите правую полосу, двигайтесь на низкой скорости и пользуйтесь разметкой." },
				correct: false,
			},
			{
				text: { es: "C) Al tratarse de una llamada de urgencia, no importa donde se realice.", ru: "В) Поскольку это вызов службы экстренной помощи, не имеет значения, где он сделан." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La presente conducta, ¿es riesgosa al momento de conducir?", ru: "Опасно ли такое поведение при вождении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_150_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, porque es considerado un factor de distracción.", ru: "А) Да, потому что это считается отвлекающим фактором." },
				correct: true,
			},
			{
				text: { es: "B) Únicamente si se circula a altas velocidades.", ru: "Б) Только если вы едете на высокой скорости." },
				correct: false,
			},
			{
				text: { es: "C) Al contrario, ayuda a mantener la atención en la conducción.", ru: "В) Наоборот, помогает сохранять внимание во время вождения." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La acción que se presenta en la imagen es considerada riesgosa para la conducción de un vehículo.", ru: "Представленное на изображении действие считается рискованным для управления транспортным средством." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_151_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Indique el orden de prioridad normativo que debe respetar (de mayor a menor jerarquía):", ru: "Укажите порядок приоритетов регулирования, которые необходимо соблюдать (от высшего к низшему иерархическому принципу):" },
		options: [
			{
				text: { es: "A) Normas legales de carácter general; Señalización; Indicaciones de la autoridad competente", ru: "А) Общие правовые нормы; сигнализация; Указания компетентного органа" },
				correct: false,
			},
			{
				text: { es: "B) Indicaciones de la autoridad competente; Señalización; Normas legales de carácter general.", ru: "Б) Указания компетентного органа; сигнализация; Общие правовые нормы." },
				correct: true,
			},
			{
				text: { es: "C) Señalización; Normas legales de carácter general; Indicaciones de la autoridad competente.", ru: "В) Вывески; Общие правовые нормы; Указания компетентного органа." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si al llegar a un cruce se presentan estas 3 señales, ¿cuál de ellas tiene prioridad normativa por sobre las demás?", ru: "Если эти три знака представлены при подъезде к перекрестку, какой из них имеет нормативный приоритет перед остальными?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_153_pregunta.jpg",
		options: [
			{ text: { es: "A) La opción A.", ru: "А) Вариант А." }, correct: false },
			{ text: { es: "B) La opción B.", ru: "Б) Вариант Б." }, correct: false },
			{ text: { es: "C) La opción C.", ru: "В) Вариант С." }, correct: true },
		],
	},
	{
		text: { es: "Como conductor, ¿qué debe realizar frente a la siguiente situación?", ru: "Как водитель, что вам следует делать в следующей ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_154_pregunta.jpg",
		options: [
			{
				text: { es: "A) Avanzar porque la luz verde del semáforo lo habilita.", ru: "А) Двигайтесь вперед, потому что зеленый свет светофора позволяет это сделать." },
				correct: false,
			},
			{
				text: { es: "B) Detenerse y esperar a la indicación del agente de tránsito para avanzar.", ru: "Б) Остановиться и дождаться указания сотрудника ГИБДД двигаться вперед." },
				correct: true,
			},
			{
				text: { es: "C) Avanzar sólo si no pasan vehículos en la intersección.", ru: "В) Двигайтесь вперед только в том случае, если на перекрестке не проезжают транспортные средства." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué está indicando el agente de tránsito al realizar esta señal a un conductor?", ru: "Что указывает сотрудник ГИБДД, подавая водителю этот сигнал?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_155_pregunta.jpg",
		options: [
			{ text: { es: "A) Que circule con precaución.", ru: "А) Ездите осторожно." }, correct: false },
			{ text: { es: "B) Que detenga el vehículo.", ru: "Б) Остановить автомобиль." }, correct: true },
			{ text: { es: "C) Que continúe avanzando.", ru: "В) Продолжайте двигаться вперед." }, correct: false },
		],
	},
	{
		text: { es: "Los Agentes de Tránsito pueden proceder a la detención de un vehículo únicamente con la presencia de personal policial.", ru: "Сотрудники ГИБДД могут приступить к остановке транспортного средства только в присутствии сотрудников полиции." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "La señalización transitoria se encuentra como prioridad normativa sobre los semáforos, si es que modifica el régimen normal de uso de la vía.", ru: "Временная сигнализация имеет нормативный приоритет перед светофорами, если она изменяет обычный режим использования дорог." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Si al circular por una vía y la persona señalada le indica detenerse, ¿está obligado usted a obedecer?", ru: "Если при движении по дороге поданный сигнал человек говорит вам остановиться, обязаны ли вы подчиниться?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_157_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, porque al ser personal de obra está autorizado a regular el paso de vehículos en el tramo donde están trabajando.", ru: "А) Да, потому что как строители они уполномочены регулировать проезд транспортных средств на участке, где они работают." },
				correct: true,
			},
			{
				text: { es: "B) Sólo si se percibe una situación riesgosa ya que el personal de obra no tiene la autoridad legal para realizar dicha indicación.", ru: "Б) Только в том случае, если осознается рискованная ситуация, поскольку строительный персонал не имеет юридических полномочий делать такие указания." },
				correct: false,
			},
			{
				text: { es: "C) No, porque no tiene autoridad ya que la Ley sólo delega dicha función a los agentes de tránsito.", ru: "В) Нет, потому что не имеет полномочий, поскольку Закон делегирует эту функцию только транспортным агентам." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si se encuentra en esta situación y el personal ferroviario le indica que avance, ¿qué debe hacer?", ru: "Если вы оказались в такой ситуации и сотрудники железной дороги велят вам двигаться вперед, что вам следует делать?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_158_pregunta.jpg",
		options: [
			{
				text: { es: "A) Avanzar porque el personal ferroviario está autorizado a regular el paso de vehículos.", ru: "А) Двигайтесь вперед, поскольку железнодорожный персонал имеет право регулировать проезд транспортных средств." },
				correct: true,
			},
			{
				text: { es: "B) Detenerme y esperar hasta que la barrera se levante porque el personal ferroviario no tiene la autoridad legal para realizar dicha indicación.", ru: "Б) Остановиться и дождаться, пока шлагбаум поднимется, поскольку железнодорожный персонал не имеет законных полномочий делать такое указание." },
				correct: false,
			},
			{
				text: { es: "C) Detenerme y esperar hasta que la barrera se levante, salvo que la indicación sea realizada por un agente de tránsito ya que es la única autoridad competente.", ru: "В) Остановиться и подождать, пока шлагбаум не поднимется, за исключением случаев, когда указание дает сотрудник дорожного движения, поскольку он является единственным компетентным органом." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indican las señales transitorias naranjas ubicadas en la calzada de la presente imagen?", ru: "Что обозначают оранжевые переходные знаки, расположенные на дороге на этом изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_159_pregunta.jpg",
		options: [
			{
				text: { es: "A) Refuerzan el significado de las líneas discontinuas del carril porque es una zona peligrosa.", ru: "А) Они усиливают значение прерывистых полос движения, поскольку это опасная зона." },
				correct: false,
			},
			{
				text: { es: "B) Nada, no son señales de circulación y es ilegal su colocación.", ru: "Б) Ничего, это не дорожные знаки и их размещение незаконно." },
				correct: false,
			},
			{
				text: { es: "C) La prohibición de sobrepasar la línea imaginaria que las une.", ru: "В) Запрет превышения воображаемой линии, объединяющей их." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Las señales transitorias señalizan la ejecución de trabajos de construcción y mantenimiento en la vía, o en zonas próximas a las mismas:", ru: "Временные знаки обозначают выполнение строительных и ремонтных работ на дороге или на прилегающих к ней территориях:" },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué tipo de señal es la siguiente imagen?", ru: "Какой тип сигнала изображен на следующем изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_162_pregunta.jpg",
		options: [
			{ text: { es: "A) Reglamentaria.", ru: "А) Регуляторный." }, correct: false },
			{ text: { es: "B) Transitoria.", ru: "Б) Преходящий." }, correct: true },
			{ text: { es: "C) Informativa.", ru: "В) Информативный." }, correct: false },
		],
	},
	{
		text: { es: "Una indicación puede estar expresada con una señal vertical o con una demarcación horizontal, ya que ambas tienen el mismo significado y orden jerárquico.", ru: "Указание может быть выражено вертикальным знаком или горизонтальным разграничением, поскольку оба имеют одно и то же значение и иерархический порядок." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Si al conducir un vehículo se encuentra en una intersección con esta señalización intermitente, ¿qué actitud debe tomar?", ru: "Если, управляя транспортным средством, вы оказались на перекрестке с этим мигающим сигналом, какую позицию вам следует занять?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_163_pregunta.jpg",
		options: [
			{
				text: { es: "A) Tengo la obligación de detener la marcha y cuando no haya más vehículos circulando por la arteria que cruza, puedo reiniciarla.", ru: "А) Я обязан остановить марш, и когда на пересекаемой артерии больше не будет транспортных средств, я могу возобновить его." },
				correct: false,
			},
			{
				text: { es: "B) Al tener prioridad, debo atravesarla rápidamente para no obstaculizar la vía.", ru: "Б) Поскольку у меня приоритет, я должен пересечь ее быстро, чтобы не загораживать дорогу." },
				correct: false,
			},
			{ text: { es: "C) Efectuar el cruce con máxima precaución.", ru: "В) Проводить переправу с максимальной осторожностью." }, correct: true },
		],
	},
	{
		text: { es: "Si al conducir un vehículo se encuentra en una intersección con esta señalización intermitente, ¿qué actitud debe tomar?", ru: "Если, управляя транспортным средством, вы оказались на перекрестке с этим мигающим сигналом, какую позицию вам следует занять?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_164_pregunta.jpg",
		options: [
			{
				text: { es: "A) Detener la marcha y realizar el cruce cuando se tenga la certeza de que no existe riesgo alguno.", ru: "А) Прекратите движение и перейдите дорогу, когда вы уверены, что риска нет." },
				correct: true,
			},
			{
				text: { es: "B) Al tener prioridad, debo atravesarla rápidamente para no obstaculizar la vía.", ru: "Б) Поскольку у меня приоритет, я должен пересечь ее быстро, чтобы не загораживать дорогу." },
				correct: false,
			},
			{
				text: { es: "C) Extremar precauciones al cruzar sin la necesidad de detenerme.", ru: "В) Примите крайние меры предосторожности при переходе без необходимости остановки." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Frente a esta situación, ¿qué debe hacer el conductor del vehículo señalado con el círculo rojo?", ru: "Что делать в такой ситуации водителю транспортного средства, отмеченного красным кружком?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_165_pregunta.jpg",
		options: [
			{
				text: { es: "A) Avanzar si es que el vehículo que cruza lo hace lentamente porque la prioridad de paso está dada por la luz verde.", ru: "А) Двигайтесь вперед, если транспортное средство движется медленно, потому что приоритет проезда отдается зеленым светом." },
				correct: false,
			},
			{
				text: { es: "B) No iniciar el cruce, hasta que el otro vehículo haya completado el suyo.", ru: "Б) Не начинайте переезд, пока другое транспортное средство не завершит переезд." },
				correct: true,
			},
			{
				text: { es: "C) Avanzar rápidamente si el vehículo que cruza todavía no llegó a mitad del cruce, de esa manera se deja libre la intersección.", ru: "В) Двигайтесь быстро, если пересекающее транспортное средство еще не дошло до середины перекрестка, оставляя перекресток свободным." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Cuando un semáforo cambia de luz roja a verde, está habilitando a reiniciar la marcha; no obstante ello, ¿qué precauciones se deben adoptar?", ru: "Когда цвет светофора меняется с красного на зеленый, вы можете возобновить движение; Однако какие меры предосторожности следует предпринять?" },
		options: [
			{
				text: { es: "A) No iniciar el cruce si no hay espacio para ubicar el vehículo del otro lado sin obstruir la circulación transversal.", ru: "А) Не начинайте переезд, если на другой стороне нет места, где можно было бы разместить транспортное средство, не препятствуя поперечному движению." },
				correct: false,
			},
			{
				text: { es: "B) Permitir, antes de avanzar, que complete el cruce otro vehículo o peatón que ya lo haya iniciado.", ru: "Б) Прежде чем двигаться вперед, разрешите другому транспортному средству или пешеходу, который уже начал завершать переход." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En materia de señalamiento horizontal, ¿qué se entiende por “isleta”?", ru: "С точки зрения горизонтальных вывесок, что подразумевается под «островком»?" },
		options: [
			{ text: { es: "A) Son las rotondas.", ru: "А) Это круговые перекрестки." }, correct: false },
			{
				text: { es: "B) Son los espacios reservados para estacionamiento exclusivo de motovehículos.", ru: "Б) Это места, предназначенные исключительно для парковки мотоциклов." },
				correct: false,
			},
			{
				text: { es: "C) Son las marcas canalizadoras de tránsito. No se puede traspasar o circular sobre ellas.", ru: "C) Это знаки направления трафика. Вы не можете пройти сквозь них или циркулировать над ними." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta demarcación amarilla en la calzada?", ru: "Что означает эта желтая разметка на дороге?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_168_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que es un sector destinado a la detención y al estacionamiento de vehículos.", ru: "А) Какой сектор предназначен для задержания и стоянки транспортных средств." },
				correct: false,
			},
			{
				text: { es: "B) Que se debe circular lentamente por su sector central.", ru: "Б) Что вам следует медленно перемещаться по его центральному сектору." },
				correct: false,
			},
			{ text: { es: "C) Que no se debe circular sobre ella.", ru: "В) Что по нему нельзя проезжать." }, correct: true },
		],
	},
	{
		text: { es: "¿Qué significa esta demarcación amarilla en la calzada?", ru: "Что означает эта желтая разметка на дороге?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_170_pregunta.jpg",
		options: [
			{
				text: { es: "A) Es una señalización que se utiliza únicamente para dividir los carriles de la vía.", ru: "А) Это знак, который используется только для разделения полос дороги." },
				correct: false,
			},
			{
				text: { es: "B) Indica, para ambos sentidos de circulación, que no debe ser traspasada ni se puede circular sobre ella.", ru: "Б) Указывает для обоих направлений циркуляции, что ее нельзя пересекать и над ней нельзя циркулировать." },
				correct: true,
			},
			{
				text: { es: "C) Significa que sólo pueden circular vehículos particulares.", ru: "В) Это означает, что передвигаться могут только частные транспортные средства." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En la siguiente imagen, ¿qué indican las líneas centrales de la calzada señaladas?", ru: "Что обозначают на следующем изображении обозначенные центральные линии дороги?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_171_pregunta.jpg",
		options: [
			{ text: { es: "A) Que se pueden traspasar.", ru: "А) Это можно передать." }, correct: true },
			{ text: { es: "B) Que está prohibido traspasarlas.", ru: "Б) Что их запрещено передавать." }, correct: false },
			{ text: { es: "C) Que es una zona de máximo peligro.", ru: "В) Что это зона максимальной опасности." }, correct: false },
		],
	},
	{
		text: { es: "Según la Ley Nº 2148, ¿qué indica la siguiente demarcación horizontal?", ru: "Что, согласно Закону № 2148, означает следующее горизонтальное разграничение?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_174_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que está prohibido estacionar, pudiendo efectuarse la detención para ascenso y descenso de pasajeros.", ru: "А) Что стоянка запрещена, а задержание может производиться при посадке и высадке пассажиров." },
				correct: false,
			},
			{
				text: { es: "B) Que es un espacio reservado al estacionamiento exclusivo de vehículos destinados al servicio de emergencia.", ru: "Б) Это место, отведенное исключительно для парковки автомобилей, предназначенных для экстренных служб." },
				correct: false,
			},
			{
				text: { es: "C) Que está prohibido estacionar o detenerse paralelo al cordón.", ru: "В) Запрещается парковаться или останавливаться параллельно бордюру." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Según la Ley N° 2148, ¿qué indica un cordón pintado de este color?", ru: "Согласно Закону № 2148, что означает шнур, окрашенный в этот цвет?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_175_pregunta.jpg",
		options: [
			{
				text: { es: "A) Área reservada de estacionamiento exclusivo de ciclorodados (bicicletas) y motovehículos.", ru: "А) Зарезервированная эксклюзивная парковка для велосипедов (велосипедов) и мотоциклов." },
				correct: true,
			},
			{
				text: { es: "B) Lugar reservado para ascenso y descenso de pasajeros.", ru: "Б) Место, предназначенное для посадки и высадки пассажиров." },
				correct: false,
			},
			{
				text: { es: "C) Zona exclusiva para carga y descarga de mercaderías.", ru: "В) Эксклюзивная зона для погрузки и разгрузки товаров." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Según la Ley Nº 2148, ¿qué indica la siguiente demarcación horizontal?", ru: "Что, согласно Закону № 2148, означает следующее горизонтальное разграничение?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_176_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que sólo está prohibido estacionar, pudiendo efectuarse detenciones.", ru: "А) Что запрещена только парковка, и могут быть произведены аресты." },
				correct: true,
			},
			{
				text: { es: "B) Que es un lugar reservado para el estacionamiento exclusivo de vehículos destinados al transporte de pasajeros.", ru: "Б) Место, отведенное для исключительной стоянки транспортных средств, предназначенных для перевозки пассажиров." },
				correct: false,
			},
			{
				text: { es: "C) Que está prohibido estacionar o detenerse al costado de la vereda.", ru: "В) Запрещается парковаться или останавливаться на обочине тротуара." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuál es la importancia del color de las señales viales?", ru: "Какое значение имеет цвет дорожных знаков?" },
		options: [
			{
				text: { es: "A) El color es para llamar la atención al conductor de categoría particular.", ru: "А) Цвет призван привлечь внимание к водителю определенной категории." },
				correct: false,
			},
			{
				text: { es: "B) El color es irrelevante para el conductor particular pero sí para el conductor profesional.", ru: "Б) Цвет не имеет значения для частного водителя, но не имеет значения для профессионального водителя." },
				correct: false,
			},
			{
				text: { es: "C) El color, además de su forma, brinda información al conductor sobre el trayecto de la vía por la cual circula.", ru: "В) Цвет, помимо своей формы, дает водителю информацию о маршруте дороги, по которой он едет." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Cuáles son las señales preventivas?", ru: "Каковы профилактические признаки?" },
		options: [
			{
				text: { es: "A) Aquellas que advierten la proximidad de una circunstancia o variación de la normalidad de la vía que puede resultar sorpresiva o peligrosa a la circulación.", ru: "А) Те, которые предупреждают о близости обстоятельств или отклонений в нормальном состоянии дороги, которые могут быть неожиданными или опасными для движения." },
				correct: true,
			},
			{
				text: { es: "B) Aquellas que no transmiten órdenes ni previenen sobre irregularidades o riesgos en la vía. Identifican, orientan y hacen referencia a servicios, lugares, etc.", ru: "Б) Те, которые не передают приказы и не предотвращают нарушения или риски на дороге. Они идентифицируют, направляют и ссылаются на услуги, места и т. д." },
				correct: false,
			},
			{
				text: { es: "C) Aquellas que transmiten órdenes específicas, de cumplimiento obligatorio en el lugar para el cual están destinadas.", ru: "В) Те, которые передают конкретные приказы, обязательные в том месте, для которого они предназначены." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indican las señales reglamentarias?", ru: "Что обозначают нормативные знаки?" },
		options: [
			{
				text: { es: "A) Advierten la proximidad de una circunstancia o variación de la normalidad de la vía que puede resultar sorpresiva o peligrosa a la circulación.", ru: "А) Они предупреждают о близости обстоятельств или отклонений в нормальном состоянии дороги, которые могут быть неожиданными или опасными для движения." },
				correct: false,
			},
			{
				text: { es: "B) Identifican, orientan y hacen referencia a servicios, lugares, etc.", ru: "Б) Они идентифицируют, направляют и ссылаются на услуги, места и т. д." },
				correct: false,
			},
			{
				text: { es: "C) Transmiten órdenes específicas, de cumplimiento obligatorio en el lugar para el cual están destinadas.", ru: "В) Передают конкретные приказы с обязательным соблюдением в том месте, для которого они предназначены." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Cuál de estas señales comunica “Prevención”?", ru: "Какой из этих сигналов означает «Профилактика»?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_180_pregunta.jpg",
		options: [
			{ text: { es: "A) La señal A", ru: "А) Сигнал А" }, correct: false },
			{ text: { es: "B) La señal B.", ru: "Б) Сигнал Б." }, correct: true },
			{ text: { es: "C) La señal C.", ru: "В) Сигнал С." }, correct: false },
		],
	},
	{
		text: { es: "¿De qué color es la cartelería de Permitido Estacionar?", ru: "Какого цвета знак «Разрешена парковка»?" },
		options: [
			{ text: { es: "A) Azul.", ru: "А) Синий." }, correct: true },
			{ text: { es: "B) Blanco.", ru: "Б) Белый." }, correct: false },
			{ text: { es: "C) Rojo.", ru: "В) Красный." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál de estas señales es Reglamentaria?", ru: "Какой из этих знаков является нормативным?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_182_pregunta.jpg",
		options: [
			{ text: { es: "A) La señal A.", ru: "А) Сигнал А." }, correct: false },
			{ text: { es: "B) La señal B.", ru: "Б) Сигнал Б." }, correct: true },
			{ text: { es: "C) La señal C.", ru: "В) Сигнал С." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál de estas señales es una señal reglamentaria?", ru: "Какой из этих знаков является нормативным знаком?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_183_pregunta.jpg",
		options: [
			{ text: { es: "A) La señal A.", ru: "А) Сигнал А." }, correct: false },
			{ text: { es: "B) La señal B.", ru: "Б) Сигнал Б." }, correct: false },
			{ text: { es: "C) La señal C.", ru: "В) Сигнал С." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál de estas señales es Informativa?", ru: "Какой из этих признаков является информативным?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_184_pregunta.jpg",
		options: [
			{ text: { es: "A) La señal A.", ru: "А) Сигнал А." }, correct: true },
			{ text: { es: "B) La señal B.", ru: "Б) Сигнал Б." }, correct: false },
			{ text: { es: "C) La señal C.", ru: "В) Сигнал С." }, correct: false },
		],
	},
	{
		text: { es: "Indique qué tipo de señal es la que a continuación se muestra:", ru: "Укажите, какой тип сигнала показан ниже:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_185_pregunta.jpg",
		options: [
			{ text: { es: "A) Preventiva.", ru: "А) Профилактический." }, correct: false },
			{ text: { es: "B) Reglamentaria.", ru: "Б) Регуляторный." }, correct: false },
			{ text: { es: "C) Informativa.", ru: "В) Информативный." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál de las siguientes imágenes, por forma y color, corresponde a la señal indicativa de una rotonda o pendiente pronunciada?", ru: "Какое из следующих изображений по форме и цвету соответствует знаку, обозначающему кольцевую развязку или крутой склон?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_186_pregunta.jpg",
		options: [
			{ text: { es: "A) Figura A.", ru: "А) Рисунок А." }, correct: false },
			{ text: { es: "B) Figura B.", ru: "Б) Рисунок Б." }, correct: false },
			{ text: { es: "C) Figura C.", ru: "В) Рисунок С." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál de las siguientes imágenes, por forma y color, corresponde a la señal indicativa de estar próximo a una zona afectada por obras?", ru: "Какое из следующих изображений по форме и цвету соответствует ориентировочному признаку близости к территории, охваченной строительством?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_187_pregunta.jpg",
		options: [
			{ text: { es: "A) Figura A.", ru: "А) Рисунок А." }, correct: false },
			{ text: { es: "B) Figura B.", ru: "Б) Рисунок Б." }, correct: true },
			{ text: { es: "C) Figura C.", ru: "В) Рисунок С." }, correct: false },
		],
	},
	{
		text: { es: "Frente a la siguiente situación de emergencia, ¿qué deben hacer los conductores que circulen en su proximidad?", ru: "Что следует делать водителям, едущим поблизости, в следующей чрезвычайной ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_188_pregunta.jpg",
		options: [
			{
				text: { es: "A) Aumentar la velocidad para no ser un obstáculo a este vehículo.", ru: "А) Увеличьте скорость, чтобы не мешать этому транспортному средству." },
				correct: false,
			},
			{
				text: { es: "B) Avisar a otros conductores de la presencia de este vehículo, usando repetidamente la bocina.", ru: "Б) Предупредите других водителей о присутствии этого транспортного средства, неоднократно используя звуковой сигнал." },
				correct: false,
			},
			{
				text: { es: "C) Dar lugar a este vehículo, despejar el carril de emergencias y si fuera necesario detenerse.", ru: "В) Уступите дорогу данному транспортному средству, освободите запасную полосу и при необходимости остановитесь." },
				correct: true,
			},
		],
	},
	{
		text: { es: "El siguiente símbolo indica que se trata de un carril que debe ser liberado cuando se aproxima un vehículo en emergencia.", ru: "Следующий символ указывает, что эту полосу необходимо освободить при приближении машины скорой помощи." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_189_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Frente a la siguiente situación de emergencia, ¿hacia qué sector es recomendable que se aparten los vehículos de la imagen para facilitar el paso a la ambulancia?", ru: "В связи со следующей чрезвычайной ситуацией, в сторону какого сектора рекомендуется отойти транспортным средствам на изображении, чтобы облегчить проезд машине скорой помощи?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_190_pregunta.jpg",
		options: [
			{ text: { es: "A) Ambos hacia su derecha.", ru: "А) Оба справа." }, correct: false },
			{
				text: { es: "B) El único que debería apartarse es el auto 2 hacia su derecha.", ru: "Б) Единственная машина, которая должна отъехать, это машина 2 справа от вас." },
				correct: false,
			},
			{
				text: { es: "C) El auto 1 hacia su izquierda y el 2 hacia su derecha.", ru: "В) Автомобиль 1 слева от вас, автомобиль 2 справа." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Frente a la siguiente situación de emergencia, ¿hacia qué sector es recomendable que se aparten los vehículos de la imagen para facilitar el paso a la ambulancia?", ru: "В связи со следующей чрезвычайной ситуацией, в сторону какого сектора рекомендуется отойти транспортным средствам на изображении, чтобы облегчить проезд машине скорой помощи?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_191_pregunta.jpg",
		options: [
			{
				text: { es: "A) El único que debería apartarse es el auto 2 hacia su derecha.", ru: "А) Единственная машина, которая должна отъехать, это машина 2 справа от вас." },
				correct: false,
			},
			{ text: { es: "B) Todos hacia su derecha.", ru: "Б) Каждый справа." }, correct: false },
			{
				text: { es: "C) El auto 1 hacia su izquierda, mientras que el 2 y 3 hacia su derecha.", ru: "В) Вагон 1 слева, а вагоны 2 и 3 справа." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Frente a la siguiente situación de emergencia, ¿qué deben hacer los conductores que circulen en su proximidad?", ru: "Что следует делать водителям, едущим поблизости, в следующей чрезвычайной ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_192_pregunta.jpg",
		options: [
			{
				text: { es: "A) Aumentar la velocidad para no ser un obstáculo a este vehículo.", ru: "А) Увеличьте скорость, чтобы не мешать этому транспортному средству." },
				correct: false,
			},
			{
				text: { es: "B) Avisar a otros conductores de la presencia de este vehículo, usando repetidamente la bocina.", ru: "Б) Предупредите других водителей о присутствии этого транспортного средства, неоднократно используя звуковой сигнал." },
				correct: false,
			},
			{
				text: { es: "C) Dar lugar a este vehículo, despejar el carril de emergencias y si fuera necesario detenerse.", ru: "В) Уступите дорогу данному транспортному средству, освободите запасную полосу и при необходимости остановитесь." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Ud. se encuentra frente a la siguiente situación donde el conductor toca repetidamente la bocina, ¿qué debe hacer si se encuentra conduciendo en su proximidad?", ru: "Вы столкнулись со следующей ситуацией, когда водитель неоднократно сигналит, что делать, если вы едете рядом с ним?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_193_pregunta.jpg",
		options: [
			{
				text: { es: "A) Cederle el paso, ya que está indicando que se encuentra en emergencia.", ru: "А) Уступите ему дорогу, так как он указывает на чрезвычайную ситуацию." },
				correct: true,
			},
			{
				text: { es: "B) Brindar mi colaboración, ya que está indicando que el vehículo tiene un desperfecto mecánico.", ru: "Б) Обеспечьте мою помощь, так как это указывает на механическую неисправность автомобиля." },
				correct: false,
			},
			{
				text: { es: "C) Alertar a otros conductores, tocando repetidamente la bocina, que ese vehículo cruzará un semáforo en rojo.", ru: "C) Предупредите других водителей, неоднократно подавая звуковой сигнал, о том, что данное транспортное средство переедет на красный свет." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En esta intersección sin semáforos, donde el conductor del vehículo realiza un giro a la derecha, ¿quién tiene prioridad de paso?", ru: "На этом перекрестке без светофора, где водитель транспортного средства поворачивает направо, кто имеет преимущество?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_194_pregunta.jpg",
		options: [
			{
				text: { es: "A) El automóvil, porque circula por la mano derecha.", ru: "А) Автомобиль, потому что он ездит с правой стороны." },
				correct: false,
			},
			{
				text: { es: "B) El ciclista, porque el automóvil pierde la prioridad al querer girar.", ru: "Б) Велосипедист, потому что машина теряет приоритет при попытке повернуть." },
				correct: true,
			},
			{
				text: { es: "C) El ciclista, porque al circular por la ciclovía siempre tiene prioridad.", ru: "В) Велосипедист, потому что при езде по велодорожке он всегда имеет приоритет." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En un cruce de dos calles sin semáforo, frente a la siguiente situación, ¿quién tiene prioridad de paso?", ru: "На перекрестке двух улиц без светофора возникла следующая ситуация, кто имеет преимущество?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_195_pregunta.jpg",
		options: [
			{
				text: { es: "A) El vehículo A, ya que está circulando por la derecha", ru: "А) Транспортное средство А, так как оно движется справа" },
				correct: false,
			},
			{
				text: { es: "B) Los vehículos B, ya que son varios los que circulan por esa calle.", ru: "B) Транспортные средства B, поскольку по этой улице ездят несколько машин." },
				correct: false,
			},
			{
				text: { es: "C) El vehículo A, ya que está saliendo del paso a nivel ferroviario.", ru: "В) Транспортное средство А при выезде с железнодорожного переезда." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En un cruce de dos calles sin semáforo, frente a la siguiente situación, ¿quién tiene prioridad de paso?", ru: "На перекрестке двух улиц без светофора возникла следующая ситуация, кто имеет преимущество?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_196_pregunta.jpg",
		options: [
			{ text: { es: "A) El vehículo A.", ru: "А) Автомобиль А." }, correct: false },
			{ text: { es: "B) El vehículo B.", ru: "Б) Транспортное средство Б." }, correct: true },
		],
	},
	{
		text: { es: "¿Quién tiene prioridad de paso en el cruce de estas dos calles?", ru: "Кто имеет преимущество на пересечении этих двух улиц?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_197_pregunta.jpg",
		options: [
			{ text: { es: "A) Los vehículos que circulan por la calle A.", ru: "А) Транспортные средства, передвигающиеся по улице А." }, correct: true },
			{ text: { es: "B) Los vehículos que circulan por la calle B.", ru: "Б) Транспортные средства, передвигающиеся по улице Б." }, correct: false },
		],
	},
	{
		text: { es: "¿Quién tiene prioridad de paso en el cruce de estas dos calles?", ru: "Кто имеет преимущество на пересечении этих двух улиц?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_198_pregunta.jpg",
		options: [
			{ text: { es: "A) El vehículo A.", ru: "А) Автомобиль А." }, correct: false },
			{ text: { es: "B) El vehículo B.", ru: "Б) Транспортное средство Б." }, correct: true },
		],
	},
	{
		text: { es: "¿Qué vehículo tiene prioridad de paso en esta intersección sin semáforo?", ru: "Какое транспортное средство имеет право проезда на этом перекрестке без светофора?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_199_pregunta.jpg",
		options: [
			{
				text: { es: "A) El vehículo A porque circula por una avenida.", ru: "А) Транспортное средство А, потому что оно движется по проспекту." },
				correct: true,
			},
			{
				text: { es: "B) El vehículo B porque circula por la derecha.", ru: "Б) Транспортное средство Б, потому что оно едет справа." },
				correct: false,
			},
			{
				text: { es: "C) Es indistinto ya que es una esquina sin semáforo.", ru: "В) Нечетко, так как это угол без светофора." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Al conducir un vehículo y llegar a esta intersección, ¿cómo debe proceder frente a esta señal?", ru: "Как следует действовать перед этим знаком, управляя транспортным средством и подъезжая к данному перекрестку?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_200_pregunta.jpg",
		options: [
			{
				text: { es: "A) Disminuir un poco la velocidad y mirar que no se acerquen vehículos por la vía a la que se va a incorporar.", ru: "А) Немного снизьте скорость и убедитесь, что на дороге, на которую вы собираетесь выехать, нет транспортных средств." },
				correct: false,
			},
			{
				text: { es: "B) Reducir la velocidad y detener el vehículo antes de la senda peatonal.", ru: "Б) Снизьте скорость и остановите транспортное средство перед пешеходной дорожкой." },
				correct: true,
			},
			{ text: { es: "C) Avanzar.", ru: "В) Двигайтесь вперед." }, correct: false },
		],
	},
	{
		text: { es: "Estas señales son las únicas que indican que se pierde la prioridad de paso en una bocacalle sin semáforo.", ru: "Эти знаки — единственные, которые указывают на потерю права проезда на перекрестке без светофора." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_202_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Como conductor de un vehículo, ¿cómo debe proceder frente a esta señal horizontal?", ru: "Как водителю транспортного средства следует действовать, столкнувшись с этим горизонтальным знаком?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_201_pregunta.jpg",
		options: [
			{
				text: { es: "A) Disminuir un poco la velocidad y mirar que no se acerquen vehículos por la vía a la que se va a incorporar.", ru: "А) Немного снизьте скорость и убедитесь, что на дороге, на которую вы собираетесь выехать, нет транспортных средств." },
				correct: false,
			},
			{
				text: { es: "B) Reducir la velocidad y detener el vehículo antes de la senda peatonal.", ru: "Б) Снизьте скорость и остановите транспортное средство перед пешеходной дорожкой." },
				correct: true,
			},
			{ text: { es: "C) Avanzar.", ru: "В) Двигайтесь вперед." }, correct: false },
		],
	},
	{
		text: { es: "De acuerdo con la Ley N°2148, en encrucijadas sin semáforos, ¿cuál es el orden de prioridad de paso según el tipo de arteria?", ru: "Согласно Закону № 2148, на перекрестках без светофора какова очередность проезда по типу магистрали?" },
		options: [
			{ text: { es: "A) 1°Pasaje-2°Calle-3°Avenida.", ru: "А) 1-й пассаж-2-я улица-3-я авеню." }, correct: false },
			{ text: { es: "B) 1°Avenida-2°Calle-3°Pasaje.", ru: "Б) 1-я авеню-2-я улица-3-й пассаж." }, correct: true },
			{
				text: { es: "C) Es indistinto, ya que el vehículo que circula por la derecha siempre tiene prioridad.", ru: "В) Нечетко, так как приоритет всегда имеет транспортное средство, едущее справа." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Como norma de carácter general, ¿quién tiene prioridad de paso en una encrucijada sin semáforos?", ru: "По общему правилу, кто имеет преимущество на перекрестке без светофора?" },
		options: [
			{ text: { es: "A) Los vehículos de transporte de pasajero.", ru: "А) Пассажирские транспортные средства." }, correct: false },
			{ text: { es: "B) El vehículo de menor tamaño.", ru: "Б) Самый маленький автомобиль." }, correct: false },
			{
				text: { es: "C) El vehículo que se presenta por el lado derecho.", ru: "C) Транспортное средство, которое появляется справа." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En la siguiente situación, ¿a quién le corresponde la prioridad de paso?", ru: "В следующей ситуации кто имеет приоритет прохода?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_205_pregunta.jpg",
		options: [
			{ text: { es: "A) Al automóvil.", ru: "А) К машине." }, correct: false },
			{ text: { es: "B) Al colectivo.", ru: "Б) Коллективу." }, correct: true },
			{ text: { es: "C) Es indistinto.", ru: "В) Неясно." }, correct: false },
		],
	},
	{
		text: { es: "¿Quién tiene prioridad de paso en una rotonda?", ru: "Кто имеет право проезда на круговом перекрестке?" },
		options: [
			{ text: { es: "A) El vehículo que circule por la derecha.", ru: "А) Транспортное средство, движущееся справа." }, correct: false },
			{
				text: { es: "B) El vehículo que pretende acceder a la rotonda.", ru: "Б) Транспортное средство, которое намеревается выехать на кольцевую развязку." },
				correct: false,
			},
			{
				text: { es: "C) El vehículo que se encuentra dentro de la calzada circular.", ru: "C) Транспортное средство, находящееся на кольцевой дороге." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Frente a esta situación de obstrucción de vía, ¿qué debe hacer el conductor del vehículo señalado?", ru: "Что должен делать водитель указанного транспортного средства, столкнувшись с ситуацией с препятствиями на дороге?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_206_pregunta.jpg",
		options: [
			{
				text: { es: "A) Debe ceder el paso al vehículo que circula en el sentido contrario.", ru: "А) Вы должны уступить дорогу транспортному средству, едущему в противоположном направлении." },
				correct: true,
			},
			{
				text: { es: "B) Tiene prioridad de paso sobre el otro vehículo.", ru: "Б) Он имеет приоритет проезда перед другим транспортным средством." },
				correct: false,
			},
			{
				text: { es: "C) La normativa no establece prioridad de paso ante esta situación.", ru: "В) Правила не устанавливают приоритет прохода в данной ситуации." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En la siguiente situación, ¿a quién le corresponde la prioridad de paso?", ru: "В следующей ситуации кто имеет приоритет прохода?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_207_pregunta.jpg",
		options: [
			{
				text: { es: "A) Al vehículo A, ya que circula por la derecha.", ru: "А) К транспортному средству А, так как оно движется справа." },
				correct: false,
			},
			{
				text: { es: "B) Al vehículo B, ya que circula por una avenida.", ru: "Б) Транспортному средству Б, поскольку оно движется по проспекту." },
				correct: true,
			},
			{ text: { es: "C) Es indistinto.", ru: "В) Неясно." }, correct: false },
		],
	},
	{
		text: { es: "En esta situación, donde hay una calzada circular, ¿quién tiene la prioridad de paso?", ru: "В этой ситуации, когда есть кольцевая дорога, кто имеет право проезда?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_209_pregunta.jpg",
		options: [
			{ text: { es: "A) El vehículo A.", ru: "А) Автомобиль А." }, correct: false },
			{ text: { es: "B) El vehículo B.", ru: "Б) Транспортное средство Б." }, correct: true },
			{ text: { es: "C) Es indistinto.", ru: "В) Неясно." }, correct: false },
		],
	},
	{
		text: { es: "Como norma general, en una arteria de doble circulación, con pendiente pronunciada y con un ancho que no permite la circulación simultánea de dos vehículos, ¿quién tiene la prioridad de paso?", ru: "Как правило, на артерии с двойным движением, с крутым уклоном и шириной, не позволяющей одновременное движение двух транспортных средств, кто имеет приоритет проезда?" },
		options: [
			{ text: { es: "A) El vehículo que desciende.", ru: "А) Транспортное средство, которое спускается." }, correct: false },
			{ text: { es: "B) El vehículo que asciende.", ru: "Б) Транспортное средство, которое поднимается." }, correct: true },
			{ text: { es: "C) No hay prioridad, cualquiera de ellos.", ru: "В) Нет приоритета ни у одного из них." }, correct: false },
		],
	},
	{
		text: { es: "En esta pendiente estrecha, ¿cuál de los dos vehículos tiene prioridad de paso?", ru: "Какая из двух машин имеет преимущество на этом узком склоне?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_211_pregunta.jpg",
		options: [
			{ text: { es: "A) El vehículo A.", ru: "А) Автомобиль А." }, correct: false },
			{ text: { es: "B) El vehículo B.", ru: "Б) Транспортное средство Б." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuándo se debe ceder el paso a los vehículos que desean incorporarse al tránsito desde el lugar donde estaban estacionados o desde un garaje?", ru: "Когда следует уступить дорогу транспортным средствам, которые хотят влиться в поток машин, с того места, где они были припаркованы, или из гаража?" },
		options: [
			{
				text: { es: "A) Siempre, independientemente de cómo se encuentre el tránsito vehicular.", ru: "А) Всегда, независимо от типа движения транспорта." },
				correct: false,
			},
			{
				text: { es: "B) Cuando el tránsito se encuentra interrumpido por cualquier razón.", ru: "Б) Когда движение по какой-либо причине прервано." },
				correct: true,
			},
			{
				text: { es: "C) Nunca, independientemente de cómo se encuentre el tránsito vehicular.", ru: "В) Никогда, независимо от вида движения транспортных средств." },
				correct: false,
			},
		],
	},
	{
		text: { es: "El vehículo señalizado quiere incorporarse al tránsito, ¿tiene prioridad de paso sobre los otros vehículos que están circulando por esta arteria?", ru: "Транспортное средство, на которое подается сигнал, хочет влиться в поток движения. Имеет ли он приоритет перед другими транспортными средствами, курсирующими по этой артерии?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_213_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, porque los vehículos de la arteria, a la que se pretende ingresar, están circulando.", ru: "А) Нет, потому что транспортные средства по артерии, в которую вы собираетесь въехать, движутся." },
				correct: true,
			},
			{ text: { es: "B) Sí, porque se encuentra a la derecha.", ru: "Б) Да, потому что оно справа." }, correct: false },
			{ text: { es: "C) Sí, porque señalizó su maniobra.", ru: "В) Да, потому что он сигнализировал о своем маневре." }, correct: false },
		],
	},
	{
		text: { es: "El vehículo señalizado quiere incorporarse al tránsito, ¿tiene prioridad de paso sobre los otros vehículos que están detenidos en la arteria?", ru: "Транспортное средство, на которое подается сигнал, хочет влиться в поток движения. Имеет ли он приоритет перед другими транспортными средствами, остановившимися на артерии?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_214_pregunta.jpg",
		options: [
			{
				text: { es: "A) No. La prioridad es de los otros vehículos, independientemente si están detenidos o circulando.", ru: "А) Нет. Приоритет принадлежит другим транспортным средствам, независимо от того, стоят они или движутся." },
				correct: false,
			},
			{
				text: { es: "B) Sí, porque se encuentra el tránsito detenido y deben cederle el paso.", ru: "Б) Да, потому что движение остановлено и они должны уступить дорогу." },
				correct: true,
			},
			{
				text: { es: "C) No. La Ley no menciona nada al respecto, sólo se expresa sobre las prioridades en intersecciones no semaforizadas.", ru: "В) Нет. В Законе об этом ничего не говорится, там лишь высказывается о приоритетах на нерегулируемых перекрестках." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En la siguiente situación, ¿el vehículo B puede sobrepasar al vehículo A?", ru: "Может ли автомобиль B обогнать автомобиль A в следующей ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_216_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, salvo que se acerque un vehículo en el sentido contrario.", ru: "А) Да, если транспортное средство не приближается с противоположной стороны." },
				correct: false,
			},
			{
				text: { es: "B) No, ya que está prohibido por la demarcación horizontal.", ru: "Б) Нет, поскольку это запрещено горизонтальным разграничением." },
				correct: true,
			},
			{
				text: { es: "C) Sí, haciendo las señales de luces correspondientes y si el vehículo que circula en sentido contrario está lejos.", ru: "В) Да, подавая соответствующие световые сигналы и если транспортное средство, движущееся в противоположном направлении, находится далеко." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuáles de los siguientes vehículos NO se encuentran en infracción?", ru: "Какие из следующих транспортных средств НЕ нарушают правила?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_217_pregunta.jpg",
		options: [
			{ text: { es: "A) Los vehículos A y B.", ru: "А) Транспортные средства А и Б." }, correct: false },
			{ text: { es: "B) Los vehículos A y C.", ru: "Б) Транспортные средства А и С." }, correct: false },
			{ text: { es: "C) Los vehículos B y C.", ru: "В) Транспортные средства Б и С." }, correct: true },
		],
	},
	{
		text: { es: "El vehículo A pretende cambiar de carril hacia su derecha, ¿cuál de los dos vehículos tiene prioridad?", ru: "Транспортное средство А намерено перестроиться справа от себя, какое из двух транспортных средств имеет приоритет?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_218_pregunta.jpg",
		options: [
			{ text: { es: "A) El vehículo A.", ru: "А) Автомобиль А." }, correct: false },
			{ text: { es: "B) El vehículo B.", ru: "Б) Транспортное средство Б." }, correct: true },
		],
	},
	{
		text: { es: "En este tipo de arteria, ¿quién tiene prioridad cuando se desea realizar un cambio de carril?", ru: "На магистралях такого типа кто имеет приоритет при перестроении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_219_pregunta.jpg",
		options: [
			{
				text: { es: "A) El vehículo que circula por el carril que se pretende ocupar.", ru: "А) Транспортное средство, движущееся по полосе, предназначенной для занятия." },
				correct: true,
			},
			{
				text: { es: "B) El vehículo que realiza el cambio de carril.", ru: "Б) Транспортное средство, которое меняет полосу движения." },
				correct: false,
			},
			{ text: { es: "C) El vehículo del carril más lento.", ru: "в) Автомобиль движется по самой медленной полосе." }, correct: false },
		],
	},
	{
		text: { es: "Es obligatorio al finalizar un adelantamiento...", ru: "Это обязательно в конце обгона..." },
		options: [
			{
				text: { es: "A) Permanecer en el carril ocupado, independientemente de la fluidez del tránsito.", ru: "А) Оставайтесь на занятой полосе независимо от потока транспорта." },
				correct: false,
			},
			{
				text: { es: "B) Incorporarse al carril derecho, si éste se encuentra libre, de forma gradual y sin obstaculizar la fluidez de tránsito.", ru: "Б) Выходите на правую полосу, если она свободна, постепенно и не препятствуя потоку транспорта." },
				correct: true,
			},
			{
				text: { es: "C) Incorporarse al carril derecho, aunque ésto implique que otro vehículo deba modificar su velocidad.", ru: "В) Выйдите на правую полосу, даже если это означает, что другому транспортному средству придется изменить скорость." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuál de estos carriles es el llamado “carril de sobrepaso”?", ru: "Какая из этих полос является так называемой «полосой обгона»?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_221_pregunta.jpg",
		options: [
			{ text: { es: "A) Cualquiera de ellos.", ru: "А) Любой из них." }, correct: false },
			{ text: { es: "B) Sólo el carril señalado como A.", ru: "Б) Только полоса с обозначением А." }, correct: true },
			{ text: { es: "C) Sólo el carril señalado como F.", ru: "В) Только полоса с обозначением F." }, correct: false },
		],
	},
	{
		text: { es: "El vehículo, que circula por el carril destinado al tránsito lento, no puede abandonarlo para sobrepasar a otro vehículo que transita más lento.", ru: "Транспортное средство, движущееся по полосе, предназначенной для медленного движения, не может съехать с нее для обгона другого транспортного средства, движущегося с меньшей скоростью." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "El conductor del vehículo A quiere volver rápidamente al carril derecho porque ve ante él una situación de peligro, ¿qué debe hacer el conductor del vehículo B?", ru: "Водитель транспортного средства А хочет быстро вернуться на правую полосу, так как видит впереди опасную ситуацию, что должен сделать водитель транспортного средства Б?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_223_pregunta.jpg",
		options: [
			{
				text: { es: "A) Aumentar la velocidad para que realice la maniobra detrás suyo.", ru: "А) Увеличьте скорость так, чтобы он выполнял маневр позади вас." },
				correct: false,
			},
			{
				text: { es: "B) Reducir la velocidad para facilitarle el retorno al carril.", ru: "Б) Снизьте скорость, чтобы вам было легче вернуться на полосу движения." },
				correct: true,
			},
			{
				text: { es: "C) Tocar bocina y hacer guiño de luces para indicarle que no debe realizar la maniobra.", ru: "C) Подайте звуковой сигнал и замигайте огнями, чтобы указать, что вам не следует выполнять маневр." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En este tramo de la vía no se puede realizar un sobrepaso", ru: "На этом участке дороги обгон невозможен." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_224_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Al advertir que está por ser sobrepasado, ¿cuál debería ser su actitud?", ru: "Когда вы замечаете, что вас вот-вот превзойдут, каким должно быть ваше отношение?" },
		options: [
			{ text: { es: "A) Circular por la banquina.", ru: "А) Циркуляция по плечу." }, correct: false },
			{
				text: { es: "B) Circular por la derecha de la calzada y mantenerse. En el caso de ser necesario, reducir la velocidad.", ru: "Б) Двигайтесь по правой стороне дороги и продолжайте движение. При необходимости снизьте скорость." },
				correct: true,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: false },
		],
	},
	{
		text: { es: "¿Está permitido sobrepasar a otro vehículo en este lugar?", ru: "Разрешено ли в этом месте обгонять другое транспортное средство?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_226_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, salvo que haya una señal que indique lo contrario.", ru: "А) Да, если нет знака, указывающего иное." },
				correct: false,
			},
			{ text: { es: "B) No, está prohibido por normativa.", ru: "Б) Нет, это запрещено правилами." }, correct: true },
			{
				text: { es: "C) Sólo en el caso de que no perjudique la circulación de otros vehículos.", ru: "В) Только в том случае, если это не наносит вреда движению других транспортных средств." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Cuando varios vehículos circulan encolumnados, ¿cuál de ellos tiene prioridad para realizar el sobrepaso?", ru: "Когда несколько транспортных средств движутся колоннами, какой из них имеет приоритет при обгоне?" },
		options: [
			{ text: { es: "A) El que lo intente primero.", ru: "А) Тот, кто первым попробует." }, correct: false },
			{ text: { es: "B) El último de la fila.", ru: "Б) Последний в очереди." }, correct: false },
			{
				text: { es: "C) El que circula más próximo al vehículo que se desea sobrepasar.", ru: "C) Тот, который движется ближе всего к транспортному средству, которое вы хотите обогнать." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Según la Ley N°2148, ¿qué significa el término sobrepaso?", ru: "Что согласно Закону № 2148 означает термин «переопределение»?" },
		options: [
			{
				text: { es: "A) Sobrepasar la línea de otro vehículo en circulación, sin necesidad de cambiar de carril.", ru: "А) Обгон другого транспортного средства в движении без необходимости перестроения." },
				correct: false,
			},
			{
				text: { es: "B) Sobrepasar la línea de otro vehículo en circulación, cambiando de carril.", ru: "Б) Обгон другого транспортного средства в движении, перестроение в другую полосу." },
				correct: true,
			},
			{ text: { es: "C) Exceder el límite de velocidad máxima.", ru: "в) Превышение максимальной скорости." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué peligro debe preverse al sobrepasar un colectivo detenido?", ru: "Какую опасность следует ожидать, проезжая мимо остановившегося автобуса?" },
		options: [
			{
				text: { es: "A) Que los peatones, ocultos por el colectivo, puedan cruzar por delante o por detrás de éste.", ru: "А) Пешеходы, скрытые автобусом, могут переходить дорогу перед ним или позади него." },
				correct: true,
			},
			{
				text: { es: "B) Que los pasajeros bajen por la parte izquierda del colectivo detenido.", ru: "Б) Пассажиры выходят из остановившегося автобуса с левой стороны." },
				correct: false,
			},
			{
				text: { es: "C) Ninguno, mientras no sobrepase la velocidad máxima permitida por la Ley.", ru: "В) Нет, если она не превышает максимальную скорость, разрешенную Законом." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En esta situación, ¿quién tiene prioridad para realizar el sobrepaso al camión?", ru: "В этой ситуации у кого есть приоритет в обгоне грузовика?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_230_pregunta.jpg",
		options: [
			{ text: { es: "A) El vehículo A.", ru: "А) Автомобиль А." }, correct: false },
			{ text: { es: "B) El vehículo B.", ru: "Б) Транспортное средство Б." }, correct: false },
			{ text: { es: "C) El vehículo C.", ru: "В) Автомобиль С." }, correct: true },
		],
	},
	{
		text: { es: "Si al llegar a una intersección sin semáforos, se encuentra que el vehículo que está delante suyo está detenido esperando poder doblar hacia la izquierda, ¿qué debe hacer si ud. desea continuar en línea recta?", ru: "Если, подъехав к перекрестку без светофора, вы обнаружите, что транспортное средство перед вами остановилось и ждет поворота налево, что вам следует делать, если вы? Хотите продолжить движение по прямой?" },
		options: [
			{
				text: { es: "A) Sobrepasarlo por la derecha de manera segura, colocando luz de giro y observando por los espejos retrovisores.", ru: "А) Смело проезжайте справа, используя поворотник и глядя в зеркала заднего вида." },
				correct: true,
			},
			{
				text: { es: "B) Sobrepaso por la izquierda, colocando la luz de giro y observando por los espejos retrovisores.", ru: "Б) Обгон слева, включение поворотника и взгляд в зеркала заднего вида." },
				correct: false,
			},
			{
				text: { es: "C) Tocarle bocina para indicarle que debe seguir.", ru: "В) Посигнальте ему, чтобы показать, что он должен продолжать." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Se puede traspasar la siguiente señal horizontal?", ru: "Можно ли пересечь следующий горизонтальный знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_232_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, porque ordena la circulación de carriles e indica que se puede sobrepasar a otro vehículo.", ru: "А) Да, потому что он задает движение по полосам и указывает на возможность проезда другого транспортного средства." },
				correct: true,
			},
			{
				text: { es: "B) Sólo cuando la vía tiene dos carriles por sentido de circulación.", ru: "Б) Только тогда, когда дорога имеет две полосы движения в каждом направлении движения." },
				correct: false,
			},
			{
				text: { es: "C) No, porque indica prohibición de sobrepaso.", ru: "В) Нет, поскольку это означает запрет обгона." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Como norma general, ¿dónde está prohibido el sobrepaso de un vehículo?", ru: "Как правило, где запрещен обгон транспортного средства?" },
		options: [
			{
				text: { es: "A) Donde la delimitación de carriles es de trazo continuo.", ru: "А) Если разграничение полос непрерывное." },
				correct: false,
			},
			{
				text: { es: "B) En curvas, encrucijadas, pasos a nivel o puentes.", ru: "Б) На поворотах, перекрестках, железнодорожных переездах или мостах." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "En un túnel, con ambos sentidos de circulación, ¿está permitido sobrepasar a un vehículo?", ru: "Разрешен ли обгон транспортного средства в туннеле с обоими направлениями движения?" },
		options: [
			{ text: { es: "A) Sí, cuando no haya señal que lo prohíba.", ru: "А) Да, когда нет запрещающего знака." }, correct: false },
			{ text: { es: "B) No, ya que está prohibido por normativa.", ru: "Б) Нет, поскольку это запрещено нормативными актами." }, correct: true },
			{ text: { es: "C) Sí, si hay suficiente visibilidad.", ru: "В) Да, если имеется достаточная видимость." }, correct: false },
		],
	},
	{
		text: { es: "En una vía de doble sentido de circulación, ¿qué deberá comprobar antes de iniciar un sobrepaso?", ru: "Что следует проверить на дороге с двусторонним движением перед началом обгона?" },
		options: [
			{
				text: { es: "A) Que el vehículo que antecede, no tenga las luces intermitentes encendidas y que ningún vehículo circule en sentido contrario, mientras dure la maniobra de sobrepaso.", ru: "А) Во время обгона у идущего впереди автомобиля не горят мигающие огни и ни одно транспортное средство не движется в противоположном направлении." },
				correct: false,
			},
			{
				text: { es: "B) Que ningún otro vehículo esté realizando la maniobra de sobrepaso.", ru: "Б) Ни одно другое транспортное средство не выполняет маневр обгона." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "En este lugar, ¿está permitido sobrepasar a otro vehículo?", ru: "Разрешен ли в этом месте обгон другого транспортного средства?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_236_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, salvo que haya una señal que indique lo contrario.", ru: "А) Да, если нет знака, указывающего иное." },
				correct: false,
			},
			{ text: { es: "B) No, está prohibido por normativa.", ru: "Б) Нет, это запрещено правилами." }, correct: true },
			{
				text: { es: "C) Sólo si no se perjudica la circulación de otros vehículos.", ru: "В) Только в том случае, если не нарушено движение других транспортных средств." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Frente a la demarcación central de la calzada señalada, ¿cuál es la conducta a seguir?", ru: "Какого поведения следует придерживаться перед центральным разграничением указанной дороги?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_237_pregunta.jpg",
		options: [
			{
				text: { es: "A) Se debe respetar lo que rige con respecto a la línea más próxima; si es continua no traspasarla y si es discontinua está permitido hacerlo.", ru: "А) Необходимо соблюдать то, что регулирует ближайшую линию; Если оно непрерывное, не передавайте его, а если прерывистое, то это разрешено." },
				correct: true,
			},
			{
				text: { es: "B) Se debe respetar lo que rige con respecto a la línea más próxima; si es discontinua no traspasarla y si es continua está permitido hacerlo.", ru: "Б) Необходимо соблюдать то, что регулирует ближайшую линию; Если оно прерывистое, не передавайте его, а если непрерывное, то это разрешено." },
				correct: false,
			},
			{ text: { es: "C) No debe traspasarse ninguna de ellas.", ru: "В) Ни один из них не должен быть передан." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta demarcación amarilla en la calzada?", ru: "Что означает эта желтая разметка на дороге?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_238_pregunta.jpg",
		options: [
			{ text: { es: "A) Indica que se puede traspasar.", ru: "А) Указывает на то, что его можно передать." }, correct: false },
			{
				text: { es: "B) Divide sentidos opuestos de circulación e indica que está prohibido traspasarla.", ru: "Б) Разделяет встречные направления движения и указывает на то, что пересекать его запрещено." },
				correct: true,
			},
			{
				text: { es: "C) Que es una zona que se puede circular sobre ella.", ru: "В) Это территория, по которой можно перемещаться." },
				correct: false,
			},
		],
	},
	{
		text: { es: "El carril de sobrepaso en una autopista sirve para...", ru: "Полоса обгона на шоссе используется для..." },
		options: [
			{
				text: { es: "A) Circular por él cuando a la derecha existe otro carril disponible.", ru: "А) Двигайтесь по ней, когда справа есть другая полоса движения." },
				correct: false,
			},
			{
				text: { es: "B) Circular por él siempre que se conduzca a la mayor velocidad permitida.", ru: "Б) Двигайтесь по нему, пока вы едете на максимально разрешенной скорости." },
				correct: false,
			},
			{ text: { es: "C) Realizar maniobras de sobrepaso.", ru: "В) Выполните маневры обгона." }, correct: true },
		],
	},
	{
		text: { es: "¿A qué se denomina “carril de aceleración”?", ru: "Что называется «полосой ускорения»?" },
		options: [
			{
				text: { es: "A) Es el carril de incorporación a una autopista.", ru: "А) Это выезд на шоссе." },
				correct: true,
			},
			{ text: { es: "B) Es el carril derecho de una autopista.", ru: "Б) Это правая полоса шоссе." }, correct: false },
			{ text: { es: "C) Es el carril izquierdo de una autopista.", ru: "В) Это левая полоса шоссе." }, correct: false },
		],
	},
	{
		text: { es: "El vehículo señalizado tiene permitido girar a la izquierda en este cruce que no tiene semáforo.", ru: "На этом перекрестке, на котором нет светофора, отмеченному транспортному средству разрешается повернуть налево." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_243_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "Ud. viene circulando por una avenida de doble mano y al llegar a la bocacalle, precisa girar a la izquierda para tomar una calle de único sentido. De acuerdo con la Ley Nº 2148, ¿en qué condiciones puede efectuar esa maniobra?", ru: "Вы едете по улице с двусторонним движением, и когда доберетесь до перекрестка, вам нужно повернуть налево, чтобы выйти на улицу с односторонним движением. Согласно Закону № 2148, при каких условиях можно осуществлять этот маневр?" },
		options: [
			{
				text: { es: "A) Si hay un semáforo de giro que me habilite (en verde).", ru: "А) Если есть сигнал поворота, который меня разрешает (зеленый)." },
				correct: false,
			},
			{
				text: { es: "B) Si es un cruce sin semáforos y no se acerca ningún vehículo por la mano de circulación contraria a la de mi avance.", ru: "Б) Если это перекресток без светофора и на противоположной стороне дороги от моего движения не приближается ни один автомобиль." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "En un cruce sin semáforos, un vehículo que se encuentra circulando por una avenida doble mano, tiene permitido girar a su izquierda para tomar una calle de único sentido.", ru: "На перекрестке без светофора транспортному средству, движущемуся по улице с двусторонним движением, разрешается повернуть налево и выехать на улицу с односторонним движением." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "De acuerdo con la Ley N° 2148, ¿está permitido realizar el siguiente giro?", ru: "Согласно Закону № 2148 разрешено ли осуществить следующую передачу?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_246_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, ya que sólo está permitido hacer ese giro si existe un semáforo que lo habilita.", ru: "А) Нет, поскольку этот поворот разрешен только в том случае, если есть светофор, разрешающий это." },
				correct: false,
			},
			{
				text: { es: "B) Sí, ya que es una intersección no semaforizada.", ru: "Б) Да, поскольку это нерегулируемый перекресток." },
				correct: true,
			},
			{
				text: { es: "C) No, ya que es una vía de doble sentido de circulación.", ru: "В) Нет, поскольку это маршрут двустороннего движения." },
				correct: false,
			},
		],
	},
	{
		text: { es: "De acuerdo con la Ley N° 2148, ¿está permitido realizar este giro?", ru: "Согласно Закону № 2148 разрешено ли осуществлять такую ​​передачу?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_247_pregunta.jpg",
		options: [
			{
				text: { es: "A)  No, porque al ser una intersección semaforizada pero sin giro, no está permitido realizar esa maniobra.", ru: "А) Нет, поскольку это регулируемый перекресток, но без поворота, выполнение этого маневра запрещено." },
				correct: true,
			},
			{ text: { es: "B) Sí, ya que el semáforo está en verde.", ru: "Б) Да, поскольку светофор зеленый." }, correct: false },
			{
				text: { es: "C) No, ya que es una vía de doble sentido de circulación.", ru: "В) Нет, поскольку это маршрут двустороннего движения." },
				correct: false,
			},
		],
	},
	{
		text: { es: "El vehículo con un círculo de color rojo quería girar a la derecha y, por error continuó en línea recta, de modo que:", ru: "Автомобиль с красным кружком хотел повернуть направо и по ошибке продолжил движение по прямой, поэтому:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_248_pregunta.jpg",
		options: [
			{
				text: { es: "A) Puede circular marcha atrás, porque es un tramo corto el que tiene que recorrer, y efectuar el giro.", ru: "А) Вы можете ехать задним ходом, потому что вам предстоит проехать небольшое расстояние и сделать поворот." },
				correct: false,
			},
			{
				text: { es: "B) Puede dar la vuelta en U para tomar el sentido contrario y así efectuar el giro programado.", ru: "Б) Вы можете развернуться, чтобы двигаться в противоположном направлении и, таким образом, совершить запрограммированный поворот." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son incorrectas.", ru: "В) Оба ответа А и Б неверны." }, correct: true },
		],
	},
	{
		text: { es: "Según las normas generales, ¿cuál es la velocidad máxima permitida en esta calle?", ru: "Согласно общим правилам, какая максимальная скорость разрешена на этой улице?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_249_pregunta.jpg",
		options: [
			{ text: { es: "A) 60 km/h.", ru: "А) 60 км/ч." }, correct: false },
			{ text: { es: "B) 40 km/h.", ru: "Б) 40 км/ч." }, correct: true },
			{ text: { es: "C) 70 km/h.", ru: "В) 70 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "Según las normas generales, ¿cuál es la velocidad mínima permitida en esta calle?", ru: "Согласно общим правилам, какая минимальная скорость разрешена на этой улице?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_249_pregunta.jpg",
		options: [
			{ text: { es: "A) 30 km/h.", ru: "А) 30 км/ч." }, correct: false },
			{ text: { es: "B) 40 km/h.", ru: "Б) 40 км/ч." }, correct: false },
			{ text: { es: "C) 20 km/h.", ru: "В) 20 км/ч." }, correct: true },
		],
	},
	{
		text: { es: "Según las normas generales, ¿cuál es la velocidad máxima que puede alcanzar un vehículo, al circular por ruta cuando atraviesa una zona urbana?", ru: "Согласно общим правилам, какова максимальная скорость, которую может развивать транспортное средство при движении по дороге при пересечении городской территории?" },
		options: [
			{ text: { es: "A) 60 km/h.", ru: "А) 60 км/ч." }, correct: true },
			{ text: { es: "B) 80 km/h.", ru: "Б) 80 км/ч." }, correct: false },
			{ text: { es: "C) 90 km/h.", ru: "В) 90 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "Al circular por una ruta a la velocidad máxima permitida sólo se está habilitado a superarla en el momento del sobrepaso.", ru: "При движении по маршруту с максимально разрешенной скоростью превышать ее разрешается только в момент обгона." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál es la velocidad máxima permitida en este tramo de calle?", ru: "Какая максимальная скорость разрешена на этом участке дороги?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_259_pregunta.jpg",
		options: [
			{ text: { es: "A) 40 km/h.", ru: "А) 40 км/ч." }, correct: false },
			{ text: { es: "B) 20 km/h.", ru: "Б) 20 км/ч." }, correct: true },
			{ text: { es: "C) 30 km/h.", ru: "В) 30 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es la velocidad máxima permitida en este tramo de calle?", ru: "Какая максимальная скорость разрешена на этом участке дороги?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_260_pregunta.jpg",
		options: [
			{ text: { es: "A) 20 km/h.", ru: "А) 20 км/ч." }, correct: true },
			{ text: { es: "B) 40 km/h.", ru: "Б) 40 км/ч." }, correct: false },
			{ text: { es: "C) 30 km/h.", ru: "В) 30 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "¿El límite de velocidad máxima de 20 km/h en este tramo de calle se debe respetar sólo en el horario de funcionamiento escolar?", ru: "Следует ли соблюдать максимальную скорость 20 км/ч на этом участке дороги только во время школьных занятий?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_284_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, ya que el límite de la señal de tránsito rige independientemente del día y horario.", ru: "А) Нет, поскольку лимит светофора действует независимо от дня и времени." },
				correct: true,
			},
			{
				text: { es: "B) Sí, ya que la Ley 2148 establece que esta restricción es durante el horario de funcionamiento escolar.", ru: "Б) Да, поскольку Закон 2148 устанавливает, что это ограничение действует во время работы школы." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Al pretender abandonar una autopista o semiautopista, ¿cuándo se debe reducir la velocidad?", ru: "В каких случаях следует снизить скорость при попытке выехать с шоссе или полумагистрали?" },
		options: [
			{ text: { es: "A) Poco antes de abandonar la misma.", ru: "А) Незадолго до выхода из него." }, correct: false },
			{
				text: { es: "B) Cuando se haya entrado en el carril de desaceleración.", ru: "Б) Когда вы выехали на полосу замедления." },
				correct: true,
			},
			{
				text: { es: "C) Cuando se ingresa a la nueva vía de circulación.", ru: "В) При выезде на новую полосу движения." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Según la Ley Nacional N° 24.449, ¿cuál es la velocidad máxima permitida para automóviles particulares en semiautopistas?", ru: "Согласно Национальному закону № 24449, какая максимальная скорость разрешена для частных автомобилей на полуавтомагистралях?" },
		options: [
			{ text: { es: "A) 130 km/h.", ru: "А) 130 км/ч." }, correct: false },
			{ text: { es: "B) 120 km/h.", ru: "Б) 120 км/ч." }, correct: true },
			{ text: { es: "C) 110 km/h.", ru: "В) 110 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "Según la Ley Nacional Nº24.449, en carácter general, ¿cuál es la velocidad mínima permitida en las semiautopistas?", ru: "Какова в целом минимальная скорость, разрешенная на полуавтомагистралях, согласно Национальному закону № 24449?" },
		options: [
			{ text: { es: "A) 40 km/h.", ru: "А) 40 км/ч." }, correct: true },
			{ text: { es: "B) 50 km/h.", ru: "Б) 50 км/ч." }, correct: false },
			{ text: { es: "C) 60 km/h.", ru: "В) 60 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué se conoce como velocidad precautoria?", ru: "Что называется предупредительной скоростью?" },
		options: [
			{
				text: { es: "A) A la velocidad adecuada a las circunstancias (dentro de los límites establecidos) que permite mantener el total dominio del vehículo sin generar riesgo.", ru: "А) На скорости, соответствующей обстоятельствам (в установленных пределах), позволяющей сохранять полный контроль над транспортным средством, не создавая риска." },
				correct: true,
			},
			{
				text: { es: "B) La circulación a la velocidad mínima establecida para una vía.", ru: "Б) Движение с минимальной скоростью, установленной для дороги." },
				correct: false,
			},
			{
				text: { es: "C) La circulación a no más de 30 km/h en calles y de 45 km/h en avenidas.", ru: "В) Движение со скоростью не более 30 км/ч на улицах и 45 км/ч на проспектах." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En este cruce de dos calles sin semáforos, ¿cuál es el límite superior de la velocidad precautoria establecida por ley?", ru: "Какова максимальная разрешенная законом скорость на этом перекрёстке двух улиц без светофора?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_267_pregunta.jpg",
		options: [
			{ text: { es: "A) 20 kilómetros por hora.", ru: "А) 20 километров в час." }, correct: false },
			{ text: { es: "B) 40 kilómetros por hora.", ru: "Б) 40 километров в час." }, correct: false },
			{ text: { es: "C) 30 kilómetros por hora.", ru: "в) 30 километров в час." }, correct: true },
		],
	},
	{
		text: { es: "Según la Ley N°2148, ¿cuál es la velocidad precautoria frente a establecimientos escolares durante los horarios de ingreso y egreso?", ru: "Согласно Закону № 2148, какова предохранительная скорость перед школьными учреждениями во время входа и выхода?" },
		options: [
			{ text: { es: "A) Es de 20 km/h para todas las arterias.", ru: "А) Скорость по всем артериям равна 20 км/ч." }, correct: false },
			{
				text: { es: "B) No más de 30 km/h en calles y de 45 km/h en avenidas.", ru: "Б) Не более 30 км/ч на улицах и 45 км/ч на проспектах." },
				correct: false,
			},
			{
				text: { es: "C) Es igual a la mínima establecida para el tipo de arteria correspondiente.", ru: "В) Равен минимуму, установленному для соответствующего типа артерии." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Según la Ley N°2148, ¿cuál es el límite superior de la velocidad precautoria en un paso nivel?", ru: "Каков верхний предел предохранительной скорости на железнодорожном переезде согласно Закону № 2148?" },
		options: [
			{ text: { es: "A) 20 kilómetros por hora.", ru: "А) 20 километров в час." }, correct: true },
			{ text: { es: "B) 40 kilómetros por hora.", ru: "Б) 40 километров в час." }, correct: false },
			{ text: { es: "C) 30 kilómetros por hora.", ru: "в) 30 километров в час." }, correct: false },
		],
	},
	{
		text: { es: "Los vehículos que circulan por la siguiente avenida, al llegar a esta bocacalle sin semáforos, ¿cuál es el límite superior de velocidad precautoria que deben respetar?", ru: "Транспортные средства, движущиеся по следующему проспекту, достигнув этого переулка без светофора, каков верхний предел осторожной скорости, которую они должны соблюдать?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_270_pregunta.jpg",
		options: [
			{ text: { es: "A) 20 kilómetros por hora.", ru: "А) 20 километров в час." }, correct: false },
			{ text: { es: "B) 40 kilómetros por hora.", ru: "Б) 40 километров в час." }, correct: true },
			{ text: { es: "C) 30 kilómetros por hora.", ru: "в) 30 километров в час." }, correct: false },
		],
	},
	{
		text: { es: "Circular por debajo del límite mínimo de velocidad puede causar incidentes.", ru: "Вождение со скоростью ниже минимального предела может привести к инцидентам." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿A qué se denomina “distancia de seguridad”?", ru: "Что называется «дистанцией безопасности»?" },
		options: [
			{
				text: { es: "A) A la distancia mínima que se debe mantener con el vehículo que circula adelante para tener un mayor margen de reacción y en caso de frenada repentina no se colisione con él.", ru: "А) На минимальной дистанции, которую необходимо соблюдать с впереди идущим транспортным средством, чтобы иметь больший запас реакции и в случае резкого торможения не столкнуться с ним." },
				correct: true,
			},
			{
				text: { es: "B) A la distancia que se debe mantener con el vehículo que circula en el carril paralelo, para realizar un sobrepaso seguro.", ru: "Б) Расстояние, которое необходимо соблюдать транспортному средству, движущемуся по параллельной полосе, для безопасного обгона." },
				correct: false,
			},
			{
				text: { es: "C) A la distancia que recorre el vehículo desde que el conductor percibe una situación de peligro hasta que acciona el freno.", ru: "C) Расстояние, которое проходит транспортное средство с момента, когда водитель осознает опасную ситуацию, до момента, когда он или она нажмет на тормоз." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿A qué se denomina “tiempo de reacción”?", ru: "Что называется «временем реакции»?" },
		options: [
			{
				text: { es: "A) Al tiempo que pasa desde que se empieza una maniobra hasta que se termina.", ru: "А) Время, прошедшее с момента начала маневра до его завершения." },
				correct: false,
			},
			{
				text: { es: "B) Al tiempo que pasa desde que se enciende el vehículo hasta que se empieza a circular.", ru: "Б) Время, которое проходит с момента включения транспортного средства до начала его движения." },
				correct: false,
			},
			{
				text: { es: "C) Al tiempo que pasa desde que se advierte una situación de riesgo hasta que se toma una decisión.", ru: "В) Время, которое проходит с момента обнаружения рисковой ситуации до принятия решения." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿A qué se denomina “distancia de reacción”?", ru: "Что называется «дистанцией реакции»?" },
		options: [
			{
				text: { es: "A) A la distancia que recorre un vehículo hasta su detención.", ru: "А) Расстояние, которое проедет транспортное средство до остановки." },
				correct: false,
			},
			{
				text: { es: "B) A la distancia que debe guardar un vehículo, respecto de otro, para poder maniobrar", ru: "Б) Расстояние, которое транспортное средство должно сохранять по отношению к другому, чтобы иметь возможность маневрировать." },
				correct: false,
			},
			{
				text: { es: "C) A la distancia que recorre un vehículo desde que el conductor percibe un peligro hasta que toma una decisión.", ru: "В) Расстояние, которое проходит транспортное средство с момента, когда водитель почувствовал опасность, до принятия им решения." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué relación existe entre la velocidad y el campo visual del conductor?", ru: "Какая связь существует между скоростью и полем зрения водителя?" },
		options: [
			{ text: { es: "A) A mayor velocidad, menor campo visual.", ru: "А) Чем выше скорость, тем меньше поле зрения." }, correct: true },
			{ text: { es: "B) A menor velocidad, menor campo visual.", ru: "Б) Чем ниже скорость, тем меньше поле зрения." }, correct: false },
			{ text: { es: "C) A mayor velocidad, mayor campo visual.", ru: "В) Чем выше скорость, тем больше поле зрения." }, correct: false },
		],
	},
	{
		text: { es: "Los excesos de velocidad...", ru: "Превышение скорости..." },
		options: [
			{
				text: { es: "A) En la actualidad apenas tienen incidencia en los incidentes, debido a la seguridad de los vehículos.", ru: "А) В настоящее время они практически не влияют на инциденты из-за безопасности транспортных средств." },
				correct: false,
			},
			{
				text: { es: "B) Son responsables de la mayoría de los incidentes solamente en vías de doble sentido.", ru: "Б) Они несут ответственность за большинство происшествий только на дорогах с двусторонним движением." },
				correct: false,
			},
			{
				text: { es: "C) Son responsables de la mayoría de los incidentes fatales cualquiera sea la vía de circulación.", ru: "В) Они несут ответственность за большинство происшествий со смертельным исходом независимо от маршрута путешествия." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Circular a velocidad constante y dentro de los límites establecidos por la Ley, además de minimizar las posibilidades de provocar un siniestro vial, puede optimizar el consumo de combustible en un vehículo.", ru: "Движение с постоянной скоростью и в пределах, установленных Законом, помимо минимизации вероятности возникновения дорожно-транспортного происшествия позволяет оптимизировать расход топлива в транспортном средстве." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Circular a mayor velocidad de la precautoria implica que aumenten las posibilidades de que un siniestro vial sea más grave.", ru: "Движение со скоростью, превышающей допустимую, означает, что вероятность более серьезного дорожно-транспортного происшествия возрастает." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué línea debe tomarse de referencia cuando se detiene o estaciona en proximidad de una esquina?", ru: "Какую линию следует использовать в качестве ориентира при остановке или парковке возле угла?" },
		options: [
			{ text: { es: "A) La línea peatonal.", ru: "А) Пешеходная линия." }, correct: false },
			{
				text: { es: "B) La línea imaginaria de prolongación de ochava.", ru: "Б) Воображаемая удлиненная линия октавы." },
				correct: true,
			},
			{ text: { es: "C) La línea de edificación transversal.", ru: "В) Поперечная линия здания." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es la manera más adecuada de conducir un vehículo en este tramo de la ruta?", ru: "Как наиболее целесообразно управлять транспортным средством на данном участке дороги?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_280_pregunta.jpg",
		options: [
			{
				text: { es: "A) Aumentar la velocidad gradualmente antes de ingresar en la curva.", ru: "А) Постепенно увеличивайте скорость перед входом в поворот." },
				correct: false,
			},
			{ text: { es: "B) Desacelerar antes de ingresar a la curva.", ru: "Б) Снизьте скорость перед входом в поворот." }, correct: true },
			{
				text: { es: "C) Mantener la misma velocidad antes de la curva y acelerar mientras se circula en ella.", ru: "В) Поддерживайте прежнюю скорость перед поворотом и ускоряйтесь во время движения по нему." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si ve esta señal mientras conduce, usted debe...", ru: "Если вы видите этот знак во время вождения, вам следует..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_281_pregunta.jpg",
		options: [
			{ text: { es: "A) Reducir la velocidad del vehículo", ru: "А) Снизить скорость автомобиля" }, correct: true },
			{ text: { es: "B) Incrementar la velocidad del vehículo", ru: "Б) Увеличить скорость автомобиля." }, correct: false },
			{
				text: { es: "C) Dar vuelta a la izquierda y después a la derecha", ru: "В) Повернуть налево, а затем направо." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si al circular en ruta se encuentra con esta señal, ¿qué conducta debe seguir?", ru: "Если вы столкнулись с этим знаком во время движения по дороге, что делать?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_282_pregunta.jpg",
		options: [
			{
				text: { es: "A) Se debe disminuir la velocidad y prestar atención a la posible aproximación de trenes.", ru: "А) Необходимо снизить скорость и обратить внимание на возможное приближение поездов." },
				correct: true,
			},
			{
				text: { es: "B) Se continúa con la misma velocidad, salvo que se haga efectiva la aproximación del tren.", ru: "Б) Продолжайте движение с той же скоростью, если только подход поезда не сработает." },
				correct: false,
			},
			{
				text: { es: "C) Se indica al resto de los conductores, la precaución sobre la aproximación de trenes, colocando balizas.", ru: "В) Остальных машинистов информируют об осторожности при приближении поездов, установке маяков." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En el siguiente espacio, se encuentra permitido detenerse pero no estacionar.", ru: "В следующем месте остановка разрешена, но парковка запрещена." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_295_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "Si va a detenerse o estacionar en las cercanías de esta esquina, ¿dónde sería correcto hacerlo?", ru: "Если вы собираетесь остановиться или припарковаться возле этого угла, где это можно сделать?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_296_pregunta.jpg",
		options: [
			{
				text: { es: "A) Detrás de la prolongación de la línea imaginaria de la ochava, de modo que la esquina quede libre, sin obstaculizar la visibilidad de los conductores.", ru: "А) За продолжением воображаемой линии октавы так, чтобы угол был свободен, не затрудняя обзорность водителей." },
				correct: true,
			},
			{
				text: { es: "B) Es indistinto siempre que quede la senda peatonal libre, para no obstaculizar el cruce del peatón.", ru: "Б) Нечетко, пока пешеходная дорожка оставлена ​​свободной, чтобы не мешать пешеходному переходу." },
				correct: false,
			},
			{ text: { es: "C) Dentro de la intersección.", ru: "В) Внутри перекрестка." }, correct: false },
		],
	},
	{
		text: { es: "Según la Ley Nº24.449, en el caso de detener un vehículo en esta zona, ¿cuál es la distancia mínima que se debe mantener?", ru: "Согласно Закону № 24449, какую минимальную дистанцию ​​необходимо соблюдать в случае остановки транспортного средства на этом участке?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_297_pregunta.jpg",
		options: [
			{ text: { es: "A) 5 metros respecto de los rieles.", ru: "А) 5 метров от рельсов." }, correct: true },
			{ text: { es: "B) 2 metros respecto de los rieles.", ru: "Б) 2 метра от рельсов." }, correct: false },
			{ text: { es: "C) No existe una distancia mínima.", ru: "В) Минимального расстояния не существует." }, correct: false },
		],
	},
	{
		text: { es: "¿Se está habilitado a detener un vehículo en este lugar?", ru: "Можно ли остановить транспортное средство в этом месте?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_298_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, siempre y cuando no entorpezca la circulación.", ru: "А) Да, если это не мешает кровообращению." },
				correct: false,
			},
			{
				text: { es: "B) No, está prohibido estacionar y detenerse por normativa.", ru: "Б) Нет, парковка и остановка запрещены правилами." },
				correct: true,
			},
			{
				text: { es: "C) Si, a menos que haya una señal que lo prohíba expresamente.", ru: "В) Да, если нет знака, прямо запрещающего это." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si el vehículo que lo precede, circula con estas luces intermitentes encendidas, ¿qué podría estar indicando el conductor?", ru: "Если идущий впереди автомобиль едет с включенными мигающими огнями, на что может указывать водитель?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_299_pregunta.jpg",
		options: [
			{ text: { es: "A) Que el vehículo circula lentamente.", ru: "А) Автомобиль движется медленно." }, correct: false },
			{
				text: { es: "B) Que el vehículo próximamente ingresará a un garage o se detendrá.", ru: "Б) Автомобиль скоро въедет в гараж или остановится." },
				correct: true,
			},
			{
				text: { es: "C) Que el vehículo realizará un giro en la próxima intersección.", ru: "В) Транспортное средство повернет на следующем перекрестке." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indica el uso de este tipo de luces?", ru: "О чем свидетельствует использование такого типа светильников?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_300_pregunta.jpg",
		options: [
			{
				text: { es: "A) Cuando se utilizan por separado sirven para preanunciar maniobras.", ru: "А) При раздельном использовании они служат для предварительного объявления маневров." },
				correct: false,
			},
			{
				text: { es: "B) Cuando se utilizan a la vez sirven para anunciar situaciones de emergencias o que se está por detener.", ru: "Б) При одновременном использовании они служат для оповещения о чрезвычайной ситуации или о том, что что-то вот-вот остановится." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Si el vehículo de la imagen se dispone a ingresar a un garaje, está anticipando su maniobra, utilizando las luces correctas.", ru: "Если автомобиль на изображении собирается въехать в гараж, он ожидает маневра, используя правильные фары." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_299_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Si el vehículo de la imagen se dispone a ingresar a un garaje ubicado a su derecha, está anticipando su maniobra utilizando las luces correctas.", ru: "Если автомобиль на изображении собирается въехать в гараж, расположенный справа от него, он ожидает своего маневра, используя правильные фары." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_302_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "El ingreso hacia un garaje o estacionamiento, ¿cómo debe ser indicado por el conductor?", ru: "Въезжая в гараж или на парковку, как это должен указать водитель?" },
		options: [
			{
				text: { es: "A) Con la luz de giro hacia el lado donde se irá a ingresar.", ru: "А) С указателем поворота в сторону, куда вы собираетесь въехать." },
				correct: false,
			},
			{
				text: { es: "B) Con la luz de giro hacia el lado opuesto donde se irá a ingresar.", ru: "Б) С указателем поворота в сторону противоположной стороны, куда вы въезжаете." },
				correct: false,
			},
			{ text: { es: "C) Con las luces intermitentes (balizas).", ru: "В) С проблесками (маячками)." }, correct: true },
		],
	},
	{
		text: { es: "¿Son válidas este tipo de señas?", ru: "Действительны ли такие знаки?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_306_pregunta.jpg",
		options: [
			{
				text: { es: "A) Como acompañamiento al uso de balizas y/o en caso de emergencia.", ru: "А) В качестве дополнения к использованию маяков и/или в случае чрезвычайной ситуации." },
				correct: true,
			},
			{ text: { es: "B) Nunca.", ru: "Б) Никогда." }, correct: false },
			{ text: { es: "C) Sólo cuando se utilicen en calles.", ru: "В) Только при использовании на улице." }, correct: false },
		],
	},
	{
		text: { es: "Si usted está conduciendo y va a girar al llegar a una intersección, debe anticipar su maniobra utilizando la luz de giro correspondiente por lo menos...", ru: "Если вы ведете машину и собираетесь повернуть на перекрестке, вы должны предвидеть свой маневр, используя соответствующий сигнал поворота как минимум..." },
		options: [
			{ text: { es: "A) 20 metros antes de realizar la maniobra.", ru: "А) 20 метров до выполнения маневра." }, correct: false },
			{ text: { es: "B) 10 metros antes de realizar la maniobra.", ru: "Б) 10 метров до выполнения маневра." }, correct: false },
			{ text: { es: "C) 30 metros antes de realizar la maniobra.", ru: "В) 30 метров до выполнения маневра." }, correct: true },
		],
	},
	{
		text: { es: "Para realizar correctamente un giro en una intersección se debe indicar...", ru: "Чтобы правильно совершить поворот на перекрестке необходимо указать..." },
		options: [
			{ text: { es: "A) Tocando bocina.", ru: "А) Сигнал." }, correct: false },
			{
				text: { es: "B) Utilizando la luz de giro del lado correspondiente, al menos 30 metros antes.", ru: "Б) Использование указателя поворота на соответствующей стороне не менее чем за 30 метров до него." },
				correct: true,
			},
			{
				text: { es: "C) Utilizando ambos giros, metros antes de llegar a la intersección.", ru: "В) Используя оба поворота, за несколько метров до перекрестка." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Circular con la luz alta encendida está prohibido en zonas urbanas.", ru: "В городских условиях движение с включенным дальним светом запрещено." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "El sistema de luces que posee un vehículo, además de iluminar, brinda información que permite la comunicación entre vehículos y también peatones.", ru: "Система освещения транспортного средства, помимо освещения, предоставляет информацию, позволяющую общаться между транспортными средствами и пешеходами." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Al observar las luces de este vehículo, ¿qué significado tienen en cuanto al sentido de circulación?", ru: "Когда вы смотрите на огни этого автомобиля, что они означают с точки зрения направления движения?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_310_pregunta.jpg",
		options: [
			{ text: { es: "A) Que está circulando en mí mismo sentido.", ru: "А) Оно циркулирует в том же направлении, что и я." }, correct: true },
			{
				text: { es: "B) Que está circulando en el sentido contrario al mío.", ru: "Б) Что он циркулирует в направлении, противоположном моему." },
				correct: false,
			},
			{
				text: { es: "C) No indican sentido de circulación sino que está descompuesto.", ru: "В) Они не указывают направление циркуляции, а скорее оно нарушено." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Para qué sirven estas luces intermitentes?", ru: "Для чего нужны эти мигающие огни?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_299_pregunta.jpg",
		options: [
			{
				text: { es: "A) Para advertir a los demás conductores, frente a malas condiciones climáticas, que el vehículo circula a baja velocidad.", ru: "А) Чтобы предупредить других водителей в условиях плохих погодных условий о том, что автомобиль движется с низкой скоростью." },
				correct: false,
			},
			{
				text: { es: "B) Para señalizar y advertir a los demás conductores que el vehículo se encuentra detenido o próximo a una maniobra de detención, estacionamiento o emergencia.", ru: "Б) Для подачи сигнала и предупреждения других водителей о том, что транспортное средство остановлено или близко к остановке, парковке или экстренному маневру." },
				correct: true,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: false },
		],
	},
	{
		text: { es: "¿A qué se denomina “aquaplaning”?", ru: "Что называется «аквапланированием»?" },
		options: [
			{
				text: { es: "A) Cuando la cantidad de agua caída en una lluvia es abundante.", ru: "А) Когда количество воды, выпадающей во время дождя, обильно." },
				correct: false,
			},
			{
				text: { es: "B) A la pérdida de adherencia del neumático al piso a causa de la capa de agua acumulada en el pavimento, que es mayor a la cantidad que se puede expulsar a través de los dibujos de los neumáticos.", ru: "Б) Потеря сцепления шины с землей из-за скопившегося на дорожном покрытии слоя воды, превышающего то количество, которое может быть вытеснено через протекторы шин." },
				correct: true,
			},
			{
				text: { es: "C) Al estado resbaladizo en el que se encuentra la calzada luego de una llovizna.", ru: "В) Скользкая дорога после моросящего дождя." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En cuanto a la velocidad frente a esta situación, ¿qué debería considerar un conductor?", ru: "Что касается скорости в этой ситуации, что следует учитывать водителю?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_316_pregunta.jpg",
		options: [
			{
				text: { es: "A) Debería circular a la mitad de la velocidad máxima establecida por Ley.", ru: "А) Он должен вращаться со скоростью, составляющей половину максимальной скорости, установленной законом." },
				correct: false,
			},
			{
				text: { es: "B) Debería adecuar la velocidad de acuerdo a las condiciones climáticas y de dicha vía de circulación.", ru: "Б) Скорость следует регулировать в соответствии с погодными условиями и полосой движения." },
				correct: true,
			},
			{
				text: { es: "C) Lo único que debería hacer es respetar es la velocidad máxima de la arteria por la que circula.", ru: "В) Единственное, что вам следует делать, это соблюдать максимальную скорость артерии, по которой вы путешествуете." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cómo se define el efecto que ocurre en la siguiente imagen?", ru: "Как определяется эффект, который проявляется на следующем изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_317_pregunta.jpg",
		options: [
			{ text: { es: "A) Aquaplaning.", ru: "А) Аквапланирование." }, correct: true },
			{ text: { es: "B) Off tracking.", ru: "Б) От отслеживания." }, correct: false },
		],
	},
	{
		text: { es: "Cuando hay agua en el camino, debe reducir su velocidad para evitar...", ru: "Когда на дороге есть вода, вы должны снизить скорость, чтобы избежать..." },
		options: [
			{ text: { es: "A) Desgastar las llantas.", ru: "А) Износ шин." }, correct: false },
			{ text: { es: "B) Sobrecalentar las llantas.", ru: "Б) Перегрев шин." }, correct: false },
			{ text: { es: "C) El aquaplaning.", ru: "В) Аквапланирование." }, correct: true },
		],
	},
	{
		text: { es: "Si la calzada está mojada y hay charcos, ¿pueden perder eficacia los frenos?", ru: "Если дорога мокрая и есть лужи, могут ли тормоза потерять эффективность?" },
		options: [
			{
				text: { es: "A) No, al contrario, se mejora la adherencia porque los neumáticos se limpian.", ru: "А) Нет, наоборот, сцепление с дорогой улучшается, потому что шины очищаются." },
				correct: false,
			},
			{
				text: { es: "B) Sí, porque al mojarse pueden no funcionar eficazmente.", ru: "Б) Да, потому что, намокнув, они могут работать неэффективно." },
				correct: true,
			},
			{
				text: { es: "C) No, porque justamente los frenos sirven para contrarrestar los efectos de la calzada resbaladiza.", ru: "В) Нет, потому что тормоза как раз и служат для противодействия воздействию скользкой дороги." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Frente a esta condición climática, ¿se deben encender las luces bajas?", ru: "Стоит ли включать ближний свет в таких погодных условиях?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_320_pregunta.jpg",
		options: [
			{
				text: { es: "A)  Sí, siempre que está disminuida la visibilidad.", ru: "А) Да, когда видимость ограничена." },
				correct: true,
			},
			{
				text: { es: "B) No, porque las luces sólo deben utilizarse por la noche.", ru: "Б) Нет, потому что освещение следует использовать только ночью." },
				correct: false,
			},
			{ text: { es: "C) Sí, pero sólo en rutas.", ru: "В) Да, но только на маршрутах." }, correct: false },
		],
	},
	{
		text: { es: "Al conducir por un largo lapso de tiempo y en esta condición climática...", ru: "При длительной езде и в таких погодных условиях..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_320_pregunta.jpg",
		options: [
			{
				text: { es: "A) Es menos probable que aparezca la fatiga, ya que aumenta la atención.", ru: "А) Усталость появляется реже по мере увеличения внимания." },
				correct: false,
			},
			{
				text: { es: "B) Es necesario descansar con más frecuencia, para evitar la fatiga.", ru: "Б) Необходимо чаще отдыхать, чтобы избежать утомления." },
				correct: true,
			},
			{
				text: { es: "C) No influye en la aparición de fatiga, siempre y cuando se mantenga una velocidad prudente.", ru: "В) Не влияет на проявление усталости, пока сохраняется безопасная скорость." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Bajo esta condición climática, ¿es recomendable aumentar la distancia de seguridad y reducir la velocidad?", ru: "Целесообразно ли в таких погодных условиях увеличить безопасную дистанцию ​​и снизить скорость?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_320_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, al reducir la velocidad, mayor es la proporción de agua en el asfalto.", ru: "А) Нет, чем снижаешь скорость, тем больше доля воды на асфальте." },
				correct: false,
			},
			{ text: { es: "B) Sí, con lluvia la adherencia es menor.", ru: "Б) Да, в дождь сцепление меньше." }, correct: true },
			{
				text: { es: "C) No. La distancia de seguridad debe ser siempre la misma.", ru: "C) Нет. Безопасное расстояние всегда должно быть одинаковым." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Conducir de noche aumenta el riesgo de sufrir un incidente.", ru: "Вождение в ночное время увеличивает риск возникновения дорожно-транспортного происшествия." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Cuando conduce bajo esta condición climática, ¿a cuánto se debe incrementar la regla de 2 segundos en la distancia de seguridad?", ru: "Насколько следует увеличить правило безопасной дистанции в две секунды при движении в таких погодных условиях?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_326_pregunta.jpg",
		options: [
			{ text: { es: "A) A 4 segundos.", ru: "А) 4 секунды." }, correct: true },
			{ text: { es: "B) A 3 segundos.", ru: "Б) 3 секунды." }, correct: false },
			{ text: { es: "C) A 5 segundos.", ru: "В) 5 секунд." }, correct: false },
		],
	},
	{
		text: { es: "Al conducir sobre una calzada en estas condiciones, la distancia de frenado será...", ru: "При движении по дороге в таких условиях тормозной путь составит..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_327_pregunta.jpg",
		options: [
			{
				text: { es: "A) Igual que cuando la calzada se encuentra seca.", ru: "А) То же, что и при сухой дороге." },
				correct: false,
			},
			{
				text: { es: "B) Menor que cuando la calzada se encuentra seca.", ru: "Б) Меньше, чем при сухой дороге." },
				correct: false,
			},
			{
				text: { es: "C) Mayor que cuando la calzada se encuentra seca.", ru: "В) Больше, чем на сухой дороге." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En estas condiciones, ¿una incorrecta regulación de la altura de las luces bajas puede producir encandilamiento?", ru: "Может ли в этих условиях неправильная регулировка высоты ближнего света стать причиной ослепления?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_328_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, porque este efecto se produce por cambios bruscos en la intensidad de la luz.", ru: "А) Да, потому что этот эффект создается внезапными изменениями интенсивности света." },
				correct: true,
			},
			{
				text: { es: "B) No, porque este efecto se produce sólo por el uso de la luz alta.", ru: "Б) Нет, потому что этот эффект достигается только за счет использования яркого света." },
				correct: false,
			},
			{
				text: { es: "C) No, porque este efecto se produce en rutas con poca iluminación.", ru: "В) Нет, поскольку данный эффект возникает на маршрутах с плохим освещением." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuál es el límite de velocidad máxima en esta situación?", ru: "Какова максимальная скорость в данной ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_329_pregunta.jpg",
		options: [
			{ text: { es: "A) 60 km/h.", ru: "А) 60 км/ч." }, correct: true },
			{ text: { es: "B) 80 km/h.", ru: "Б) 80 км/ч." }, correct: false },
			{ text: { es: "C) 40 km/h.", ru: "В) 40 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "Ante la siguiente situación, ¿qué es lo que se recomienda hacer?", ru: "Что рекомендуется сделать в следующей ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_348_pregunta.jpg",
		options: [
			{
				text: { es: "A) Utilizar las luces rompeniebla, lo cual es suficiente porque permite ampliar la visibilidad del conductor.", ru: "А) Используйте противотуманные фары, этого достаточно, поскольку они позволяют улучшить видимость для водителя." },
				correct: false,
			},
			{
				text: { es: "B) Conducir con ambas manos en el volante, reducir la velocidad, aumentar la distancia entre vehículos y utilizar las luces correspondientes del vehículo.", ru: "Б) Держитесь за руль обеими руками, снизьте скорость, увеличьте расстояние между транспортными средствами и используйте соответствующие фары транспортного средства." },
				correct: true,
			},
			{
				text: { es: "C) Detenerse en la banquina hasta que levante el banco de niebla.", ru: "В) Остановиться на обочине, пока не поднимется туман." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Con estas condiciones climáticas, ¿qué luces debe utilizar para poder circular en esta ruta?", ru: "Какие огни следует использовать в таких погодных условиях, чтобы можно было передвигаться по этому маршруту?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_330_pregunta.jpg",
		options: [
			{
				text: { es: "A) Las luces altas, durante todo el recorrido mientras continúe la niebla.", ru: "А) Дальний свет на протяжении всего маршрута, пока сохраняется туман." },
				correct: false,
			},
			{
				text: { es: "B) Las luces bajas y las rompeniebla (en el caso de tenerlas).", ru: "Б) Ближний свет и противотуманные фары (при наличии)." },
				correct: true,
			},
			{
				text: { es: "C) Las luces bajas, las rompenieblas (en caso de tenerlas) y las balizas.", ru: "В) Ближний свет, противотуманные фары (если они есть) и проблесковые маячки." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si se encuentra en esta vía bajo estas condiciones climáticas, ¿lo más conveniente es detenerse en la banquina?", ru: "Если вы находитесь на этой дороге в таких погодных условиях, лучше ли остановиться на обочине?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_330_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, cuando el banco de niebla es muy denso.", ru: "А) Да, когда берег тумана очень плотный." },
				correct: false,
			},
			{
				text: { es: "B) Sí, siempre y cuando se coloquen las luces altas para ser más visibles.", ru: "Б) Да, при условии, что дальний свет установлен так, чтобы его было лучше видно." },
				correct: false,
			},
			{
				text: { es: "C) No. Si no hay posibilidad de circular, debe alejarse lo más posible de la calzada y de la banquina.", ru: "В) Нет. Если нет возможности передвигаться, необходимо отойти как можно дальше от дороги и обочины." },
				correct: true,
			},
		],
	},
	{
		text: { es: "La niebla, como factor de riesgo, produce modificaciones en...", ru: "Туман, как фактор риска, вызывает изменения в..." },
		options: [
			{
				text: { es: "A) El campo visual del conductor, su percepción del entorno, la capacidad lumínica del vehículo y la adherencia de las cubiertas.", ru: "А) Поле зрения водителя, его восприятие окружающей среды, светосила автомобиля и сцепление шин." },
				correct: true,
			},
			{
				text: { es: "B) El campo visual del conductor y la capacidad lumínica del vehículo.", ru: "Б) Поле зрения водителя и светосила автомобиля." },
				correct: false,
			},
			{
				text: { es: "C) Sólo afecta la capacidad lumínica del vehículo.", ru: "В) Влияет только на светосилу автомобиля." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En condiciones de viento fuerte, es recomendable realizar los sobrepasos de un camión con una diferencia de velocidad no demasiado elevada.", ru: "В условиях сильного ветра желательно обгонять грузовик с не слишком большой разницей скоростей." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Si ud. circula por la ruta y observa esta situación, debe...", ru: "Если вы едете по маршруту и ​​наблюдаете такую ​​ситуацию, вам необходимо..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_338_pregunta.jpg",
		options: [
			{
				text: { es: "A) Aumentar la velocidad para sobrepasar al animal rápidamente.", ru: "А) Увеличьте скорость, чтобы быстрее обогнать животное." },
				correct: false,
			},
			{
				text: { es: "B) Usar la bocina para ahuyentar al animal y mantener su velocidad.", ru: "Б) Используйте рог, чтобы отпугнуть животное и сохранить его скорость." },
				correct: false,
			},
			{
				text: { es: "C) Reducir la velocidad y si es necesario detenerse.", ru: "В) Снизьте скорость и при необходимости остановитесь." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Si el conductor de un vehículo circula con las balizas encendidas, toca repetidamente la bocina y el acompañante saca el brazo agitando un pañuelo. ¿Qué está indicando?", ru: "Если водитель транспортного средства едет с включенными маячками, он неоднократно сигналит, а пассажир вытягивает руку и машет носовым платком. Что это означает?" },
		options: [
			{ text: { es: "A) Que el vehículo tiene un desperfecto.", ru: "А) Автомобиль имеет дефект." }, correct: false },
			{
				text: { es: "B) Que se encuentra en emergencia, transportando a una persona en grave estado de salud.", ru: "Б) Что речь идет о чрезвычайной ситуации, перевозке человека в тяжелом состоянии здоровья." },
				correct: true,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si al conducir por una autopista advierte que el vehículo presenta una falla grave, pero a pesar de ella puede seguir circulando; ¿qué se recomienda hacer en estos casos?", ru: "Если при движении по трассе вы заметили, что автомобиль имеет серьезную неисправность, но, несмотря на это, можете продолжать движение; Что рекомендуется делать в этих случаях?" },
		options: [
			{
				text: { es: "A) Seguir circulando por la autopista pero por el carril de desaceleración, destinado a los vehículos lentos.", ru: "А) Продолжайте движение по шоссе, но по полосе замедления, предназначенной для медленных транспортных средств." },
				correct: false,
			},
			{
				text: { es: "B) Circular por el carril derecho y en la próxima salida abandonar la autopista para llamar al auxilio del vehículo.", ru: "Б) Двигайтесь по правой полосе и на следующем съезде выйдите с шоссе, чтобы вызвать автомобиль на помощь." },
				correct: true,
			},
			{
				text: { es: "C) Continuar a baja velocidad, manteniéndose en el carril, independientemente de cuál fuera.", ru: "В) Продолжайте движение на низкой скорости, оставаясь в полосе движения, независимо от того, на какой полосе она находилась." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Una conducción preventiva o anticipada prevé que todos podemos cometer errores, a pesar de conocer la normativa y la concientización gubernamental.", ru: "Превентивное или упреждающее вождение предполагает, что мы все можем совершать ошибки, несмотря на знание правил и осведомленность правительства." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué vehículo puede realizar el acarreo de otro en esta vía?", ru: "Какой автомобиль сможет перевезти другого по этой дороге?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_341_pregunta.jpg",
		options: [
			{
				text: { es: "A) Cualquier vehículo que posea potencia suficiente para remolcar a otro vehículo y un elemento para sujetarlo firmemente.", ru: "А) Любое транспортное средство, имеющее достаточную мощность для буксировки другого транспортного средства и элемент, надежно удерживающий его." },
				correct: false,
			},
			{
				text: { es: "B) Cualquier vehículo utilizando la cuarta de enganche para que quede sujeto firmemente sin riesgo.", ru: "Б) Любое транспортное средство, использующее четвертое сцепное устройство, обеспечивающее его надежное крепление без риска." },
				correct: false,
			},
			{ text: { es: "C) Sólo los vehículos destinados a ese fin.", ru: "В) Только транспортные средства, предназначенные для этой цели." }, correct: true },
		],
	},
	{
		text: { es: "En este tipo de vía, ¿está permitido remolcar con su automóvil particular a otro que se encuentra descompuesto?", ru: "Разрешено ли на этом типе дороги буксировать на своем личном автомобиле другой автомобиль с ограниченными возможностями?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_342_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que es riesgoso que quede detenido pero sólo puede hacerse hasta el lugar más próximo donde pueda quedar inmovilizado.", ru: "А) Да, так как задерживать его рискованно, но сделать это можно только в ближайшем месте, где его можно обездвижить." },
				correct: false,
			},
			{
				text: { es: "B) Sí, pero sólo si soy titular de una licencia que autoriza a conducir vehículos con remolque.", ru: "Б) Да, но только если у меня есть права, разрешающие управление транспортными средствами с прицепом." },
				correct: false,
			},
			{
				text: { es: "C) No, sólo pueden hacerlo los vehículos autorizados a tal fin.", ru: "В) Нет, это могут делать только транспортные средства, уполномоченные для этой цели." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿A qué se denomina conducción preventiva?", ru: "Что называется профилактическим вождением?" },
		options: [
			{
				text: { es: "A) A controlar el buen funcionamiento del vehículo, los niveles de combustible, aceite e inflado de neumáticos.", ru: "А) Контролировать исправность автомобиля, уровень топлива, масла и накачку шин." },
				correct: false,
			},
			{
				text: { es: "B) A adoptar conductas cautelosas al conducir, que consideran la responsabilidad por los actos que se llevan a cabo y a anticipar la conducta de los demás.", ru: "Б) Принимать осторожное поведение при вождении, учитывающее ответственность за совершенные действия и предвидящее поведение других." },
				correct: true,
			},
			{ text: { es: "C) A realizar cursos viales cada seis meses.", ru: "В) Проходить дорожные курсы каждые шесть месяцев." }, correct: false },
		],
	},
	{
		text: { es: "¿A qué se denomina conducción eficiente?", ru: "Что называется эффективным вождением?" },
		options: [
			{
				text: { es: "A) A una conducción que disminuya los riesgos de seguridad vial y logre un menor consumo de combustible.", ru: "А) Вождение, которое снижает риски для безопасности дорожного движения и позволяет снизить расход топлива." },
				correct: true,
			},
			{
				text: { es: "B) A una conducción que logre llegar a destino en el menor tiempo posible.", ru: "Б) Автомобиль, которому удается добраться до места назначения в кратчайшие сроки." },
				correct: false,
			},
			{
				text: { es: "C) A una conducción que mantenga durante todo el trayecto la misma velocidad.", ru: "в) Вождение с постоянной скоростью на протяжении всего пути." },
				correct: false,
			},
		],
	},
	{
		text: { es: "De los factores citados, ¿cuál interviene en el exceso de consumo de combustible?", ru: "Какой из упомянутых факторов влияет на превышение расхода топлива?" },
		options: [
			{ text: { es: "A) La resistencia aerodinámica.", ru: "А) Аэродинамическое сопротивление." }, correct: false },
			{ text: { es: "B) La velocidad.", ru: "Б) Скорость." }, correct: false },
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "Es importante realizar un correcto mantenimiento vehicular porque...", ru: "Очень важно проводить правильное техническое обслуживание автомобиля, потому что..." },
		options: [
			{
				text: { es: "A) Evita desperfectos del motor y ayuda a reducir el consumo de combustible.", ru: "А) Предотвращает повреждение двигателя и помогает снизить расход топлива." },
				correct: false,
			},
			{
				text: { es: "B) Ayuda a reducir el factor de riesgo vehicular involucrado en los siniestros viales.", ru: "Б) Это помогает снизить фактор риска транспортных средств, участвующих в дорожно-транспортных происшествиях." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "De acuerdo con la Ley N°2148 durante la siguiente circunstancia, ¿qué acción está prohibida realizar?", ru: "Какие действия запрещено совершать согласно Закону № 2148 при следующих обстоятельствах?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_348_pregunta.jpg",
		options: [
			{ text: { es: "A) Ubicarse cerca del surtidor.", ru: "А) Найдите рядом с насосом." }, correct: false },
			{ text: { es: "B) Dejar el motor y las luces encendidas.", ru: "Б) Оставьте двигатель и фары включенными." }, correct: true },
			{ text: { es: "C) Sólo dejar el motor encendido.", ru: "В) Просто оставьте двигатель включенным." }, correct: false },
		],
	},
	{
		text: { es: "¿Para qué sirve esta varilla metálica?", ru: "Для чего нужен этот металлический стержень?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_349_pregunta.jpg",
		options: [
			{ text: { es: "A) Para comprobar la temperatura del aceite.", ru: "А) Проверить температуру масла." }, correct: false },
			{ text: { es: "B) Para comprobar el nivel del aceite.", ru: "Б) Проверить уровень масла." }, correct: true },
			{
				text: { es: "C) Para comprobar la presión del aceite y del líquido de frenos.", ru: "В) Проверить давление масла и тормозной жидкости." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Con qué se lubrica un motor?", ru: "Чем смазывается двигатель?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_351_pregunta.jpg",
		options: [
			{ text: { es: "A) Opción A.", ru: "А) Вариант А." }, correct: false },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: false },
			{ text: { es: "C) Opción C.", ru: "В) Вариант С." }, correct: true },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_454_pregunta.jpg",
		options: [
			{ text: { es: "A) Senda peatonal.", ru: "А) Пешеходная дорожка." }, correct: false },
			{ text: { es: "B) Personas trabajando.", ru: "Б) Люди работают." }, correct: true },
			{ text: { es: "C) Cruce peatonal de máximo peligro.", ru: "В) Пешеходный переход максимальной опасности." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_455_pregunta.jpg",
		options: [
			{
				text: { es: "A) Prohibido estacionar por la existencia de un aeropuerto cercano.", ru: "А) Парковка запрещена из-за наличия поблизости аэропорта." },
				correct: false,
			},
			{
				text: { es: "B) Vuelos a baja altura de aviones sobre la vía, por la proximidad de aeródromo o aeropuerto.", ru: "Б) Полеты самолетов над дорогой на малой высоте из-за близости аэродрома или аэропорта." },
				correct: true,
			},
			{
				text: { es: "C) Prohibido estacionar y detenerse por la existencia de un aeropuerto cercano.", ru: "В) Парковка и остановка запрещены в связи с наличием поблизости аэропорта." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_456_pregunta.jpg",
		options: [
			{ text: { es: "A) Proximidad de bosques.", ru: "А) Близость к лесу." }, correct: false },
			{ text: { es: "B) Zonas de palmeras.", ru: "Б) Районы с пальмами." }, correct: false },
			{ text: { es: "C) Vientos fuertes laterales.", ru: "в) Сильный боковой ветер." }, correct: true },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_457_pregunta.jpg",
		options: [
			{ text: { es: "A) Cruce de jinetes.", ru: "А) Переправа гонщиков." }, correct: true },
			{ text: { es: "B) Prohibición de circular con animales.", ru: "Б) Запрет на вождение с животными." }, correct: false },
			{
				text: { es: "C) Camino peligroso por presencia de animales sueltos.", ru: "В) Опасная дорога из-за присутствия на свободе животных." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_458_pregunta.jpg",
		options: [
			{ text: { es: "A) Camino resbaladizo.", ru: "А) Скользкая дорога." }, correct: false },
			{ text: { es: "B) Camino sinuoso.", ru: "Б) Извилистая дорожка." }, correct: true },
			{ text: { es: "C) Camino cuesta arriba.", ru: "В) Я иду в гору." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_459_pregunta.jpg",
		options: [
			{
				text: { es: "A) Aproximación a un puente levadizo, rotatorio o flotante.", ru: "А) Подход к разводному, поворотному или наплавному мосту." },
				correct: true,
			},
			{
				text: { es: "B) Presencia de un puente de menor ancho que el resto de la vía.", ru: "Б) Наличие моста меньшей ширины, чем остальная часть дороги." },
				correct: false,
			},
			{ text: { es: "C) Proximidad de un paso a nivel.", ru: "в) Близость к железнодорожному переезду." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_460_pregunta.jpg",
		options: [
			{ text: { es: "A) Inicio de doble mano.", ru: "А) Старт двумя руками." }, correct: false },
			{ text: { es: "B) Estrechamiento (en una sola mano).", ru: "Б) Сужение (в одной руке)." }, correct: false },
			{ text: { es: "C) Encrucijada (bifurcación).", ru: "В) Перекресток (развилка)." }, correct: true },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_462_pregunta.jpg",
		options: [
			{ text: { es: "A) Túnel.", ru: "А) Туннель." }, correct: true },
			{ text: { es: "B) Puente angosto.", ru: "Б) Узкий мост." }, correct: false },
			{ text: { es: "C) Altura mínima.", ru: "В) Минимальная высота." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_463_pregunta.jpg",
		options: [
			{ text: { es: "A) Encrucijada.", ru: "А) Перекресток." }, correct: false },
			{ text: { es: "B) Cruce de caminos.", ru: "Б) Перекресток." }, correct: false },
			{ text: { es: "C) Incorporación de tránsito lateral.", ru: "C) Включение бокового движения." }, correct: true },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_465_pregunta.jpg",
		options: [
			{ text: { es: "A) Rotonda.", ru: "А) Круговой перекресток." }, correct: true },
			{ text: { es: "B) Peligro extremo de rotonda.", ru: "Б) Крайняя опасность кругового движения." }, correct: false },
			{ text: { es: "C) Preferencia de avance.", ru: "В) Предварительное предпочтение." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta señal preventiva?", ru: "О чем говорит этот предупредительный знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_466_pregunta.jpg",
		options: [
			{
				text: { es: "A) Indica que de la elevación próxima a la ruta, pueden desprenderse rocas o partes que ruedan sobre la calzada.", ru: "А) Указывает на то, что камни или детали, катящиеся по дороге, могут упасть с возвышения рядом с маршрутом." },
				correct: true,
			},
			{
				text: { es: "B) Indica que circulamos por una zona selvática.", ru: "Б) Это означает, что мы едем через джунгли." },
				correct: false,
			},
			{
				text: { es: "C) Indica que por la vía en la que se circula, la calzada presenta irregularidades.", ru: "В) Он указывает на то, что дорога, по которой вы едете, имеет неровности." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_468_pregunta.jpg",
		options: [
			{ text: { es: "A) Estrechamiento (en las dos manos).", ru: "А) Сужение (в обеих руках)." }, correct: false },
			{ text: { es: "B) Calzada dividida.", ru: "Б) Разделенная проезжая часть." }, correct: true },
			{ text: { es: "C) Inicio doble mano.", ru: "В) Старт двумя руками." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_469_pregunta.jpg",
		options: [
			{ text: { es: "A) Estrechamiento (en una mano).", ru: "А) Сужение (в одной руке)." }, correct: false },
			{ text: { es: "B) Calzada dividida.", ru: "Б) Разделенная проезжая часть." }, correct: false },
			{ text: { es: "C) Estrechamiento (en las dos manos).", ru: "В) Сужение (в обеих руках)." }, correct: true },
		],
	},
	{
		text: { es: "Determine qué indica la señal vertical que a continuación se presenta:", ru: "Определите, что обозначает вертикальный знак ниже:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_470_pregunta.jpg",
		options: [
			{ text: { es: "A) Cruce de peatones (Peligro máximo).", ru: "А) Пешеходный переход (Максимальная опасность)." }, correct: true },
			{ text: { es: "B) Peatones a la izquierda.", ru: "Б) Пешеходы слева." }, correct: false },
			{
				text: { es: "C) Prohibición de circular. Zona exclusiva peatonal.", ru: "В) Запрет на обращение. Эксклюзивная пешеходная зона." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuál de estas señales indica “Cruce de Peatones (máximo peligro)”?", ru: "Какой из этих знаков обозначает «Пешеходный переход (максимальная опасность)»?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_471_pregunta.jpg",
		options: [
			{ text: { es: "A) La señal A.", ru: "А) Сигнал А." }, correct: true },
			{ text: { es: "B) La señal B.", ru: "Б) Сигнал Б." }, correct: false },
			{ text: { es: "C) La señal C.", ru: "В) Сигнал С." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_472_pregunta.jpg",
		options: [
			{ text: { es: "A) Cruce ferroviario.", ru: "А) Железнодорожный переезд." }, correct: true },
			{ text: { es: "B) Estación ferroviaria.", ru: "Б) Железнодорожный вокзал." }, correct: false },
			{ text: { es: "C) Circulación exclusiva (ferrocarril).", ru: "В) Эксклюзивное обращение (железнодорожный)." }, correct: false },
		],
	},
	{
		text: { es: "Al visualizar esta señal de prevención, usted sabe que:", ru: "Увидев этот предупреждающий знак, вы знаете, что:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_473_pregunta.jpg",
		options: [
			{
				text: { es: "A) Se advierte la aproximación de una curva con pendiente ascendente.", ru: "А) Вы замечаете приближение кривой с восходящим уклоном." },
				correct: false,
			},
			{ text: { es: "B) Se aproxima una curva cerrada.", ru: "Б) Приближается крутая кривая." }, correct: true },
			{ text: { es: "C) Se aproxima un camino sinuoso.", ru: "В) Приближается извилистая дорога." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_474_pregunta.jpg",
		options: [
			{ text: { es: "A) Cruce Ferroviario (Más de dos vías).", ru: "А) Железнодорожный переезд (более двух путей)." }, correct: true },
			{ text: { es: "B) Estación Ferroviaria.", ru: "Б) Железнодорожный вокзал." }, correct: false },
			{ text: { es: "C) Atención a Ferrocarril.", ru: "В) Внимание железным дорогам." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_475_pregunta.jpg",
		options: [
			{ text: { es: "A) Paneles de prevención.", ru: "А) Панели профилактики." }, correct: true },
			{ text: { es: "B) Prohibición de circular.", ru: "Б) Запрет на обращение." }, correct: false },
			{ text: { es: "C) Reducción de velocidad.", ru: "В) Снижение скорости." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_476_pregunta.jpg",
		options: [
			{ text: { es: "A) Panel de Prevención (Objeto Rígido).", ru: "А) Панель предотвращения (твердый объект)." }, correct: true },
			{ text: { es: "B) Calzada Reducida.", ru: "Б) Уменьшенная проезжая часть." }, correct: false },
			{ text: { es: "C) Contramano.", ru: "В) Контрамано." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_477_pregunta.jpg",
		options: [
			{ text: { es: "A) Cruce Ferroviario (por la derecha).", ru: "А) Железнодорожный переезд (справа)." }, correct: false },
			{ text: { es: "B) Prohibición de Girar.", ru: "Б) Запрет поворота." }, correct: false },
			{ text: { es: "C) Panel de Prevención (Curva).", ru: "В) Панель профилактики (кривая)." }, correct: true },
		],
	},
	{
		text: { es: "La señal que se muestra es una señal preventiva, de máximo peligro, que anuncia la existencia de un tramo de vía con fuerte pendiente descendente.", ru: "Указанный знак является предупредительным знаком максимальной опасности, который сообщает о наличии участка дороги с крутым спуском." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_478_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Frente a esta señal, ¿qué sucede con la prioridad de avance en esa vía?", ru: "Учитывая этот сигнал, что происходит с приоритетом прогресса на этом пути?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_479_pregunta.jpg",
		options: [
			{ text: { es: "A) Se tiene la prioridad de avance.", ru: "А) Отдается приоритет." }, correct: false },
			{ text: { es: "B) Se pierde la prioridad de avance.", ru: "Б) Предварительный приоритет потерян." }, correct: true },
			{
				text: { es: "C) Esta señal no es indicativa de prioridad de avance.", ru: "C) Этот сигнал не указывает на прямой приоритет." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué significa esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_480_pregunta.jpg",
		options: [
			{
				text: { es: "A) Indica la prohibición de estacionamiento en el frente de entidades bancarias.", ru: "А) Указывает на запрет парковки перед банковскими учреждениями." },
				correct: false,
			},
			{
				text: { es: "B) Indica que la vía ante la cual se encuentra tiene sentido de circulación opuesto, y por lo tanto no se puede ingresar.", ru: "Б) Обозначает, что дорога, перед которой он расположен, имеет противоположное направление движения и поэтому въезд на нее невозможен." },
				correct: true,
			},
			{
				text: { es: "C) Indica la prohibición de circulación de vehículos sin permiso de ingreso.", ru: "В) Обозначает запрет движения транспортных средств без разрешения на въезд." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_481_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que existe la opción de doblar hacia la derecha.", ru: "А) Есть возможность повернуть направо." },
				correct: false,
			},
			{
				text: { es: "B) Que hay un giro obligatorio hacia la derecha.", ru: "Б) Что есть обязательный поворот направо." },
				correct: true,
			},
			{
				text: { es: "C) Que se aproxima una curva peligrosa con inclinación hacia la derecha.", ru: "В) Что приближается опасная кривая с наклоном вправо." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La señal representada precede a una intersección con la OBLIGACIÓN de girar a la derecha.", ru: "Показанный знак предшествует перекрестку с ОБЯЗАННОСТЬЮ повернуть направо." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_481_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_483_pregunta.jpg",
		options: [
			{ text: { es: "A) No avanzar.", ru: "А) Не продвигаться вперед." }, correct: false },
			{ text: { es: "B) Comienzo de doble mano.", ru: "Б) Старт двумя руками." }, correct: false },
			{ text: { es: "C) Comienzo de sentido único.", ru: "В) Одностороннее начало." }, correct: true },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_484_pregunta.jpg",
		options: [
			{ text: { es: "A) Sobrepasos por la derecha.", ru: "А) Обгон справа." }, correct: false },
			{ text: { es: "B) Circulación exclusiva (camión).", ru: "Б) Эксклюзивный тираж (грузовик)." }, correct: false },
			{ text: { es: "C) Tránsito pesado a la derecha.", ru: "в) Плотное движение направо." }, correct: true },
		],
	},
	{
		text: { es: "Esta señal vertical reglamentaria indica...", ru: "Этот нормативный вертикальный знак указывает..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_485_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que es un carril preferencial para ciclistas.", ru: "А) Какая полоса является предпочтительной для велосипедистов." },
				correct: false,
			},
			{
				text: { es: "B) Que es un carril de uso exclusivo para ciclistas.", ru: "Б) Эта полоса предназначена исключительно для велосипедистов." },
				correct: true,
			},
			{
				text: { es: "C) Que los ciclistas no pueden circular por este carril.", ru: "В) Велосипедисты не могут передвигаться по этой полосе." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta señal reglamentaria?", ru: "Что означает этот нормативный знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_486_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que sólo está permitido circular en bicicleta a partir de donde se encuentra la señal.", ru: "А) Езда на велосипеде разрешена только с места, где расположен знак." },
				correct: false,
			},
			{
				text: { es: "B) Indica al ciclista que es obligatorio descender de la bicicleta a partir de donde se encuentra la señal.", ru: "Б) Указывает велосипедисту, что необходимо сойти с велосипеда в том месте, где расположен знак." },
				correct: true,
			},
			{ text: { es: "C) Que comienza una ciclovía.", ru: "C) Здесь начинается велосипедная дорожка." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta señal reglamentaria?", ru: "Что означает этот нормативный знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_487_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que el vehículo no puede continuar su marcha sin detenerse.", ru: "А) Транспортное средство не может продолжать движение без остановки." },
				correct: true,
			},
			{ text: { es: "B) Presencia de reductor de velocidad.", ru: "Б) Наличие редуктора скорости." }, correct: false },
			{
				text: { es: "C) Comienzo de sentido opuesto de circulación.", ru: "В) Начало противоположного направления кровообращения." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta señal reglamentaria?", ru: "Что означает этот нормативный знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_488_pregunta.jpg",
		options: [
			{ text: { es: "A) Inicio de calle de convivencia.", ru: "А) Начало улицы Сосуществования." }, correct: false },
			{
				text: { es: "B) Los peatones no deben circular por esa zona.", ru: "Б) Пешеходы не должны передвигаться в этой зоне." },
				correct: false,
			},
			{
				text: { es: "C) Los peatones deben circular obligatoriamente por la derecha.", ru: "в) Пешеходы должны двигаться справа." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta señal reglamentaria?", ru: "Что означает этот нормативный знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_489_pregunta.jpg",
		options: [
			{
				text: { es: "A) Indica que el carril sobre el que se encuentra la señal, no puede ser utilizado por motocicletas y ciclomotores.", ru: "А) Указывает на то, что полоса, на которой расположен знак, не может использоваться для мотоциклов и мопедов." },
				correct: false,
			},
			{
				text: { es: "B) Indica que el carril sobre el que se encuentra la señal, es de uso exclusivo para motocicletas y ciclomotores.", ru: "Б) Указывает, что полоса, на которой расположен знак, предназначена исключительно для мотоциклов и мопедов." },
				correct: true,
			},
			{
				text: { es: "C) Indica que el carril sobre el que se encuentra la señal, es de uso exclusivo para bicicletas.", ru: "В) Указывает, что полоса, на которой расположен знак, предназначена исключительно для велосипедистов." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta señal reglamentaria?", ru: "Что означает этот нормативный знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_490_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que no se puede circular a una velocidad inferior a 35 km/h en esa vía.", ru: "А) По этой дороге нельзя двигаться со скоростью менее 35 км/ч." },
				correct: true,
			},
			{
				text: { es: "B) Que la velocidad máxima es de 35 km/h en esa vía.", ru: "Б) Максимальная скорость на этой дороге 35 км/ч." },
				correct: false,
			},
			{
				text: { es: "C) Que la velocidad precautoria es de 35 km/h en esa vía.", ru: "В) Предупредительная скорость на этой дороге составляет 35 км/ч." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_491_pregunta.jpg",
		options: [
			{ text: { es: "A) Prohibición de Girar a la Derecha.", ru: "А) Запрет поворота направо." }, correct: false },
			{ text: { es: "B) Prohibición de Cambiar de Carril.", ru: "Б) Запрет смены полосы движения." }, correct: true },
			{ text: { es: "C) Prohibición de Adelantar.", ru: "В) Запрет обгона." }, correct: false },
		],
	},
	{
		text: { es: "La señal que se muestra indica un camino sin salida:", ru: "Показанный знак указывает на тупиковую дорогу:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_492_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Indique qué representa la siguiente señal:", ru: "Укажите, что означает следующий знак:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_493_pregunta.jpg",
		options: [
			{ text: { es: "A) Dirección obligatoria en ambos sentidos.", ru: "А) Обязательное направление в обе стороны." }, correct: false },
			{ text: { es: "B) Dirección permitida en ambos sentidos.", ru: "Б) Направление разрешено в обе стороны." }, correct: true },
			{ text: { es: "C) Giros permitidos.", ru: "В) Разрешенные повороты." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_494_pregunta.jpg",
		options: [
			{
				text: { es: "A) Desvío por cambio de sentido de circulación.", ru: "А) Объезд из-за изменения направления движения." },
				correct: true,
			},
			{ text: { es: "B) Calzada dividida.", ru: "Б) Разделенная проезжая часть." }, correct: false },
			{ text: { es: "C) Cruce Peligroso.", ru: "в) Опасный переход." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_495_pregunta.jpg",
		options: [
			{ text: { es: "A) Comienzo de autopista.", ru: "А) Начало шоссе." }, correct: true },
			{ text: { es: "B) Comienzo de ruta.", ru: "Б) Начало маршрута." }, correct: false },
			{ text: { es: "C) Comienzo de semiautopista.", ru: "В) Начало полумагистрали." }, correct: false },
		],
	},
	{
		text: { es: "Determine qué indica la señal que a continuación se presenta:", ru: "Определите, что означает следующий сигнал:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_496_pregunta.jpg",
		options: [
			{ text: { es: "A) Fin de semiautopista.", ru: "А) Конец полумагистрали." }, correct: false },
			{ text: { es: "B) Fin de ruta.", ru: "Б) Конец маршрута." }, correct: false },
			{ text: { es: "C) Fin de autopista.", ru: "В) Конец шоссе." }, correct: true },
		],
	},
	{
		text: { es: "¿Qué indica esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_497_pregunta.jpg",
		options: [
			{ text: { es: "A) Permitido girar hacia la izquierda.", ru: "А) Разрешен поворот налево." }, correct: false },
			{ text: { es: "B) Dirección obligatoria hacia la izquierda.", ru: "Б) Обязательное направление налево." }, correct: false },
			{ text: { es: "C) Dirección permitida hacia la izquierda.", ru: "В) Разрешено направление влево." }, correct: true },
		],
	},
	{
		text: { es: "Esta señal advierte que en el lugar ocurrió un siniestro vial que produjo una víctima fatal.", ru: "Этот знак предупреждает, что в этом районе произошло дорожно-транспортное происшествие, повлекшее за собой человеческие жертвы." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_498_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta señal vertical de información?", ru: "Что означает этот вертикальный информационный знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_499_pregunta.jpg",
		options: [
			{ text: { es: "A) Una encrucijada peligrosa.", ru: "А) Опасный перекресток." }, correct: false },
			{
				text: { es: "B) La existencia de un puesto sanitario o de socorro.", ru: "Б) Наличие медпункта или медпункта." },
				correct: true,
			},
			{ text: { es: "C) La existencia de un templo religioso.", ru: "В) Существование религиозного храма." }, correct: false },
		],
	},
	{
		text: { es: "¿A qué punto de referencia hace alusión la señal que a continuación se presenta?", ru: "К какому ориентиру относится представленный ниже знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_500_pregunta.jpg",
		options: [
			{ text: { es: "A) Servicio mecánico.", ru: "А) Механический сервис." }, correct: false },
			{ text: { es: "B) Gomería.", ru: "Б) Цех резины." }, correct: true },
			{ text: { es: "C) Estación de servicio.", ru: "В) Станция технического обслуживания." }, correct: false },
		],
	},
	{
		text: { es: "¿Qué indica esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_501_pregunta.jpg",
		options: [
			{
				text: { es: "A) Existencia de un teatro, en las inmediaciones.", ru: "А) Наличие театра поблизости." },
				correct: true,
			},
			{
				text: { es: "B) Prohibición de estacionar en la puerta de un teatro.", ru: "Б) Запрет на парковку у входа в театр." },
				correct: false,
			},
			{
				text: { es: "C) Prohibición de detenerse en la puerta de un teatro.", ru: "В) Запрет останавливаться у дверей театра." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué significa esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_502_pregunta.jpg",
		options: [
			{
				text: { es: "A) Prohibición de estacionar en la entrada de terminal de ómnibus.", ru: "А) Запрет парковки у входа на автовокзал." },
				correct: false,
			},
			{
				text: { es: "B) Existencia de terminal de ómnibus, en las inmediaciones.", ru: "Б) Наличие автовокзала поблизости." },
				correct: true,
			},
			{
				text: { es: "C) Prohibición de detenerse en la entrada de terminal de ómnibus.", ru: "В) Запрет остановки у входа на автовокзал." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_503_pregunta.jpg",
		options: [
			{
				text: { es: "A) Prohibición de detenerse en las inmediaciones a la plaza.", ru: "А) Запрет остановки вблизи площади." },
				correct: false,
			},
			{
				text: { es: "B) Prohibición de estacionar en las inmediaciones a la plaza.", ru: "Б) Запрет на парковку вблизи площади." },
				correct: false,
			},
			{
				text: { es: "C) Existencia de una plaza, en las inmediaciones.", ru: "В) Наличие квадрата поблизости." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué indica esta señal?", ru: "Что означает этот знак?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_504_pregunta.jpg",
		options: [
			{
				text: { es: "A) Se encuentra permitido detenerse en esa vía.", ru: "А) На этой дороге разрешено останавливаться." },
				correct: false,
			},
			{
				text: { es: "B) Existencia de un estacionamiento vehicular, en las inmediaciones.", ru: "Б) Наличие парковки для автотранспорта поблизости." },
				correct: true,
			},
			{
				text: { es: "C) Se encuentra permitido estacionar en esa vía.", ru: "В) Парковка на этой дороге разрешена." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuál de las tres señales indica que la ruta es provincial?", ru: "Какой из трех знаков указывает на то, что маршрут провинциальный?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_505_pregunta.jpg",
		options: [
			{ text: { es: "A) La señal A.", ru: "А) Сигнал А." }, correct: false },
			{ text: { es: "B) La señal B.", ru: "Б) Сигнал Б." }, correct: false },
			{ text: { es: "C) La señal C.", ru: "В) Сигнал С." }, correct: true },
		],
	},
	{
		text: { es: "Indique qué significa esta señal:", ru: "Укажите, пожалуйста, что означает этот знак:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_506_pregunta.jpg",
		options: [
			{ text: { es: "A) Ruta Nacional N°5.", ru: "А) Национальный маршрут № 5." }, correct: false },
			{ text: { es: "B) Ruta Provincial N°5.", ru: "Б) Губернский маршрут № 5." }, correct: true },
			{ text: { es: "C) Ruta Panamericana N°5.", ru: "В) Панамериканский маршрут № 5." }, correct: false },
		],
	},
	{
		text: { es: "Indique qué significa esta señal:", ru: "Укажите, пожалуйста, что означает этот знак:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_507_pregunta.jpg",
		options: [
			{ text: { es: "A) Ruta Nacional N°3.", ru: "А) Национальный маршрут № 3." }, correct: true },
			{ text: { es: "B) Ruta Provincial N°3.", ru: "Б) Губернский маршрут №3." }, correct: false },
			{ text: { es: "C) Ruta Panamericana N°3.", ru: "В) Панамериканский маршрут № 3." }, correct: false },
		],
	},
	{
		text: { es: "Si los espejos retrovisores de su vehículo están bien orientados, igualmente es posible que se produzcan puntos ciegos cuando observe por los mismos.", ru: "Если зеркала заднего вида вашего автомобиля ориентированы правильно, при взгляде через них все равно могут возникнуть слепые зоны." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Cómo se pueden reducir los puntos ciegos al conducir un vehículo?", ru: "Как уменьшить слепые зоны при вождении автомобиля?" },
		options: [
			{
				text: { es: "A)  Acomodar correctamente los espejos retrovisores antes de iniciar la marcha. Mientras se circula, además de revisar los espejos retrovisores, utilizar la visión periférica dando vistazos por encima de los hombros cuando sea necesario.", ru: "А) Перед началом поездки правильно отрегулируйте зеркала заднего вида. Во время вождения, помимо проверки зеркал заднего вида, используйте периферийное зрение, при необходимости оглядываясь через плечо." },
				correct: false,
			},
			{
				text: { es: "B) Antes de realizar una maniobra se debe disminuir la velocidad de circulación, colocar la luz de giro y mirar por los espejos realizando un pequeño movimiento corporal hacia adelante para ampliar el ángulo de visión.", ru: "Б) Перед выполнением маневра необходимо снизить скорость движения, включить поворотник и посмотреть в зеркала, совершая небольшое движение тела вперед для расширения угла обзора." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "¿A qué se llama “Punto Ciego”?", ru: "Что называется «слепым пятном»?" },
		options: [
			{
				text: { es: "A) Al área de visión del entorno, a la que el conductor no tiene acceso ya sea de manera directa o porque los espejos retrovisores no la reflejan.", ru: "А) В зону обзора окружающей среды, к которой водитель не имеет доступа ни напрямую, ни потому, что зеркала заднего вида ее не отражают." },
				correct: true,
			},
			{
				text: { es: "B) Sólo al área de visión que no es cubierta por los espejos retrovisores.", ru: "Б) Только в ту зону обзора, которая не закрыта зеркалами заднего вида." },
				correct: false,
			},
			{
				text: { es: "C) Al punto imaginario ubicado en el horizonte de una ruta.", ru: "В) К воображаемой точке, расположенной на горизонте маршрута." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Para realizar una conducción segura, ¿cuándo es recomendable verificar la orientación de los espejos retrovisores?", ru: "В каких случаях для безопасного вождения целесообразно проверять ориентацию зеркал заднего вида?" },
		options: [
			{ text: { es: "A) Antes de iniciar la marcha.", ru: "А) Перед началом марша." }, correct: true },
			{
				text: { es: "B) Durante la conducción, para poder hacer una prueba real.", ru: "Б) Во время вождения, чтобы иметь возможность провести настоящий тест." },
				correct: false,
			},
			{
				text: { es: "C) Con el vehículo inmovilizado y el conductor fuera del mismo.", ru: "В) Транспортное средство обездвижено, а водитель находится вне него." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Indique cuál de estas imágenes muestra la manera correcta de colocar el espejo retrovisor:", ru: "Укажите, на каком из этих изображений показан правильный способ крепления зеркала заднего вида:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_370_pregunta.jpg",
		options: [
			{ text: { es: "A) Imagen A.", ru: "А) Изображение А." }, correct: true },
			{ text: { es: "B) Imagen B.", ru: "Б) Изображение Б." }, correct: false },
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Todos los cristales de un vehículo deben garantizar visibilidad...", ru: "Все окна в транспортном средстве должны обеспечивать видимость..." },
		options: [
			{
				text: { es: "A) Solamente de adentro del automóvil hacia afuera.", ru: "А) Только изнутри автомобиля наружу." },
				correct: false,
			},
			{
				text: { es: "B) Desde adentro hacia fuera y de afuera hacia adentro del vehículo.", ru: "Б) Изнутри наружу и снаружи внутрь автомобиля." },
				correct: true,
			},
			{
				text: { es: "C) El único cristal que debe garantizar plena y total visibilidad es el parabrisas.", ru: "В) Единственное стекло, которое должно гарантировать полную видимость, — это лобовое стекло." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En cuanto al grado o tono de color que pueden tener los cristales de un automóvil, ¿qué establece la ley 2148, con respecto a su control en la vía pública?", ru: "Что касается степени или тона цвета, который могут иметь окна автомобиля, что устанавливает Закон 2148 в отношении контроля над ним на дорогах общего пользования?" },
		options: [
			{
				text: { es: "A) Para medir el grado de tonalidad debe efectuarse una prueba colorimétrica mediante un dispositivo portátil reglamentado debidamente.", ru: "А) Для измерения степени оттенка необходимо провести колориметрический тест с использованием правильно отрегулированного портативного устройства." },
				correct: false,
			},
			{
				text: { es: "B) Se deben distinguir los ocupantes del vehículo a corta distancia.", ru: "Б) Пассажиров транспортного средства необходимо различать на небольшом расстоянии." },
				correct: true,
			},
			{
				text: { es: "C) Se debería poder observar las facciones del conductor a una distancia mínima de 15 metros.", ru: "В) Должна быть обеспечена возможность наблюдать за лицом водителя с расстояния не менее 15 метров." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué se entiende por habitáculo?", ru: "Что подразумевается под кабиной?" },
		options: [
			{
				text: { es: "A) Al espacio a ser ocupado por el conductor y los pasajeros.", ru: "А) Пространство, занимаемое водителем и пассажирами." },
				correct: true,
			},
			{
				text: { es: "B) Al lugar en el cual se transporta el equipaje (Baúl).", ru: "Б) К месту перевозки багажа (Багажник)." },
				correct: false,
			},
			{ text: { es: "C) Comprende a todo el vehículo en general.", ru: "В) Включает в себя все транспортное средство в целом." }, correct: false },
		],
	},
	{
		text: { es: "¿Cómo deben encontrarse los neumáticos para comprobar la correcta presión de aire?", ru: "Как следует располагать шины, чтобы проверить правильное давление воздуха?" },
		options: [
			{ text: { es: "A) Fríos.", ru: "А) Холод." }, correct: true },
			{ text: { es: "B) Calientes.", ru: "Б) Горячий." }, correct: false },
			{
				text: { es: "C) Es indistinto, al ser de caucho se mantienen aislados de la temperatura.", ru: "В) Нечеткие, поскольку сделаны из резины, остаются изолированными от температуры." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿En qué momento es necesario renovar el siguiente elemento de seguridad? Cuando la profundidad del dibujo es menor de…", ru: "В какой момент необходимо обновить следующий элемент безопасности? Когда глубина рисунка меньше…" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_375_pregunta.jpg",
		options: [
			{ text: { es: "A) 1,6 mm.", ru: "А) 1,6 мм." }, correct: true },
			{ text: { es: "B) 2 mm.", ru: "Б) 2 мм." }, correct: false },
			{ text: { es: "C) 3 mm.", ru: "В) 3 мм." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es la correcta presión de los neumáticos de un automóvil particular?", ru: "Какое правильное давление в шинах для частного автомобиля?" },
		options: [
			{ text: { es: "A) 28 lbs.", ru: "А) 28 фунтов." }, correct: false },
			{
				text: { es: "B) La que indique el manual del usuario de ese automóvil.", ru: "Б) Тот, который указан в инструкции по эксплуатации данного автомобиля." },
				correct: true,
			},
			{ text: { es: "C) 30 lbs.", ru: "В) 30 фунтов." }, correct: false },
		],
	},
	{
		text: { es: "Si al circular se presenta la siguiente situación, ¿cuál es la acción que se recomienda realizar?", ru: "Если во время вождения возникает следующая ситуация, какие действия рекомендуется предпринять?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_377_pregunta.jpg",
		options: [
			{ text: { es: "A) Frenar inmediatamente.", ru: "А) Немедленно затормозите." }, correct: false },
			{ text: { es: "B) Desacelerar rápidamente y frenar.", ru: "Б) Быстро замедлить ход и затормозить." }, correct: false },
			{
				text: { es: "C) Desacelerar lentamente y sujetar el volante.", ru: "В) Медленно замедлите ход и удерживайте рулевое колесо." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Si el sistema de amortiguación delantero de su vehículo se encuentra en mal estado, ¿puede afectar esta anomalía la conducción?", ru: "Если передняя демпфирующая система вашего автомобиля находится в плохом состоянии, может ли эта неисправность повлиять на вождение?" },
		options: [
			{
				text: { es: "A) No, porque al ser el sistema de suspensión delantero el deteriorado, éste no influirá en la conducción.", ru: "А) Нет, потому что, поскольку система передней подвески повреждена, это не повлияет на вождение." },
				correct: false,
			},
			{
				text: { es: "B) Sí, puede afectar al correcto control del vehículo.", ru: "Б) Да, это может повлиять на правильность управления автомобилем." },
				correct: true,
			},
			{
				text: { es: "C) No, porque si se encuentra correctamente la suspensión trasera, ésta asegurará el contacto adecuado de las ruedas con la calzada.", ru: "В) Нет, поскольку при правильном расположении задней подвески она обеспечит достаточный контакт колес с дорогой." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Según las Leyes N° 2.148 y 24.449, ¿qué ítem enumera los elementos de seguridad obligatorios que se deben llevar en un vehículo?", ru: "В каком пункте согласно Законам № 2148 и 24449 перечислены обязательные элементы безопасности, которые необходимо иметь в транспортном средстве?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_379_pregunta.jpg",
		options: [
			{ text: { es: "A) Los elementos A, B y D.", ru: "А) Элементы А, В и D." }, correct: false },
			{ text: { es: "B) Los elementos B, C y D.", ru: "Б) Элементы В, С и D." }, correct: true },
			{ text: { es: "C) Los elementos A, D y E.", ru: "В) Элементы А, D и Е." }, correct: false },
		],
	},
	{
		text: { es: "El siguiente elemento de seguridad, está correctamente ubicado.", ru: "Следующий элемент безопасности расположен правильно." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_380_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "El siguiente elemento de seguridad, está correctamente ubicado.", ru: "Следующий элемент безопасности расположен правильно." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_381_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿En qué ocasiones se permite el uso de la bocina?", ru: "В каких случаях разрешено использование звукового сигнала?" },
		options: [
			{
				text: { es: "A) Sólo para advertir una situación potencialmente de peligro.", ru: "А) Только для предупреждения о потенциально опасной ситуации." },
				correct: true,
			},
			{ text: { es: "B) Sólo para advertir de un sobrepaso.", ru: "Б) Только для предупреждения о перерегулировании." }, correct: false },
			{
				text: { es: "C) Ambas respuestas, la A y la B, son incorrectas.", ru: "В) Оба ответа А и Б неверны." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Los objetos sueltos como lentes, celular, llaves o similares resultan muy peligrosos en caso de incidentes o maniobras bruscas, porque pueden ocasionar una lesión grave producto de la energía cinética que poseen.", ru: "Незакрепленные предметы, такие как очки, мобильные телефоны, ключи и т.п., очень опасны в случае происшествий или внезапных маневров, поскольку из-за кинетической энергии, которой они обладают, они могут причинить серьезные травмы." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Al transportar cualquier elemento, éste debe ubicarse de modo que no perturbe la visibilidad, afecte peligrosamente las condiciones aerodinámicas del vehículo, oculte luces o sobresalga de los límites permitidos.", ru: "При транспортировке любого предмета он должен располагаться так, чтобы не нарушать видимость, не оказывать опасного воздействия на аэродинамические условия транспортного средства, не заслонять световые приборы и не выступать за разрешенные пределы." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿En qué parte del vehículo es conveniente poner el equipaje?", ru: "Где в автомобиле удобно разместить багаж?" },
		options: [
			{
				text: { es: "A) Lo más pesado en el fondo del baúl, cerca del centro del auto. Eso ayuda a la estabilidad direccional y al comportamiento en las curvas.", ru: "А) Самое тяжелое находится внизу багажника, ближе к центру машины. Это помогает улучшить курсовую устойчивость и поведение на поворотах." },
				correct: true,
			},
			{
				text: { es: "B) Lo más pesado en el techo del vehículo, sujeto con sogas. Eso ayuda al centro de gravedad.", ru: "Б) Самое тяжелое на крыше автомобиля, закрепленное тросами. Это помогает центру тяжести." },
				correct: false,
			},
			{
				text: { es: "C) Lo más pesado en los asientos traseros (si es que se viaja sin ocupantes en esa zona). Eso ayuda a la estabilidad direccional.", ru: "C) Самый тяжелый на задних сиденьях (при путешествии без пассажиров в этом месте). Это помогает обеспечить курсовую устойчивость." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Según la Ley N° 2148, ¿es obligatorio llevar un chaleco de material reflectivo?", ru: "Согласно Закону № 2148, обязательно ли носить жилет из светоотражающего материала?" },
		options: [
			{
				text: { es: "A) No es obligatorio pero es recomendable llevarlo por sí se necesita utilizarlo frente a algún desperfecto mecánico.", ru: "А) Это не обязательно, но желательно иметь при себе, если понадобится использовать в случае механического повреждения." },
				correct: false,
			},
			{
				text: { es: "B) Sí, es obligatorio y puede ser llevado en cualquier parte del vehículo.", ru: "Б) Да, это обязательно и его можно перевозить в любом месте автомобиля." },
				correct: false,
			},
			{
				text: { es: "C) Sí, es obligatorio y debe ser llevado dentro del habitáculo para poder utilizarlo en caso de necesitar descender a la calzada, frente a alguna causa de fuerza mayor.", ru: "В) Да, он является обязательным и должен находиться в пассажирском салоне, чтобы иметь возможность использовать его в случае необходимости спуститься на дорогу, в случае возникновения каких-либо форс-мажорных обстоятельств." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Quién es el responsable frente a la autoridad de control, si uno de los pasajeros del automóvil no lleva puesto el cinturón de seguridad?", ru: "Кто несет ответственность перед контролирующим органом, если один из пассажиров автомобиля не пристегнут ремнем безопасности?" },
		options: [
			{ text: { es: "A) El tomador del seguro.", ru: "А) Страхователь." }, correct: false },
			{ text: { es: "B) El pasajero, si es mayor de edad.", ru: "Б) Пассажир, если он достиг совершеннолетия." }, correct: false },
			{ text: { es: "C) El conductor.", ru: "В) Водитель." }, correct: true },
		],
	},
	{
		text: { es: "Este elemento de seguridad pasiva sirve para reducir el daño producido a los ocupantes de un vehículo al momento de un siniestro.", ru: "Этот элемент пассивной безопасности служит для уменьшения ущерба, причиняемого пассажирам автомобиля во время аварии." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_388_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Este elemento de seguridad...", ru: "Этот элемент безопасности..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_388_pregunta.jpg",
		options: [
			{
				text: { es: "A) Permite prescindir del uso del cinturón de seguridad.", ru: "А) Позволяет обойтись без использования ремня безопасности." },
				correct: false,
			},
			{
				text: { es: "B) Complementa el uso del cinturón de seguridad.", ru: "Б) Дополняет использование ремней безопасности." },
				correct: true,
			},
			{
				text: { es: "C) Es incompatible con el uso del cinturón de seguridad.", ru: "В) Несовместимо с использованием ремня безопасности." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Durante un siniestro, si el conductor del vehículo no lleva puesto el cinturón de seguridad, el airbag...", ru: "Во время аварии, если водитель транспортного средства не пристегнут ремнем безопасности, подушка безопасности..." },
		options: [
			{
				text: { es: "A) Le salvará la vida ya que puede sustituir al cinturón de seguridad.", ru: "А) Это спасет вам жизнь, поскольку может заменить ремень безопасности." },
				correct: false,
			},
			{
				text: { es: "B) Evitará que sufra lesiones, siempre y cuando el siniestro se produzca a menos de 80 km/h.", ru: "Б) Это защитит вас от травм, если авария произошла на скорости менее 80 км/ч." },
				correct: false,
			},
			{ text: { es: "C) Puede provocar lesiones graves.", ru: "В) Может привести к серьезной травме." }, correct: true },
		],
	},
	{
		text: { es: "Según la Ley Nº 2148, ¿es correcto que un niño de 11 años utilice un Sistema de Retención Infantil, en este asiento central?", ru: "Согласно Закону № 2148, правильно ли 11-летнему ребенку использовать детскую удерживающую систему на этом центральном сиденье?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_391_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que por su edad debe utilizarlo y las características del cinturón de seguridad (3 puntos) permite ajustarlo correctamente.", ru: "А) Да, так как в силу своего возраста он должен им пользоваться и характеристики ремня безопасности (3 точки) позволяют правильно его отрегулировать." },
				correct: true,
			},
			{
				text: { es: "B) No, sólo puede utilizar el sistema de Retención Infantil en asientos laterales.", ru: "Б) Нет, вы можете использовать детскую удерживающую систему только на боковых сиденьях." },
				correct: false,
			},
			{
				text: { es: "C) Es indistinto, ya que al tener más de 10 años no es obligatorio que utilice el Sistema de Retención Infantil.", ru: "В) Нечетко, поскольку детям старше 10 лет не требуется использовать детскую удерживающую систему." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Según Ley N° 2148, ¿cuál es la edad mínima permitida para viajar en el asiento delantero de acompañante en un auto?", ru: "Согласно Закону № 2148, с какого минимального возраста разрешено путешествовать на переднем пассажирском сиденье автомобиля?" },
		options: [
			{ text: { es: "A) 10 años.", ru: "А) 10 лет." }, correct: false },
			{ text: { es: "B) 11 años.", ru: "Б) 11 лет." }, correct: false },
			{ text: { es: "C) 12 años.", ru: "В) 12 лет." }, correct: true },
		],
	},
	{
		text: { es: "¿Es correcta la colocación del dispositivo de retención infantil en este vehículo?", ru: "Правильно ли установлено детское удерживающее устройство в этом автомобиле?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_393_pregunta.jpg",
		options: [
			{ text: { es: "A) Sí, salvo en rutas nacionales.", ru: "А) Да, за исключением национальных маршрутов." }, correct: false },
			{
				text: { es: "B) Sí, siempre y cuando esté debidamente ajustado.", ru: "Б) Да, если он правильно отрегулирован." },
				correct: false,
			},
			{
				text: { es: "C) No, ya que estos dispositivos deben ir colocados en los asientos traseros.", ru: "В) Нет, поскольку эти устройства необходимо размещать на задних сиденьях." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En la siguiente imagen, ¿es correcta la colocación del dispositivo de retención infantil para un niño de 7 años?", ru: "На изображении ниже показано, правильно ли установлено детское удерживающее устройство для 7-летнего ребенка?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_394_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que se encuentra bien ajustado y en el asiento trasero.", ru: "А) Да, поскольку он хорошо отрегулирован и находится на заднем сиденье." },
				correct: false,
			},
			{
				text: { es: "B) No, ya que la orientación “a contra marcha” de los SRI es sólo para los grupos 0 y 0+ y 1 de SRI según indique su fabricante y este niño supera la edad para esos grupos.", ru: "Б) Нет, поскольку ориентация CRS «против движения» предназначена только для групп 0 и 0+ и 1 CRS, как указано производителем CRS, и этот ребенок старше возраста этих групп." },
				correct: true,
			},
			{
				text: { es: "C) Sí, ya que la orientación “a contra marcha” reduce el efecto “latigazo” en caso de un siniestro.", ru: "В) Да, поскольку ориентация «назад» снижает эффект «хлыстовой травмы» при аварии." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Es correcta la manera en que utiliza el Sistema de Retención Infantil (SRI) esta niña?", ru: "Правильно ли эта девушка использует детскую удерживающую систему (CRS)?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_395_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que se encuentra sentada en un SRI, en el asiento trasero.", ru: "А) Да, поскольку она сидит в CRS на заднем сиденье." },
				correct: false,
			},
			{
				text: { es: "B) No, ya que la niña debería ubicarse “a contra marcha” para reducir el efecto “latigazo”.", ru: "Б) Нет, так как девушку следует расположить «на задней передаче», чтобы уменьшить эффект «хлыста»." },
				correct: false,
			},
			{
				text: { es: "C) No, ya que la niña no utiliza el cinturón de seguridad del SRI.", ru: "В) Нет, поскольку девушка не пользуется ремнем безопасности CRS." },
				correct: true,
			},
		],
	},
	{
		text: { es: "El apoyacabeza está correctamente ubicado en función del conductor.", ru: "Подголовник расположен правильно для водителя." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_396_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Es obligatoria la utilización de este elemento en todos los asientos del automóvil?", ru: "Обязательно ли использование этого элемента во всех автокреслах?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_397_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí. Lo establece la normativa para evitar lesiones graves en la zona cervical.", ru: "А) Да. Это установлено нормативными актами во избежание серьезных травм шейной области." },
				correct: true,
			},
			{
				text: { es: "B) No en todos, para los asientos traseros no cumplen ninguna función.", ru: "Б) Не во всех, для задних сидений они не выполняют никакой функции." },
				correct: false,
			},
			{
				text: { es: "C) No, ya que no forma parte de la seguridad activa ni pasiva de los vehículos.", ru: "В) Нет, поскольку не является частью активной или пассивной безопасности транспортных средств." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Frente a un siniestro, ¿qué puede evitar este elemento si está correctamente ubicado?", ru: "Что может предотвратить этот элемент в случае аварии, если он правильно расположен?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_398_pregunta.jpg",
		options: [
			{
				text: { es: "A) Nada en especial, dado que sólo es un elemento de confort.", ru: "А) Ничего особенного, так как это всего лишь элемент комфорта." },
				correct: false,
			},
			{ text: { es: "B) Lesiones en la zona cervical.", ru: "Б) Травмы шейной области." }, correct: true },
			{ text: { es: "C) Lesiones en el tórax.", ru: "в) Травмы грудной клетки." }, correct: false },
		],
	},
	{
		text: { es: "¿Todos los ocupantes del vehículo viajan de manera correcta?", ru: "Все ли пассажиры автомобиля едут правильно?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_399_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que la obligación del uso del cinturón de seguridad alcanza sólo al conductor.", ru: "А) Да, поскольку обязанность пользоваться ремнем безопасности распространяется только на водителя." },
				correct: false,
			},
			{
				text: { es: "B) Sí, ya que la obligación del uso del cinturón de seguridad alcanza sólo a las personas que se trasladen en los asientos delanteros.", ru: "Б) Да, поскольку обязанность пользоваться ремнем безопасности распространяется только на людей, которые едут на передних сиденьях." },
				correct: false,
			},
			{
				text: { es: "C) No, porque la obligación del uso del cinturón de seguridad es para todas las personas transportadas.", ru: "В) Нет, поскольку обязанность пользоваться ремнем безопасности распространяется на всех перевозимых людей." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Luego de un largo viaje en ruta, realizó una parada y le faltan muy pocos kilómetros para llegar a destino, ¿es necesario que todos los ocupantes vuelvan a ponerse el cinturón de seguridad?", ru: "После долгой поездки вы сделали остановку, и до места назначения осталось всего несколько километров. Необходимо ли всем пассажирам снова пристегивать ремни безопасности?" },
		options: [
			{
				text: { es: "A) No, sólo es obligatorio para los que se ubiquen en los asientos delanteros.", ru: "О) Нет, это обязательно только для тех, кто сидит на передних сиденьях." },
				correct: false,
			},
			{ text: { es: "B) No, porque se está por llegar a destino.", ru: "Б) Нет, потому что вы вот-вот доберетесь до места назначения." }, correct: false },
			{
				text: { es: "C) Sí, porque su uso es obligatorio para todos los ocupantes.", ru: "В) Да, потому что его использование является обязательным для всех жильцов." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Cuál de estas imágenes muestra el uso adecuado del cinturón de seguridad durante el embarazo?", ru: "На каком из этих изображений показано правильное использование ремня безопасности во время беременности?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_401_pregunta.jpg",
		options: [
			{ text: { es: "A) Imagen A.", ru: "А) Изображение А." }, correct: false },
			{ text: { es: "B) Imagen B.", ru: "Б) Изображение Б." }, correct: true },
		],
	},
	{
		text: { es: "Según Ley N° 2148, ¿en qué plazas deben viajar los mayores de 12 años y con altura igual o superior a 1.50 mts.?", ru: "Согласно Закону № 2148, на каких сиденьях должны передвигаться лица старше 12 лет и ростом, равным или превышающим 1,50 метра?" },
		options: [
			{
				text: { es: "A) En cualquier asiento pero siempre con el cinturón de seguridad debidamente sujeto.", ru: "А) На любом сиденье, но всегда с правильно пристегнутым ремнем безопасности." },
				correct: true,
			},
			{
				text: { es: "B) Sólo en las plazas traseras con cinturón de seguridad debidamente sujeto.", ru: "Б) Только на задних сиденьях с правильно пристегнутым ремнем безопасности." },
				correct: false,
			},
			{
				text: { es: "C) Sólo en dispositivo de retención infantil correspondiente a peso y talla, debidamente homologado.", ru: "C) Только в детском удерживающем устройстве, соответствующем весу и размеру и надлежащим образом одобренном." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Esta persona tiene el cinturón correctamente colocado?", ru: "Правильно ли пристегнут этот человек ремнем безопасности?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_403_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, porque pasa por el abdomen y debería hacerlo por los huesos de la cadera.", ru: "А) Нет, потому что он проходит через брюшную полость и должен проходить через тазовые кости." },
				correct: true,
			},
			{
				text: { es: "B) No, porque pasa por el abdomen y debería hacerlo por los muslos.", ru: "Б) Нет, потому что он проходит через живот и должен проходить через бедра." },
				correct: false,
			},
			{
				text: { es: "C) Sí, porque pasa por la clavícula y el abdomen.", ru: "В) Да, потому что проходит через ключицу и живот." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuál es la correcta posición del uso de la banda inferior del cinturón de seguridad de tres puntas?", ru: "Как правильно использовать нижнюю ленту трехточечного ремня безопасности?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_404_pregunta.jpg",
		options: [
			{ text: { es: "A) Opción A.", ru: "А) Вариант А." }, correct: true },
			{ text: { es: "B) Opción B.", ru: "Б) Вариант Б." }, correct: false },
			{ text: { es: "C) Ambas opciones, A y B, son correctas.", ru: "В) Оба варианта – А и Б – верны." }, correct: false },
		],
	},
	{
		text: { es: "Los ocupantes de este vehículo ¿viajan de manera segura?", ru: "Безопасно ли передвигаются пассажиры этого автомобиля?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_405_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que las personas se encuentran con cinturón de seguridad.", ru: "А) Да, поскольку люди пристегнуты ремнями безопасности." },
				correct: false,
			},
			{
				text: { es: "B) No, ya que por normativa no está permitido trasladar mascotas en un automóvil particular.", ru: "Б) Нет, поскольку постановлением запрещено перевозить домашних животных в личном автомобиле." },
				correct: false,
			},
			{
				text: { es: "C) No, ya que las mascotas deben ser transportadas en los asientos traseros sujetos con arnés o sistema de retención correspondiente.", ru: "В) Нет, поскольку домашние животные должны перевозиться на задних сиденьях, пристегнутых ремнями безопасности или соответствующей удерживающей системой." },
				correct: true,
			},
		],
	},
	{
		text: { es: "La circulación de un vehículo de dos ruedas suele ser más riesgosa porque...", ru: "Передвижение двухколесного транспортного средства обычно более рискованно, потому что..." },
		options: [
			{
				text: { es: "A) Puede circular a más velocidad que los automóviles.", ru: "А) Он может передвигаться быстрее, чем автомобили." },
				correct: false,
			},
			{
				text: { es: "B) La posición del conductor es más elevada que en un automóvil.", ru: "Б) Положение водителя выше, чем в легковом автомобиле." },
				correct: false,
			},
			{ text: { es: "C) Por su tamaño, es menos visible.", ru: "В) Из-за своего размера он менее заметен." }, correct: true },
		],
	},
	{
		text: { es: "Si ud. circula en el carril contiguo al carril exclusivo del Metrobús y desea realizar un sobrepaso a otro vehículo que circula más lento, ¿puede utilizar el carril exclusivo para hacer esta maniobra?", ru: "Если вы едете по полосе рядом с эксклюзивной полосой метробуса и хотите обогнать другое транспортное средство, которое движется медленнее. Можете ли вы использовать выделенную полосу для выполнения этого маневра?" },
		options: [
			{
				text: { es: "A) No, porque está prohibido circular de manera permanente o transitoria por dicho carril.", ru: "А) Нет, поскольку по указанной полосе запрещено постоянно или временно передвигаться." },
				correct: true,
			},
			{
				text: { es: "B) Sí, sólo cuando la línea longitudinal del lado exterior de este carril sea discontinua.", ru: "Б) Да, только если продольная линия с внешней стороны этой полосы прерывиста." },
				correct: false,
			},
			{
				text: { es: "C) Sí, porque sólo se permite su utilización para realizar alguna maniobra.", ru: "В) Да, потому что его использование разрешено только для выполнения какого-либо маневра." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué debe hacer usted si su vehículo queda inmovilizado en un túnel?", ru: "Что делать, если ваш автомобиль застрял в туннеле?" },
		options: [
			{
				text: { es: "A) Dejar el vehículo cerrado y salir del túnel cuanto antes.", ru: "А) Оставьте транспортное средство закрытым и как можно скорее покиньте туннель." },
				correct: false,
			},
			{
				text: { es: "B) Apagar todas las luces si el túnel está iluminado y solicitar auxilio a través del teléfono móvil.", ru: "Б) Выключите все освещение, если туннель освещен, и обратитесь за помощью по мобильному телефону." },
				correct: false,
			},
			{
				text: { es: "C) Apagar el motor, colocar las balizas portátiles, mantener encendidas las luces de posición e intermitentes y llamar al número de asistencia.", ru: "В) Заглушите двигатель, включите переносные маяки, оставьте включенными габаритные огни и указатели поворотов и позвоните по номеру службы поддержки." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En caso de participar de un siniestro vial en una avenida, es recomendable señalizar la zona para que no se produzcan más incidentes viales.", ru: "Если вы попали в дорожно-транспортное происшествие на проспекте, желательно обозначить этот район указателями, чтобы больше не происходило дорожно-транспортных происшествий." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "En caso de un siniestro vial en este tipo de calle, ¿cómo es recomendable señalizar la zona del vehículo inmovilizado?", ru: "В случае дорожно-транспортного происшествия на улице такого типа, как целесообразно обозначить зону обездвиженного транспортного средства?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_78_pregunta.jpg",
		options: [
			{
				text: { es: "A) Se deben encender las luces bajas y, en lo posible, colocar balizas portátiles delante y detrás del mismo.", ru: "А) Должен быть включен ближний свет и, по возможности, спереди и сзади него размещены переносные маячки." },
				correct: false,
			},
			{
				text: { es: "B) Se deben encender las luces altas y, en lo posible, colocar balizas portátiles detrás del mismo.", ru: "Б) Должен быть включен дальний свет и, по возможности, размещены за ним переносные маячки." },
				correct: false,
			},
			{
				text: { es: "C) Se deben encender las balizas y, en lo posible, colocar balizas portátiles del lado de donde provienen los vehículos a una distancia adecuada del vehículo.", ru: "В) Проблесковые маяки должны быть включены и, по возможности, переносные маяки должны быть размещены со стороны выезда транспортных средств на достаточном расстоянии от транспортного средства." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En el caso de que un vehículo quede inmovilizado por un siniestro vial o desperfecto mecánico en los carriles marcados de esta vía, ¿qué es recomendable hacer?", ru: "Что рекомендуется делать в случае, если транспортное средство обездвижено вследствие дорожно-транспортного происшествия или механической неисправности на размеченных полосах этой дороги?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_79_pregunta.jpg",
		options: [
			{
				text: { es: "A) Colocar las balizas portátiles, ponerse a resguardo detrás de una defensa si las hubiere y llamar al número de emergencia de la Autopista.", ru: "А) Установите переносные маяки, укройтесь за защитой, если таковая имеется, и позвоните по номеру службы экстренной помощи на шоссе." },
				correct: false,
			},
			{
				text: { es: "B) Descender del vehículo usando un chaleco reflectante para hacer señas al resto de los vehículos y llamar al número de emergencia de la Autopista.", ru: "Б) Выйдите из автомобиля, используя светоотражающий жилет, чтобы подать сигнал остальным транспортным средствам, и позвоните по номеру службы экстренной помощи на шоссе." },
				correct: false,
			},
			{
				text: { es: "C) Permanecer dentro del vehículo con el cinturón de seguridad abrochado, encender las balizas y llamar al número de emergencia de la Autopista.", ru: "В) Оставайтесь в автомобиле с пристегнутым ремнем безопасности, включите маячки и позвоните по номеру службы экстренной помощи на шоссе." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En caso de un siniestro vial o desperfecto mecánico, ¿qué es recomendable hacer cuando el vehículo queda inmovilizado en el sector señalado?", ru: "Что рекомендуется делать при дорожно-транспортном происшествии или механической неисправности в случае блокировки транспортного средства в указанном секторе?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_80_pregunta.jpg",
		options: [
			{
				text: { es: "A) Encender las luces intermitentes, colocar las balizas portátiles y llamar al número de emergencia de la Autopista.", ru: "А) Включите мигающие огни, установите переносные маяки и позвоните по номеру службы экстренной помощи на шоссе." },
				correct: false,
			},
			{
				text: { es: "B) Descender del vehículo usando un chaleco reflectante y ponerse a resguardo detrás de una defensa si las hubiere.", ru: "Б) Выйдите из автомобиля, надев светоотражающий жилет, и укройтесь за защитой, если таковая имеется." },
				correct: false,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Quién es el responsable civil por un incidente de tránsito producido por un menor de edad poseedor de una licencia de conducir?", ru: "Кто несет гражданскую ответственность за дорожно-транспортное происшествие, произошедшее по вине несовершеннолетнего лица, имеющего водительские права?" },
		options: [
			{
				text: { es: "A) El que firmó la autorización para obtener la licencia.", ru: "А) Тот, кто подписал разрешение на получение лицензии." },
				correct: true,
			},
			{ text: { es: "B) El que lo acompaña.", ru: "Б) Тот, кто его сопровождает." }, correct: false },
			{ text: { es: "C) El que le autorizó el uso del vehículo.", ru: "В) Тот, кто разрешил использование транспортного средства." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuánto dura en su totalidad la condición de principiante?", ru: "Как долго длится статус новичка в полном объеме?" },
		options: [
			{
				text: { es: "A) 2 años, sólo en el caso de los menores de 21 años de edad.", ru: "А) 2 года, только для лиц моложе 21 года." },
				correct: false,
			},
			{
				text: { es: "B) 6 meses, sólo para quien la tramita por primera vez.", ru: "Б) 6 месяцев, только для тех, кто обрабатывает впервые." },
				correct: false,
			},
			{ text: { es: "C) 2 años, independientemente a la edad.", ru: "В) 2 года, независимо от возраста." }, correct: true },
		],
	},
	{
		text: { es: "Con esta documentación, ¿quién está autorizado a conducir el vehículo?", ru: "Кто имеет право управлять транспортным средством при наличии этой документации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_98_pregunta.jpg",
		options: [
			{
				text: { es: "A) Nadie, porque está vencida y debe renovarse.", ru: "А) Никто, потому что срок действия истек и его необходимо продлить." },
				correct: false,
			},
			{ text: { es: "B) Sólo el titular.", ru: "Б) Только владелец." }, correct: true },
			{
				text: { es: "C) El titular y sus familiares directos, por tener el mismo apellido.", ru: "В) Владелец и его прямые члены семьи, поскольку у них одна фамилия." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Cuántas “cédulas para autorizados a conducir” podrán otorgarse para un mismo vehículo?", ru: "Сколько «лицензий для авторизованных водителей» может быть выдано на одно и то же транспортное средство?" },
		options: [
			{ text: { es: "A) Sólo una.", ru: "А) Только один." }, correct: false },
			{
				text: { es: "B) La cantidad que solicite el titular del vehículo.", ru: "Б) Сумма, запрошенная владельцем транспортного средства." },
				correct: true,
			},
			{ text: { es: "C) Hasta cinco.", ru: "В) До пяти." }, correct: false },
		],
	},
	{
		text: { es: "¿Se puede manejar un vehículo con “cédula para autorizado a conducir” a nombre de otra persona?", ru: "Можете ли вы управлять транспортным средством с «разрешенными водительскими правами» на имя другого человека?" },
		options: [
			{ text: { es: "A) Siempre y cuando se encuentre vigente.", ru: "А) Пока это действительно." }, correct: false },
			{
				text: { es: "B) Sólo si es un familiar directo o tiene una relación laboral.", ru: "Б) Только если вы являетесь прямым членом семьи или состоите в трудовых отношениях." },
				correct: false,
			},
			{ text: { es: "C) En ningún caso.", ru: "В) Ни в коем случае." }, correct: true },
		],
	},
	{
		text: { es: "Todo vehículo debe estar cubierto por un seguro, ¿qué daños mínimamente debe cubrir?", ru: "Каждое транспортное средство должно быть застраховано. Какой минимальный ущерб она должна покрывать?" },
		options: [
			{
				text: { es: "A) Eventuales daños causados a terceros transportados únicamente.", ru: "А) Возможный ущерб, причиненный только транспортируемым третьим лицам." },
				correct: false,
			},
			{
				text: { es: "B) Eventuales daños causados a terceros transportados o no.", ru: "Б) Возможный ущерб, причиненный третьим лицам при транспортировке или нет." },
				correct: true,
			},
			{ text: { es: "C) Daños causados a los vehículos únicamente.", ru: "В) Повреждения, причиненные только транспортным средствам." }, correct: false },
		],
	},
	{
		text: { es: "¿Está permitido circular con la placa de dominio de este modo?", ru: "Можно ли таким образом циркулировать с доменной пластиной?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_103_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que exhibe una documentación provisoria.", ru: "А) Да, поскольку на нем представлена ​​предварительная документация." },
				correct: false,
			},
			{
				text: { es: "B) No, ya que para poder cumplir su función como provisoria debe ampliarse.", ru: "Б) Нет, так как для выполнения своей временной функции он должен быть расширен." },
				correct: false,
			},
			{
				text: { es: "C) No, ya que debe estar colocada en el lugar y de forma reglamentaria.", ru: "В) Нет, так как он должен быть установлен на месте и в нормативном порядке." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Según Ley N°2265, ¿Cuándo debe realizar la primer VTV un automóvil 0km radicado en CABA?", ru: "Согласно Закону № 2265, когда автомобиль с пробегом 0 км, находящийся в ЦАБА, должен выполнить первое ВТВ?" },
		options: [
			{
				text: { es: "A) Pasados los 3 años de antigüedad, en el mes que le corresponda, o superados los 60.000 km.", ru: "А) После 3 лет, в соответствующем месяце или через 60 000 км." },
				correct: true,
			},
			{ text: { es: "B) Inmediatamente al retirarlo de la agencia.", ru: "Б) Сразу после увольнения из агентства." }, correct: false },
			{
				text: { es: "C) En el mes que le corresponda, inmediatamente seguido al año transcurrido.", ru: "В) В соответствующем месяце, следующем за истекшим годом." },
				correct: false,
			},
		],
	},
	{
		text: { es: "En el caso de tener que realizar una reverificación de la VTV, por motivos de una desaprobación original, ¿cuál es el plazo de tiempo para que ésta sea gratuita?", ru: "В случае необходимости проведения повторной верификации ВТВ по причине первоначального неодобрения, каков срок ее бесплатности?" },
		options: [
			{
				text: { es: "A) No hay plazo. Si llegase a desaprobar se deberá volver a abonar el arancel correspondiente, aunque se realice al otro día.", ru: "А) Сроков нет. В случае отклонения соответствующая плата должна быть уплачена повторно, даже если это будет сделано на следующий день." },
				correct: false,
			},
			{
				text: { es: "B) Si se realiza dentro de los 60 días corridos a partir de efectuada la verificación.", ru: "Б) Если она проведена в течение 60 календарных дней с момента проверки." },
				correct: false,
			},
			{
				text: { es: "C) Si se realiza dentro de los 60 días hábiles de efectuada la verificación.", ru: "В) Если она проведена в течение 60 рабочих дней с момента проверки." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Cuál dígito de la siguiente placa de dominio indica el mes en que se debe realizar la Verificación Técnica Vehicular?", ru: "Какая цифра следующего номерного знака указывает месяц, в котором необходимо провести техническую проверку автомобиля?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_110_pregunta.jpg",
		options: [
			{ text: { es: "A) El número 1.", ru: "А) Номер 1." }, correct: false },
			{ text: { es: "B) La letra D.", ru: "Б) Буква Д." }, correct: false },
			{ text: { es: "C) El número 3.", ru: "В) Число 3." }, correct: true },
		],
	},
	{
		text: { es: "¿En qué mes del año debe realizar la Verificación Técnica Vehicular el vehículo que porte esta placa de dominio?", ru: "В каком месяце года транспортное средство с данным номерным знаком должно пройти технический осмотр?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_110_pregunta.jpg",
		options: [
			{ text: { es: "A) Enero.", ru: "А) Январь." }, correct: false },
			{ text: { es: "B)  Febrero.", ru: "Б) февраль." }, correct: false },
			{ text: { es: "C) Marzo.", ru: "В) Март." }, correct: true },
		],
	},
	{
		text: { es: "¿En qué mes del año debe realizar la Verificación Técnica Vehicular el vehículo que porte esta placa de dominio?", ru: "В каком месяце года транспортное средство с данным номерным знаком должно пройти технический осмотр?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_112_pregunta.jpg",
		options: [
			{ text: { es: "A) Enero.", ru: "А) Январь." }, correct: false },
			{ text: { es: "B) Julio.", ru: "Б) Июль." }, correct: true },
			{ text: { es: "C) Diciembre.", ru: "В) Декабрь." }, correct: false },
		],
	},
	{
		text: { es: "Según el Sistema de Evaluación Permanente de Conductores (Scoring), ¿cuántos puntos se otorgan al conductor que obtiene la licencia de conducir por primera vez?", ru: "По системе постоянной оценки водителей (Scoreing) сколько баллов начисляется водителю, впервые получающему водительские права?" },
		options: [
			{ text: { es: "A) 10 puntos.", ru: "А) 10 баллов." }, correct: false },
			{ text: { es: "B) 20 puntos.", ru: "Б) 20 баллов." }, correct: true },
			{ text: { es: "C) 5 puntos.", ru: "В) 5 баллов." }, correct: false },
		],
	},
	{
		text: { es: "De acuerdo con el siguiente símbolo, ¿por cuánto tiempo tiene prohibido conducir con más de 0,0 gramos de alcohol por litro de sangre el conductor de este vehículo?", ru: "Согласно следующему символу, в течение какого времени водителю данного транспортного средства запрещено управлять автомобилем с содержанием алкоголя более 0,0 грамм на литр крови?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_129_pregunta.jpg",
		options: [
			{ text: { es: "A) 2 años.", ru: "А) 2 года." }, correct: true },
			{ text: { es: "B) 1 año.", ru: "Б) 1 год." }, correct: false },
			{ text: { es: "C) 6 meses.", ru: "В) 6 месяцев." }, correct: false },
		],
	},
	{
		text: { es: "De acuerdo con el símbolo que exhibe, ¿cuál es el nivel máximo de alcoholemia admitido para el conductor de este vehículo?", ru: "Согласно отображаемому символу, какой максимальный уровень алкоголя в крови разрешен для водителя этого транспортного средства?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_130_pregunta.jpg",
		options: [
			{ text: { es: "A) 0,5 gramos de alcohol por litro de sangre.", ru: "А) 0,5 грамма алкоголя на литр крови." }, correct: false },
			{ text: { es: "B) 0,0 gramos de alcohol por litro de sangre.", ru: "Б) 0,0 грамма алкоголя на литр крови." }, correct: true },
			{ text: { es: "C) 0,2 gramos de alcohol por litro de sangre.", ru: "В) 0,2 грамма алкоголя на литр крови." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es el nivel máximo de alcoholemia admitido para el conductor del vehículo que se visualiza en la imagen?", ru: "Какой максимальный уровень алкоголя разрешен для водителя транспортного средства, изображенного на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_131_pregunta.jpg",
		options: [
			{ text: { es: "A) 0,5 gramos de alcohol por litro de sangre.", ru: "А) 0,5 грамма алкоголя на литр крови." }, correct: true },
			{ text: { es: "B) 0,0 gramos de alcohol por litro de sangre.", ru: "Б) 0,0 грамма алкоголя на литр крови." }, correct: false },
			{ text: { es: "C) 0,2 gramos de alcohol por litro de sangre.", ru: "В) 0,2 грамма алкоголя на литр крови." }, correct: false },
		],
	},
	{
		text: { es: "¿Cada cuánto tiempo es recomendable parar si se realiza un viaje largo?", ru: "Как часто целесообразно останавливаться, если вам предстоит дальняя поездка?" },
		options: [
			{ text: { es: "A) Cada 2 horas aproximadamente.", ru: "А) Примерно каждые 2 часа." }, correct: true },
			{ text: { es: "B) Cada 4 horas aproximadamente.", ru: "Б) Примерно каждые 4 часа." }, correct: false },
			{ text: { es: "C) Cada 1 hora aproximadamente.", ru: "В) Примерно каждые 1 час." }, correct: false },
		],
	},
	{
		text: { es: "Un conductor principiante, ¿puede sentirse más fácilmente fatigado?", ru: "Может ли новый водитель быстрее чувствовать усталость?" },
		options: [
			{
				text: { es: "A) Sí, por la falta de experiencia en la conducción.", ru: "А) Да, из-за отсутствия опыта вождения." },
				correct: true,
			},
			{
				text: { es: "B) No, porque todos somos iguales ante la Ley.", ru: "Б) Нет, потому что мы все равны перед Законом." },
				correct: false,
			},
			{
				text: { es: "C) Únicamente cuando se trata de una persona que padece de fatiga crónica.", ru: "В) Только если речь идет о человеке, страдающем хронической усталостью." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Se encuentra prohibida la acción de la persona señalada con el círculo rojo?", ru: "Запрещено ли действие человека, отмеченного красным кружком?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_149_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, porque se encuentra en el asiento delantero.", ru: "А) Да, потому что он находится на переднем сиденье." },
				correct: false,
			},
			{
				text: { es: "B) No, porque la prohibición del uso de telefonía celular alcanza sólo al conductor del vehículo.", ru: "Б) Нет, поскольку запрет на использование мобильного телефона распространяется только на водителя транспортного средства." },
				correct: true,
			},
			{
				text: { es: "C) Sí, su uso se encuentra prohibido para todos los ocupantes del vehículo.", ru: "В) Да, его использование запрещено для всех пассажиров автомобиля." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La acción que realiza el conductor en la imagen es riesgosa para la conducción.", ru: "Действия, совершаемые водителем на изображении, опасны для вождения." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_153_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuáles de las siguientes acciones son consideradas factores de distracción cuando se conduce un vehículo?", ru: "Какие из следующих действий считаются отвлекающими факторами при управлении транспортным средством?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_154_pregunta.jpg",
		options: [
			{ text: { es: "A) Las opciones A, B y C.", ru: "А) Варианты А, Б и С." }, correct: true },
			{ text: { es: "B) Las opciones A y C.", ru: "Б) Варианты А и С." }, correct: false },
			{ text: { es: "C) Las opciones B y C.", ru: "В) Варианты Б и С." }, correct: false },
		],
	},
	{
		text: { es: "El vehículo señalado con un círculo rojo, ¿circula correctamente?", ru: "Правильно ли едет автомобиль, отмеченный красным кружком?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_241_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, porque en esta vía las luces deben estar encendidas.", ru: "А) Да, потому что на этой дороге обязательно должен быть включен свет." },
				correct: false,
			},
			{
				text: { es: "B) Sí, ya que mantiene una distancia prudencial respecto del resto de los vehículos.", ru: "Б) Да, поскольку он соблюдает безопасную дистанцию ​​от остальных транспортных средств." },
				correct: false,
			},
			{
				text: { es: "C) No, dado que está circulando por la banquina.", ru: "В) Нет, поскольку вы путешествуете на плече." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Un vehículo podrá circular por la franja paralela a la calzada, indicada en la imagen, sólo cuando el flujo vehicular esté absolutamente congestionado.", ru: "Транспортное средство может двигаться по полосе, параллельной дороге, указанной на изображении, только в случае абсолютного затора." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_242_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "Según las normas generales, ¿cuál es la velocidad máxima permitida para un automóvil particular en esta avenida?", ru: "Согласно общим правилам, какая максимальная скорость разрешена для частного автомобиля на этом проспекте?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_251_pregunta.jpg",
		options: [
			{ text: { es: "A) 40 km/h.", ru: "А) 40 км/ч." }, correct: false },
			{ text: { es: "B) 70 km/h.", ru: "Б) 70 км/ч." }, correct: false },
			{ text: { es: "C) 60 km/h.", ru: "В) 60 км/ч." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál es la velocidad máxima permitida para un automóvil particular en este tramo de la avenida?", ru: "Какая максимальная скорость разрешена для частного автомобиля на этом участке проспекта?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_252_pregunta.jpg",
		options: [
			{ text: { es: "A) 60 km/h.", ru: "А) 60 км/ч." }, correct: false },
			{ text: { es: "B) 50 km/h.", ru: "Б) 50 км/ч." }, correct: false },
			{ text: { es: "C) 40 km/h.", ru: "В) 40 км/ч." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál es la velocidad máxima permitida para automóviles particulares en la Avenida Costanera Rafael Obligado que se visualiza en la imagen?", ru: "Какая максимальная скорость разрешена для частных автомобилей на Авенида Костанера Рафаэль Облигадо, показанном на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_253_pregunta.jpg",
		options: [
			{ text: { es: "A) 60 km/h.", ru: "А) 60 км/ч." }, correct: false },
			{ text: { es: "B) 70 km/h.", ru: "Б) 70 км/ч." }, correct: true },
			{ text: { es: "C) 50 km/h.", ru: "В) 50 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es la velocidad máxima permitida para automóviles particulares en este tramo de la Av. Costanera Rafael Obligado?", ru: "Какая максимальная скорость разрешена для частных автомобилей на этом участке ул. Костанера Рафаэль Облигадо?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_254_pregunta.jpg",
		options: [
			{ text: { es: "A) 60 km/h.", ru: "А) 60 км/ч." }, correct: true },
			{ text: { es: "B) 70 km/h.", ru: "Б) 70 км/ч." }, correct: false },
			{ text: { es: "C) 40 km/h.", ru: "В) 40 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "Según la Ley 2148, los límites de velocidad para un automóvil particular que circula por esta arteria son de 30 km/h (mínima) y 60 km/h (máxima).", ru: "Согласно Закону 2148, ограничения скорости движения частного автомобиля по этой артерии составляют 30 км/ч (минимум) и 60 км/ч (максимум)." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_255_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "Según las normas generales, ¿cuál es la velocidad máxima permitida para automóviles particulares en esta zona de la ruta?", ru: "Согласно общим правилам, какая максимальная скорость разрешена для частных автомобилей на этом участке трассы?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_256_pregunta.jpg",
		options: [
			{ text: { es: "A) 110 km/h.", ru: "А) 110 км/ч." }, correct: true },
			{ text: { es: "B) 130 km/h.", ru: "Б) 130 км/ч." }, correct: false },
			{ text: { es: "C) 80 km/h.", ru: "В) 80 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es la velocidad máxima permitida para automóviles particulares en este tramo de la Av. Gral Roca, por encontrarse cerca de un establecimiento escolar?", ru: "Какая максимальная скорость разрешена для частных автомобилей на этом участке ул. Граль Рока, где находится школа?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_261_pregunta.jpg",
		options: [
			{ text: { es: "A) 30 km/h.", ru: "А) 30 км/ч." }, correct: true },
			{ text: { es: "B) 40 km/h.", ru: "Б) 40 км/ч." }, correct: false },
			{ text: { es: "C) 60 km/h.", ru: "В) 60 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "Según Ley N°2148, ¿cuál es la velocidad máxima permitida para automóviles particulares en los carriles centrales de la Av. Gral. Paz, en el tramo entre Autopista Ingeniero Pascual Palazzo y Av. 27 de Febrero?", ru: "Согласно Закону № 2148, какая максимальная скорость разрешена для частных автомобилей на средних полосах проспекта. Граль. Пас, на участке между Autopista Ingeniero Pascual Palazzo и Av. 27 февраля?" },
		options: [
			{ text: { es: "A) 60 km/h.", ru: "А) 60 км/ч." }, correct: false },
			{ text: { es: "B) 80 km/h.", ru: "Б) 80 км/ч." }, correct: true },
			{ text: { es: "C) 100 km/h.", ru: "В) 100 км/ч." }, correct: false },
		],
	},
	{
		text: { es: "¿Cuál es la velocidad máxima permitida para un automóvil particular en Av. Intendente Cantilo, salvo señalización que indique otra velocidad?", ru: "Какая максимальная скорость разрешена для частного автомобиля на просп. Intendente Cantilo, если на знаках не указана другая скорость?" },
		options: [
			{ text: { es: "A) 60 km/h.", ru: "А) 60 км/ч." }, correct: false },
			{ text: { es: "B) 110 km/h.", ru: "Б) 110 км/ч." }, correct: false },
			{ text: { es: "C) 100 km/h.", ru: "В) 100 км/ч." }, correct: true },
		],
	},
	{
		text: { es: "¿Cuál es la “distancia mínima de seguridad” a la que debe circular el vehículo A con respecto al B?", ru: "Каково «минимальное безопасное расстояние», на котором транспортное средство А должно проезжать по отношению к транспортному средству Б?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_274_pregunta.jpg",
		options: [
			{ text: { es: "A) A una diferencia de dos segundos.", ru: "А) С разницей в две секунды." }, correct: true },
			{ text: { es: "B) A una distancia de 2 metros.", ru: "Б) На расстоянии 2 метров." }, correct: false },
			{
				text: { es: "C) No existe una determinada. Sólo está prohibido circular inmediatamente detrás, sin dejar distancia.", ru: "В) Конкретного нет. Запрещено только двигаться сразу сзади, не отходя на расстояние." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Si al circular por ruta, el vehículo sale involuntariamente de la calzada, es recomendable:", ru: "Если при движении по дороге транспортное средство непроизвольно съезжает с дороги, рекомендуется:" },
		options: [
			{ text: { es: "A) Usar el freno de mano.", ru: "А) Используйте ручной тормоз." }, correct: false },
			{ text: { es: "B) Desacelerar (no frenar).", ru: "Б) Снизить скорость (не тормозить)." }, correct: true },
			{ text: { es: "C) Accionar fuertemente el pedal de freno.", ru: "В) Сильно нажмите на педаль тормоза." }, correct: false },
		],
	},
	{
		text: { es: "¿El vehículo de la imagen se encuentra en infracción?", ru: "Нарушает ли транспортное средство на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_286_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, salvo que el propietario del vehículo sea el mismo que el de la vivienda.", ru: "А) Да, если только владелец транспортного средства не является владельцем дома." },
				correct: false,
			},
			{
				text: { es: "B) No, ya que hay espacio suficiente para el paso del peatón.", ru: "Б) Нет, так как пешеходам достаточно места для перехода." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, A y B, son incorrectas.", ru: "В) Оба ответа А и Б неверны." }, correct: true },
		],
	},
	{
		text: { es: "¿Es correcto estacionar el vehículo de esta manera?", ru: "Правильно ли парковать автомобиль таким образом?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_287_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, excepto que se encuentre junto al cordón del garaje del propietario del vehículo.", ru: "А) Нет, если только он не расположен рядом с бордюром гаража владельца транспортного средства." },
				correct: false,
			},
			{
				text: { es: "B) Sí, siempre que se estacione paralelo al cordón los días no hábiles.", ru: "Б) Да, при условии, что в нерабочие дни вы паркуетесь параллельно обочине." },
				correct: false,
			},
			{
				text: { es: "C) No. Está prohibido ya que pone en riesgo a los ciclistas.", ru: "В) Нет. Это запрещено, поскольку подвергает велосипедистов опасности." },
				correct: true,
			},
		],
	},
	{
		text: { es: "El vehículo con la oblea universal de discapacidad que se muestra en esta imagen, ¿se encuentra en infracción?", ru: "Нарушает ли транспортное средство с универсальным знаком инвалидности, изображенное на этом изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_288_pregunta.jpg",
		options: [
			{
				text: { es: "A) No, ya que al portar la oblea universal de discapacidad tiene libre estacionamiento y por ello puede estacionar en este lugar.", ru: "А) Нет, так как при наличии универсальной карты инвалидности у вас есть бесплатная парковка и, следовательно, вы можете припарковаться в этом месте." },
				correct: false,
			},
			{
				text: { es: "B) Sí. Todo vehículo tiene prohibido estacionar en este sector ya que pone en riesgo a pasajeros y peatones.", ru: "Б) Да. Парковка в этом секторе запрещена всем транспортным средствам, поскольку это подвергает риску пассажиров и пешеходов." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Un vehículo con emblema internacional para personas con discapacidad puede ser remitido en algunos casos.", ru: "В отдельных случаях может быть отправлено транспортное средство с международной эмблемой для людей с ограниченными возможностями." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: true },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: false },
		],
	},
	{
		text: { es: "¿Es correcta la detención del vehículo en este sector?", ru: "Правильно ли останавливать транспортное средство на этом участке?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_290_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que se encuentra con balizas encendidas.", ru: "А) Да, поскольку на нем зажжены маяки." },
				correct: false,
			},
			{
				text: { es: "B) Sí, porque sólo está prohibido el estacionamiento.", ru: "Б) Да, потому что запрещена только парковка." },
				correct: false,
			},
			{
				text: { es: "C) No, ya que tanto la detención como el estacionamiento en este sector se encuentra prohibido.", ru: "В) Нет, поскольку как остановка, так и парковка в этом секторе запрещены." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Como norma general, frente a esta señal, ¿está permitido detenerse para el ascenso o descenso de pasajeros?", ru: "По общему правилу перед этим знаком разрешено ли останавливаться для посадки или высадки пассажиров?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_294_pregunta.jpg",
		options: [
			{ text: { es: "A) No. Está prohibido estacionar y detenerse.", ru: "А) Нет. Парковка и остановка запрещены." }, correct: false },
			{
				text: { es: "B) Sí. Sólo está prohibido estacionar pero no detenerse.", ru: "Б) Да. Парковка запрещена, но не остановка." },
				correct: true,
			},
			{
				text: { es: "C) Según la hora en que quiera realizarse la detención.", ru: "C) В зависимости от времени, когда арест должен быть произведен." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Como norma general, ¿qué distancia debe dejarse libre cuando se va a estacionar frente a este tipo de instituciones?", ru: "По общему правилу, какое расстояние следует оставлять свободным при парковке перед подобным учреждением?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_289_pregunta.jpg",
		options: [
			{ text: { es: "A) Todo el frente del edificio.", ru: "А) Весь фасад здания." }, correct: false },
			{ text: { es: "B) 10 metros de cada lado de la entrada.", ru: "Б) 10 метров с каждой стороны входа." }, correct: true },
			{ text: { es: "C) 5 metros de cada lado de la entrada.", ru: "В) 5 метров с каждой стороны входа." }, correct: false },
		],
	},
	{
		text: { es: "Para poder estacionar en esta zona, se deben dejar libre al menos de 5 metros para cada lado de la entrada.", ru: "Чтобы можно было припарковаться на этой территории, необходимо оставить свободным не менее 5 метров с каждой стороны входа." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_290_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "En estas zonas, está permitido estacionar a partir de los 20 metros para cada lado.", ru: "На этих территориях парковка разрешена на расстоянии от 20 метров с каждой стороны." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_291_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "La Ley Nº2148 establece como norma general que, en avenidas de este tipo, está prohibido estacionar vehículos...", ru: "Закон № 2148 устанавливает по общему правилу, что на проспектах этого типа парковка транспортных средств запрещена..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_292_pregunta.jpg",
		options: [
			{
				text: { es: "A) Junto a ambas aceras los días hábiles entre las 7 y las 21 horas.", ru: "А) Рядом с обоими тротуарами в будние дни с 7:00 до 21:00." },
				correct: true,
			},
			{
				text: { es: "B) Junto a la acera derecha los días hábiles entre las 7 y las 21 horas.", ru: "Б) Рядом с правым тротуаром в будние дни с 7.00 до 21.00." },
				correct: false,
			},
			{
				text: { es: "C) Junto a la acera izquierda los días hábiles entre las 7 y las 21 horas.", ru: "В) Рядом с левым тротуаром в будние дни с 7.00 до 21.00." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La Ley Nº2148 establece como norma general que, en avenidas de este tipo, está prohibido estacionar vehículos…", ru: "Закон № 2148 устанавливает по общему правилу, что на проспектах такого типа запрещается парковка транспортных средств..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_293_pregunta.jpg",
		options: [
			{
				text: { es: "A) Junto a la acera izquierda los días hábiles durante las 24 horas.", ru: "А) Рядом с левым тротуаром в будние дни, 24 часа в сутки." },
				correct: false,
			},
			{
				text: { es: "B) Junto a la acera izquierda los días hábiles entre las 7 y las 21 horas.", ru: "Б) Рядом с левым тротуаром в будние дни с 7.00 до 21.00." },
				correct: true,
			},
			{
				text: { es: "C) Junto a la acera derecha los días hábiles entre las 7 y las 21 horas.", ru: "В) Рядом с правым тротуаром в будние дни с 7.00 до 21.00." },
				correct: false,
			},
		],
	},
	{
		text: { es: "La Ley Nº 2148 establece como norma general que en este tipo de calles está prohibido estacionar vehículos...", ru: "Закон № 2148 устанавливает по общему правилу, что парковка транспортных средств на улицах такого типа запрещена..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_294_pregunta.jpg",
		options: [
			{
				text: { es: "A) Junto a la acera derecha los días hábiles durante las 24 horas.", ru: "А) Рядом с правым тротуаром в будние дни, 24 часа в сутки." },
				correct: false,
			},
			{
				text: { es: "B) Junto a la acera izquierda los días hábiles entre las 7 y las 21 horas.", ru: "Б) Рядом с левым тротуаром в будние дни с 7.00 до 21.00." },
				correct: false,
			},
			{
				text: { es: "C) Junto a la acera izquierda todos los días durante las 24 horas.", ru: "В) Рядом с левым тротуаром каждый день в течение 24 часов." },
				correct: true,
			},
		],
	},
	{
		text: { es: "En la presente situación, el vehículo señalado no se encuentra en infracción si...", ru: "В данной ситуации указанное транспортное средство не является нарушением, если..." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_300_pregunta.jpg",
		options: [
			{ text: { es: "A) Permanece de ese modo, de 2 a 5 minutos.", ru: "А) Оставайтесь в таком положении от 2 до 5 минут." }, correct: false },
			{
				text: { es: "B) Permanece de ese modo alrededor de 2 minutos, no abandona el vehículo y además, indica su detención con las balizas.", ru: "Б) Он остается в таком положении около 2 минут, не покидает транспортное средство и также сигнализирует о своей остановке." },
				correct: false,
			},
			{
				text: { es: "C) Es una detención previa a la maniobra de estacionamiento.", ru: "В) Это остановка перед парковочным маневром." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Encender las balizas permite detenerse en doble fila por un lapso de tiempo, entre 2 y 5 minutos.", ru: "Включение маяков позволяет вам остановиться двойной гуськом на время от 2 до 5 минут." },
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "La Ley N° 2148 establece como norma general la prohibición de detenerse de la siguiente forma, excepto:", ru: "Закон № 2148 устанавливает по общему правилу запрет на остановку в следующих случаях, за исключением:" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_302_pregunta.jpg",
		options: [
			{
				text: { es: "A) Que se trate de una detención para el ascenso o descenso de pasajeros.", ru: "А) Что речь идет о задержании при посадке или высадке пассажиров." },
				correct: false,
			},
			{
				text: { es: "B) Que se trate de una detención previa a la maniobra de estacionamiento.", ru: "Б) Это остановка перед парковочным маневром." },
				correct: true,
			},
			{
				text: { es: "C) Ambas respuestas, la A y la B, son correctas.", ru: "В) Оба ответа, А и Б, верны." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Está permitida la acción que se presenta en la siguiente imagen?", ru: "Разрешено ли действие, представленное на следующем изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_303_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, porque tiene las balizas encendidas y no necesita permanecer más de 5 minutos para que descienda un pasajero.", ru: "А) Да, потому что на нем включены маяки, и пассажиру не нужно оставаться более 5 минут, чтобы высадиться." },
				correct: false,
			},
			{
				text: { es: "B) Sí, porque la doble fila está permitida cuando se trata de ascenso y descenso de pasajeros.", ru: "Б) Да, потому что при посадке и высадке пассажиров разрешена двойная гребля." },
				correct: false,
			},
			{
				text: { es: "C) No, ya que la doble fila está permitida sólo como detención previa a la maniobra de estacionamiento.", ru: "В) Нет, поскольку двойная линия разрешена только в качестве остановки перед парковочным маневром." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Este vehículo se encuentra bien estacionado?", ru: "Правильно ли припаркован этот автомобиль?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_306_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí. Al no estar el cordón pintado de amarillo, está habilitado a estacionarse y detenerse.", ru: "А) Да. Поскольку бордюр не окрашен в желтый цвет, вам разрешено припарковаться и остановиться." },
				correct: false,
			},
			{
				text: { es: "B) Sí. Al no estar el cordón pintado de rojo, está habilitado a estacionarse pero no a detenerse.", ru: "Б) Да. Поскольку бордюр не окрашен в красный цвет, вам разрешено парковаться, но не останавливаться." },
				correct: false,
			},
			{
				text: { es: "C) No, porque debería estar más alejado del cordón (a 20 cm de él).", ru: "В) Нет, потому что он должен находиться дальше от шнура (20 см от него)." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué precauciones se deben tener al dejar estacionado un vehículo en esta situación?", ru: "Какие меры предосторожности следует соблюдать, оставляя автомобиль на стоянке в такой ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_307_pregunta.jpg",
		options: [
			{
				text: { es: "A) Orientar las ruedas hacia el cordón de la vereda y dejar la marcha hacia atrás o en posición de estacionamiento en el caso de tener caja automática.", ru: "А) Направьте колеса в сторону бордюра и оставьте включенную передачу заднего хода или парковочное положение, если машина оснащена автоматической коробкой передач." },
				correct: false,
			},
			{
				text: { es: "B) Orientar las ruedas hacia el centro de la calzada y dejar la marcha en primera o en posición de estacionamiento en el caso de tener caja automática.", ru: "Б) Направьте колеса к центру дороги и оставьте передачу на первой передаче или в положении парковки, если у автомобиля автоматическая коробка передач." },
				correct: true,
			},
			{
				text: { es: "C) Orientar las ruedas paralelas al cordón y sin cambio o en posición de estacionamiento en el caso de tener caja automática.", ru: "В) Расположите колеса параллельно бордюру и без включения передач или в парковочном положении в случае наличия автоматической коробки передач." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Cuando un conductor realiza marcha atrás, ¿qué distancia puede recorrer?", ru: "Если водитель дает задний ход, какое расстояние он сможет проехать?" },
		options: [
			{ text: { es: "A) No debe superar la mitad de una cuadra.", ru: "А) Оно не должно превышать половины квартала." }, correct: false },
			{ text: { es: "B) No más de 20 metros.", ru: "Б) Не более 20 метров." }, correct: false },
			{
				text: { es: "C) El recorrido mínimo e indispensable, siempre que se trate de una maniobra de estacionamiento.", ru: "C) Минимальное и необходимое расстояние при парковке." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿Qué precauciones se deben tener al dejar estacionado un vehículo en esta situación?", ru: "Какие меры предосторожности следует соблюдать, оставляя автомобиль на стоянке в такой ситуации?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_308_pregunta.jpg",
		options: [
			{
				text: { es: "A) Orientar las ruedas hacia el cordón de la vereda y dejar la marcha hacia atrás o en posición de estacionamiento en el caso de tener caja automática.", ru: "А) Направьте колеса в сторону бордюра и оставьте включенную передачу заднего хода или парковочное положение, если машина оснащена автоматической коробкой передач." },
				correct: true,
			},
			{
				text: { es: "B) Orientar las ruedas hacia el centro de la calzada y dejar la marcha en primera o en posición de estacionamiento en el caso de tener caja automática.", ru: "Б) Направьте колеса к центру дороги и оставьте передачу на первой передаче или в положении парковки, если у автомобиля автоматическая коробка передач." },
				correct: false,
			},
			{
				text: { es: "C) Orientar las ruedas paralelas al cordón y sin cambio o en posición de estacionamiento en el caso de tener caja automática.", ru: "В) Расположите колеса параллельно бордюру и без включения передач или в парковочном положении в случае наличия автоматической коробки передач." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Está permitido circular marcha atrás en la Ciudad de Buenos Aires?", ru: "Разрешено ли движение задним ходом в Буэнос-Айресе?" },
		options: [
			{
				text: { es: "A) No, salvo que se realice para estacionar, entrar o salir de un garaje (cuando no exista otra posibilidad) o salvar algún obstáculo.", ru: "А) Нет, за исключением случаев, когда это делается для парковки, въезда или выезда из гаража (когда нет другой возможности) или преодоления препятствия." },
				correct: true,
			},
			{
				text: { es: "B) Sí, se puede realizar en cualquier ocasión pero el trayecto para circular debe ser de pocos metros.", ru: "Б) Да, это можно делать в любом случае, но расстояние перемещения должно составлять несколько метров." },
				correct: false,
			},
			{
				text: { es: "C) Sí, siempre que se realice antes de llegar a la mitad de la cuadra y asegurándose de no poner en riesgo al resto de los vehículos.", ru: "В) Да, при условии, что это будет сделано до того, как вы достигнете середины квартала и не подвергнете опасности остальные транспортные средства." },
				correct: false,
			},
		],
	},
	{
		text: { es: "El vehículo, señalado con un círculo rojo, circula utilizando las luces correctas.", ru: "Транспортное средство, отмеченное красным кружком, движется с использованием правильных фар." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_321_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "Para circular de noche por una calle de la Ciudad de Buenos Aires, ¿qué luces deben utilizarse?", ru: "Какие фонари следует использовать, чтобы передвигаться ночью по улице Буэнос-Айреса?" },
		options: [
			{ text: { es: "A) Las bajas.", ru: "А) Минимумы." }, correct: true },
			{ text: { es: "B) Las altas.", ru: "Б) Высокие." }, correct: false },
			{ text: { es: "C) Las de posición solamente.", ru: "В) Только позиции." }, correct: false },
		],
	},
	{
		text: { es: "Es obligatoria la circulación con luces bajas encendidas las 24 horas en...", ru: "Вождение с ближним светом 24 часа в сутки является обязательным в..." },
		options: [
			{ text: { es: "A) Todas las autopistas.", ru: "А) Все шоссе." }, correct: false },
			{
				text: { es: "B) Avenida Gral. Paz, Lugones e Intendente Cantilo.", ru: "Б) Авенида Граль. Пас, Лугонес и мэр Кантило." },
				correct: false,
			},
			{ text: { es: "C) Ambas respuestas, la A y B, son correctas.", ru: "В) Оба ответа, А и Б, верны." }, correct: true },
		],
	},
	{
		text: { es: "Si al circular por la siguiente arteria, se ve obligado a detener en la banquina, ¿qué luces debe colocar?", ru: "Если при движении по соседней артерии вы вынуждены остановиться на обочине, какие фонари установить?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_a_256_pregunta.jpg",
		options: [
			{ text: { es: "A) Luces altas y giro.", ru: "А) Дальний свет и поворот." }, correct: false },
			{ text: { es: "B) Luces reglamentarias y balizas.", ru: "Б) Нормативные огни и маяки." }, correct: true },
			{ text: { es: "C) Luces antinieblas.", ru: "В) Противотуманные фары." }, correct: false },
		],
	},
	{
		text: { es: "Según la Ley Nº 2148, ¿está permitido colocar a un automóvil particular luces adicionales?", ru: "Согласно Закону № 2148, разрешено ли устанавливать дополнительные фары на личный автомобиль?" },
		options: [
			{
				text: { es: "A) Está permitido el agregado de dos faros rompeniebla y de hasta dos faros elevados con luces de freno.", ru: "А) Разрешается установка двух противотуманных фар и до двух фар дальнего света со стоп-сигналами." },
				correct: true,
			},
			{
				text: { es: "B)  Sí. Se puede agregar las luces que se deseen ya que cuanto más capacidad de iluminación tenga el vehículo, mejor visibilidad tendrá el conductor.", ru: "Б) Да. Вы можете добавить нужные фары, поскольку чем больше светосила у автомобиля, тем лучше будет видимость для водителя." },
				correct: false,
			},
			{
				text: { es: "C) No, está prohibido agregar cualquier tipo de luz adicional. Sólo se podrá reponer las que traiga de fábrica, en caso de destrucción.", ru: "В) Нет, запрещается добавлять любое дополнительное освещение. В случае поломки заменить можно только те, что идут с завода." },
				correct: false,
			},
		],
	},
	{
		text: { es: "¿Qué significado tiene el color de las luces encendidas que se indican en la imagen?", ru: "Что означает цвет горящих огоньков, указанный на изображении?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_328_pregunta.jpg",
		options: [
			{
				text: { es: "A) Al estar ubicada en la parte posterior del vehículo, el color blanco es para diferenciarla de las luces de freno, posición y giro.", ru: "А) Поскольку он расположен в задней части автомобиля, его белый цвет отличает его от стоп-сигналов, габаритных огней и указателей поворота." },
				correct: false,
			},
			{
				text: { es: "B) Al ser de color blanco se obtiene mejor visión cuando la maniobra de retroceso se debe realizar de noche o en condiciones de poca visibilidad.", ru: "Б) Благодаря белому цвету обеспечивается лучшая видимость, когда обратный маневр необходимо выполнять ночью или в условиях плохой видимости." },
				correct: false,
			},
			{
				text: { es: "C) Indica el sentido de circulación. La luz blanca significa que el vehículo circula en sentido contrario al del vehículo rojo que está detrás de él.", ru: "В) Указывает направление циркуляции. Белый свет означает, что транспортное средство движется в направлении, противоположном красному транспортному средству, следующему за ним." },
				correct: true,
			},
		],
	},
	{
		text: { es: "¿En qué caso deberán utilizarse estas luces?", ru: "В каком случае следует использовать эти светильники?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_345_pregunta.jpg",
		options: [
			{
				text: { es: "A) Únicamente de noche y por una vía sin asfaltar.", ru: "А) Только ночью и по грунтовой дороге." },
				correct: false,
			},
			{ text: { es: "B) Sólo por vías sin banquina.", ru: "Б) Только на дорогах без обочин." }, correct: false },
			{
				text: { es: "C) En vías afectadas por niebla, en cualquier horario.", ru: "В) На дорогах, подверженных туману, в любое время." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Se deben utilizar balizas mientras se conduce bajo estas condiciones climáticas.", ru: "В таких погодных условиях во время движения следует использовать маяки." },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_348_pregunta.jpg",
		options: [
			{ text: { es: "A) Verdadero.", ru: "А) Верно." }, correct: false },
			{ text: { es: "B) Falso.", ru: "Б) Неверно." }, correct: true },
		],
	},
	{
		text: { es: "¿Es seguro conducir con este tipo de calzado?", ru: "Безопасно ли ездить в такой обуви?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_351_pregunta.jpg",
		options: [
			{ text: { es: "A) Es indistinto mientras que no resbalen.", ru: "А) Нечетко, пока они не скользят." }, correct: false },
			{
				text: { es: "B) Sólo puede verse afectada la conducción en viajes largos.", ru: "Б) На управление автомобилем могут повлиять только длительные поездки." },
				correct: false,
			},
			{
				text: { es: "C) No, sólo un calzado sujeto al pie brinda seguridad en la conducción.", ru: "В) Нет, безопасность при движении обеспечивает только обувь, прикрепленная к ноге." },
				correct: true,
			},
		],
	},
	{
		text: { es: "Según la Ley N° 2148, un vehículo que no está destinado al servicio de emergencia, en caso de extrema necesidad, ¿puede realizar un servicio similar al que efectúan éstos?", ru: "Согласно Закону № 2148, может ли транспортное средство, не предназначенное для экстренного обслуживания, в случае крайней необходимости выполнять работу, аналогичную выполняемой им?" },
		options: [
			{
				text: { es: "A) Sí, debiendo advertirlo encendiendo las balizas, empleando la bocina en forma intermitente y agitando un paño.", ru: "А) Да, вы должны предупредить, включив маяки, периодически подавая звуковой сигнал и размахивая тряпкой." },
				correct: true,
			},
			{
				text: { es: "B) Sí. El conductor de dicho vehículo deberá sacar un brazo por la ventanilla y agitarlo reiteradamente para indicarle al resto de los usuarios de la vía la situación en la que se encuentra.", ru: "Б) Да. Водитель указанного транспортного средства должен вытянуть одну руку из окна и несколько раз помахать ею, чтобы указать остальным участникам дорожного движения на ситуацию, в которой он находится." },
				correct: false,
			},
			{
				text: { es: "C) No, los servicios de emergencia sólo pueden ser efectuados por los vehículos habilitados para este fin.", ru: "В) Нет, экстренные услуги могут осуществляться только авторизованными для этой цели транспортными средствами." },
				correct: false,
			},
		],
	},
	{
		text: { es: "Según la Ley 2148, ¿este vehículo está cargando combustible de manera correcta?", ru: "Согласно Закону 2148, правильно ли заправляется данное транспортное средство?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_362_pregunta.jpg",
		options: [
			{
				text: { es: "A) Sí, ya que no se observa al conductor utilizar el celular que es la única prohibición al respecto.", ru: "А) Да, поскольку водитель не пользуется мобильным телефоном, что является единственным запретом в этом отношении." },
				correct: false,
			},
			{
				text: { es: "B) No, ya que por normativa no debe cargarse combustible con luces y motor encendido.", ru: "Б) Нет, поскольку по правилам заливать топливо при включенном свете и двигателе нельзя." },
				correct: true,
			},
			{ text: { es: "C) La Ley no se expresa sobre esta situación.", ru: "В) В Законе об этой ситуации ничего не сказано." }, correct: false },
		],
	},
	{
		text: { es: "Con respecto al consumo de combustible, ¿qué consecuencias trae circular de la siguiente forma?", ru: "Что касается расхода топлива, какие последствия имеет езда следующим образом?" },
		img: "https://test-conducir.yurkap.com/img/drawable-mdpi/ic_b_365_pregunta.jpg",
		options: [
			{
				text: { es: "A) Aumenta el consumo de combustible porque el vehículo se vuelve más ligero.", ru: "А) Расход топлива увеличивается, поскольку автомобиль становится легче." },
				correct: false,
			},
			{
				text: { es: "B) Incrementa la resistencia del viento y con ello, aumenta el consumo de combustible.", ru: "Б) Увеличивается сопротивление ветра и вместе с этим увеличивается расход топлива." },
				correct: true,
			},
			{
				text: { es: "C) Es indistinto donde se ubique la carga, no afecta al consumo de combustible.", ru: "В) Неважно, где находится груз, на расход топлива это не влияет." },
				correct: false,
			},
		],
	},
];
