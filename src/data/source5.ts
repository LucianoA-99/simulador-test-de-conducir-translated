//http://www.driverschool.com.ar/manuales/iesvi/evaluaciones/#/capitulo/8
//http://www.driverschool.com.ar/manuales/iesvi/evaluaciones/#/capitulo/9
//http://www.driverschool.com.ar/manuales/iesvi/evaluaciones/#/capitulo/10
//http://www.driverschool.com.ar/manuales/iesvi/evaluaciones/#/capitulo/11
//http://www.driverschool.com.ar/manuales/iesvi/evaluaciones/#/capitulo/12

export default {
	quiz: { Id: 8, name: "Categoria B Autos y Camionetas hasta 3.500kg: Test 1" },
	questions: [
		{
			Id: 1,
			Name: { es: "Determine que indica la se\u00f1al que a continuacion se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t1-1.jpg",
			Options: [
				{
					Id: 1,
					Name: { es: "Proximidad de bosques.", ru: "Близость к лесу." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 2, Name: { es: "Zonas de palmeras.", ru: "Пальмовые зоны." }, IsAnswer: false },
				{ Id: 3, Name: { es: "Vientos fuertes laterales", ru: "Сильный боковой ветер" }, IsAnswer: true },
			],
		},
		{
			Id: 2,
			Name: { es: "Cuando se debe cruzar la acera (vereda) para salir a la via publica \u00bfde quien se presume que es la responsabilidad si se produce un accidente con un peaton u otro vehiculo?", ru: "Если вам необходимо перейти тротуар, чтобы выйти на дорогу общего пользования, кто будет нести ответственность, если произойдет авария с пешеходом или другим транспортным средством?" },
			Options: [
				{
					Id: 3,
					Name: { es: "Del peaton, por no tomar la precaucion al llegar a una salida de vehiculos.", ru: "От пешехода за несоблюдение мер предосторожности при выходе из транспортного средства." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 4,
					Name: { es: "Del conductor del otro vehi\u0301culo, por no tener cuidado", ru: "От водителя другого транспортного средства за неосторожность" },
					IsAnswer: false,
				},
				{
					Id: 5,
					Name: { es: "Del conductor del vehi\u0301culo que sale a la vi\u0301a pu\u0301blica.", ru: "От водителя транспортного средства, выезжающего на дорогу общего пользования." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 3,
			Name: { es: "En algunas vi\u0301as de tra\u0301nsito podemos encontrar marcas en el piso o bien carteles con signos similares a una V invertida \u00bfque\u0301 significados tienen esos signos o marcas?", ru: "На некоторых маршрутах движения можно встретить знаки на земле или знаки со знаками, похожими на перевернутую букву V. Какое значение имеют эти знаки или отметки?" },
			Options: [
				{
					Id: 6,
					Name: { es: "Que estamos en una zona donde frecuentemente hay niebla", ru: "Мы находимся в районе, где часто бывает туман." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 7,
					Name: { es: "Que estamos en una zona de velocidad controlada (radar)", ru: "Что мы находимся в зоне контролируемой скорости (радар)" },
					IsAnswer: false,
				},
				{
					Id: 8,
					Name: { es: "Que estamos en una zona que se inunda", ru: "Что мы находимся в зоне затопления" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 4,
			Name: { es: "\u00bfQuie\u0301n es el responsable civil por un accidente de tra\u0301nsito producido por un menor de edad poseedor de una licencia de conductor?", ru: "Кто несет гражданскую ответственность за дорожно-транспортное происшествие, произошедшее по вине несовершеннолетнего владельца водительских прав?" },
			Options: [
				{
					Id: 9,
					Name: { es: "El que lo acompan\u0303a", ru: "Тот, кто сопровождает его" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 10,
					Name: { es: "El que firmo\u0301 la autorizacio\u0301n para obtener la licencia", ru: "Лицо, подписавшее доверенность на получение лицензии" },
					IsAnswer: true,
				},
				{
					Id: 11,
					Name: { es: "El que le autorizo\u0301 el uso del vehi\u0301culo", ru: "Тот, кто разрешил использование транспортного средства" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 5,
			Name: { es: "Cuando se estaciona en proximidad de una esquina \u00bfque\u0301 li\u0301nea no debe superarse?", ru: "Какую линию нельзя пересекать при парковке возле угла?" },
			Options: [
				{
					Id: 12,
					Name: { es: "La li\u0301nea peatonal", ru: "Пешеходная линия" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 13,
					Name: { es: "La li\u0301nea imaginaria de prolongacio\u0301n de ochava", ru: "Воображаемая линия расширения октавы" },
					IsAnswer: true,
				},
				{
					Id: 14,
					Name: { es: "La li\u0301nea de edificacio\u0301n transversal", ru: "Поперечная линия здания" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 6,
			Name: 'En materia de sen\u0303alamiento horizontal o demarcacio\u0301n horizontal \u00bfque\u0301 se entiende por "isleta"?',
			Options: [
				{
					Id: 15,
					Name: { es: "Son las marcas canalizadoras y orientadoras de tra\u0301nsito. No se puede traspasar o circular sobre ellas.", ru: "Это бренды, направляющие и направляющие трафик. Вы не можете пройти сквозь них или циркулировать над ними." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 16,
					Name: { es: "Son marcas en la calzada que indican lugares donde esta\u0301 permitido detenerse.", ru: "Это знаки на дороге, обозначающие места, где разрешена остановка." },
					IsAnswer: false,
				},
				{
					Id: 17,
					Name: { es: "Son marcas en la calzada que indican lugares donde esta\u0301 permitido estacionarse y/o detenerse.", ru: "Это знаки на дороге, обозначающие места, где разрешена парковка и/или остановка." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 7,
			Name: 'Con cara\u0301cter general, cuando nos encontramos con una sen\u0303al de "PROHIBIDO ESTACIONAR" \u00bfesta\u0301 permitido parar para subir o bajar pasajeros de un automo\u0301vil?"',
			Options: [
				{ Id: 18, Name: { es: "Si", ru: "Ага" }, IsAnswer: true, Selected: true },
				{ Id: 19, Name: { es: "No", ru: "Нет" }, IsAnswer: false },
				{ Id: 20, Name: { es: "Segun la hora", ru: "По времени" }, IsAnswer: false },
			],
		},
		{
			Id: 8,
			Name: { es: "En esta interseccio\u0301n \u00bfque\u0301 vehi\u0301culo pasa en primer lugar?", ru: "Какой автомобиль проедет на этом перекрестке первым?" },
			Image: "b-t1-8.jpg",
			Options: [
				{
					Id: 21,
					Name: { es: "El automo\u0301vil rojo.", ru: "Красная машина." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 22, Name: { es: "El ciclomotor", ru: "Мопед" }, IsAnswer: false },
				{ Id: 23, Name: { es: "La furgoneta amarilla.", ru: "Желтый фургон." }, IsAnswer: false },
			],
		},
		{
			Id: 9,
			Name: { es: "\u00bfQue\u0301 significa el te\u0301rmino \u201cculposo\u201d en materia de accidentes de tra\u0301nsito?", ru: "Что означает термин «неисправность» при дорожно-транспортных происшествиях?" },
			Options: [
				{
					Id: 24,
					Name: { es: "Que es responsable por actuar con intencio\u0301n de provocar un da\u00f1o", ru: "Кто несет ответственность за действия с намерением причинить вред" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 25,
					Name: { es: "Que no obro\u0301 con intencio\u0301n de provocar un dan\u0303o.", ru: "Что я действовал не с намерением причинить вред." },
					IsAnswer: true,
				},
				{
					Id: 26,
					Name: { es: "Que no estaba habilitado para conducir", ru: "Что ему не разрешили водить машину" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 10,
			Name: { es: "\u00bfCo\u0301mo debe indicar a un vehi\u0301culo que pretende sobrepasar al suyo que no debe hacerlo?", ru: "Как сообщить транспортному средству, которое намеревается обогнать ваше, что ему не следует этого делать?" },
			Options: [
				{
					Id: 27,
					Name: { es: "Encendiendo las luces llamadas balizas.", ru: "Включение света, называемого маяками." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 28,
					Name: { es: "Accionando la luz indicadora de giro a la izquierda.", ru: "Включение указателя левого поворота." },
					IsAnswer: true,
				},
				{
					Id: 29,
					Name: { es: "Accionando la luz indicadora de giro a la derecha", ru: "Включение указателя правого поворота" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 11,
			Name: { es: "En la ciudad \u00bfesta\u0301 permitido circular marcha atra\u0301s?", ru: "Разрешено ли в городе движение задним ходом?" },
			Options: [
				{
					Id: 30,
					Name: { es: "So\u0301lo para estacionar, entrar o salir de un garaje (cuando no hay otra posibilidad) o salvar un obsta\u0301culo.", ru: "Только для парковки, въезда или выезда из гаража (когда нет другой возможности) или объезда препятствия." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 31, Name: { es: "Cuando es por pocos metros", ru: "Когда это на несколько метров" }, IsAnswer: false },
				{ Id: 32, Name: { es: "Solamente de di\u0301a.", ru: "Только в течение дня." }, IsAnswer: false },
			],
		},
		{
			Id: 12,
			Name: { es: "\u00bfQue\u0301 distancia debe dejarse libre cuando se va a estacionar frente a la entrada de hospitales, escuelas, templos u otros organismos pu\u0301blicos?", ru: "Какое расстояние следует оставлять свободным при парковке перед входом в больницы, школы, храмы или другие общественные организации?" },
			Options: [
				{
					Id: 33,
					Name: { es: "10 metros de cada lado de la entrada", ru: "10 метров с каждой стороны входа" },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 34, Name: { es: "Todo el frente del edificio", ru: "Весь фасад здания" }, IsAnswer: false },
				{
					Id: 35,
					Name: { es: "5 metros de cada lado de la entrada.", ru: "5 метров с каждой стороны входа." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 13,
			Name: { es: "Si circula con su vehi\u0301culo en un di\u0301a de niebla \u00bfque\u0301 precaucio\u0301n, entre otras, debe tomar?", ru: "Если вы управляете автомобилем в туманный день, какие меры предосторожности, помимо прочего, вам следует принять?" },
			Options: [
				{
					Id: 36,
					Name: { es: "Adaptar la velocidad del vehi\u0301culo a la visibilidad de la vi\u0301a", ru: "Адаптируйте скорость автомобиля к видимости дороги." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 37,
					Name: { es: "Dejar una distancia mi\u0301nima de 50 metros respecto del vehi\u0301culo que circula delante", ru: "Соблюдайте дистанцию ​​не менее 50 метров до впереди идущего автомобиля." },
					IsAnswer: false,
				},
				{ Id: 38, Name: { es: "No efectuar ninguna maniobra.", ru: "Не совершайте никаких маневров." }, IsAnswer: false },
			],
		},
		{
			Id: 14,
			Name: { es: "Si para adelantar debe invadir un carril exclusivo para colectivos y taxis \u00bfle esta\u0301 permitido realizar la maniobra?", ru: "Если для обгона необходимо занять выделенную полосу для автобусов и такси, разрешено ли совершать маневр?" },
			Options: [
				{
					Id: 39,
					Name: { es: "No, porque esta\u0301 prohibido utilizar dicho carril", ru: "Нет, потому что пользоваться этой полосой запрещено." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 40,
					Name: { es: "Si\u0301, cuando la li\u0301nea longitudinal del lado exterior de este carril sea discontinua", ru: "Да > когда продольная линия внешней стороны этой полосы прерывиста" },
					IsAnswer: false,
				},
				{
					Id: 41,
					Name: { es: "Si\u0301, porque so\u0301lo se permite su utilizacio\u0301n para realizar alguna maniobra", ru: "Да\\u0301, ведь его использование разрешено только\\u0301для выполнения какого-то маневра" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 15,
			Name: { es: "En una autopista, \u00bfesta\u0301 permitido remolcar con su vehi\u0301culo a otro que se encuentra descompuesto?", ru: "Разрешено ли вам на шоссе буксировать другое транспортное средство, выведенное из строя, своим автомобилем?" },
			Options: [
				{
					Id: 42,
					Name: { es: "Si\u0301, pero so\u0301lo hasta el lugar ma\u0301s pro\u0301ximo donde pueda quedar inmovilizado", ru: "Да, но только до ближайшего места, где его можно обездвижить." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 43,
					Name: { es: "Si\u0301, pero so\u0301lo si soy titular de un permiso que autoriza a conducir vehi\u0301culos con remolque.", ru: "Да, но только в том случае, если у меня есть разрешение на управление транспортными средствами с прицепом." },
					IsAnswer: false,
				},
				{ Id: 44, Name: { es: "No, porque esta\u0301 prohibido", ru: "Нет, потому что это запрещено" }, IsAnswer: true },
			],
		},
		{
			Id: 16,
			Name: { es: "Ud. ha adelantado a otro vehi\u0301culo en una interseccio\u0301n. \u00bfEs correcto su comportamiento?", ru: "Вы обогнали другое транспортное средство на перекрестке. Правильно ли его поведение?" },
			Options: [
				{
					Id: 45,
					Name: { es: "Si\u0301, porque en este caso tengo prioridad de paso en la interseccio\u0301n.", ru: "Да\\u0301, потому что в этом случае я имею право проезда на перекрестке." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 46,
					Name: { es: "No, porque en las intersecciones siempre esta\u0301 prohibido adelantar", ru: "Нет, потому что обгон на перекрестках всегда запрещен." },
					IsAnswer: true,
				},
				{
					Id: 47,
					Name: { es: "No, porque so\u0301lo esta\u0301 permitido adelantar en las intersecciones con rotonda", ru: "Нет, поскольку обгон разрешен только на перекрестках с круговым движением." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 17,
			Name: { es: "\u00bfCua\u0301l de la tres sen\u0303ales indica que la ruta es nacional?", ru: "Какой из трех знаков указывает на то, что маршрут является национальным?" },
			Image: "b-t1-17.jpg",
			Options: [
				{ Id: 48, Name: { es: "La se\u00f1al A", ru: "Сигнал А" }, IsAnswer: false, Selected: true },
				{ Id: 49, Name: { es: "La se\u00f1al B", ru: "Сигнал Б" }, IsAnswer: true },
				{ Id: 50, Name: { es: "La se\u00f1al C", ru: "Сигнал С" }, IsAnswer: false },
			],
		},
		{
			Id: 18,
			Name: { es: "Todo vehi\u0301culo debe estar cubierto por un seguro \u00bfque\u0301 dan\u0303os debe cubrir el mismo?", ru: "Каждое транспортное средство должно быть застраховано. Какой ущерб она должна покрывать?" },
			Options: [
				{
					Id: 51,
					Name: { es: "Debe cubrir eventuales dan\u0303os causados a terceros transportados o no", ru: "Он должен покрывать любой ущерб, причиненный транспортируемым или нет третьим лицам." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 52,
					Name: { es: "Debe cubrir eventuales dan\u0303os causados a terceros transportados u\u0301nicamente", ru: "Он должен покрывать любой ущерб, причиненный третьим лицам, перевозимым только" },
					IsAnswer: false,
				},
				{
					Id: 53,
					Name: { es: "Debe cubrir los dan\u0303os causados a los vehi\u0301culos u\u0301nicamente", ru: "Он должен покрывать только ущерб, причиненный транспортным средствам." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 19,
			Name: { es: "Esta sen\u0303al indica que ha finalizado:", ru: "Этот сигнал указывает на то, что процесс завершен:" },
			Image: "b-t1-19.jpg",
			Options: [
				{
					Id: 51,
					Name: { es: "Una obligacio\u0301n anterior.", ru: "Предыдущее обязательство." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 52, Name: { es: "Una recomendacion anterior.", ru: "Предыдущая рекомендация." }, IsAnswer: false },
				{ Id: 53, Name: { es: "Una prohibicio\u0301n anterior", ru: "Предыдущий запрет" }, IsAnswer: true },
			],
		},
		{
			Id: 20,
			Name: { es: "Por norma general, las luces traseras de los vehi\u0301culos deben ser de color rojo (de posicio\u0301n y freno) y amarillas (giros) \u00bfpor que\u0301 la luz de marcha atra\u0301s debe ser blanca?", ru: "Как правило, задние фонари транспортных средств должны быть красного цвета (габаритные и стоп-сигналы) и желтого цвета (повороты). Почему фонарь заднего хода должен быть белым?" },
			Options: [
				{
					Id: 54,
					Name: { es: "Porque asi\u0301 se las diferencia de las luces de freno, de posicio\u0301n y de las luces de giro.", ru: "Потому что именно этим они отличаются от стоп-сигналов, габаритных огней и указателей поворота." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 55,
					Name: { es: "Porque indica el sentido de circulacio\u0301n. La luz blanca significa que el vehi\u0301culo circula en sentido contrario al nuestro", ru: "Потому что это указывает направление циркуляции. Белый свет означает, что транспортное средство движется в направлении, противоположном нашему." },
					IsAnswer: true,
				},
				{
					Id: 56,
					Name: { es: "Porque por su color blanco se obtiene mejor visio\u0301n cuando la maniobra de retroceso se deba realizar de noche o en condiciones de poca visibilidad.", ru: "Потому что его белый цвет обеспечивает лучшую видимость, когда обратный маневр необходимо выполнить ночью или в условиях плохой видимости." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 21,
			Name: { es: "El que conduce un vehi\u0301culo \u00bfque\u0301 documentacio\u0301n personal debe llevar consigo?", ru: "Кто управляет транспортным средством, какие личные документы он должен иметь при себе?" },
			Options: [
				{
					Id: 57,
					Name: { es: "La licencia de conductor es suficiente.", ru: "Водительского удостоверения достаточно." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 58,
					Name: { es: "La licencia de conductor y su documento de identidad.", ru: "Водительское удостоверение и документ, удостоверяющий личность." },
					IsAnswer: true,
				},
				{
					Id: 59,
					Name: { es: "La licencia de conductor, su documento de identidad y la ce\u0301dula verde.", ru: "Водительские права, документ, удостоверяющий личность, и зеленая карта." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 22,
			Name: { es: "\u00bfEsta\u0301 permitido en los vehi\u0301culos agregar en los paragolpes aditamentos (defensas, etc.) de cualquier naturaleza, que puedan considerarse peligrosos para personas u otros vehi\u0301culos?", ru: "Разрешено ли на транспортных средствах добавлять к бамперам аксессуары (крылья и т.п.) любого характера, которые могут считаться опасными для людей или других транспортных средств?" },
			Options: [
				{
					Id: 60,
					Name: { es: "No esta\u0301 permitido modificar paragolpes originales de fa\u0301brica agrega\u0301ndoles elementos que puedan considerarse peligrosos o agresivos.", ru: "Запрещается модифицировать оригинальные заводские бамперы путем добавления элементов, которые могут считаться опасными или агрессивными." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 61,
					Name: { es: "Pueden agregarse defensas en vehi\u0301culos pequen\u0303os", ru: "Бамперы можно установить на небольшие автомобили." },
					IsAnswer: false,
				},
				{
					Id: 62,
					Name: { es: "Depende de la zona donde se circule.", ru: "Это зависит от региона, где вы циркулируете." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 23,
			Name: { es: "Las balizas porta\u0301tiles que es obligatorio llevar en los vehi\u0301culos \u00bfdeben ser los conocidos tria\u0301ngulos reflectivos o pueden ser de otro tipo?", ru: "Должны ли переносные маяки, которые необходимо возить в транспортных средствах, представлять собой известные светоотражающие треугольники или они могут быть другого типа?" },
			Options: [
				{
					Id: 63,
					Name: { es: "Deben ser u\u0301nicamente los tria\u0301ngulos reflectivos.", ru: "Это должны быть только светоотражающие треугольники." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 64,
					Name: { es: "Pueden ser otras, incluso ele\u0301ctricas, pero deben ser de igual o mayor eficacia que los tria\u0301ngulos.", ru: "Они могут быть и другие, даже электрические, но должны быть такого же или большего КПД, чем треугольники." },
					IsAnswer: true,
				},
				{ Id: 65, Name: { es: "Depende del vehi\u0301culo", ru: "Зависит от автомобиля" }, IsAnswer: false },
			],
		},
		{
			Id: 24,
			Name: { es: "\u00bfCua\u0301ndo esta\u0301 permitido estacionar en a\u0301ngulo con el cordo\u0301n de la acera derecha y/o izquierda?", ru: "Когда разрешается парковаться под углом к ​​правому и/или левому бордюру?" },
			Options: [
				{
					Id: 66,
					Name: { es: "So\u0301lo cuando la calle es ancha.", ru: "Только когда улица широкая." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 67,
					Name: { es: "So\u0301lo cuando el sen\u0303alamiento lo indica", ru: "Только тогда, когда вывеска указывает на это." },
					IsAnswer: true,
				},
				{
					Id: 68,
					Name: { es: "So\u0301lo cuando es de un lado solamente", ru: "Только когда это только с одной стороны" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 25,
			Name: { es: "\u00bfQue\u0301 identifica la Cruz de San Andre\u0301s?", ru: "Что идентифицирует Крест Святого Андрея?" },
			Options: [
				{ Id: 69, Name: { es: "Cruce de caminos.", ru: "Перекресток." }, IsAnswer: false, Selected: true },
				{ Id: 70, Name: { es: "Cruce de vi\u0301as fe\u0301rreas.", ru: "Железнодорожный переезд." }, IsAnswer: true },
				{ Id: 71, Name: { es: "Cruce de peatones.", ru: "Пешеходный переход." }, IsAnswer: false },
			],
		},
		{
			Id: 26,
			Name: { es: "Si Ud. sale de un estacionamiento paralelo al cordo\u0301n, previamente debe:", ru: "Если вы выезжаете с парковки параллельно бордюру, необходимо в первую очередь:" },
			Options: [
				{
					Id: 72,
					Name: { es: "Tocar bocina e incorporarse al tra\u0301nsito pasante.", ru: "Подайте звуковой сигнал и сольйтесь с проезжающим транспортом." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 73,
					Name: { es: "Salir con precaucio\u0301n cuando no haya tra\u0301nsito pasante y colocar la luz de giro", ru: "Осторожно выйдите из дома при отсутствии попутного транспорта и включите указатель поворота." },
					IsAnswer: true,
				},
				{
					Id: 74,
					Name: { es: "Salir lo ma\u0301s ra\u0301pido posible porque tiene prioridad.", ru: "Уходите как можно быстрее, потому что это имеет приоритет." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 27,
			Name: { es: "\u00bfQue\u0301 debe hacer si observa que un vehi\u0301culo esta\u0301 a punto de alcanzarlo y pasarlo?", ru: "Что делать, если вы заметили, что вас собирается обогнать и обогнать транспортное средство?" },
			Options: [
				{
					Id: 75,
					Name: { es: "Cen\u0303irse bien a la derecha, y si es necesario, bajar la velocidad.", ru: "Держитесь правой стороны и при необходимости снизьте скорость." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 76, Name: { es: "Aumentar la velocidad.", ru: "Увеличьте скорость." }, IsAnswer: false },
				{
					Id: 77,
					Name: { es: "Es indiferente la velocidad de su vehi\u0301culo.", ru: "Скорость вашего автомобиля не имеет значения." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 28,
			Name: { es: "En zona rural, cuando un peato\u0301n transita por la banquina \u00bfpor que\u0301 lado debe caminar?", ru: "В сельской местности, если пешеход идет по обочине, с какой стороны ему следует идти?" },
			Options: [
				{
					Id: 78,
					Name: { es: "Caminar en sentido contrario al tra\u0301nsito que viene hacia e\u0301l.", ru: "Идите в направлении, противоположном движению транспорта, идущего навстречу вам." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 79,
					Name: { es: "Transitar lo ma\u0301s pro\u0301ximo a la ruta.", ru: "Двигайтесь как можно ближе к маршруту." },
					IsAnswer: false,
				},
				{
					Id: 80,
					Name: { es: "Caminar en el mismo sentido que el tra\u0301nsito.", ru: "Идите в том же направлении, что и движение транспорта." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 29,
			Name: { es: "\u00bfQue\u0301 es un carril de circulacio\u0301n vehicular?", ru: "Что такое полоса движения автотранспорта?" },
			Options: [
				{
					Id: 81,
					Name: { es: "Banquina de la izquierda.", ru: "Левое плечо." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 82, Name: { es: "Banquina de la derecha.", ru: "Правое плечо." }, IsAnswer: false },
				{
					Id: 83,
					Name: { es: "Franja de la calzada por donde circulan los vehi\u0301culos en una fila.", ru: "Полоса дороги, по которой автомобили движутся в ряд." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 30,
			Name: { es: "\u00bfCua\u0301l es la forma correcta de adelantarse a otro vehi\u0301culo?", ru: "Как правильно обгонять другое транспортное средство?" },
			Options: [
				{ Id: 84, Name: { es: "Por la derecha.", ru: "Справа." }, IsAnswer: false, Selected: true },
				{ Id: 85, Name: { es: "Por la banquina.", ru: "На плече." }, IsAnswer: false },
				{
					Id: 86,
					Name: { es: "Por la izquierda, haciendo las sen\u0303ales respectivas", ru: "Слева делаем соответствующие знаки" },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 31,
			Name: { es: "\u00bfQue\u0301 debe entenderse por bocacalle?", ru: "Что следует понимать под перекрестком улиц?" },
			Options: [
				{
					Id: 87,
					Name: { es: "La zona de la calzada comu\u0301n a dos o ma\u0301s arterias, incluidas las sendas o pasos peatonales.", ru: "Площадь проезжей части, общая для двух и более артерий, включая дорожки или пешеходные переходы." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 88,
					Name: { es: "El lugar donde se cruzan una calle con una avenida", ru: "Место пересечения улицы и проспекта" },
					IsAnswer: false,
				},
				{
					Id: 89,
					Name: { es: "El lugar donde se cruzan dos autopistas.", ru: "Место пересечения двух автомагистралей." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 32,
			Name: { es: "\u00bfCua\u0301l es la velocidad ma\u0301xima permitida en avenidas, salvo sen\u0303alizacio\u0301n que indique lo contrario?", ru: "Какова максимальная скорость, разрешенная на проспектах, если знаки не указывают иное?" },
			Options: [
				{ Id: 90, Name: { es: "80 km/h.", ru: "80 км/ч." }, IsAnswer: false, Selected: true },
				{ Id: 91, Name: { es: "60 km/h.", ru: "60 км/ч." }, IsAnswer: true },
				{ Id: 92, Name: { es: "40 km/h.", ru: "40 км/ч." }, IsAnswer: false },
			],
		},
		{
			Id: 33,
			Name: { es: "\u00bfCua\u0301l es la velocidad ma\u0301xima permitida en calles?", ru: "Какая максимальная скорость разрешена на улицах?" },
			Options: [
				{ Id: 93, Name: { es: "30 km/h", ru: "30 км/ч" }, IsAnswer: false, Selected: true },
				{ Id: 94, Name: { es: "40 km/h", ru: "40 км/ч" }, IsAnswer: true },
				{ Id: 95, Name: { es: "50 km/h", ru: "50 км/ч" }, IsAnswer: false },
			],
		},
		{
			Id: 34,
			Name: { es: "Cuando un vehi\u0301culo circula por una arteria ubicada al costado de una vi\u0301a fe\u0301rrea \u00bfes obligatorio ceder el paso a otro que sale del paso a nivel?", ru: "Обязательно ли уступать дорогу другому транспортному средству, выезжающему с железнодорожного переезда, при движении транспортного средства по артерии, расположенной рядом с железнодорожным переездом?" },
			Options: [
				{
					Id: 96,
					Name: { es: "Si\u0301, si viene desde la derecha.", ru: "Да\\u0301, если оно исходит справа." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 97, Name: { es: "No, si viene desde la izquierda.", ru: "Нет, если оно исходит слева." }, IsAnswer: false },
				{
					Id: 98,
					Name: { es: "Debe cede\u0301rsele el paso, venga de la izquierda o de la derecha.", ru: "Ему должно быть предоставлено право проезда, независимо от того, идет ли он слева или справа." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 35,
			Name: { es: "\u00bfCo\u0301mo norma general, cua\u0301l es la velocidad ma\u0301xima permitida en autopistas, en el a\u0301mbito de la Ciudad Auto\u0301noma de Buenos Aires?", ru: "Как правило, какая максимальная скорость разрешена на автомагистралях в пределах автономного города Буэнос-Айрес?" },
			Options: [
				{ Id: 99, Name: { es: "70 km/h", ru: "70 км/ч" }, IsAnswer: false, Selected: true },
				{ Id: 100, Name: { es: "100 km/h", ru: "100 км/ч" }, IsAnswer: true },
				{ Id: 101, Name: { es: "120 km/h", ru: "120 км/ч" }, IsAnswer: false },
			],
		},
		{
			Id: 36,
			Name: { es: "Entre los efectos que produce el alcohol en el conductor se encuentra la:", ru: "Среди последствий, которые алкоголь оказывает на водителя, выделяют:" },
			Options: [
				{
					Id: 102,
					Name: { es: "Incorrecta apreciacio\u0301n de distancias y velocidades.", ru: "Неправильная оценка расстояний и скорости." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 103,
					Name: { es: "Ampliacio\u0301n del campo visual.", ru: "Расширение поля зрения." },
					IsAnswer: false,
				},
				{
					Id: 104,
					Name: { es: "Disminucio\u0301n de la distancia de frenado.", ru: "Уменьшение тормозного пути." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 37,
			Name: { es: "La instalacio\u0301n del airbag en un vehi\u0301culo \u00bfsustituye la obligacio\u0301n de utilizar el cinturo\u0301n de seguridad?", ru: "Заменяет ли установка подушки безопасности в автомобиле обязанность пользоваться ремнем безопасности?" },
			Options: [
				{
					Id: 105,
					Name: { es: "Si\u0301, porque evita el impacto del conductor y pasajeros contra los elementos del vehi\u0301culo.", ru: "Да, потому что предотвращает удары водителя и пассажиров об элементы автомобиля." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 106,
					Name: { es: "Si\u0301, porque evita lesiones en el cabeza y cuello", ru: "Да\\u0301, потому что это предотвращает травмы головы и шеи." },
					IsAnswer: false,
				},
				{
					Id: 107,
					Name: { es: "No, porque actu\u0301a complementando la proteccio\u0301n que ofrece el cinturo\u0301n de seguridad", ru: "Нет, потому что он дополняет защиту, обеспечиваемую ремнем безопасности." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 38,
			Name: { es: "Usted ha sufrido un desperfecto en su vehi\u0301culo y lo ha dejado inmovilizado en la banquina. \u00bfDebe sen\u0303alizarlo?", ru: "У вас сломался автомобиль, и вы оказались прикованы к плечу. Стоит ли вам сигнализировать об этом?" },
			Options: [
				{
					Id: 108,
					Name: { es: "No, porque el vehi\u0301culo no esta\u0301 en la calzada.", ru: "Нет, потому что автомобиля нет на дороге." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 109,
					Name: { es: "Si\u0301, con los tria\u0301ngulos de sen\u0303alizacio\u0301n de peligro.", ru: "Si\\u0301, с треугольниками, сигнализирующими об опасности." },
					IsAnswer: false,
				},
				{
					Id: 110,
					Name: { es: "Si\u0301, con las balizas encendidas, los tria\u0301ngulos de sen\u0303alizacio\u0301n de peligro y con las luces de posicio\u0301n.", ru: "Да\\u0301, с включенными маячками, треугольниками сигнализации опасности и с габаритными огнями." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 39,
			Name: { es: "Un tria\u0301ngulo pintado en la calzada, \u00bfque\u0301 significa?", ru: "Нарисованный на дороге треугольник, что он означает?" },
			Image: "b-t1-39.jpg",
			Options: [
				{
					Id: 111,
					Name: { es: "Advierte de la proximidad de un peligro.", ru: "Предупреждает о близости опасности." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 112,
					Name: { es: "La obligacio\u0301n de ceder el paso en el cruce.", ru: "Обязанность уступить дорогу на перекрестке." },
					IsAnswer: true,
				},
				{ Id: 113, Name: { es: "La prioridad de paso en el cruce.", ru: "Приоритет проезда на перекрестке." }, IsAnswer: false },
			],
		},
		{
			Id: 40,
			Name: { es: "En zona urbana, cuando es obligatorio llevar encendidas las luces de un vehi\u0301culo \u00bfcua\u0301les debemos utilizar?", ru: "Какие фары следует использовать в городской местности, когда включение фар транспортного средства является обязательным?" },
			Options: [
				{
					Id: 114,
					Name: { es: "Las luces de posicio\u0301n y las altas", ru: "Поворотный и дальний свет" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 115,
					Name: { es: "Las del interior del vehi\u0301culo.", ru: "Те, кто находится внутри автомобиля." },
					IsAnswer: false,
				},
				{
					Id: 116,
					Name: { es: "Las luces de posicio\u0301n y las bajas.", ru: "Положение и низкий свет." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 41,
			Name: { es: "Con cara\u0301cter general \u00bfque\u0301 vehi\u0301culo tiene prioridad de paso en una pendiente?", ru: "Вообще, какое транспортное средство имеет приоритет проезда на уклоне?" },
			Options: [
				{
					Id: 117,
					Name: { es: "Los vehi\u0301culos que ascienden por sobre los que descienden.", ru: "Транспортные средства, которые поднимаются над теми, которые спускаются." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 118,
					Name: { es: "Los vehi\u0301culos que descienden por sobre los que ascienden.", ru: "Транспортные средства, которые опускаются, над теми, которые поднимаются." },
					IsAnswer: false,
				},
				{
					Id: 118,
					Name: { es: "Depende lo que indique la sen\u0303al correspondiente.", ru: "Это зависит от того, что указывает соответствующий сигнал." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 42,
			Name: { es: "\u00bfQue\u0301 es un carril de aceleracio\u0301n?", ru: "Что такое полоса ускорения?" },
			Options: [
				{
					Id: 119,
					Name: { es: "Es el carril derecho de una autopista.", ru: "Это правая полоса шоссе." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 120,
					Name: { es: "Es el carril de incorporacio\u0301n a una autopista.", ru: "Это переулок, выходящий на шоссе." },
					IsAnswer: true,
				},
				{
					Id: 121,
					Name: { es: "Es el carril izquierdo de una autopista", ru: "Это левая полоса шоссе" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 43,
			Name: { es: "Si el conductor de un vehi\u0301culo circula con las balizas encendidas, toca repetidamente la bocina y el acompan\u0303ante saca el brazo agitando un pan\u0303uelo. \u00bfQue\u0301 esta\u0301n indicando?", ru: "Если водитель транспортного средства едет с включенными маячками, он неоднократно подает звуковой сигнал, а пассажир перед ним вытягивает руку и машет носовым платком. Что вы указываете?" },
			Options: [
				{
					Id: 122,
					Name: { es: "Que el vehi\u0301culo tiene un desperfecto.", ru: "Что автомобиль имеет дефект." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 123,
					Name: { es: "Que transportan a una persona grave a un hospital.", ru: "Тяжелого человека везут в больницу." },
					IsAnswer: true,
				},
				{
					Id: 124,
					Name: { es: "Al exceso de velocidad y a la violacio\u0301n de luz roja.", ru: "Нарушение скорости и проезда на красный свет." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 44,
			Name: { es: "\u00bfCua\u0301l es la velocidad ma\u0301xima permitida en autopistas, segu\u0301n la Ley 24.449?", ru: "Какая максимальная скорость разрешена на автомагистралях согласно Закону 24449?" },
			Options: [
				{ Id: 125, Name: { es: "60 km./h.", ru: "60 км/ч." }, IsAnswer: false, Selected: true },
				{ Id: 126, Name: { es: "80 km./h.", ru: "80 км/ч." }, IsAnswer: false },
				{ Id: 127, Name: { es: "130 km./h.", ru: "130 км/ч." }, IsAnswer: true },
			],
		},
		{
			Id: 45,
			Name: { es: "\u00bfQuie\u0301n tiene prioridad de paso en una rotonda?", ru: "Кто имеет право проезда на круговом перекрестке?" },
			Options: [
				{
					Id: 128,
					Name: { es: "El vehi\u0301culo que circula por la rotonda sobre el que intenta ingresar; y el vehi\u0301culo que egresa sobre el que intenta ingresar o continu\u0301a circulando.", ru: "Транспортное средство, проезжающее по кольцевой развязке, на которую вы пытаетесь въехать; и транспортное средство, которое выезжает над тем, кто пытается въехать, или продолжает движение." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 129,
					Name: { es: "El vehi\u0301culo que quiere ingresar a la rotonda por sobre el que quiere egresar de la misma.", ru: "Транспортное средство, которое хочет въехать на круговую развязку, опережает транспортное средство, которое хочет с него выехать." },
					IsAnswer: false,
				},
				{
					Id: 130,
					Name: { es: "El vehi\u0301culo que quiere ingresar a la rotonda sobre el que esta\u0301 circulando en la misma.", ru: "Транспортное средство, желающее выехать на кольцевую развязку, мимо движущегося по ней." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 46,
			Name: { es: "En caso de niebla \u00bfes mejor parar en la banquina?", ru: "В случае тумана лучше остановиться на обочине?" },
			Options: [
				{
					Id: 131,
					Name: { es: "Cuando la niebla es muy cerrada; si\u0301.", ru: "Когда туман совсем близко; да\\u0301." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 132,
					Name: { es: "Nunca, si no hay otra posibilidad, debe alejarse lo ma\u0301s posible de la calzada y de la banquina.", ru: "Никогда, если нет другой возможности, не следует отходить как можно дальше от дороги и обочины." },
					IsAnswer: true,
				},
				{
					Id: 133,
					Name: { es: "Cuando la niebla no es muy cerrada; si\u0301.", ru: "Когда туман не очень близок; да\\u0301." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 47,
			Name: { es: "Antes de iniciar un giro, \u00bfa que\u0301 distancia mi\u0301nima del cruce debe estar ubicado el vehi\u0301culo sobre el carril ma\u0301s pro\u0301ximo al cordo\u0301n del lado que va a doblar?", ru: "На каком минимальном расстоянии от перекрестка перед началом поворота должен находиться автомобиль на полосе, ближайшей к бордюру со стороны, на которую вы собираетесь повернуть?" },
			Options: [
				{ Id: 134, Name: { es: "10 metros", ru: "10 метров" }, IsAnswer: false, Selected: true },
				{ Id: 135, Name: { es: "20 metros", ru: "20 метров" }, IsAnswer: false },
				{ Id: 136, Name: { es: "30 metros", ru: "30 метров" }, IsAnswer: true },
			],
		},
		{
			Id: 48,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t1-48.jpg",
			Options: [
				{ Id: 137, Name: { es: "Contramano", ru: "Контрамано" }, IsAnswer: true, Selected: true },
				{ Id: 138, Name: { es: "Rotonda", ru: "Карусель" }, IsAnswer: false },
				{ Id: 139, Name: { es: "Puesto de Control", ru: "Контрольно-пропускной пункт" }, IsAnswer: false },
			],
		},
		{
			Id: 49,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t1-49.jpg",
			Options: [
				{
					Id: 140,
					Name: { es: "Estrechamiento en las dos manos.", ru: "Трясет обеими руками." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 141, Name: { es: "Puente angosto.", ru: "Узкий мост." }, IsAnswer: true },
				{ Id: 142, Name: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, IsAnswer: false },
			],
		},
		{
			Id: 50,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t1-50.jpg",
			Options: [
				{
					Id: 143,
					Name: { es: "Prohibicio\u0301n de estacionar.", ru: "Запрет на парковку." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 144, Name: { es: "No estacionar ni detenerse.", ru: "Не паркуйтесь и не останавливайтесь." }, IsAnswer: true },
				{ Id: 145, Name: { es: "Estacionamiento exclusivo.", ru: "Эксклюзивная парковка." }, IsAnswer: false },
			],
		},
		{
			Id: 51,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t1-51.jpg",
			Options: [
				{
					Id: 146,
					Name: { es: "Inicio de doble circulacio\u0301n.", ru: "Начало двойной циркуляции." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 147, Name: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, IsAnswer: false },
				{ Id: 148, Name: { es: "Camino sinuoso.", ru: "Извилистая дорога." }, IsAnswer: false },
			],
		},
		{
			Id: 1,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-1.jpg",
			Options: [
				{
					Id: 1,
					Name: { es: "Altura limitada (ma\u0301xima).", ru: "Ограниченная высота (максимум)." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 2, Name: { es: "Ancho limitado.", ru: "Ограниченная ширина." }, IsAnswer: false },
				{ Id: 3, Name: { es: "Puente angosto.", ru: "Узкий мост." }, IsAnswer: false },
			],
		},
		{
			Id: 2,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-2.jpg",
			Options: [
				{ Id: 4, Name: { es: "Rotonda.", ru: "Карусель." }, IsAnswer: false, Selected: true },
				{ Id: 5, Name: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, IsAnswer: true },
				{ Id: 6, Name: { es: "Inicio doble mano.", ru: "Двойной ручной старт." }, IsAnswer: false },
			],
		},
		{
			Id: 3,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-3.jpg",
			Options: [
				{
					Id: 7,
					Name: { es: "Estrechamiento (en una mano).", ru: "Сужение (в одной руке)." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 8, Name: { es: "Calzada dividida.", ru: "Разделенная проезжая часть." }, IsAnswer: false },
				{ Id: 9, Name: { es: "Estrechamiento (en las dos manos).", ru: "Сужение (в обеих руках)." }, IsAnswer: true },
			],
		},
		{
			Id: 4,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-4.jpg",
			Options: [
				{
					Id: 10,
					Name: { es: "Limitacio\u0301n de altura.", ru: "Ограничение по высоте." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 11, Name: { es: "Limitacio\u0301n de ancho.", ru: "Ограничение ширины." }, IsAnswer: false },
				{ Id: 12, Name: { es: "Limitacio\u0301n de peso.", ru: "Ограничение по весу." }, IsAnswer: false },
			],
		},
		{
			Id: 5,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-5.jpg",
			Options: [
				{ Id: 13, Name: { es: "Encrucijada", ru: "Перекресток" }, IsAnswer: false, Selected: true },
				{ Id: 14, Name: { es: "Camino lateral", ru: "Боковая дорога" }, IsAnswer: false },
				{
					Id: 15,
					Name: { es: "Incorporacio\u0301n de tra\u0301nsito lateral", ru: "Включение бокового движения" },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 6,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-6.jpg",
			Options: [
				{ Id: 16, Name: { es: "Ceda el paso.", ru: "Урожай." }, IsAnswer: true, Selected: true },
				{ Id: 17, Name: { es: "Atencio\u0301n.", ru: "Внимание." }, IsAnswer: false },
				{ Id: 18, Name: { es: "Carril exclusivo de colectivos.", ru: "Эксклюзивная автобусная полоса." }, IsAnswer: false },
			],
		},
		{
			Id: 7,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-7.jpg",
			Options: [
				{ Id: 19, Name: { es: "Contramano", ru: "Контрамано" }, IsAnswer: false, Selected: true },
				{ Id: 20, Name: { es: "No avanzar", ru: "Не продвигайтесь вперед" }, IsAnswer: false },
				{ Id: 21, Name: { es: "Pare", ru: "останавливаться" }, IsAnswer: true },
			],
		},
		{
			Id: 8,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-8.jpg",
			Options: [
				{
					Id: 22,
					Name: { es: "Curva (comu\u0301n)", ru: "Кривая (общая)" },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 23, Name: { es: "Curva (en S)", ru: "Кривая (S)" }, IsAnswer: true },
				{ Id: 24, Name: { es: "Calzada dividida", ru: "Разделенная проезжая часть" }, IsAnswer: false },
			],
		},
		{
			Id: 9,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-9.jpg",
			Options: [
				{
					Id: 25,
					Name: { es: "Limitacio\u0301n de altura.", ru: "Ограничение по высоте." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 26, Name: { es: "Limitacio\u0301n de peso.", ru: "Ограничение по весу." }, IsAnswer: true },
				{ Id: 27, Name: { es: "Limitacio\u0301n de ancho.", ru: "Ограничение ширины." }, IsAnswer: false },
			],
		},
		{
			Id: 10,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-10.jpg",
			Options: [
				{
					Id: 28,
					Name: { es: "Limitacio\u0301n de ancho.", ru: "Ограничение ширины." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 29, Name: { es: "Limitacio\u0301n de altura.", ru: "Ограничение по высоте." }, IsAnswer: false },
				{ Id: 30, Name: { es: "Puente angosto.", ru: "Узкий мост." }, IsAnswer: false },
			],
		},
		{
			Id: 11,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-11.jpg",
			Options: [
				{
					Id: 31,
					Name: { es: "Estrechamiento (en dos manos).", ru: "Сужение (в две руки)." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 32, Name: { es: "Estrechamiento (en una mano).", ru: "Сужение (в одной руке)." }, IsAnswer: true },
				{ Id: 33, Name: { es: "Puente angosto.", ru: "Узкий мост." }, IsAnswer: false },
			],
		},
		{
			Id: 12,
			Name: { es: "Ingerir alimentos antes de conducir puede afectar negativamente a la conduccio\u0301n. Por tanto, antes de iniciar un viaje y para evitar la aparicio\u0301n de suen\u0303o debe:", ru: "Прием пищи перед вождением автомобиля может отрицательно повлиять на вождение. Поэтому перед началом поездки и во избежание появления сонливости следует:" },
			Options: [
				{
					Id: 34,
					Name: { es: "Abstenerse de ingerir alimentos para viajar en ayunas", ru: "Воздержитесь от еды и путешествуйте натощак." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 35,
					Name: { es: "Ingerir alimentos de alto contenido en grasas, que dan mayor vitalidad", ru: "Ешьте продукты с высоким содержанием жиров, которые придают большую жизненную силу." },
					IsAnswer: false,
				},
				{
					Id: 36,
					Name: { es: "Ingerir alimentos ligeros, de bajo poder calo\u0301rico, que son de fa\u0301cil digestio\u0301n.", ru: "Ешьте легкую, низкокалорийную пищу, которая легко переваривается." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 13,
			Name: { es: "El camio\u0301n de la fotografi\u0301a esta\u0301 detenido por un tiempo indeterminado en doble fila durante el reparto de la mercanci\u0301a, \u00bfes correcta su posicio\u0301n en la calzada?", ru: "Грузовик на фотографии стоит на неопределенный срок в двойном ряду во время раздачи товара. Правильно ли его положение на дороге?" },
			Image: "b-t2-13.jpg",
			Options: [
				{ Id: 37, Name: { es: "Si\u0301", ru: "Да\\u0301" }, IsAnswer: false, Selected: true },
				{ Id: 38, Name: { es: "No.", ru: "Нет." }, IsAnswer: true },
				{
					Id: 39,
					Name: { es: "Si\u0301, siempre que lo haga en el horario permitido para carga y descarga", ru: "Да\\u0301, если вы делаете это в пределах отведенных для погрузки и разгрузки часов." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 14,
			Name: { es: "El vehi\u0301culo que se observa en la fotografi\u0301a lleva una sen\u0303al de color naranja con reborde negro, compuesta por dos recta\u0301ngulos y nu\u0301meros en su interior \u00bfque\u0301 significa?", ru: "Транспортное средство, изображенное на фотографии, имеет оранжевый знак с черной рамкой, состоящий из двух прямоугольников и цифр внутри. Что это значит?" },
			Image: "b-t2-14.jpg",
			Options: [
				{
					Id: 40,
					Name: { es: "Que el vehi\u0301culo transporta mercanci\u0301a peligrosas determinadas por los nu\u0301meros.", ru: "То, что транспортное средство перевозит опасные грузы, определяется по номерам." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 41,
					Name: { es: "Que el vehi\u0301culo excede en masas y dimensiones.", ru: "Что автомобиль превосходит по массе и габаритам." },
					IsAnswer: false,
				},
				{
					Id: 42,
					Name: { es: "Que el vehi\u0301culo lleva una patente extranjera", ru: "Наличие у транспортного средства иностранного номера" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 15,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-15.jpg",
			Options: [
				{
					Id: 43,
					Name: { es: "Proyeccio\u0301n de piedras.", ru: "Проекция камней." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 44, Name: { es: "Zona de derrumbe.", ru: "Зона коллапса." }, IsAnswer: true },
				{ Id: 45, Name: { es: "Calzada resbaladiza", ru: "скользкая дорога" }, IsAnswer: false },
			],
		},
		{
			Id: 16,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-16.jpg",
			Options: [
				{ Id: 46, Name: { es: "Camino sinuoso", ru: "извилистая дорога" }, IsAnswer: false, Selected: true },
				{ Id: 47, Name: { es: "Calzada resbaladiza.", ru: "Скользкая дорога." }, IsAnswer: true },
				{ Id: 48, Name: { es: "Curva y contracurva", ru: "Кривая и противокривая" }, IsAnswer: false },
			],
		},
		{
			Id: 17,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-17.jpg",
			Options: [
				{ Id: 49, Name: { es: "Zona de derrumbe.", ru: "Зона коллапса." }, IsAnswer: false, Selected: true },
				{ Id: 50, Name: { es: "Calzada resbaladiza.", ru: "Скользкая дорога." }, IsAnswer: false },
				{ Id: 51, Name: { es: "Proyeccio\u0301n de piedras", ru: "Каменная проекция" }, IsAnswer: true },
			],
		},
		{
			Id: 18,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-18.jpg",
			Options: [
				{ Id: 52, Name: { es: "Cruce de peatones", ru: "Пешеходный переход" }, IsAnswer: true, Selected: true },
				{ Id: 53, Name: { es: "Peatones a la izquierda.", ru: "Пешеходы слева." }, IsAnswer: false },
				{ Id: 54, Name: { es: "Prohibicio\u0301n de circular.", ru: "Запрет на циркуляцию." }, IsAnswer: false },
			],
		},
		{
			Id: 19,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-19.jpg",
			Options: [
				{ Id: 55, Name: { es: "Curva cerrada.", ru: "Замкнутая кривая." }, IsAnswer: true, Selected: true },
				{ Id: 56, Name: { es: "Curva (comu\u0301n).", ru: "Кривая (общая)." }, IsAnswer: false },
				{ Id: 57, Name: { es: "Calzada resbaladiza.", ru: "Скользкая дорога." }, IsAnswer: false },
			],
		},
		{
			Id: 20,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-20.jpg",
			Options: [
				{ Id: 58, Name: { es: "Puesto de control.", ru: "КПП." }, IsAnswer: true, Selected: true },
				{ Id: 59, Name: { es: "Contramano", ru: "Контрамано" }, IsAnswer: false },
				{ Id: 60, Name: { es: "No avanzar", ru: "Не продвигайтесь вперед" }, IsAnswer: false },
			],
		},
		{
			Id: 21,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-21.jpg",
			Options: [
				{ Id: 61, Name: { es: "Tu\u0301nel", ru: "Туннель" }, IsAnswer: true, Selected: true },
				{ Id: 62, Name: { es: "Puente angosto", ru: "узкий мост" }, IsAnswer: false },
				{ Id: 63, Name: { es: "Altura mi\u0301nima", ru: "Минимальная высота" }, IsAnswer: false },
			],
		},
		{
			Id: 22,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-22.jpg",
			Options: [
				{
					Id: 64,
					Name: { es: "Vientos fuertes laterales.", ru: "Сильный боковой ветер." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 65, Name: { es: "Estrechamiento", ru: "Сужение" }, IsAnswer: false },
				{ Id: 66, Name: { es: "Atencio\u0301n", ru: "Внимание" }, IsAnswer: true },
			],
		},
		{
			Id: 23,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-23.jpg",
			Options: [
				{ Id: 67, Name: { es: "No estacionar", ru: "Парковка запрещена" }, IsAnswer: false, Selected: true },
				{ Id: 68, Name: { es: "Estacionamiento exclusivo", ru: "Эксклюзивная парковка" }, IsAnswer: true },
				{ Id: 69, Name: { es: "No estacionar ni detenerse", ru: "Не паркуйтесь и не останавливайтесь" }, IsAnswer: false },
			],
		},
		{
			Id: 24,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-24.jpg",
			Options: [
				{
					Id: 70,
					Name: { es: "Paso obligado (derecha).", ru: "Обязательный шаг (справа)." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 71, Name: { es: "Paso obligado (izquierda)", ru: "Вынужденный шаг (слева)" }, IsAnswer: false },
				{ Id: 72, Name: { es: "Encrucijada (cruce).", ru: "Перекресток (перекресток)." }, IsAnswer: false },
			],
		},
		{
			Id: 25,
			Name: { es: "A las placas de identificacio\u0301n de dominio (chapas patente) \u00bfesta\u0301 permitido ubicarlas en la luneta trasera del vehi\u0301culo u otro lugar que nosotros deseamos?", ru: "Разрешено ли размещать идентификационные таблички домена (патентные таблички) на заднем стекле автомобиля или в другом месте по нашему желанию?" },
			Options: [
				{
					Id: 73,
					Name: { es: "Si, siempre que sean bien visibles.", ru: "Да, если они хорошо видны." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 74,
					Name: { es: "Si\u0301, pero solo la placa trasera.", ru: "Да\\u0301, но только затыльник." },
					IsAnswer: false,
				},
				{
					Id: 75,
					Name: { es: "No, las placas deben ubicarse en los lugares indicados para ello, sin excepcio\u0301n.", ru: "Нет, таблички должны располагаться в указанных для этого местах без исключения." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 26,
			Name: { es: "Si la luz verde del sema\u0301foro nos da paso en un cruce de calles y por la transversal au\u0301n avanza algu\u0301n vehi\u0301culo \u00bfque\u0301 debemos hacer?", ru: "Если на перекрестке улиц зеленый свет светофора уступает нам дорогу, а транспортное средство продолжает двигаться по перекрестку, что нам делать?" },
			Options: [
				{
					Id: 76,
					Name: { es: "No iniciar el cruce, hasta que los dema\u0301s vehi\u0301culos hayan completado el suyo.", ru: "Не начинайте переезд, пока другие транспортные средства не завершат свой переход." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 77,
					Name: { es: "Avanzar, la prioridad es nuestra porque tenemos luz verde.", ru: "Двигайтесь вперед, приоритет наш, потому что нам зеленый свет." },
					IsAnswer: false,
				},
				{
					Id: 78,
					Name: { es: "Esperar hasta que se reinicie el verde.", ru: "Подождите, пока зеленый цвет не перезагрузится." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 27,
			Name: { es: "Con cara\u0301cter general, \u00bfesta\u0301 prohibido en zona urbana el uso de bocina en los vehi\u0301culos?", ru: "В целом, запрещено ли использование звуковых сигналов в транспортных средствах в городских условиях?" },
			Options: [
				{
					Id: 79,
					Name: { es: "No, esta\u0301 permitido.", ru: "Нет, это разрешено." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 80, Name: { es: "Si, esta\u0301 prohibido.", ru: "Да, это запрещено." }, IsAnswer: false },
				{
					Id: 81,
					Name: { es: "Esta\u0301 prohibido el uso indebido de la bocina.", ru: "Неправильное использование звукового сигнала запрещено." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 28,
			Name: { es: "\u00bfCua\u0301l es el nivel ma\u0301ximo de alcoholemia admitido para conducir un automo\u0301vil particular?", ru: "Какой максимальный уровень алкоголя в крови разрешен для управления личным автомобилем?" },
			Options: [
				{
					Id: 82,
					Name: { es: "0,8 gr. por litro de sangre.", ru: "0,8 гр. за литр крови." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 83, Name: { es: "0,5 gr. por litro de sangre.", ru: "0,5 гр. за литр крови." }, IsAnswer: true },
				{ Id: 84, Name: { es: "1,5 gr. por litro de sangre.", ru: "1,5 гр. за литр крови." }, IsAnswer: false },
			],
		},
		{
			Id: 29,
			Name: { es: "Cuando no hay senda peatonal marcada en el piso \u00bfpor do\u0301nde debemos cruzar las calles?", ru: "Когда на земле нет обозначенной пешеходной дорожки, где нам следует переходить улицу?" },
			Options: [
				{ Id: 85, Name: { es: "A mitad de cuadra.", ru: "На полпути вниз по кварталу." }, IsAnswer: false, Selected: true },
				{
					Id: 86,
					Name: { es: "En coincidencia con las paradas de transporte.", ru: "Приурочено к остановкам транспорта." },
					IsAnswer: false,
				},
				{
					Id: 87,
					Name: { es: "En la esquina, por la prolongacio\u0301n de la vereda sobre la calle", ru: "На углу, вдоль продолжения тротуара по ул." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 30,
			Name: { es: "Ud. esta\u0301 llegando a un cruce de calles sin sema\u0301foros ni polici\u0301a, una persona esta\u0301 cruzando por la senda peatonal, Ud debe:", ru: "Вы подъезжаете к перекрестку без светофора и полиции, человек переходит пешеходную дорожку, необходимо:" },
			Options: [
				{
					Id: 88,
					Name: { es: "Disminuir la marcha y tener cuidado", ru: "Сбавь скорость и будь осторожен" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 89,
					Name: { es: "Parar y cederle el paso al peato\u0301n.", ru: "Остановитесь и уступите дорогу пешеходу." },
					IsAnswer: true,
				},
				{
					Id: 90,
					Name: { es: "Seguir y atravesar el cruce, porque tiene prioridad.", ru: "Продолжайте движение и пересеките перекресток, потому что он имеет приоритет." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 31,
			Name: { es: "Al atravesar tu\u0301neles o puentes en una ruta \u00bfesta\u0301 permitido adelantarse a otro vehi\u0301culo?", ru: "Можно ли обгонять другое транспортное средство при проезде туннелей или мостов на оживленном маршруте?" },
			Options: [
				{ Id: 91, Name: { es: "Si.", ru: "Ага." }, IsAnswer: false, Selected: true },
				{ Id: 92, Name: { es: "No", ru: "Нет" }, IsAnswer: true },
				{ Id: 93, Name: { es: "Segu\u0301n los di\u0301as y horas", ru: "По дням и часам" }, IsAnswer: false },
			],
		},
		{
			Id: 32,
			Name: { es: "\u00bfEsta\u0301 permitido detener un vehi\u0301culo sobre una senda peatonal?", ru: "Разрешено ли останавливать транспортное средство на пешеходной дорожке?" },
			Options: [
				{ Id: 94, Name: { es: "No", ru: "Нет" }, IsAnswer: true, Selected: true },
				{ Id: 95, Name: { es: "Si", ru: "Ага" }, IsAnswer: false },
				{ Id: 96, Name: { es: "Segu\u0301n los casos", ru: "По делам" }, IsAnswer: false },
			],
		},
		{
			Id: 33,
			Name: { es: "\u00bfQue\u0301 distancia debe dejarse entre el cordo\u0301n de la acera y el vehi\u0301culo, al estacionar en forma paralela al mismo?", ru: "Какое расстояние следует оставлять между бордюром и автомобилем при парковке параллельно ему?" },
			Options: [
				{ Id: 97, Name: { es: "50 cm.", ru: "50см." }, IsAnswer: false, Selected: true },
				{ Id: 98, Name: { es: "10 cm.", ru: "10 см." }, IsAnswer: false },
				{ Id: 99, Name: { es: "20 cm.", ru: "20 см." }, IsAnswer: true },
			],
		},
		{
			Id: 34,
			Name: { es: "En un automo\u0301vil \u00bfcua\u0301l es la profundidad mi\u0301nima que debe tener el dibujo de las cubiertas?", ru: "Какова минимальная глубина рисунка шин в автомобиле?" },
			Options: [
				{ Id: 100, Name: { es: "0,5 mm", ru: "0,5 мм" }, IsAnswer: false, Selected: true },
				{ Id: 101, Name: { es: "1,0 mm", ru: "1,0 мм" }, IsAnswer: false },
				{ Id: 102, Name: { es: "1,6 mm", ru: "1,6 мм" }, IsAnswer: true },
			],
		},
		{
			Id: 35,
			Name: { es: "\u00bfQue\u0301 utilidad tienen los cinturones de seguridad?", ru: "Какая польза от ремней безопасности?" },
			Options: [
				{
					Id: 103,
					Name: { es: "Son u\u0301tiles so\u0301lo para altas velocidades.", ru: "Они полезны только для высоких скоростей." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 104,
					Name: { es: "Sirven para proteger a los menores.", ru: "Они служат для защиты несовершеннолетних." },
					IsAnswer: false,
				},
				{
					Id: 105,
					Name: { es: "Evitan y/o disminuyen los dan\u0303os fi\u0301sicos a las personas, en caso de accidentes.", ru: "Они предотвращают и/или уменьшают физический ущерб людям в случае несчастных случаев." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 36,
			Name: { es: "Como norma de cara\u0301cter general, \u00bfquie\u0301n tiene prioridad de paso en una encrucijada o bocacalle?", ru: "Как правило, кто имеет право проезда на перекрестке или в переулке?" },
			Options: [
				{
					Id: 106,
					Name: { es: "Los vehi\u0301culos de transporte de pasajero.", ru: "Пассажирские транспортные средства." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 107,
					Name: { es: "El vehi\u0301culo de menor taman\u0303o.", ru: "Самый маленький автомобиль." },
					IsAnswer: false,
				},
				{
					Id: 108,
					Name: { es: "El vehi\u0301culo que se presenta por el lado derecho.", ru: "Транспортное средство, которое появляется справа." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 37,
			Name: { es: "En los vehi\u0301culos que poseen cinturones de seguridad \u00bfes obligatorio usarlos?", ru: "Обязательно ли пользоваться ремнями безопасности в транспортных средствах, оснащенных ремнями безопасности?" },
			Options: [
				{
					Id: 109,
					Name: { es: "Si\u0301, todos sin excepcio\u0301n.", ru: "Да\\u0301, все без исключения." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 110,
					Name: { es: "So\u0301lo los que ocupen el asiento delantero, siendo opcional para los dema\u0301s.", ru: "Только те, кто занимает переднее сиденье, будучи необязательным для остальных." },
					IsAnswer: false,
				},
				{
					Id: 111,
					Name: { es: "Si\u0301, pero u\u0301nicamente cuando circulen en rutas o autopistas", ru: "Да\\u0301, но только при движении по маршрутам или автомагистралям" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 38,
			Name: { es: "Al estacionar su vehi\u0301culo observa que no deja espacio suficiente para el paso de otros vehi\u0301culos, por lo que estaciona ocupando parte de la acera \u00bfes correcto su comportamiento?", ru: "Когда вы паркуете свой автомобиль, вы замечаете, что он не оставляет достаточно места для проезда других транспортных средств, поэтому вы паркуетесь, занимая часть тротуара. Ваше поведение правильное?" },
			Options: [
				{ Id: 112, Name: { es: "No", ru: "Нет" }, IsAnswer: true, Selected: true },
				{
					Id: 113,
					Name: { es: "Si\u0301, siempre que no obstaculice el paso de los peatones por la acera.", ru: "Да\\u0301, лишь бы это не мешало проходу пешеходов по тротуару." },
					IsAnswer: false,
				},
				{
					Id: 114,
					Name: { es: "Si\u0301, pero u\u0301nicamente por la noche, que es cuando menos tra\u0301nsito de peatones hay.", ru: "Да, но только ночью, когда пешеходов меньше всего." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 39,
			Name: { es: "Ud. observa que una ambulancia se aproxima con las luces especiales encendidas \u00bfdebe facilitarle el paso?", ru: "Вы замечаете, что приближается машина скорой помощи с включенными специальными огнями. Стоит ли облегчать проход?" },
			Options: [
				{
					Id: 115,
					Name: { es: "No, porque so\u0301lo advierten de su presencia, pero no significa que este\u0301n realizando un servicio urgente.", ru: "Нет, потому что они лишь предупреждают о своем присутствии, но это не значит, что они выполняют срочную услугу." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 116,
					Name: { es: "Si\u0301, porque debo entender que circula en servicio de urgencia.", ru: "Да, потому что я должен понимать, что он циркулирует в экстренных службах." },
					IsAnswer: false,
				},
				{
					Id: 117,
					Name: { es: "Si\u0301, so\u0301lo cuando se advierta que esta\u0301 trasladando pacientes.", ru: "Да, только тогда, когда заметят, что вы переводите больных." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 40,
			Name: { es: "Para advertir a otros conductores que va a realizar una maniobra con su vehi\u0301culo, preferentemente lo hara\u0301 con:", ru: "Чтобы предупредить других водителей о том, что вы собираетесь совершить маневр на своем автомобиле, желательно сделать это с помощью:" },
			Options: [
				{ Id: 118, Name: { es: "El brazo.", ru: "Рука." }, IsAnswer: false, Selected: true },
				{
					Id: 119,
					Name: { es: "La sen\u0303alizacio\u0301n luminosa del vehi\u0301culo.", ru: "Световая сигнализация автомобиля." },
					IsAnswer: true,
				},
				{
					Id: 120,
					Name: { es: "La sen\u0303alizacio\u0301n acu\u0301stica del vehi\u0301culo.", ru: "Звуковая сигнализация автомобиля." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 41,
			Name: { es: "Circula detra\u0301s de otros vehi\u0301culos por una vi\u0301a urbana. Si al llegar a una interseccio\u0301n preve\u0301 que va a quedar detenido en la misma obstruyendo la circulacio\u0301n transversal, \u00bfque\u0301 debe hacer?", ru: "Двигайтесь позади других транспортных средств по городской дороге. Если, подъехав к перекрестку, вы ожидаете, что вас остановят на перекрестке, что затруднит перекрестное движение, что вам следует делать?" },
			Options: [
				{
					Id: 121,
					Name: { es: "Pasar si tengo preferencia de paso.", ru: "Пройдите, если у меня есть право проезда." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 122,
					Name: { es: "Intentar atravesar la interseccio\u0301n en el caso de que la luz este\u0301 en verde.", ru: "Попробуйте пересечь перекресток, если горит зеленый свет." },
					IsAnswer: false,
				},
				{
					Id: 123,
					Name: { es: "No penetrar en la interseccio\u0301n hasta estar seguro de que voy a poder franquearla sin ser un obsta\u0301culo.", ru: "Не выезжайте на перекрёсток, пока не буду уверен, что смогу пересечь его, не являясь препятствием." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 42,
			Name: { es: "Los vehi\u0301culos de emergencia \u00bfCua\u0301ndo tienen prioridad de paso?", ru: "В каких случаях автомобили скорой помощи имеют приоритет проезда?" },
			Options: [
				{ Id: 124, Name: { es: "Siempre", ru: "Всегда" }, IsAnswer: false, Selected: true },
				{
					Id: 125,
					Name: { es: "Cuando esta\u0301n en una situacio\u0301n de emergencia", ru: "Когда вы находитесь в чрезвычайной ситуации" },
					IsAnswer: true,
				},
				{
					Id: 126,
					Name: { es: "Cuando esta\u0301n en situacio\u0301n de emergencia y circulan por una avenida", ru: "Когда они находятся в чрезвычайной ситуации и едут по проспекту" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 43,
			Name: { es: "\u00bfEn condiciones normales, a que\u0301 distancia mi\u0301nima en tiempo debe circular en relacio\u0301n al vehi\u0301culo que lo antecede?", ru: "Какое минимальное расстояние во времени он должен пройти по отношению к идущему впереди транспортному средству в нормальных условиях?" },
			Options: [
				{
					Id: 127,
					Name: 'A una separacio\u0301n en tiempo de cinco segundos (5").',
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 128,
					Name: 'A una separacio\u0301n en tiempo de dos segundos (2").',
					IsAnswer: true,
				},
				{
					Id: 129,
					Name: 'A una separacio\u0301n en tiempo de tres segundos (3").',
					IsAnswer: false,
				},
			],
		},
		{
			Id: 44,
			Name: { es: "\u00bfQue\u0301 significa el te\u0301rmino hidroplaneo (acuaplaning)?", ru: "Что означает термин аквапланирование?" },
			Options: [
				{
					Id: 130,
					Name: { es: "Que las cubiertas comienzan a desplazarse u\u0301nicamente sobre una peli\u0301cula de aceite.", ru: "Что крышки начинают двигаться только по масляной пленке." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 131,
					Name: { es: "Que las cubiertas comienzan a desplazarse u\u0301nicamente sobre una peli\u0301cula de agua.", ru: "Что крышки начинают двигаться только по пленке воды." },
					IsAnswer: true,
				},
				{
					Id: 132,
					Name: { es: "Es el plazo de vida u\u0301til del vehi\u0301culo.", ru: "Это срок полезного использования автомобиля." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 45,
			Name: { es: "Una li\u0301nea de trazo discontinuo demarcada sobre la calzada en forma paralela a su eje (a lo largo) \u00bfque\u0301 nos indica?", ru: "О чем нам говорит пунктирная линия, разграниченная на дороге параллельно ее оси (вдоль)?" },
			Options: [
				{
					Id: 133,
					Name: { es: "Indica que la misma no puede ser traspasada, debiendo conservar su lugar el vehi\u0301culo que circula contiguo a ella.", ru: "Он указывает на то, что его нельзя пересекать, а транспортное средство, курсирующее рядом с ним, должно сохранять свое место." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 134,
					Name: { es: "Indica que puede ser traspasada para adelantar a otro vehi\u0301culo.", ru: "Указывает на возможность обгона другого транспортного средства." },
					IsAnswer: true,
				},
				{
					Id: 135,
					Name: { es: "Que el asfalto se encuentra en mal estado de conservacio\u0301n.", ru: "Что асфальт в плохом состоянии." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 46,
			Name: { es: "\u00bfQue\u0301 significa la doble li\u0301nea continua amarilla?", ru: "Что означает двойная желтая сплошная линия?" },
			Options: [
				{
					Id: 136,
					Name: { es: "Es una sen\u0303alizacio\u0301n que se utiliza u\u0301nicamente para dividir los sentidos de circulacio\u0301n.", ru: "Это знак, который используется исключительно для разделения направлений движения." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 137,
					Name: { es: "Indica, para ambos sentidos de circulacio\u0301n, que no debe ser traspasada ni se puede circular sobre ella.", ru: "Для обоих направлений обращения оно указывает на то, что его нельзя пересекать и над ним нельзя циркулировать." },
					IsAnswer: true,
				},
				{
					Id: 138,
					Name: { es: "Significa que solo pueden circular vehi\u0301culos particulares.", ru: "Это означает, что передвигаться могут только частные автомобили." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 47,
			Name: { es: "\u00bfQue\u0301 es una arteria de doble mano?", ru: "Что такое двуручная артерия?" },
			Options: [
				{
					Id: 139,
					Name: { es: "Una vi\u0301a ancha que se cruza con otra vi\u0301a.", ru: "Широкая дорога, пересекающаяся с другой дорогой." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 140,
					Name: { es: "Una vi\u0301a donde se circula en ambos sentidos de tra\u0301nsito.", ru: "Дорога, по которой движение движется в обоих направлениях." },
					IsAnswer: true,
				},
				{
					Id: 141,
					Name: { es: "Una vi\u0301a reservada al uso de transporte pu\u0301blico.", ru: "Дорога, предназначенная для общественного транспорта." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 48,
			Name: { es: "Adelantarse en una curva esta\u0301 permitido:", ru: "Обгон на повороте разрешен:" },
			Options: [
				{
					Id: 142,
					Name: { es: "Solo si la curva no es muy cerrada.", ru: "Только если кривая не очень резкая." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 143,
					Name: { es: "Solo si no viene un vehi\u0301culo en sentido contrario.", ru: "Только если транспортное средство не движется со встречной стороны." },
					IsAnswer: false,
				},
				{ Id: 144, Name: { es: "No, esta\u0301 prohibido.", ru: "Нет, это запрещено." }, IsAnswer: true },
			],
		},
		{
			Id: 49,
			Name: { es: "Determine que indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-49.jpg",
			Options: [
				{
					Id: 145,
					Name: { es: "Prohibido adelantarse.", ru: "Обгон запрещен." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 146, Name: { es: "No ruidos molestos (bocina).", ru: "Никаких раздражающих шумов (гудок)." }, IsAnswer: true },
				{ Id: 147, Name: { es: "Prohibicio\u0301n de luz alta.", ru: "Запрет дальнего света." }, IsAnswer: false },
			],
		},
		{
			Id: 50,
			Name: { es: "Determine que indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-50.jpg",
			Options: [
				{
					Id: 148,
					Name: { es: "Camino de cornisa.", ru: "Карнизная дорожка." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 149, Name: { es: "Pendiente de ingreso.", ru: "Ожидается доход." }, IsAnswer: false },
				{ Id: 150, Name: { es: "Pendiente descendente.", ru: "Наклон вниз." }, IsAnswer: true },
			],
		},
		{
			Id: 51,
			Name: { es: "Determine que indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t2-51.jpg",
			Options: [
				{
					Id: 151,
					Name: { es: "Prohibido adelantarse.", ru: "Обгон запрещен." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 152, Name: { es: "Prohibicio\u0301n de circular.", ru: "Запрет на циркуляцию." }, IsAnswer: false },
				{
					Id: 153,
					Name: { es: "Circulacio\u0301n exclusiva de bicicletas.", ru: "Эксклюзивный тираж велосипедов." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 1,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-1.jpg",
			Options: [
				{
					Id: 1,
					Name: { es: "Girar a la izquierda.", ru: "Поверните налево." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 2, Name: { es: "Proximidad de obsta\u0301culo.", ru: "Близость препятствия." }, IsAnswer: false },
				{ Id: 3, Name: { es: "Rotonda.", ru: "Карусель." }, IsAnswer: true },
			],
		},
		{
			Id: 2,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-2.jpg",
			Options: [
				{
					Id: 4,
					Name: { es: "Velocidad ma\u0301xima.", ru: "Максимальная скорость." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 5, Name: { es: "Velocidad mi\u0301nima", ru: "Минимальная скорость" }, IsAnswer: true },
				{ Id: 6, Name: { es: "Velocidad controlada por radar", ru: "Скорость, контролируемая радаром" }, IsAnswer: false },
			],
		},
		{
			Id: 3,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-3.jpg",
			Options: [
				{ Id: 7, Name: { es: "Animales sueltos", ru: "Свободные животные" }, IsAnswer: true, Selected: true },
				{ Id: 8, Name: { es: "Zona Rural", ru: "Сельская местность" }, IsAnswer: false },
				{ Id: 9, Name: { es: "Zoolo\u0301gico", ru: "Зоопарк" }, IsAnswer: false },
			],
		},
		{
			Id: 4,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-4.jpg",
			Options: [
				{
					Id: 10,
					Name: { es: "Limitacio\u0301n largo de vehi\u0301culo", ru: "Ограничение длины автомобиля" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 11,
					Name: { es: "Circulacio\u0301n exclusiva (transporte pu\u0301blico).", ru: "Эксклюзивное обращение (общественный транспорт)." },
					IsAnswer: true,
				},
				{ Id: 12, Name: { es: "Tra\u0301nsito pesado a la derecha", ru: "Плотное движение справа" }, IsAnswer: false },
			],
		},
		{
			Id: 5,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-5.jpg",
			Options: [
				{
					Id: 13,
					Name: { es: "Prohibicio\u0301n de circular (bicicletas)", ru: "Запрет на передвижение (велосипеды)" },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 14, Name: { es: "Ciclistas", ru: "Велосипедисты" }, IsAnswer: true },
				{
					Id: 15,
					Name: { es: "Prohibicio\u0301n de circular (motos).", ru: "Запрет на вождение (мотоциклы)." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 6,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-6.jpg",
			Options: [
				{
					Id: 16,
					Name: { es: "Inicio de doble mano.", ru: "Двойной ручной старт." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 17, Name: { es: "Estrechamiento (en una sola mano).", ru: "Сужение (только в одной руке)." }, IsAnswer: false },
				{ Id: 18, Name: { es: "Encrucijada (bifurcacio\u0301n).", ru: "Перекресток (развилка)." }, IsAnswer: true },
			],
		},
		{
			Id: 7,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-7.jpg",
			Options: [
				{ Id: 19, Name: { es: "Cruce ferroviario.", ru: "Железнодорожный переезд." }, IsAnswer: true, Selected: true },
				{ Id: 20, Name: { es: "Estacio\u0301n ferroviaria.", ru: "Железнодорожная станция." }, IsAnswer: false },
				{
					Id: 21,
					Name: { es: "Circulacio\u0301n exclusiva (ferrocarril).", ru: "Эксклюзивное обращение (железнодорожное)." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 8,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-8.jpg",
			Options: [
				{
					Id: 22,
					Name: { es: "Inicio de doble mano.", ru: "Двойной ручной старт." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 23, Name: { es: "Estrechamiento (en una sola mano).", ru: "Сужение (только в одной руке)." }, IsAnswer: false },
				{ Id: 24, Name: { es: "Encrucijada (bifurcacio\u0301n)", ru: "Перекресток (развилка)" }, IsAnswer: true },
			],
		},
		{
			Id: 9,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-9.jpg",
			Options: [
				{
					Id: 25,
					Name: { es: "Li\u0301mite de velocidad mi\u0301nima", ru: "Минимальный предел скорости" },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 26, Name: { es: "Velocidad controlada por radar.", ru: "Скорость контролируется радаром." }, IsAnswer: false },
				{
					Id: 27,
					Name: { es: "Li\u0301mite ma\u0301ximo de velocidad.", ru: "Ограничение максимальной скорости." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 10,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-10.jpg",
			Options: [
				{ Id: 28, Name: { es: "Nin\u0303os", ru: "Дети" }, IsAnswer: false, Selected: true },
				{ Id: 29, Name: { es: "Escolares", ru: "Школьники" }, IsAnswer: true },
				{ Id: 30, Name: { es: "Cruce de peatones", ru: "Пешеходный переход" }, IsAnswer: false },
			],
		},
		{
			Id: 11,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-11.jpg",
			Options: [
				{ Id: 31, Name: { es: "Curva cerrada.", ru: "Замкнутая кривая." }, IsAnswer: false, Selected: true },
				{ Id: 32, Name: { es: "Giro obligatorio (izquierda).", ru: "Обязательный поворот (налево)." }, IsAnswer: true },
				{ Id: 33, Name: { es: "Curva", ru: "Изгиб" }, IsAnswer: false },
			],
		},
		{
			Id: 12,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-12.jpg",
			Options: [
				{
					Id: 34,
					Name: { es: "Zona montan\u0303osa", ru: "горная местность" },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 35, Name: { es: "Perfil irregular", ru: "Неправильный профиль" }, IsAnswer: true },
				{ Id: 36, Name: { es: "Cruce ferroviario", ru: "железнодорожный переезд" }, IsAnswer: false },
			],
		},
		{
			Id: 13,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-13.jpg",
			Options: [
				{ Id: 37, Name: { es: "Puente mo\u0301vil.", ru: "Мобильный мост." }, IsAnswer: true, Selected: true },
				{ Id: 38, Name: { es: "Puente angosto.", ru: "Узкий мост." }, IsAnswer: false },
				{ Id: 39, Name: { es: "Pendiente (descendente)", ru: "Наклон (нисходящий)" }, IsAnswer: false },
			],
		},
		{
			Id: 14,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-14.jpg",
			Options: [
				{ Id: 40, Name: { es: "Curva", ru: "Изгиб" }, IsAnswer: true, Selected: true },
				{ Id: 41, Name: { es: "Giro obligatorio", ru: "Обязательный поворот" }, IsAnswer: false },
				{ Id: 42, Name: { es: "Camino sinuoso", ru: "извилистая дорога" }, IsAnswer: false },
			],
		},
		{
			Id: 15,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-15.jpg",
			Options: [
				{
					Id: 43,
					Name: { es: "Carril de emergencia.", ru: "Аварийный переулок." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 44, Name: { es: "No estacionar.", ru: "Парковка запрещена." }, IsAnswer: true },
				{ Id: 45, Name: { es: "Carril exclusivo", ru: "Эксклюзивный переулок" }, IsAnswer: false },
			],
		},
		{
			Id: 16,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-16.jpg",
			Options: [
				{
					Id: 46,
					Name: { es: "No girar en U (no retomar)", ru: "Нет разворота (нет возобновления)" },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 47, Name: { es: "No avanzar.", ru: "Не продвигайтесь вперед." }, IsAnswer: true },
				{ Id: 48, Name: { es: "Puesto de control.", ru: "КПП." }, IsAnswer: false },
			],
		},
		{
			Id: 17,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-17.jpg",
			Options: [
				{
					Id: 49,
					Name: { es: "Curva (comu\u0301n)", ru: "Кривая (общая)" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 50,
					Name: { es: "Sentido de circulacio\u0301n (izquierda)", ru: "Направление обращения (слева)" },
					IsAnswer: true,
				},
				{ Id: 51, Name: { es: "Encrucijada (cruce)", ru: "Перекресток (перекресток)" }, IsAnswer: false },
			],
		},
		{
			Id: 18,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-18.jpg",
			Options: [
				{ Id: 52, Name: { es: "No avanzar.", ru: "Не продвигайтесь вперед." }, IsAnswer: false, Selected: true },
				{ Id: 53, Name: { es: "Comienzo de doble mano.", ru: "Двойной ручной старт." }, IsAnswer: false },
				{
					Id: 54,
					Name: { es: "Sentido de circulacio\u0301n (comienzo de sentido u\u0301nico).", ru: "Направление обращения (начало одностороннее)." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 19,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-19.jpg",
			Options: [
				{
					Id: 55,
					Name: { es: "Prohibicio\u0301n de adelantarse.", ru: "Запрет на обгон." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 56,
					Name: { es: "Circulacio\u0301n exclusiva (motos).", ru: "Эксклюзивное обращение (мотоциклы)." },
					IsAnswer: false,
				},
				{
					Id: 57,
					Name: { es: "Prohibicio\u0301n de circular (autos).", ru: "Запрет на вождение (автомобилей)." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 20,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-20.jpg",
			Options: [
				{ Id: 58, Name: { es: "Permitido retomar.", ru: "Разрешено возобновить." }, IsAnswer: false, Selected: true },
				{ Id: 59, Name: { es: "Camino sinuoso.", ru: "Извилистая дорога." }, IsAnswer: false },
				{ Id: 60, Name: { es: "No girar en U (no retomar).", ru: "Не делайте разворот (не возобновляйте движение)." }, IsAnswer: true },
			],
		},
		{
			Id: 21,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-21.jpg",
			Options: [
				{ Id: 61, Name: { es: "No girar en U.", ru: "Не делайте разворот." }, IsAnswer: false, Selected: true },
				{ Id: 62, Name: { es: "Prohibido girar a la izquierda.", ru: "Поворот налево запрещен." }, IsAnswer: true },
				{ Id: 63, Name: { es: "Giro a la izquierda", ru: "Левый поворот" }, IsAnswer: false },
			],
		},
		{
			Id: 22,
			Name: { es: "Determine que\u0301 indica la sen\u0303al que a continuacio\u0301n se presenta:", ru: "Определите, что означает сигнал ниже:" },
			Image: "b-t3-22.jpg",
			Options: [
				{ Id: 64, Name: { es: "Curva", ru: "Изгиб" }, IsAnswer: false, Selected: true },
				{ Id: 65, Name: { es: "Giro obligatorio (izquierda).", ru: "Обязательный поворот (налево)." }, IsAnswer: false },
				{ Id: 66, Name: { es: "Giro obligatorio (derecha).", ru: "Обязательный поворот (направо)." }, IsAnswer: true },
			],
		},
		{
			Id: 23,
			Name: { es: "A la vista de las sen\u0303ales de la fotografi\u0301a, Ud. debe:", ru: "Учитывая знаки на фотографии, необходимо:" },
			Image: "b-t3-23.jpg",
			Options: [
				{
					Id: 67,
					Name: { es: "Pasar por el lado que indica la flecha, porque hacia el lado izquierdo la entrada esta\u0301 prohibida", ru: "Идите в сторону, указанную стрелкой, потому что слева вход запрещен." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 68,
					Name: { es: "Pasar por el lado que indica la flecha, porque hacia el lado izquierdo la circulacio\u0301n esta\u0301 prohibida en ambos sentidos de la marcha.", ru: "Проезжайте со стороны, указанной стрелкой, поскольку движение влево в обе стороны запрещено." },
					IsAnswer: false,
				},
				{
					Id: 69,
					Name: { es: "Pasar por el lado que indica la flecha, aunque podri\u0301a pasar por el lado izquierdo si observo que no se aproxima ningu\u0301n vehi\u0301culo en sentido contrario.", ru: "Проезжайте со стороны, указанной стрелкой, хотя я мог бы проехать с левой стороны, если замечу, что с противоположной стороны не приближается ни одна машина." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 24,
			Name: { es: "A la vista de la sen\u0303al circular que se observa en la fotografi\u0301a, \u00bfque\u0301 vehi\u0301culo tendra\u0301 preferencia de paso si, en este tramo de vi\u0301a, por su estrechez, es imposible el cruce de ambos vehi\u0301culos?", ru: "Учитывая круглый знак, изображенный на фотографии, какое транспортное средство будет иметь преимущество, если на этом участке дороги из-за его узости невозможно пересечь дорогу обоим транспортным средствам?" },
			Image: "b-t3-24.jpg",
			Options: [
				{
					Id: 70,
					Name: { es: "El automo\u0301vil.", ru: "Автомобиль." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 71,
					Name: { es: "El vehi\u0301culo que tenga ma\u0301s facilidad de maniobrar.", ru: "Транспортное средство, которым легче всего маневрировать." },
					IsAnswer: false,
				},
				{ Id: 72, Name: { es: "El camio\u0301n.", ru: "Грузовик." }, IsAnswer: true },
			],
		},
		{
			Id: 25,
			Name: { es: "Ud. conduce su vehi\u0301culo por esta calzada. A la vista de la sen\u0303alizacio\u0301n que se observa en la fotografi\u0301a \u00bfle esta\u0301 permitido adelantar al automo\u0301vil rojo?", ru: "Вы ведете свой автомобиль по этой дороге. Разрешено ли обгонять красную машину, учитывая знаки на фотографии?" },
			Image: "b-t3-25.jpg",
			Options: [
				{ Id: 73, Name: { es: "Si", ru: "Ага" }, IsAnswer: false, Selected: true },
				{
					Id: 74,
					Name: { es: "U\u0301nicamente cuando no venga ningu\u0301n vehi\u0301culo en sentido contrario.", ru: "Только тогда, когда с противоположной стороны не движется ни один автомобиль." },
					IsAnswer: false,
				},
				{ Id: 75, Name: { es: "No.", ru: "Нет." }, IsAnswer: true },
			],
		},
		{
			Id: 26,
			Name: { es: "En la ciudad, \u00bfesta\u0301 permitido usar la bocina de su vehi\u0301culo para advertir al conductor del vehi\u0301culo que circula delante que va a ser adelantado?", ru: "Разрешается ли в городе использовать звуковой сигнал автомобиля, чтобы предупредить водителя идущего впереди автомобиля о том, что вас собираются обгонять?" },
			Options: [
				{
					Id: 76,
					Name: { es: "Si\u0301, siempre que sea a intervalos cortos y el sonido emitido no sea estridente.", ru: "Да\\u0301, лишь бы это было через короткие промежутки времени и издаваемый звук не был резким." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 77,
					Name: { es: "Si\u0301, salvo prohibicio\u0301n expresa mediante la correspondiente sen\u0303al.", ru: "Да\\u0301, если это прямо не запрещено соответствующим знаком." },
					IsAnswer: false,
				},
				{
					Id: 78,
					Name: { es: "No, porque no es uno de los usos admitidos.", ru: "Нет, потому что это не одно из поддерживаемых применений." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 27,
			Name: { es: "Ud. circula conduciendo su vehi\u0301culo por una vi\u0301a urbana. \u00bfDebe llevar abrochado el cinturo\u0301n de seguridad?", ru: "Вы едете на своем автомобиле по городской дороге. Стоит ли пристегиваться ремнем безопасности?" },
			Options: [
				{
					Id: 79,
					Name: { es: "Si\u0301, en todos los casos.", ru: "Да\\u0301, во всех случаях." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 80,
					Name: { es: "No, porque so\u0301lo se exige utilizar el cinturo\u0301n en vi\u0301as interurbanas.", ru: "Нет, потому что пристегиваться ремнем безопасности необходимо только на междугородных дорогах." },
					IsAnswer: false,
				},
				{ Id: 81, Name: { es: "No, si voy a poca velocidad.", ru: "Нет, если я еду на низкой скорости." }, IsAnswer: false },
			],
		},
		{
			Id: 28,
			Name: { es: "En el vehi\u0301culo que Ud. conduce va a viajar como pasajero su hijo de ocho an\u0303os \u00bfesta\u0301 permitido que lo haga en el asiento delantero del mismo?", ru: "Разрешат ли вашему восьмилетнему сыну путешествовать в автомобиле, которым вы управляете, в качестве пассажира на переднем сиденье?" },
			Options: [
				{
					Id: 82,
					Name: { es: "No, en ningu\u0301n caso.", ru: "Нет, ни в коем случае." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 83,
					Name: { es: "No, salvo que utilice asientos de seguridad o dispositivos debidamente homologados para este fin.", ru: "Нет, если вы не используете сиденья безопасности или устройства, должным образом одобренные для этой цели." },
					IsAnswer: false,
				},
				{ Id: 84, Name: { es: "Si\u0301, en todos los casos.", ru: "Да\\u0301, во всех случаях." }, IsAnswer: false },
			],
		},
		{
			Id: 29,
			Name: { es: "\u00bfDo\u0301nde deben llevarse las balizas porta\u0301tiles?", ru: "Где следует брать переносные маяки?" },
			Options: [
				{ Id: 85, Name: { es: "En la guantera.", ru: "В бардачке." }, IsAnswer: false, Selected: true },
				{
					Id: 86,
					Name: { es: "En el interior del habita\u0301culo, debidamente sujetas.", ru: "Внутри кабины надежно закреплено." },
					IsAnswer: false,
				},
				{ Id: 87, Name: { es: "En un lugar accesible.", ru: "В доступном месте." }, IsAnswer: true },
			],
		},
		{
			Id: 30,
			Name: { es: "\u00bfCree Ud. que puede ser encandilado por las luces de otro vehi\u0301culo que circula detra\u0301s del suyo?", ru: "Думаете ли вы, что вас могут ослепить фары другого автомобиля, едущего позади вашего?" },
			Options: [
				{
					Id: 88,
					Name: { es: "No, el deslumbramiento u\u0301nicamente lo produce un vehi\u0301culo en sentido contrario.", ru: "Нет, блики производятся только транспортными средствами, движущимися в противоположном направлении." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 89,
					Name: { es: "Si\u0301, siempre que lleve encendida la luz de largo alcance o alta", ru: "Да\\u0301, пока включен дальний свет или дальний свет" },
					IsAnswer: false,
				},
				{
					Id: 90,
					Name: { es: "Si\u0301, cuando el vehi\u0301culo lleva encendidas las luces altas o, incluso, las luces bajas y por las caracteri\u0301sticas de la vi\u0301a o porque las luces esta\u0301n desalineadas y circula pro\u0301ximo a mi vehi\u0301culo existe la posibilidad de encandilamiento.", ru: "Да\\u0301, когда в автомобиле включен дальний свет или даже ближний свет, а также из-за особенностей обзора или из-за того, что фары не выровнены и при движении близко к моему автомобилю существует вероятность ослепления." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 31,
			Name: { es: "En los casos de doble li\u0301nea, compuesta una por un trazo continuo y otra por un trazo discontinuo \u00bfcua\u0301l es la conducta a seguir?", ru: "Какова процедура в случае двойных линий, одна из которых представляет собой непрерывную линию, а другая — прерывистую?" },
			Options: [
				{
					Id: 91,
					Name: { es: "Podemos cruzarlas o no, siempre que lo hagamos con precaucio\u0301n.", ru: "Мы можем пересечь их или нет, если будем делать это осторожно." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 92,
					Name: { es: "No esta\u0301 permitido trasponerla.", ru: "Транспонировать его запрещено." },
					IsAnswer: false,
				},
				{
					Id: 93,
					Name: { es: "Debemos respetar lo que rige con respecto a la li\u0301nea que esta\u0301 de nuestro lado (si es continua no cruzarla; si es discontinua esta\u0301 permitido cruzarla).", ru: "Мы должны уважать то, что управляет по отношению к линии, которая находится на нашей стороне (если она непрерывна, не пересекайте ее; если она прерывиста, разрешено ее пересекать)." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 32,
			Name: { es: "Cuando un sema\u0301foro cambia de luz roja a verde, nos habilita a reiniciar la marcha, no obstante ello, \u00bfque\u0301 precauciones o limitaciones debemos adoptar?", ru: "Когда цвет светофора меняется с красного на зеленый, это позволяет нам возобновить поездку, однако какие меры предосторожности или ограничения нам следует принять?" },
			Options: [
				{
					Id: 94,
					Name: { es: "No iniciar el cruce si no hay espacio para acomodar el vehi\u0301culo del otro lado sin obstruir la circulacio\u0301n transversal.", ru: "Не начинайте переход, если на другой стороне нет места для размещения транспортного средства, не создавая препятствий для перекрестного движения." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 95,
					Name: { es: "Permitir, antes de avanzar, que complete el cruce otro vehi\u0301culo o peato\u0301n que lo esta\u0301 haciendo.", ru: "Прежде чем двигаться вперед, позвольте другому транспортному средству или пешеходу завершить переход." },
					IsAnswer: false,
				},
				{ Id: 96, Name: { es: "Por lo menos, lo indicado en a y b.", ru: "По крайней мере, то, что указано в а и б." }, IsAnswer: true },
			],
		},
		{
			Id: 33,
			Name: { es: "Si a los costados de la ruta observa una sen\u0303al triangular como la que a continuacio\u0301n se presenta, \u00bfque\u0301 debe interpretarse?", ru: "Если вы видите на обочине дороги треугольный знак, подобный изображенному ниже, что следует интерпретировать?" },
			Image: "b-t3-33.jpg",
			Options: [
				{
					Id: 97,
					Name: { es: "Peligro por la proximidad de una zona de la vi\u0301a en la que la calzada se estrecha por el lado de la derecha.", ru: "Опасность из-за близости участка дороги, на котором дорога сужается с правой стороны." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 98,
					Name: { es: "Peligro por la proximidad de una curva peligrosa hacia la derecha.", ru: "Опасность из-за близости опасного поворота справа." },
					IsAnswer: true,
				},
				{
					Id: 99,
					Name: { es: "Peligro por la existencia de un tramo de vi\u0301a con fuerte pendiente ascendente.", ru: "Опасность из-за наличия участка дороги с крутым подъемом." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 34,
			Name: { es: "Segu\u0301n la Ley N\u00b0 2148, en una autopista esta\u0301 prohibido:", ru: "Согласно Закону № 2148, на автомобильной дороге запрещено:" },
			Options: [
				{
					Id: 100,
					Name: { es: "sobrepasar a otros vehi\u0301culos.", ru: "обгонять другие транспортные средства." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 101,
					Name: { es: "detenerse por causas de fuerza mayor.", ru: "остановиться в связи с форс-мажорными обстоятельствами." },
					IsAnswer: false,
				},
				{ Id: 102, Name: { es: "circular marcha atra\u0301s.", ru: "циркулировать в обратном направлении." }, IsAnswer: true },
			],
		},
		{
			Id: 35,
			Name: { es: "Segu\u0301n el Manual del Conductor, cuando la luz naranja del sema\u0301foro peatonal se torna intermitente \u00bfQue\u0301 conducta debe tomar el peato\u0301n que espera para cruzar?", ru: "Согласно Руководству для водителя, когда оранжевый свет на пешеходном светофоре начинает мигать, что должен делать пешеход, ожидающий перехода?" },
			Options: [
				{
					Id: 103,
					Name: { es: "No comenzar a cruzar la calzada.", ru: "Не начинайте переходить дорогу." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 104,
					Name: { es: "Si esta\u0301 cruzando, finalizar el cruce con mucha precaucio\u0301n.", ru: "Если вы переходите дорогу, совершайте переход с большой осторожностью." },
					IsAnswer: false,
				},
				{
					Id: 105,
					Name: { es: "Ambas respuestas (a y b) son correctas.", ru: "Оба ответа (а и б) верны." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 36,
			Name: { es: "Segu\u0301n el Manual del Conductor, en un incidente de tra\u0301nsito \u00bfque\u0301 significa que el conductor es considerado responsable por impericia?", ru: "Что, согласно Руководству водителя, при дорожно-транспортном происшествии означает, что водитель несет ответственность за халатность?" },
			Options: [
				{
					Id: 106,
					Name: { es: "Que no ha respondido adecuadamente a una circunstancia del transito por falta de conocimiento o practica en la conduccion.", ru: "Кто не отреагировал должным образом на дорожную ситуацию из-за отсутствия знаний или опыта вождения." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 107,
					Name: { es: "Que ha realizado un acto con su vehi\u0301culo que las reglas de prudencia indican no hacer, o sea, que ha actuado peligrosamente.", ru: "Что он совершил на своем транспортном средстве действие, которое правила благоразумия предписывают не совершать, то есть что он действовал опасно." },
					IsAnswer: false,
				},
				{
					Id: 108,
					Name: { es: "Que ha tenido una conducta negligente al circular con un vehi\u0301culo en mal estado.", ru: "Что он проявил халатность при управлении транспортным средством в плохом состоянии." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 37,
			Name: { es: "Segu\u0301n la Ley No 24.449, \u00bfque\u0301 indica un cordo\u0301n pintado de color rojo?", ru: "Согласно Закону № 24449, что обозначает шнур, окрашенный в красный цвет?" },
			Options: [
				{
					Id: 109,
					Name: { es: "Que esta\u0301 prohibido estacionar, pudiendo efectuarse la detencio\u0301n para ascenso y descenso de pasajeros", ru: "Парковка запрещена, а за посадку и высадку пассажиров могут быть задержаны." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 110,
					Name: { es: "Que ese un espacio reservado al estacionamiento exclusivo de vehi\u0301culos destinados a servicio de emergencia", ru: "Это место предназначено исключительно для парковки автомобилей, предназначенных для экстренных служб." },
					IsAnswer: false,
				},
				{
					Id: 111,
					Name: { es: "Que esta\u0301 prohibido estacionar o detenerse al costado de la acera.", ru: "Запрещено парковаться или останавливаться на обочине тротуара." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 38,
			Name: { es: "Segu\u0301n la Ley No 24.449, \u00bfque\u0301 indica un cordo\u0301n pintado de color amarillo?", ru: "Согласно Закону № 24449, что означает шнур, окрашенный в желтый цвет?" },
			Options: [
				{
					Id: 112,
					Name: { es: "Indica que so\u0301lo esta\u0301 prohibido estacionar, pudiendo efectuarse detenciones para ascenso y descenso de carga y pasajeros.", ru: "В нем указано, что запрещена только стоянка, а аресты могут производиться при погрузке и выгрузке грузов и пассажиров." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 113,
					Name: { es: "Indica que es un lugar reservado para el estacionamiento exclusivo de vehi\u0301culos destinados al transporte de pasajeros.", ru: "Указывает, что это место, отведенное исключительно для стоянки транспортных средств, предназначенных для перевозки пассажиров." },
					IsAnswer: false,
				},
				{
					Id: 114,
					Name: { es: "Indica que esta\u0301 prohibido estacionar o detenerse al costado de la acera.", ru: "Указывает, что парковка или остановка на обочине тротуара запрещены." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 39,
			Name: { es: "Segu\u0301n la Ley N\u00b0 2148, los vehi\u0301culos destinados al servicio de emergencia, en cumplimiento de su funcio\u0301n, tienen la prioridad de paso sobre todos los dema\u0301s vehi\u0301culos, adema\u0301s de esta \u00bfesta\u0301n exentos de cumplir otras normas?", ru: "Согласно Закону № 2148, транспортные средства, предназначенные для экстренных служб, в соответствии со своим назначением имеют приоритет проезда перед всеми другими транспортными средствами, кроме этого, освобождены ли они от соблюдения других правил?" },
			Options: [
				{
					Id: 115,
					Name: { es: "Si\u0301, al ser vehi\u0301culos destinados la servicio de emergencia la ley los exceptu\u0301a del cumplimiento de otras normas.", ru: "Да, поскольку это транспортные средства, предназначенные для экстренных служб, закон освобождает их от соблюдения других правил." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 116,
					Name: { es: "Si\u0301, esta\u0301n exentos de cumplir otras normas excepto las indicaciones de los agentes de control de tra\u0301nsito.", ru: "Да\\u0301, они освобождены от выполнения других правил, кроме указаний сотрудников ГАИ." },
					IsAnswer: true,
				},
				{
					Id: 117,
					Name: { es: "No, aun siendo vehi\u0301culos destinados al servicio de emergencia, al circular por la vi\u0301a pu\u0301blica esta\u0301n obligados a respetar las normas como el resto de los vehi\u0301culos.", ru: "Нет, хотя это транспортные средства, предназначенные для экстренных служб, при движении по дорогам общего пользования они обязаны соблюдать правила, как и остальные транспортные средства." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 40,
			Name: { es: "Segu\u0301n las Ley N\u00b0 2148, un vehi\u0301culo que no esta\u0301 destinado al servicio de emergencia, en caso de extrema necesidad \u00bfpuede realizar un servicio similar al que efectu\u0301an estos u\u0301ltimos?", ru: "Согласно Закону № 2148, может ли транспортное средство, не предназначенное для экстренного обслуживания, в случае крайней необходимости выполнять работу, аналогичную той, которую выполняет последнее?" },
			Options: [
				{
					Id: 118,
					Name: { es: "Si\u0301, debiendo advertirlo encendiendo las luces, empleando la bocina en forma intermitente y agitando un pan\u0303o.", ru: "Да, вы должны предупредить его, включив свет, периодически подавая звуковой сигнал и размахивая тряпкой>." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 119,
					Name: { es: "Si\u0301, el conductor de dicho vehi\u0301culo debera\u0301 sacar un brazo por la ventanilla y agitarlo reiteradamente para indicarle al resto de los usuarios de la vi\u0301a la situacio\u0301n en la que se encuentra.", ru: "Да, водитель указанного транспортного средства должен высунуть руку из окна и несколько раз помахать ею, чтобы указать остальным участникам дорожного движения на ситуацию, в которой он находится." },
					IsAnswer: false,
				},
				{
					Id: 120,
					Name: { es: "No, los servicios de emergencia so\u0301lo pueden ser efectuados por los vehi\u0301culos habilitados para ese fin.", ru: "Нет, аварийно-спасательные услуги могут оказываться только уполномоченными для этой цели транспортными средствами." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 41,
			Name: { es: "Segu\u0301n la Ley N\u00b0 2148, los vehi\u0301culos afectados al control del tra\u0301nsito \u00bfpueden detenerse en cualquier parte de la vi\u0301a pu\u0301blica?", ru: "Согласно Закону № 2148, могут ли транспортные средства, подлежащие регулированию дорожного движения, останавливаться в любом месте на дорогах общего пользования?" },
			Options: [
				{
					Id: 121,
					Name: { es: "No, so\u0301lo pueden hacerlo en los lugares en donde este\u0301 permitido detenerse.", ru: "Нет, они могут это сделать только в тех местах, где разрешена остановка." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 122,
					Name: { es: "Si\u0301, cuando realicen tareas de control, siempre que no constituyan un obsta\u0301culo peligroso para otros vehi\u0301culos.", ru: "Да\\u0301, при выполнении ими задач управления, если они не представляют собой опасного препятствия для других транспортных средств." },
					IsAnswer: true,
				},
				{
					Id: 123,
					Name: { es: "Si\u0301, porque al ser un servicio de emergencia las restricciones en cuanto a la detencio\u0301n en la vi\u0301a pu\u0301blica no los abarcan", ru: "Да, потому что, поскольку это служба экстренной помощи, ограничения на задержание на общественных улицах на них не распространяются." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 42,
			Name: { es: "Segu\u0301n la Ley N\u00b0 2148, en lo que respecta a las prioridades de paso, en encrucijadas sin sema\u0301foros \u00bfcua\u0301l es el orden jera\u0301rquico (de importancia) de las distintas arterias?", ru: "Согласно Закону № 2148, в отношении очередности проезда на перекрестках без светофора каков иерархический порядок (важность) различных артерий?" },
			Options: [
				{
					Id: 124,
					Name: { es: "pasaje, calle, avenida.", ru: "проезд, улица, проспект." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 125, Name: { es: "calle, avenida, pasaje.", ru: "улица, проспект, проезд." }, IsAnswer: false },
				{ Id: 126, Name: { es: "avenida, calle, pasaje.", ru: "проспект, улица, проезд." }, IsAnswer: true },
			],
		},
		{
			Id: 43,
			Name: { es: "La Ley N\u00b0 2148 establece como norma general que en las avenidas de doble sentido de circulacio\u0301n esta\u0301 prohibido estacionar vehi\u0301culos:", ru: "Закон № 2148 устанавливает по общему правилу, что парковка транспортных средств на проспектах с двусторонним движением запрещается:" },
			Options: [
				{
					Id: 127,
					Name: { es: "Junto a ambas aceras los di\u0301as ha\u0301biles entre las 7 y las 21 horas.", ru: "Рядом с обоими тротуарами в рабочие дни с 7:00 до 21:00." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 128,
					Name: { es: "Junto a la acera derecha los di\u0301as ha\u0301biles entre las 7 y las 21 horas.", ru: "Рядом с правым тротуаром в рабочие дни с 7:00 до 21:00." },
					IsAnswer: false,
				},
				{
					Id: 129,
					Name: { es: "Junto a la acera izquierda los di\u0301as ha\u0301biles entre las 7 y las 21 horas.", ru: "Рядом с левым тротуаром в рабочие дни с 7:00 до 21:00." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 44,
			Name: { es: "La Ley N\u00b0 2148 establece como norma general que en las calles con sentido u\u0301nico de circulacio\u0301n esta\u0301 prohibido estacionar vehi\u0301culos:", ru: "Закон № 2148 устанавливает по общему правилу, что парковка транспортных средств запрещается на улицах с односторонним движением:" },
			Options: [
				{
					Id: 130,
					Name: { es: "Junto a la acera derecha los di\u0301as ha\u0301biles durante las 24 horas.", ru: "Рядом с правым тротуаром в рабочие дни круглосуточно." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 131,
					Name: { es: "Junto a la acera izquierda los di\u0301as ha\u0301biles de 7 a 21 horas.", ru: "Рядом с левым тротуаром в рабочие дни с 7.00 до 21.00." },
					IsAnswer: false,
				},
				{
					Id: 132,
					Name: { es: "Junto a la acera izquierda todos los di\u0301as durante las 24 horas.", ru: "Рядом с левым тротуаром каждый день, 24 часа в сутки." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 45,
			Name: { es: "La Ley N\u00b0 2148 establece como norma general la prohibicio\u0301n de detenerse:", ru: "Закон № 2148 устанавливает по общему правилу запрет на остановку:" },
			Options: [
				{
					Id: 133,
					Name: { es: "En doble fila, excepto como detencio\u0301n para el ascenso o descenso de pasajeros.", ru: "В двухрядном исполнении, за исключением остановок для посадки и высадки пассажиров." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 134,
					Name: { es: "En doble fila, excepto como detencio\u0301n previa a la maniobra de estacionamiento.", ru: "В двухрядном режиме, за исключением остановки перед парковочным маневром." },
					IsAnswer: true,
				},
				{
					Id: 135,
					Name: { es: "En doble fila, sin ninguna excepcio\u0301n.", ru: "В двойном ряду, без каких-либо исключений." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 46,
			Name: { es: "\u00bfCua\u0301ndo se considera que un vehi\u0301culo esta\u0301 detenido?", ru: "Когда транспортное средство считается остановленным?" },
			Options: [
				{
					Id: 136,
					Name: { es: "Se considera detencio\u0301n a la permanencia en un sector de la vi\u0301a pu\u0301blica de un vehi\u0301culo por circunstancias de la circulacio\u0301n o por causas de fuerza mayor.", ru: "Задержанием считается пребывание транспортного средства на участке дороги общего пользования вследствие дорожно-транспортных обстоятельств или обстоятельств непреодолимой силы." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 137,
					Name: { es: "Se considera detencio\u0301n a la permanencia de un vehi\u0301culo junto a la acera por un tiempo estrictamente necesario para casos de control de tra\u0301nsito realizado por autoridad competente, ascenso o descenso de pasajeros o para carga y descarga.", ru: "Задержанием считается пребывание транспортного средства рядом с тротуаром на время, строго необходимое для случаев регулирования дорожного движения, осуществляемого компетентным органом, погрузки или высадки пассажиров или для погрузки и выгрузки." },
					IsAnswer: true,
				},
				{ Id: 138, Name: { es: "Lo indicado en a y b.", ru: "Что указано в пунктах а и б." }, IsAnswer: false },
			],
		},
		{
			Id: 47,
			Name: { es: "De acuerdo a lo que establece la Ley Nacional (24.449) y su reglamentacio\u0301n, con respecto al vehi\u0301culo \u00bfque\u0301 documentacio\u0301n debe llevar?", ru: "Согласно тому, что установлено Национальным законом (24 449) и его положениями, в отношении транспортного средства какую документацию оно должно иметь?" },
			Options: [
				{
					Id: 139,
					Name: { es: "Recibo de pago de patente y ce\u0301dula verde", ru: "Квитанция об оплате патента и грин-карта" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 140,
					Name: { es: "Recibo de pago de patente y comprobante de pago del seguro.", ru: "Квитанция об оплате патента и подтверждение страховой выплаты." },
					IsAnswer: false,
				},
				{
					Id: 141,
					Name: { es: "Recibo de pago de patente, comprobante de pago del seguro, ce\u0301dula verde, y cuando correspondiera (taxi, remis, etc.) comprobante de verificacio\u0301n te\u0301cnica del vehi\u0301culo y habilitacio\u0301n", ru: "Квитанция об оплате номерного знака, подтверждение страховой выплаты, грин-карта и, если применимо (такси, ремис и т. д.), подтверждение технической проверки транспортного средства и разрешения." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 48,
			Name: { es: "El alcohol produce en el conductor:", ru: "Алкоголь производит в драйвере:" },
			Options: [
				{
					Id: 142,
					Name: { es: "Un aumento del campo visual", ru: "Увеличение поля зрения" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 143,
					Name: { es: "Un estado de euforia y de falsa seguridad en si\u0301 mismo.", ru: "Состояние эйфории и ложной самоуверенности." },
					IsAnswer: true,
				},
				{
					Id: 144,
					Name: { es: "Una reduccio\u0301n del tiempo de reaccio\u0301n.", ru: "Сокращение времени реакции." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 49,
			Name: { es: "Se considera a la niebla un factor de riesgo porque:", ru: "Туман считается фактором риска, потому что:" },
			Options: [
				{
					Id: 145,
					Name: { es: "Reduce el alcance de la visibilidad, produce condiciones resbaladizas en la calzada e induce a calcular mal las distancias.", ru: "Это ухудшает видимость, делает дорогу скользкой и неправильно оценивает расстояние." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 146,
					Name: { es: "Aumenta la percepcio\u0301n de objetos pero se modifica la percepcio\u0301n de la distancia", ru: "Восприятие объектов усиливается, но изменяется восприятие расстояния." },
					IsAnswer: false,
				},
				{
					Id: 147,
					Name: { es: "Ambas respuestas, la a y la b, son correctas.", ru: "Оба ответа а и б верны." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 50,
			Name: { es: "Para indicar las velocidades ma\u0301ximas a desarrollar en zonas donde es habitual la formacio\u0301n de bancos de niebla, se utilizan sen\u0303ales horizontales en forma de letra V invertida \u00bfco\u0301mo se saben o reconocen esas velocidades ma\u0301ximas?", ru: "Для обозначения максимальных скоростей, которые следует развивать в районах, где распространено образование туманных валов, используются горизонтальные знаки в форме перевернутой буквы V. Как известны или признаются эти максимальные скорости?" },
			Options: [
				{
					Id: 148,
					Name: { es: "Cuando un conductor alcanza a ver so\u0301lo una sen\u0303al V invertida, la velocidad ma\u0301xima no debera\u0301 superar los 40 km./h.", ru: "Когда водитель видит только перевернутый знак V, максимальная скорость не должна превышать 40 км/ч." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 149,
					Name: { es: "Si alcanza a ver dos sen\u0303ales V invertidas, la velocidad ma\u0301xima no debera\u0301 superar los 60 km./h.", ru: "Если вы видите два перевернутых знака V, максимальная скорость не должна превышать 60 км/ч." },
					IsAnswer: false,
				},
				{ Id: 150, Name: { es: "Lo indicado en a y b.", ru: "Что указано в пунктах а и б." }, IsAnswer: true },
			],
		},
		{
			Id: 1,
			Name: { es: "Si al aproximarse a una bocacalle sin sema\u0301foro, Ud. advierte que un peato\u0301n pretende efectuar el cruce desde su izquierda hacia su derecha, \u00bfque\u0301 debera\u0301 hacer?", ru: "Если, подходя к улице без светофора, вы заметили, что пешеход пытается перейти слева от вас направо, что делать?" },
			Options: [
				{
					Id: 1,
					Name: { es: "cederle el paso, pues el peato\u0301n tiene prioridad.", ru: "Уступите дорогу, поскольку приоритет имеет пешеход." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 2,
					Name: { es: "avanzar a velocidad precautoria, pues so\u0301lo tiene prioridad aquel que viene por la derecha.", ru: "Двигайтесь вперед с осторожной скоростью, поскольку приоритет имеют только те, кто идет справа." },
					IsAnswer: false,
				},
				{
					Id: 3,
					Name: { es: "la prioridad de paso es del vehi\u0301culo ya que su marcha es ma\u0301s difi\u0301cil de controlar.", ru: "Приоритет проезда принадлежит транспортному средству, поскольку его движение сложнее контролировать." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 2,
			Name: { es: "La Ley C.A.B.A. 2148, establece la obligatoriedad de denunciar a la brevedad cualquier cambio de los datos consignados en la licencia de conducir. De no denunciarse dicho cambio, al cabo de cua\u0301nto tiempo caduca la misma?", ru: "C.A.B.A. Закон 2148 устанавливает обязанность незамедлительно сообщать о любых изменениях данных, зафиксированных в водительских правах. Если об указанном изменении не будет сообщено, через сколько времени оно истечет?" },
			Options: [
				{ Id: 4, Name: { es: "60 di\u0301as.", ru: "60 дней." }, IsAnswer: false, Selected: true },
				{ Id: 5, Name: { es: "90 di\u0301as.", ru: "90 дней." }, IsAnswer: true },
				{ Id: 6, Name: { es: "120 di\u0301as.", ru: "120 дней." }, IsAnswer: false },
			],
		},
		{
			Id: 3,
			Name: { es: "Todo usuario de la vi\u0301a pu\u0301blica debe, como premisa ba\u0301sica:", ru: "Каждый пользователь дорог общего пользования должен в первую очередь:" },
			Options: [
				{
					Id: 7,
					Name: { es: "asumir la obligacio\u0301n de no generar peligro innecesario", ru: "принять на себя обязательство не создавать ненужной опасности" },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 8,
					Name: { es: "acreditar experiencia de manejo en vehi\u0301culos, que por su categori\u0301a de licencia le corresponda, no menor a un an\u0303o", ru: "доказать стаж вождения на транспортных средствах, соответствующих вашей категории прав, не менее одного года" },
					IsAnswer: false,
				},
				{
					Id: 9,
					Name: { es: "concurrir a cursos de actualizacio\u0301n en tema\u0301tica vial, con una frecuencia no mayor a seis meses.", ru: "проходить курсы повышения квалификации по дорожным вопросам, с периодичностью не более шести месяцев." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 4,
			Name: { es: "En materia de responsabilidad Civil, \u00bfque\u0301 es lo que se considera como factor determinante para dar inicio a una demanda?", ru: "Что в вопросах гражданской ответственности считается определяющим фактором для возбуждения иска?" },
			Options: [
				{
					Id: 10,
					Name: { es: "la intencio\u0301n de la conducta dan\u0303osa;", ru: "цель вредного поведения;" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 11,
					Name: { es: "la existencia de un dan\u0303o real que afecte a algu\u0301n particular, provocado como consecuencia del accidente", ru: "наличие реального ущерба, причиненного физическому лицу, причиненного в результате несчастного случая" },
					IsAnswer: true,
				},
				{
					Id: 12,
					Name: { es: "la edad de la persona que provoca el dan\u0303o.", ru: "возраст лица, причинившего ущерб\\u0303." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 5,
			Name: { es: "En materia de responsabilidad Penal, \u00bfpuede e\u0301sta transferirse de una persona (por ejemplo, el conductor del vehi\u0301culo que provoca el accidente) a otra (por ejemplo, el duen\u0303o del vehi\u0301culo)?", ru: "С точки зрения уголовной ответственности, может ли она передаваться с одного лица (например, водителя транспортного средства, ставшего причиной ДТП) на другое (например, владельца транспортного средства)?" },
			Options: [
				{
					Id: 13,
					Name: { es: "No, porque la responsabilidad penal es intransferible.", ru: "Нет, потому что уголовная ответственность не подлежит передаче." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 14,
					Name: { es: "Si\u0301, y de e\u0301ste u\u0301ltimo tambie\u0301n puede transferirse a la Compan\u0303i\u0301a de Seguros.", ru: "Да и последнее тоже можно передать Страховой компании." },
					IsAnswer: false,
				},
				{
					Id: 15,
					Name: { es: "El Juez resolvera\u0301 en funcio\u0301n de la gravedad del accidente y sus consecuencias.", ru: "Судья выносит решение, исходя из тяжести происшествия и его последствий." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 6,
			Name: { es: "En cualquier circunstancia o situacio\u0301n posible, durante la circulacio\u0301n, \u00bfa que\u0301 le prestari\u0301a atencio\u0301n Ud. a fin de aumentar su seguridad y la de otros?", ru: "В любых возможных обстоятельствах или ситуациях во время вождения на что бы вы обратили внимание, чтобы повысить свою безопасность и безопасность других?" },
			Options: [
				{
					Id: 16,
					Name: { es: "El estado del pavimento, del auto y el clima", ru: "Состояние асфальта, машины и погоды" },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 17,
					Name: { es: "Las condiciones en que se encuentra el automo\u0301vil, las condiciones relativas a infraestructura vial, las condiciones clima\u0301ticas y el estado del conductor", ru: "Состояние автомобиля, условия, связанные с дорожной инфраструктурой, погодные условия и состояние водителя." },
					IsAnswer: true,
				},
				{
					Id: 18,
					Name: { es: "Las condiciones en que se encuentra el conductor, caudal de tra\u0301nsito y tipo de cubiertas.", ru: "Условия, в которых находится водитель, транспортный поток и тип покрытий." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 7,
			Name: { es: "\u00bfCua\u0301les son los nu\u0301meros de emergencia que todo usuario de la vi\u0301a pu\u0301blica debe conocer con el objetivo de poder llamar y pedir ayuda ante un accidente de cualquier i\u0301ndole?", ru: "Какие номера экстренных служб должен знать каждый участник дорожного движения, чтобы иметь возможность позвонить и попросить о помощи в случае любого происшествия?" },
			Options: [
				{ Id: 19, Name: { es: "211 y/o 109.", ru: "211 и/или 109." }, IsAnswer: false, Selected: true },
				{ Id: 20, Name: { es: "112 y/o 110.", ru: "112 и/или 110." }, IsAnswer: false },
				{ Id: 21, Name: { es: "911 y/o 107.", ru: "911 и/или 107." }, IsAnswer: true },
			],
		},
		{
			Id: 8,
			Name: { es: "La niebla, como factor de riesgo produce modificaciones en:", ru: "Туман, как фактор риска, вызывает изменения в:" },
			Options: [
				{
					Id: 22,
					Name: { es: "el campo visual del conductor y su percepcio\u0301n del entorno, la capacidad lumi\u0301nica del vehi\u0301culo como la adherencia de sus cubiertas y la respuesta del pavimento.", ru: "поле зрения водителя и его восприятие окружающей среды, светосила автомобиля, а также сцепление его шин и реакция дорожного покрытия." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 23,
					Name: { es: "El campo visual del conductor y el estado del pavimento.", ru: "Поле зрения водителя и состояние дорожного покрытия." },
					IsAnswer: false,
				},
				{
					Id: 24,
					Name: { es: "So\u0301lo afecta la capacidad lumi\u0301nica del vehi\u0301culo y la respuesta de sus cubiertas en el avance.", ru: "Он влияет только на светосилу автомобиля и реакцию его шин при движении вперед." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 9,
			Name: { es: "Ante la presencia de bancos de niebla y a fin de reducir riesgos, \u00bfque\u0301 es lo que se recomienda?", ru: "Что рекомендуется при наличии туманных берегов и в целях снижения рисков?" },
			Options: [
				{
					Id: 25,
					Name: { es: "Utilizar las luces rompeniebla, lo cual es suficiente porque permite ampliar la visibilidad del conductor.", ru: "Используйте противотуманные фары, этого достаточно, поскольку они позволяют улучшить видимость для водителя." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 26,
					Name: { es: "Conducir con ambas manos en el volante, reducir la velocidad, aumentar la distancia entre vehi\u0301culos y utilizar las luces del vehi\u0301culo correspondientes.", ru: "Держитесь за руль обеими руками, снизьте скорость, увеличьте расстояние между транспортными средствами и используйте соответствующие фары транспортного средства." },
					IsAnswer: true,
				},
				{
					Id: 27,
					Name: { es: "Detenerse en la banquina hasta que levante el banco de niebla.", ru: "Остановитесь на обочине, пока не поднимется туман." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 10,
			Name: { es: "Durante la circulacio\u0301n, el uso de telefoni\u0301a celular esta\u0301 prohibida para el conductor porque en tanto factor de riesgo:", ru: "Во время вождения водителю запрещено пользоваться мобильными телефонами, поскольку это фактор риска:" },
			Options: [
				{
					Id: 28,
					Name: { es: "disminuye su capacidad atencional y limita el sentido de la audicio\u0301n, aumentando el tiempo de reaccio\u0301n.", ru: "Это уменьшает концентрацию внимания и ограничивает слух, увеличивая время реакции." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 29,
					Name: { es: "Debido a que el conductor debe mantener ambas manos comprometidas en la accio\u0301n de conducir, el equipo celular reduciri\u0301a la capacidad para maniobrar.", ru: "Поскольку во время вождения водителю приходится держать обе руки задействованными, сотовое оборудование снижает его способность маневрировать." },
					IsAnswer: false,
				},
				{
					Id: 30,
					Name: { es: "Ambas respuestas (a y b) son correctas", ru: "Оба ответа (а и б) верны." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 11,
			Name: { es: "Durante la circulacio\u0301n, la prohibicio\u0301n del uso de telefoni\u0301a celular afecta tambie\u0301n al acompan\u0303ante:", ru: "Во время движения запрет на использование сотовых телефонов также влияет на спутника:" },
			Options: [
				{
					Id: 31,
					Name: { es: "en condiciones normales, no; pero si\u0301 cuando la circulacio\u0301n se realiza en condiciones de ma\u0301ximo peligro.", ru: "в нормальных условиях нет; но да, когда обращение осуществляется в условиях максимальной опасности." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 32,
					Name: { es: "La prohibicio\u0301n del uso de telefoni\u0301a celular afecta so\u0301lo al conductor del vehi\u0301culo.", ru: "Запрет на использование мобильного телефона касается только водителя транспортного средства." },
					IsAnswer: true,
				},
				{
					Id: 33,
					Name: { es: "Ambas respuestas (a y b) son correctas", ru: "Оба ответа (а и б) верны." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 12,
			Name: { es: "Ante un eventual control de tra\u0301nsito en vi\u0301a pu\u0301blica, de constatar la Autoridad de Control algu\u0301n tipo de falta por parte del conductor, el pago de la multa (sancio\u0301n) podra\u0301 efectuarse:", ru: "В случае возможного регулирования дорожного движения на дорогах общего пользования, если Контролирующий орган обнаружит какую-либо вину водителя, выплата штрафа (санкции) может быть произведена:" },
			Options: [
				{
					Id: 34,
					Name: { es: "En ese mismo momento y ante la autoridad de control si e\u0301sta lo requiere.", ru: "В тот же момент и перед контролирующим органом, если он этого потребует." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 35,
					Name: { es: "Ante el Tribunal de Faltas que lo determina como sancio\u0301n a aplicar.", ru: "Перед судом по делам о проступках, который определяет это как санкцию." },
					IsAnswer: true,
				},
				{
					Id: 36,
					Name: { es: "Ambas respuestas (a y b) son correctas.", ru: "Оба ответа (а и б) верны." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 13,
			Name: 'Para realizar una maniobra de "ingreso a.../egreso de..." un garage o estacionamiento, el conductor debe cruzar la acera; si al hacerlo se encuentra con un transeu\u0301nte (peato\u0301n), \u00bfque\u0301 conducta debe adoptar el conductor?',
			Options: [
				{
					Id: 37,
					Name: { es: "Priorizar la marcha del peato\u0301n, indefectiblemente.", ru: "Обязательно отдавайте приоритет пешеходному движению." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 38,
					Name: { es: "Realizar una guin\u0303ada para advertir su preferencia de avance.", ru: "Выполните поворот, чтобы указать свое предпочтение вперед." },
					IsAnswer: false,
				},
				{
					Id: 39,
					Name: { es: "Completar la maniobra como sea posible, para evitar su mayor exposicio\u0301n por encontrarse maniobrando en la vi\u0301a de circulacio\u0301n.", ru: "Завершите маневр как можно дольше, чтобы избежать дальнейшего воздействия из-за маневрирования на полосе движения." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 14,
			Name: { es: "Todos los cristales de un vehi\u0301culo deben garantizar visibilidad:", ru: "Все окна транспортного средства должны обеспечивать видимость:" },
			Options: [
				{
					Id: 40,
					Name: { es: "Solamente desde dentro del automo\u0301vil hacia fuera.", ru: "Только изнутри машины наружу." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 41,
					Name: { es: "De adentro hacia fuera y de afuera hacia adentro (ambas direcciones).", ru: "Изнутри наружу и снаружи внутрь (в обоих направлениях)." },
					IsAnswer: true,
				},
				{
					Id: 42,
					Name: { es: "El u\u0301nico cristal que debe garantizar plena y total visibilidad es el parabrisas.", ru: "Единственное стекло, которое должно гарантировать полную и полную видимость, — это лобовое стекло." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 15,
			Name: { es: "Ud. viene circulando por una avenida de doble mano, y al llegar a la bocacalle precisa efectuar un giro a su izquierda; de acuerdo a la Ley No 2148, \u00bfen que\u0301 condiciones puede efectuar esa maniobra?", ru: "Вы едете по улице с двусторонним движением и, доехав до перекрестка, должны повернуть налево; Согласно закону № 2148, при каких условиях можно осуществить этот маневр?" },
			Options: [
				{
					Id: 43,
					Name: { es: "So\u0301lo si hay sema\u0301foro de giro que me habilite o, en su defecto, si no hubiera ningu\u0301n tipo de sema\u0301foro.", ru: "Только если есть разрешающий мне поворотник или, в случае его отсутствия, вообще нет светофора." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 44,
					Name: { es: "Si mi sema\u0301foro de circulacio\u0301n esta\u0301 en verde, toamdno las debidas precauciones y mirando atentamente a ambos lados.", ru: "Если у меня горит зеленый свет светофора, примите необходимые меры предосторожности и внимательно посмотрите по обе стороны." },
					IsAnswer: false,
				},
				{
					Id: 45,
					Name: { es: "Es absolutamente indispensable que no venga ningu\u0301n vehi\u0301culo por la mano de circulacio\u0301n contraria a la de mi avance.", ru: "Совершенно необходимо, чтобы ни один автомобиль не выезжал на противоположную мне сторону дороги." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 16,
			Name: { es: "\u00bfQue\u0301 vehi\u0301culo puede realizar el remolque de otro vehi\u0301culo averiado en la vi\u0301a pu\u0301blica?", ru: "Какое транспортное средство может буксировать другое сломанное транспортное средство по дорогам общего пользования?" },
			Options: [
				{
					Id: 46,
					Name: { es: "Cualquier vehi\u0301culo que posea potencia suficiente para remolcar a otro vehi\u0301culo y un elemento para asirlo firmemente sin riesgo alguno.", ru: "Любое транспортное средство, имеющее достаточную мощность для буксировки другого транспортного средства и элемент, позволяющий надежно удерживать его без какого-либо риска." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 47,
					Name: { es: "Cualquier vehi\u0301culo que posea al menos algu\u0301n tipo de elemento para asirlo firmemente sin riesgo.", ru: "Любое транспортное средство, имеющее хотя бы какой-то элемент, позволяющий надежно и без риска удерживать его." },
					IsAnswer: false,
				},
				{
					Id: 48,
					Name: { es: "So\u0301lo los vehi\u0301culos destinados a ese fin.", ru: "Только транспортные средства, предназначенные для этой цели." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 17,
			Name: { es: "De acuerdo a lo que establece la Ley No 2148, \u00bfestari\u0301a permitido agregar al vehi\u0301culo luces adicionales?", ru: "Согласно положениям Закона № 2148, разрешено ли на фестивале устанавливать на транспортное средство дополнительные фары?" },
			Options: [
				{
					Id: 49,
					Name: { es: "Esta\u0301 prohibido el agregado de luces o faros adicionales que no sean los descritos en esa misma ley, excepto el agregado de dos faros rompenieblas y de hasta dos faros elevados con luces de freno.", ru: "Запрещается установка дополнительных огней или фар, отличных от предусмотренных этим же законом, за исключением установки двух противотуманных фар и до двух приподнятых фар со стоп-сигналами." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 50,
					Name: { es: "No esta\u0301 prohibido agregar luces ya que cuanto ma\u0301s capacidad de iluminacio\u0301n tenga el automo\u0301vil, mejor visibilidad tiene el conductor.", ru: "Добавлять фары не запрещено, поскольку чем больше светосила у автомобиля, тем лучше обзорность для водителя." },
					IsAnswer: false,
				},
				{
					Id: 51,
					Name: { es: "No esta\u0301 permitido agregar ningu\u0301n tipo de luz, solo eventualmente se podra\u0301 reponer las que traiga de fa\u0301brica en caso de destruccio\u0301n.", ru: "Не допускается установка каких-либо ламп, только заводские могут быть заменены в случае разрушения." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 18,
			Name: { es: "Cuando un conductor realiza la maniobra de circulacio\u0301n en reversa (marcha atra\u0301s), \u00bfcua\u0301l es la distancia establecida que puede recorrer en la realizacio\u0301n dicha maniobra?", ru: "При выполнении водителем маневра движения задним ходом (задним ходом) какое установленное расстояние можно проехать при выполнении указанного маневра?" },
			Options: [
				{
					Id: 52,
					Name: { es: "Mi\u0301nimamente 20 metros", ru: "Минимум 20 метров" },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 53, Name: { es: "No ma\u0301s de 20 metros", ru: "Не более 20 метров" }, IsAnswer: false },
				{
					Id: 54,
					Name: { es: "El recorrido mi\u0301nimo e indispensable.", ru: "Минимальный и необходимый маршрут." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 19,
			Name: { es: "En cua\u0301nto al grado de tono o color que pueden tener los cristales de un automo\u0301vil, que\u0301 establece la Ley No 2148, con respecto a su control en vi\u0301a pu\u0301blica?", ru: "Что касается степени тона или цвета стекол автомобиля, что устанавливает Закон № 2148 в отношении контроля за ними на дорогах общего пользования?" },
			Options: [
				{
					Id: 55,
					Name: { es: "Para medir el grado de tonalidad debe efectuarse una prueba colorime\u0301trica mediante un dispositivo porta\u0301til reglamentado debidamente", ru: "Для измерения степени оттенка необходимо провести колориметрический тест с использованием правильно отрегулированного портативного устройства." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 56,
					Name: { es: "Se deben distinguir los ocupantes del vehi\u0301culo a corta distancia.", ru: "Пассажиров автомобиля необходимо различать с близкого расстояния." },
					IsAnswer: true,
				},
				{
					Id: 57,
					Name: { es: "A 15 (quince) metros de distancia (medida de referencia) se debiera poder divisar las facciones del conductor.", ru: "На расстоянии 15 (пятнадцати) метров (эталонные измерения) вы сможете увидеть черты лица водителя." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 20,
			Name: { es: "La ubicacio\u0301n y posicio\u0301n de las placas de identificacio\u0301n del vehi\u0301culo (chapas patente) pueden sufrir algu\u0301n tipo de modificacio\u0301n o cambio:", ru: "Расположение и положение идентификационных табличек транспортного средства (патентных табличек) могут подвергаться некоторым модификациям или изменениям:" },
			Options: [
				{
					Id: 58,
					Name: { es: "So\u0301lo eventualmente pueden amplificarse para mejorar su visibilidad.", ru: "Их можно только со временем усилить, чтобы улучшить их видимость." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 59,
					Name: { es: "De ninguna manera, deben estar colocadas en posicio\u0301n y forma normal en los lugares reglamentarios.", ru: "Ни при каких обстоятельствах их нельзя размещать в нормальном положении и порядке в нормативных местах." },
					IsAnswer: true,
				},
				{
					Id: 60,
					Name: { es: "So\u0301lo esta\u0301 prohibido modificar la placa de identificacio\u0301n delantera, no asi\u0301 la posterior.", ru: "Запрещается изменять только переднюю идентификационную табличку, а не заднюю." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 21,
			Name: { es: "La negativa a realizar una prueba de alcoholemia \u00bfconstituye una falta?", ru: "Является ли отказ от прохождения алкотестера правонарушением?" },
			Options: [
				{
					Id: 61,
					Name: { es: "So\u0301lo si se ha incurrido en una infraccio\u0301n o participado en un accidente.", ru: "Только если вы совершили нарушение или участвовали в несчастном случае." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 62, Name: { es: "No", ru: "Нет" }, IsAnswer: false },
				{ Id: 63, Name: { es: "Siempre", ru: "Всегда" }, IsAnswer: true },
			],
		},
		{
			Id: 22,
			Name: { es: "\u00bfCo\u0301mo se debe dejar un vehi\u0301culo durante el estacionamiento, en un terreno sin pendiente?", ru: "Как следует оставлять автомобиль при парковке на ровной местности?" },
			Options: [
				{
					Id: 64,
					Name: { es: "Con el motor detenido.", ru: "С остановленным двигателем." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 65, Name: { es: "Con el motor detenido y sin cambio.", ru: "С остановленным двигателем и без передачи." }, IsAnswer: true },
				{
					Id: 66,
					Name: { es: "Con el motor detenido y las ruedas delanteras transversales a la acera.", ru: "При остановленном двигателе и поперек передних колес по тротуару." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 23,
			Name: { es: "\u00bfQue\u0301 debe hacer cuando el automo\u0301vil que esta\u0301 adelante suyo, esta\u0301 esperando para doblar a la izquierda?", ru: "Что делать, если впереди идущая машина ждет поворота налево?" },
			Options: [
				{
					Id: 67,
					Name: { es: "Realizar el sobrepaso por la derecha colocando luz de giro y observando por los espejos.", ru: "Обгоняйте справа, используя поворотник и глядя в зеркала." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 68,
					Name: { es: "Realizar el sobrepaso con cuidado por la izquierda.", ru: "Осторожно осуществите обгон слева." },
					IsAnswer: false,
				},
				{
					Id: 69,
					Name: { es: "Tocar bocina para indicarle que siga.", ru: "Посигнальте, чтобы дать ему сигнал продолжать." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 24,
			Name: { es: "\u00bfQue\u0301 vehi\u0301culo tiene prioridad para adelantarse, cuando varios circulan encolumnados?", ru: "Какое транспортное средство имеет приоритет при обгоне, когда несколько транспортных средств движутся колоннами?" },
			Options: [
				{
					Id: 70,
					Name: { es: "El que lo intente primero.", ru: "Кто первый попробует." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 71, Name: { es: "El u\u0301ltimo de la fila.", ru: "Последний в очереди." }, IsAnswer: false },
				{
					Id: 72,
					Name: { es: "El que circula primero detra\u0301s del vehi\u0301culo que se desea adelantar.", ru: "Тот, который движется первым за автомобилем, который вы хотите обогнать." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 25,
			Name: { es: "\u00bfEsta permitido estacionar el vehi\u0301culo sobre la acera (vereda) para bajar a abrir o cerrar el acceso a un garaje?", ru: "Разрешено ли парковать автомобиль на тротуаре, чтобы спуститься и открыть или закрыть доступ в гараж?" },
			Options: [
				{ Id: 73, Name: { es: "No", ru: "Нет" }, IsAnswer: true, Selected: true },
				{ Id: 74, Name: { es: "Solo por poco tiempo.", ru: "Только на короткое время." }, IsAnswer: false },
				{ Id: 75, Name: { es: "Solo si la acera es ancha.", ru: "Только если тротуар широкий." }, IsAnswer: false },
			],
		},
		{
			Id: 26,
			Name: { es: "Cuando vemos las luces rojas de un vehi\u0301culo \u00bfque\u0301 significado tienen en cuanto al sentido de direccio\u0301n de marcha del mismo?", ru: "Когда мы видим красные огни транспортного средства, какое значение они имеют с точки зрения направления движения транспортного средства?" },
			Options: [
				{
					Id: 76,
					Name: { es: "Que esta ubicado para circular en la misma direccio\u0301n que nosotros.", ru: "Что он расположен циркулировать в том же направлении, что и мы." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 77, Name: { es: "Que viene hacia nosotros.", ru: "Это приближается к нам." }, IsAnswer: false },
				{ Id: 78, Name: { es: "Que esta descompuesto.", ru: "Это сломано." }, IsAnswer: false },
			],
		},
		{
			Id: 27,
			Name: { es: "\u00bfQue\u0301 sen\u0303ales verticales (carteles) nos indican que no tenemos prioridad de paso en un cruce o bocacalle sin sema\u0301foro?", ru: "Какие вертикальные знаки (плакаты) указывают на отсутствие приоритета проезда на перекрестке или перекрестке без светофора?" },
			Options: [
				{
					Id: 79,
					Name: { es: "Sen\u0303al de Pare o Ceda el Paso.", ru: "Знак остановки или выхода." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 80, Name: { es: "Sen\u0303al de Prohibido Retomar.", ru: "Нет знака возврата." }, IsAnswer: false },
				{
					Id: 81,
					Name: { es: "Sen\u0303al de Contramano o Direccio\u0301n Obligatoria.", ru: "Неправильный знак или обязательное направление." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 28,
			Name: { es: "\u00bfQue\u0301 debe hacer el conductor que transita por una calle de doble sentido de circulacio\u0301n y encuentra ante e\u0301l su mano obstrui\u0301da en el momento que se aproxima otro vehi\u0301culo por la mano contraria?", ru: "Что делать водителю, если он едет по улице с двусторонним движением и обнаруживает, что его рука заблокирована перед ним в момент приближения другого транспортного средства с противоположной стороны?" },
			Options: [
				{
					Id: 82,
					Name: { es: "Debe ceder el paso al otro vehi\u0301culo.", ru: "Вы должны уступить дорогу другому транспортному средству." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 83, Name: { es: "Tiene derecho a pasar primero.", ru: "Вы имеете право идти первым." }, IsAnswer: false },
				{ Id: 84, Name: { es: "No existe preferencia.", ru: "Нет никаких предпочтений." }, IsAnswer: false },
			],
		},
		{
			Id: 29,
			Name: { es: "Al efectuar un giro en una bocacalle estando encendida la luz verde del sema\u0301foro, entre el conductor y el peato\u0301n \u00bfQuie\u0301n tiene prioridad de paso?", ru: "При повороте на перекрестке при включенном зеленом сигнале светофора между водителем и пешеходом. Кто имеет право проезда?" },
			Options: [
				{ Id: 85, Name: { es: "El peato\u0301n.", ru: "Пешеход." }, IsAnswer: true, Selected: true },
				{ Id: 86, Name: { es: "El conductor.", ru: "Водитель." }, IsAnswer: false },
				{ Id: 87, Name: { es: "Es indistinto", ru: "Это нечетко" }, IsAnswer: false },
			],
		},
		{
			Id: 30,
			Name: { es: "El vehiculo que circule por el carril obligatorio para transito lento, \u00bfpuede abandonarlo para adelantar a otro mas lento?", ru: "Может ли транспортное средство, движущееся по обязательной полосе для медленного движения, оставить его для обгона другого, более медленного?" },
			Options: [
				{ Id: 88, Name: { es: "No, nunca.", ru: "Нет никогда." }, IsAnswer: false, Selected: true },
				{
					Id: 89,
					Name: { es: "Si, siempre que se respete la velocidades establecidas en las sen\u0303ales.", ru: "Да, при условии соблюдения скоростей, установленных знаками." },
					IsAnswer: true,
				},
				{ Id: 90, Name: { es: "Es indistinto.", ru: "Это нечетко." }, IsAnswer: false },
			],
		},
		{
			Id: 31,
			Name: { es: "Si una calle de sentido u\u0301nico posee isletas, usted podra\u0301 circular por:", ru: "Если на улице с односторонним движением есть острова, то можно проехать:" },
			Options: [
				{ Id: 91, Name: { es: "El centro.", ru: "Центр." }, IsAnswer: false, Selected: true },
				{ Id: 92, Name: { es: "La parte derecha de la calzada.", ru: "Правая сторона дороги." }, IsAnswer: false },
				{ Id: 93, Name: { es: "Cualquiera de los dos lados.", ru: "Любая сторона." }, IsAnswer: true },
			],
		},
		{
			Id: 32,
			Name: { es: "Al pretender abandonar una autopista o semiautopista, \u00bfCua\u0301ndo se debe reducir la velocidad?", ru: "В каких случаях следует снизить скорость при попытке выехать с шоссе или полумагистрали?" },
			Options: [
				{
					Id: 94,
					Name: { es: "Cuando se haya entrado en el carril de desaceleraci\u00f3n.", ru: "Когда вы выехали на полосу замедления." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 95,
					Name: { es: "A la entrada de la nueva vi\u0301a de circulacio\u0301n.", ru: "При въезде на новую полосу движения." },
					IsAnswer: false,
				},
				{ Id: 96, Name: { es: "Poco antes de abandonar la misma.", ru: "Незадолго до выхода из него." }, IsAnswer: false },
			],
		},
		{
			Id: 33,
			Name: { es: "\u00bfQue\u0301 distintivo deben llevar colocado, en la parte interior del parabrisas y luneta del vehi\u0301culo, los conductores principiantes?", ru: "Какой значок начинающим водителям следует носить на внутренней стороне лобового и заднего стекла автомобиля?" },
			Options: [
				{
					Id: 97,
					Name: { es: "Esta\u0301n obligados a llevar, durante un peri\u0301odo de seis (6) meses, un distintivo con la letra P en color blanco sobre fondo verde.", ru: "Они обязаны носить в течение шести (6) месяцев значок с буквой P белого цвета на зеленом фоне." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 98,
					Name: { es: "Esta\u0301n obligados a llevar, durante un peri\u0301odo de tres (3) meses, un distintivo con la letra P en color blanco sobre fondo verde.", ru: "Они обязаны в течение трех (3) месяцев носить значок с буквой Р белого цвета на зеленом фоне." },
					IsAnswer: false,
				},
				{
					Id: 99,
					Name: { es: "Esta\u0301n obligados a llevar, durante un peri\u0301odo de tres (3) meses, un distintivo con la letra P en color blanco sobre fondo verde.", ru: "Они обязаны в течение трех (3) месяцев носить значок с буквой Р белого цвета на зеленом фоне." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 34,
			Name: { es: "Si el conductor de un vehi\u0301culo toca repetidamente la bocina y el acompan\u0303ante saca el brazo agitando un pan\u0303uelo. \u00bfQue\u0301 esta\u0301n indicando?", ru: "Если водитель транспортного средства неоднократно подает звуковой сигнал, а пассажир вытягивает руку и машет платком. Что вы указываете?" },
			Options: [
				{
					Id: 100,
					Name: { es: "Que el vehi\u0301culo tiene un desperfecto.", ru: "Что автомобиль имеет дефект." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 101,
					Name: { es: "Que transportan a una persona grave a un hospital.", ru: "Тяжелого человека везут в больницу." },
					IsAnswer: true,
				},
				{
					Id: 102,
					Name: { es: "Al exceso de velocidad y a la violacio\u0301n de luz roja.", ru: "Нарушение скорости и проезда на красный свет." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 35,
			Name: { es: "Ud. esta\u0301 llegando a un cruce de calles sin sema\u0301foros ni polici\u0301a, una persona esta\u0301 cruzando por la senda peatonal, Ud. debe:", ru: "Вы подъезжаете к перекрестку без светофора и полиции, человек переходит пешеходную дорожку, необходимо:" },
			Options: [
				{
					Id: 103,
					Name: { es: "Disminuir la marcha y tener cuidado.", ru: "Сбавьте скорость и будьте осторожны." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 104,
					Name: { es: "Parar y cederle el paso al peato\u0301n.", ru: "Остановитесь и уступите дорогу пешеходу." },
					IsAnswer: true,
				},
				{
					Id: 105,
					Name: { es: "Seguir y atravesar el cruce, porque tiene prioridad.", ru: "Продолжайте движение и пересеките перекресток, потому что он имеет приоритет." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 36,
			Name: { es: "\u00bfQue\u0301 distancia debe dejarse entre el cordo\u0301n de la acera y el vehi\u0301culo, al estacionar en forma paralela al mismo?", ru: "Какое расстояние следует оставлять между бордюром и автомобилем при парковке параллельно ему?" },
			Options: [
				{ Id: 106, Name: { es: "50 cm.", ru: "50см." }, IsAnswer: false, Selected: true },
				{ Id: 107, Name: { es: "10 cm.", ru: "10 см." }, IsAnswer: false },
				{ Id: 108, Name: { es: "20 cm.", ru: "20 см." }, IsAnswer: true },
			],
		},
		{
			Id: 37,
			Name: { es: "En un automo\u0301vil \u00bfcua\u0301l es la profundidad mi\u0301nima que debe tener el dibujo de las cubiertas?", ru: "Какова минимальная глубина рисунка шин в автомобиле?" },
			Options: [
				{ Id: 109, Name: { es: "0,5 mm.", ru: "0,5 мм." }, IsAnswer: false, Selected: true },
				{ Id: 110, Name: { es: "1,0 mm.", ru: "1,0 мм" }, IsAnswer: false },
				{ Id: 111, Name: { es: "1,6 mm.", ru: "1,6 мм" }, IsAnswer: true },
			],
		},
		{
			Id: 38,
			Name: { es: "\u00bfDebe Ud. ceder el paso a una fila de escolares que circula por la calzada?", ru: "Стоит ли уступать дорогу идущей по дороге очереди школьников?" },
			Options: [
				{ Id: 112, Name: { es: "No", ru: "Нет" }, IsAnswer: false, Selected: true },
				{ Id: 113, Name: { es: "Si", ru: "Ага" }, IsAnswer: true },
				{
					Id: 114,
					Name: { es: "Solo si advierto la existencia de un colegio cercano.", ru: "Только если замечу наличие поблизости школы." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 39,
			Name: { es: "\u00bfCua\u0301l es la velocidad mi\u0301nima permitida en calles?", ru: "Какая минимальная скорость разрешена на улицах?" },
			Options: [
				{ Id: 115, Name: { es: "30 km/h.", ru: "30 км/ч." }, IsAnswer: false, Selected: true },
				{ Id: 116, Name: { es: "20 km/h.", ru: "20 км/ч." }, IsAnswer: true },
				{ Id: 117, Name: { es: "25 km/h.", ru: "25 км/ч." }, IsAnswer: false },
			],
		},
		{
			Id: 40,
			Name: { es: "\u00bfQue\u0301 nos indica en un sema\u0301foro, el encendido solamente de la luz roja, de manera intermitente?", ru: "О чем нам сигнализирует на светофоре, включая только красный свет, с перерывами?" },
			Options: [
				{
					Id: 118,
					Name: { es: "Que el sema\u0301foro esta\u0301 funcionando parcialmente y que nos aproximamos a un cruce peligroso, debiendo detener la marcha y reinicia\u0301ndola so\u0301lo cuando se observe que no hay riesgo para continuar.", ru: "Что светофор частично работает и что мы приближаемся к опасному перекрестку, и нам приходится останавливаться и возобновлять движение только тогда, когда видно, что продолжать движение нет риска." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 119,
					Name: { es: "Que el sema\u0301foro funciona mal.", ru: "Что светофор неисправен." },
					IsAnswer: false,
				},
				{
					Id: 120,
					Name: { es: "Que el sema\u0301foro funciona mal.", ru: "Что светофор неисправен." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 41,
			Name: { es: "\u00bfCua\u0301l es la velocidad ma\u0301xima permitida en un cruce a nivel ferroviario sin barreras ni sema\u0301foros?", ru: "Какая максимальная скорость разрешена на железнодорожном переезде без шлагбаумов и светофоров?" },
			Options: [
				{ Id: 121, Name: { es: "10 km./h.", ru: "10 км/ч." }, IsAnswer: false, Selected: true },
				{ Id: 122, Name: { es: "20 km./h.", ru: "20 км/ч." }, IsAnswer: true },
				{ Id: 123, Name: { es: "30 km./h.", ru: "30 км/ч." }, IsAnswer: false },
			],
		},
		{
			Id: 42,
			Name: { es: "\u00bfCua\u0301l es la velocidad mi\u0301nima permitida en avenidas?", ru: "Какая минимальная скорость разрешена на проспектах?" },
			Options: [
				{ Id: 124, Name: { es: "40 km/h.", ru: "40 км/ч." }, IsAnswer: false, Selected: true },
				{ Id: 125, Name: { es: "20 km/h.", ru: "20 км/ч." }, IsAnswer: false },
				{ Id: 126, Name: { es: "30 km/h.", ru: "30 км/ч." }, IsAnswer: true },
			],
		},
		{
			Id: 43,
			Name: { es: "\u00bfQue\u0301 requisitos debe reunir una vi\u0301a de circulacio\u0301n (a diferencia de una autopista) para ser considerada una semiautopista (autovia) ?", ru: "Каким требованиям должна соответствовать автомобильная дорога (в отличие от шоссе), чтобы считаться полуавтомагистралью (автомагистралью)?" },
			Options: [
				{
					Id: 127,
					Name: { es: "Tener cruces a nivel.", ru: "Иметь железнодорожные переезды." },
					IsAnswer: true,
					Selected: true,
				},
				{ Id: 128, Name: { es: "Tener sema\u0301foros y peaje.", ru: "Есть светофоры и платные дороги." }, IsAnswer: false },
				{ Id: 129, Name: { es: "Tener sema\u0301foros y peaje.", ru: "Есть светофоры и платные дороги." }, IsAnswer: false },
			],
		},
		{
			Id: 44,
			Name: { es: "En caso de barrera baja \u00bfa que\u0301 distancia de ella se debe detener el vehi\u0301culo si no hay li\u0301nea de pare que lo indique?", ru: "На каком расстоянии от низкого барьера должно остановиться транспортное средство, если на него нет стоп-линии?" },
			Options: [
				{ Id: 130, Name: { es: "7 metros", ru: "7 метров" }, IsAnswer: false, Selected: true },
				{ Id: 131, Name: { es: "5 metros", ru: "5 метров" }, IsAnswer: true },
				{ Id: 132, Name: { es: "2 metros", ru: "2 метра" }, IsAnswer: false },
			],
		},
		{
			Id: 45,
			Name: 'Con cara\u0301cter general, cuando nos encontramos con una sen\u0303al de PROHIBIDO ESTACIONAR \u00bfesta\u0301 permitido parar para subir o bajar pasajeros de un automo\u0301vil?"',
			Options: [
				{ Id: 133, Name: { es: "Si", ru: "Ага" }, IsAnswer: true, Selected: true },
				{ Id: 134, Name: { es: "No", ru: "Нет" }, IsAnswer: false },
				{ Id: 135, Name: { es: "Segun la hora", ru: "По времени" }, IsAnswer: false },
			],
		},
		{
			Id: 46,
			Name: '\u00bfQue\u0301 requisito ba\u0301sico debe reunir una vi\u0301a de circulacio\u0301n para ser considerada una autopista?"',
			Options: [
				{
					Id: 136,
					Name: { es: "No tener cruces a nivel con otras vi\u0301as.", ru: "Не иметь переездов с другими дорогами." },
					IsAnswer: true,
					Selected: true,
				},
				{
					Id: 137,
					Name: { es: "Tener muchos carriles para circular.", ru: "Имейте много полос для движения." },
					IsAnswer: false,
				},
				{
					Id: 138,
					Name: { es: "Tener que pagar peaje para circular", ru: "Необходимость платить за проезд" },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 47,
			Name: { es: "Cuando Ud. se acerca a un paso a nivel la barrera comienza a bajar para atravesarse en la calzada \u00bfdebe Ud. cruzar el paso a nivel?", ru: "Когда вы приближаетесь к железнодорожному переезду, шлагбаум начинает опускаться, чтобы перейти дорогу. Стоит ли переходить железнодорожный переезд?" },
			Options: [
				{
					Id: 139,
					Name: { es: "Si\u0301, siempre que observe que no se aproxima ningu\u0301n vehi\u0301culo que circule sobre rai\u0301les.", ru: "Да, при условии, что вы заметили, что ни одно транспортное средство, движущееся по рельсам, не приближается." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 140, Name: { es: "No, en ningu\u0301n caso.", ru: "Нет, ни в коем случае." }, IsAnswer: true },
				{
					Id: 141,
					Name: { es: "Si\u0301, teniendo la precaucio\u0301n de cruzar antes de que este\u0301 la barrera completamente bajada.", ru: "Да, постарайтесь пересечь границу до того, как барьер будет полностью опущен." },
					IsAnswer: false,
				},
			],
		},

        {
			Id: 1,
			Name: { es: "\u00bfEsta\u0301 permitido el estacionamiento de vehi\u0301culos en las ciclovi\u0301as?", ru: "Разрешена ли парковка автомобилей на велосипедных дорожках?" },
			Options: [
				{
					Id: 1,
					Name: { es: "Si\u0301, u\u0301nicamente si se trata del frente de mi domicilio.", ru: "Да, только если это фасад моего дома." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 2,
					Name: { es: "No, esta\u0301 prohibido en cara\u0301cter general estacionar sobre las sendas para ciclorrodados.", ru: "Нет, парковаться на велосипедных дорожках вообще запрещено." },
					IsAnswer: true,
				},
				{
					Id: 3,
					Name: { es: "Si\u0301, so\u0301lo con autorizacio\u0301n especial.", ru: "Да, только по специальному разрешению." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 2,
			Name: { es: "Con cara\u0301cter general, en los cruces sin sema\u0301foro, \u00bfQuie\u0301n tiene la prioridad de paso?", ru: "Вообще на перекрестках без светофора кто имеет преимущество?" },
			Options: [
				{ Id: 4, Name: { es: "El automotor.", ru: "Автомобиль." }, IsAnswer: false, Selected: true },
				{ Id: 5, Name: { es: "El peato\u0301n.", ru: "Пешеход." }, IsAnswer: true },
				{ Id: 6, Name: { es: "El transporte pu\u0301blico.", ru: "Общественный транспорт." }, IsAnswer: false },
			],
		},
		{
			Id: 3,
			Name: { es: "Usted circula con su vehi\u0301culo por una calle con ciclovi\u0301a en la cual transita un ciclista. Llegando ambos a la interseccio\u0301n sin sema\u0301foro, usted decide girar a la izquierda. \u00bfQuie\u0301n tienen prioridad de paso?", ru: "Вы едете на своем автомобиле по улице с велосипедной дорожкой, по которой едет велосипедист. Подъехав к перекрёстку без светофора, вы решаете повернуть налево. Кто имеет приоритет прохода?" },
			Options: [
				{ Id: 7, Name: { es: "Usted.", ru: "Ты." }, IsAnswer: false, Selected: true },
				{
					Id: 8,
					Name: { es: "El que circule ma\u0301s ra\u0301pido.", ru: "Тот, который циркулирует быстрее всего." },
					IsAnswer: false,
				},
				{ Id: 9, Name: { es: "El ciclista.", ru: "Велосипедист." }, IsAnswer: true },
			],
		},
		{
			Id: 4,
			Name: { es: "\u00bfPor do\u0301nde tienen permitida la circulacio\u0301n los ciclistas?", ru: "Где разрешено ездить велосипедистам?" },
			Options: [
				{
					Id: 10,
					Name: { es: "En los tramos de arterias con ciclocarriles o ciclovi\u0301as deben circular exclusivamente por ellas.", ru: "На участках артерий с велосипедными полосами или велосипедными дорожками необходимо передвигаться исключительно по ним." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 11,
					Name: { es: "Pueden circular por cualquier arteria de la Ciudad a excepcio\u0301n de autopistas y otras vi\u0301as ra\u0301pidas.", ru: "Они могут передвигаться по любой артерии города, за исключением автомагистралей и других скоростных автомагистралей." },
					IsAnswer: false,
				},
				{ Id: 12, Name: { es: "Ambas son correctas.", ru: "Оба верны." }, IsAnswer: true },
			],
		},
		{
			Id: 5,
			Name: { es: "Uso de auriculares y celulares: \u00bfEsta\u0301 permitido el uso de auriculares o celulares al conducir?", ru: "Использование наушников и мобильных телефонов: разрешено ли использование наушников или мобильных телефонов во время вождения?" },
			Options: [
				{
					Id: 16,
					Name: { es: "Si\u0301, pero so\u0301lo para los conductores de automotores.", ru: "Да, но только для водителей автомобилей." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 17,
					Name: { es: "Si\u0301, pero so\u0301lo para los conductores de ciclorrodados.", ru: "Да, но только для водителей велосипедов." },
					IsAnswer: false,
				},
				{
					Id: 18,
					Name: { es: "No, esta\u0301 prohibido para todos los conductores en general.", ru: "Нет, это запрещено вообще всем водителям." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 6,
			Name: { es: "\u00bfQue\u0301 es una ciclovi\u0301a?", ru: "Что такое велосипедная дорожка?" },
			Options: [
				{
					Id: 19,
					Name: { es: "Sector sen\u0303alizado especialmente en la calzada para la circulacio\u0301n con cara\u0301cter preferente de ciclorodados.", ru: "Специально обозначенная зона на дороге для движения с льготным режимом движения велосипедов." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 20,
					Name: { es: "Sector de la calzada sen\u0303alizado especialmente con una separacio\u0301n que permita la circulacio\u0301n exclusiva de ciclorodados.", ru: "Участок дороги специально обозначен разделителем, позволяющим исключительное движение велосипедов." },
					IsAnswer: true,
				},
				{
					Id: 21,
					Name: { es: "Sector sen\u0303alizado y especialmente acondicionado en aceras y espacios verdes para la circulacio\u0301n de ciclorodados.", ru: "Обозначенная территория, специально оборудованная тротуарами и зелеными насаждениями для движения велосипедов." },
					IsAnswer: false,
				},
			],
		},
		{
			Id: 7,
			Name: { es: "\u00bfQue\u0301 indica el cruce verde en las intersecciones?", ru: "Что означает зеленый крест на перекрестках?" },
			Image: "b-t5-7.jpg",
			Options: [
				{
					Id: 22,
					Name: { es: "Advierte a los conductores sobre la existencia de un punto de cruce de ciclovi\u0301a.", ru: "Предупреждает водителей о наличии точки пересечения велосипедной дорожки." },
					IsAnswer: false,
					Selected: true,
				},
				{
					Id: 23,
					Name: { es: "Advierte a los conductores sobre la existencia de un punto de cruce de bicisenda.", ru: "Предупреждает водителей о наличии пункта пересечения велосипедной полосы." },
					IsAnswer: false,
				},
				{ Id: 24, Name: { es: "Ambas son correctas.", ru: "Оба верны." }, IsAnswer: true },
			],
		},
		{
			Id: 8,
			Name: { es: "\u00bfQue\u0301 indica la siguiente sen\u0303al?", ru: "Что означает следующий сигнал?" },
			Image: "b-t5-8.jpg",
			Options: [
				{
					Id: 25,
					Name: { es: "Sistema de Transporte Pu\u0301blico en Bicicleta.", ru: "Система общественного велосипедного транспорта." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 26, Name: { es: "Permitido estacionar bicicletas", ru: "Парковка для велосипедов разрешена" }, IsAnswer: false },
				{
					Id: 27,
					Name: { es: "Circulacio\u0301n exclusiva para bicicletas.", ru: "Эксклюзивный тираж для велосипедов." },
					IsAnswer: true,
				},
			],
		},
		{
			Id: 9,
			Name: { es: "\u00bfCua\u0301l de las siguientes ima\u0301genes muestra una bicisenda?", ru: "На каком из следующих изображений изображена велосипедная дорожка?" },
			Image: "b-t5-9.jpg",
			Options: [
				{ Id: 28, Name: { es: "Opcion 1.", ru: "Вариант 1." }, IsAnswer: false, Selected: true },
				{ Id: 29, Name: { es: "Opcion 2.", ru: "Вариант 2." }, IsAnswer: true },
				{ Id: 30, Name: { es: "Opcion 3.", ru: "Вариант 3." }, IsAnswer: false },
			],
		},
		{
			Id: 10,
			Name: { es: "Cuando usted llega a esta interseccio\u0301n. \u00bfDe que\u0301 lado espera que aparezca un vehi\u0301culo? (ver imagen)", ru: "Когда вы доберетесь до этого перекрестка. С какой стороны, по вашему мнению, появится транспортное средство? (см. изображение)" },
			Image: "b-t5-10.jpg",
			Options: [
				{
					Id: 31,
					Name: { es: "Solo de la derecha.", ru: "Только справа." },
					IsAnswer: false,
					Selected: true,
				},
				{ Id: 32, Name: { es: "Solo de la izquierda.", ru: "Только слева." }, IsAnswer: false },
				{ Id: 33, Name: { es: "De ambos lados.", ru: "С обеих сторон." }, IsAnswer: true },
			],
		},
	],
};
 