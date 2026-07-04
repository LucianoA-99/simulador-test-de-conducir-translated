import { Question } from "../providers/QuestionProvider";

const __formas_juridicas__ = [
    { es: "actuar con descuido u omitir actuar en el cumplimiento de una obligación legal. ", ru: "действовать небрежно или не выполнять действия в соответствии с юридическими обязательствами." },
    { es: "falta de precaución para evitar un riesgo o actuar en forma precipitada.", ru: "отсутствие осторожности во избежание риска или поспешность." },
    { es: "falta de respuesta adecuada frente a las circunstancias de circulación en la vía, por falta de práctica en la conducción del vehículo.", ru: "отсутствие адекватного реагирования на дорожные обстоятельства на дороге, в связи с отсутствием практики вождения транспортного средства." }
]

export const source:Question[] = [

    {
        text: { es: "Debido a la gran cantidad de muertes que se generan por siniestros viales en todo el mundo, la Organización Mundial de la Salud (OMS) categorizó a esta problemática como...", ru: "Из-за большого количества смертей в результате дорожно-транспортных происшествий во всем мире Всемирная организация здравоохранения (ВОЗ) отнесла эту проблему к категории..." },
        correctIndex:1,
        options: [
            { es: "Un problema serio", ru: "серьезная проблема" },
            { es: "Una “pandemia”", ru: "Пандемия\"" },
            { es: "Una suceción de sucesos que suceden sucedidamente", ru: "Последовательность событий, которые происходят последовательно" }
        ]
    },

    {
        text: { es: "Qué ley rige en CABA de Código de Tránsito y Transporte?", ru: "Какой закон регулирует Кодекс дорожного движения и транспорта в CABA?" },
        correctIndex:0,
        options: [
            { es: "La ley 2148", ru: "Закон 2148" },
            { es: "La ley 2481", ru: "Закон 2481" },
            { es: "La ley 4821", ru: "Закон 4821" }
        ]
    },

    {
        text: { es: "Como usuarios de la vía pública estamos obligados a...", ru: "Как пользователи дорог общего пользования мы обязаны..." },
        correctIndex:2,
        options: [
            { es: "A) no entorpecer injustamente la circulación", ru: "А) не препятствовать неправомерному кровообращению" },
            { es: "B) no causar peligro, perjuicios o molestias innecesarias a las personas o daños a los bienes", ru: "Б) не причинять опасности, вреда или ненужных неудобств людям или ущерба имуществу" },
            { es: "Ambas: A. y B.", ru: "Оба: А. и Б." }
        ]
    },

    {
        text: { es: "Según La Ley 3072 de la Ciudad Autónoma de Buenos Aires, cómo se define un hecho en el cual se produce daño a una persona o cosa en ocasión de la circulación en la vía pública?", ru: "В соответствии с Законом 3072 автономного города Буэнос-Айрес, как определяется событие, при котором ущерб причинен человеку или предмету во время движения по дорогам общего пользования?" },
        correctIndex:1,
        options: [
            { es: "un accidente", ru: "несчастный случай" },
            { es: "un incidente", ru: "инцидент" },
            { es: "un siniestro", ru: "зловещий" }
        ]
    },

    {
        text: { es: "El riesgo en la vía pública surge como resultado de la interacción de estos 3 factores. Pero cuál es el principal?", ru: "Риск на дорогах общего пользования возникает в результате взаимодействия этих трёх факторов. Но какой из них главный?" },
        correctIndex:2,
        options: [
            { es: "Vehicular", ru: "Автомобильный" },
            { es: "Ambiental", ru: "Относящийся к окружающей среде" },
            { es: "Humano", ru: "Человек" }
        ]
    },

    {
        text: { es: "Las consecuancias de los incidentes de tránsito se limitan a las víctimas humanas", ru: "Последствия дорожно-транспортных происшествий ограничиваются человеческими жертвами" },
        correctIndex:1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso", ru: "Фальшивый" }
        ]
    },

    {
        text: { es: "Qué programa creado en 1997 adoptó el principio ético de que nadie debería morir ni sufrir lesiones permanentes en siniestros de tránsito?", ru: "Какая программа, созданная в 1997 году, приняла этический принцип, согласно которому никто не должен погибнуть или получить необратимые травмы в дорожно-транспортных происшествиях?" },
        correctIndex:0,
        options: [
            { es: "El programa \"Visión Cero\"", ru: "Программа «Видение Ноль»." },
            { es: "El programa \"ni uno menos\"", ru: "Программа «Ни одним меньше»" },
            { es: "El programa \"No más Siniestros\"", ru: "Программа «Больше никаких происшествий»" },
            { es: "El programa \"Luchemos por la vida\"", ru: "Программа «Боремся за жизнь»" },
        ]
    },

    {
        text: { es: "En el contexto del sistema de transporte, a qué se le denomina \"sistema seguro.\"?", ru: "Что в контексте транспортной системы называется «безопасной системой»?" },
        options: [
            { es: "Una serie de premisas que apuntan a diseñar un sistema de tránsito orientado a reducir todo lo posible los índices de siniestralidad vial en la vía pública y minimizar sus consecuencias humanas y materiales.", ru: "Комплекс помещений, целью которых является создание системы дорожного движения, направленной на максимальное снижение аварийности на дорогах общего пользования и минимизацию их человеческих и материальных последствий." },
            { es: "Una serie de medidas de precaución instaladas en los costados de las autopistas y vías de acceso a la misma", ru: "Комплекс мер предосторожности установлен по обочинам автомобильных дорог и подъездных путей к ним." },
            { es: "Un sistema de monitoreo por cámaras con detección facial inteligente", ru: "Система мониторинга камер с интеллектуальным распознаванием лиц" },
            { es: "Un protocolo de comunicación de emergencia en caso de eventos de fuerza mayor", ru: "Протокол экстренной связи на случай форс-мажорных обстоятельств" }
        ],
        correctIndex: 0
    },

    {
        text: { es: "En el marco de la seguridad vial: A mayor cantidad de vehículos motorizados mayor probabilidad de...", ru: "В рамках безопасности дорожного движения: Чем больше моторизованных транспортных средств, тем выше вероятность..." },
        correctIndex: 0,
        options: [
            { es: "siniestralidad", ru: "аварийность" },
            { es: "tránsito", ru: "транзит" },
            { es: "Contaminación auditiva", ru: "Шумовое загрязнение" },
            { es: "Road Rage", ru: "Дорожная ярость" },
            { es: "Emisiones de CO2", ru: "Выбросы CO2" }
        ] 
    },

    {
        text: { es: "¿Qué es la movilidad sustentable?", ru: "Что такое устойчивая мобильность?" },
        correctIndex:1,
        options: [
            { es: "Es una forma de trasladarse de manera no contaminante utilizando vehiculos eléctricos", ru: "Это способ путешествовать, не загрязняя окружающую среду, с помощью электромобилей." },
            { es: "Una forma de trasladarse de manera fluida, segura y ordenada haciendo hincapié en quienes van a pie y en bici, contribuyendo a una mejor calidad ambiental", ru: "Способ передвижения плавно, безопасно и организованно, уделяя особое внимание тем, кто ходит пешком и на велосипеде, и способствуя улучшению качества окружающей среды." },
            { es: "Una forma de trasladarse en la que se prioriza utilizar la innercia del vehiculo para ahorrar combustible y dejar que la gravedad de la tierra nos lleve a destino.", ru: "Способ передвижения, при котором приоритет отдается использованию инерции транспортного средства для экономии топлива и позволяет гравитации Земли доставить нас к месту назначения." }
        ]
    },

    {
        text: { es: "En la vía pública circulan autos, ciclistas, peatones, motos, colectivos y camiones. Ordenalos de más vulnerable a menos vulnerable:", ru: "По дорогам общего пользования передвигаются автомобили, велосипедисты, пешеходы, мотоциклы, автобусы и грузовики. Расположите их от наиболее уязвимых к наименее уязвимым:" },
        options: [
            { es: "peatones, ciclistas, motos, colectivos, autos y camiones", ru: "пешеходы, велосипедисты, мотоциклы, автобусы, легковые и грузовые автомобили" },
            { es: "ciclistas, peatones, motos, autos, camiones y colectivos", ru: "велосипедисты, пешеходы, мотоциклы, легковые автомобили, грузовики и автобусы" },
            { es: "motos, ciclistas, autos, camiones, colectivos y peatones", ru: "мотоциклы, велосипедисты, легковые автомобили, грузовики, автобусы и пешеходы" },
            { es: "colectivos, motos, camiones, ciclistas, autos y peatones", ru: "автобусы, мотоциклы, грузовики, велосипедисты, автомобили и пешеходы" }
        ],
        correctIndex: 0
    },

    {
        text: { es: "Hay 4 fases en un impacto. En qué orden ocurren?", ru: "Воздействие имеет 4 фазы. В каком порядке они происходят?" },
        options: [
            { es: "Contacto, Volteo, Proyección y Arrastre.", ru: "Контакт, переворот, проекция и перетаскивание." },
            { es: "Volteo, Contacto, Proyección y Arrastre.", ru: "Флип, контакт, проекция и перетаскивание." },
            { es: "Volteo, Arrastre, Proyección y Contacto.", ru: "Переворот, перетаскивание, проекция и контакт." },
            { es: "Arrastre, Volteo, Contacto y Proyección", ru: "Перетаскивание, переворот, контакт и проекция" },
        ],
        correctIndex: 0
    },

    {
        text: { es: "El cruce de peatones debe realizarlo por la senda peatonal y, si no hubiese, ir por donde se le de la gana.", ru: "На пешеходной дорожке необходимо сделать пешеходный переход, а если его нет, идите куда хотите." },
        correctIndex: 1,
        options: [
            { es: "Correcto, los vehículos percibirán mi presencia y le darán prioridad a mi vida.", ru: "Верно, машины почувствуют мое присутствие и отдадут приоритет моей жизни." },
            { es: "Incorrecto, solo debo curzar por donde los vehículos me puedan ver mejor y anticipen/esperen mi presencia.", ru: "Неверно, мне следует ехать только там, где транспорт меня лучше видит и предвидит/ожидает моего присутствия." }
        ]
    },

    {
        text: { es: "Si un vehículo tiene luz verde y va a girar para ingresar a otra vía, quien conduce tiene la obligación de frenar y ceder el paso, en el caso de que haya peatones cruzando", ru: "Если транспортное средство имеет зеленый свет и собирается повернуть на другую дорогу, водитель обязан затормозить и уступить дорогу в случае перехода пешеходов." },
        options: [
            { es: "Incorrecto. El vehículo al ser más grande y pesado debe ser respetado y los peatones deben hacer una reberencia y hacerse a un lado.", ru: "Неверно. Транспортное средство, поскольку оно больше и тяжелее, требует уважения, а пешеходы должны кланяться и отходить в сторону." },
            { es: "Correcto. El peatón tiene prioridad!", ru: "Правильный. Пешеход имеет приоритет!" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "En calles sin semáforo se debe ceder siempre el paso a peatones siempre que deseen cruzar", ru: "На улицах без светофоров вы всегда должны уступать дорогу пешеходам, когда они хотят перейти дорогу." },
        options: [
            { es: "Falso. Si ya voy en marcha no voy a frenar para dejar pasar porque pierdo tiempo.", ru: "Фальшивый. Если я уже двигаюсь, я не буду тормозить, чтобы пропустить дорогу, потому что теряю время." },
            { es: "Correcto. El peatón tiene prioridad!", ru: "Правильный. Пешеход имеет приоритет!" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Qué indican las sendas peatonales en rojo?", ru: "Что обозначают пешеходные дорожки, выделенные красным?" },
        options: [
            { es: "El inicio de una zona donde la velocidad máxima está limitada a 30km/h para disminuir la cantidad de siniestros.", ru: "Начало участка, где максимальная скорость ограничена до 30 км/ч, чтобы уменьшить количество аварий." },
            { es: "El inicio de una zona con ingreso prohibido / limitado", ru: "Начало зоны с запрещенным/ограниченным входом" },
            { es: "La presencia de una edificación escolar", ru: "Наличие школьного здания" }
        ],
        image:"/source6/zona30.jpg",
        correctIndex: 0
    },

    {
        text: { es: "Qué significa la delimitación amarilla en esta imagen?", ru: "Что означает желтая граница на этом изображении?" },
        image:"/source6/cajones-amarillos.jpg",
        options: [
            { es: "zona reservada para la detención de los vehículos de transporte colectivo de pasajeros/as", ru: "территория, отведенная для задержания транспортных средств коллективного пассажирского транспорта" },
            { es: "zona reservada para la detención de vehículos de emergencia", ru: "территория, отведенная для задержания машин скорой помощи" },
            { es: "zona de carga y descarga de camiones", ru: "участок погрузки и разгрузки грузовиков" }
        ],
        correctIndex: 0
    },

    {
        text: { es: "Se puede estacionar o detenerse en esta zona amarilla?", ru: "Можете ли вы припарковаться или остановиться в этой желтой зоне?" },
        image:"/source6/cajones-amarillos.jpg",
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Qué indica el rombo blanco en esta foto?", ru: "Что обозначает белый ромб на этом фото?" },
        image:"/source6/carril-exclusivo.jpg",
        options: [
            { es: "Es una señal para indicar la reducción de velocidad obligatoria", ru: "Это знак, указывающий на обязательное снижение скорости." },
            { es: "Indica que es un carril de uso exclusivo para un tipo de vehículo específico", ru: "Указывает, что это полоса, предназначенная исключительно для использования определенным типом транспортных средств." },
            { es: "Elemento decorativo para embellecer la calzada", ru: "Декоративный элемент для украшения дороги" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Los vehículos particulares que utilicen una cochera cuyo ingreso sea a través de un carril exclusivo deben portar un permiso de acceso.", ru: "Частные транспортные средства, использующие гараж, въезд в который осуществляется по отдельной полосе, должны иметь разрешение на доступ." },
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 0
    },

    {
        text: { es: "El ingreso de vehículos particulares con permiso de acceso a cocheras por parriles exclusivos...", ru: "Въезд частных автомобилей с разрешением на въезд в гаражи через эксклюзивные парковки..." },
        options: [
            { es: "... debe realizarse en la intersección inmediata anterior a la zona de acceso o de detención prevista.", ru: "...должно осуществляться на перекрестке, непосредственно предшествующем запланированному въезду или зоне остановки." },
            { es: "... puede realizarse por cualquier intersección y utilizar dicha vía hasta llegar a su cochera.", ru: "...можно сделать на любом перекрестке и использовать эту дорогу, пока не доберетесь до гаража." }, 
        ],
        correctIndex: 0
    },

    {
        text: { es: "Qué indica la senda de color rojo en esta imagen?", ru: "Что обозначает красный путь на этом изображении?" },
        options: [
            { es: "indica una advertencia para reducir la velocidad y ceder el paso", ru: "указывает на предупреждение о необходимости замедлиться и уступить дорогу" },
            { es: "indica que allí hay un cruce de Metrobus", ru: "указывает на то, что здесь есть переезд метробуса." },
            { es: "indica que allí hay una bicisenda especial", ru: "указывает на то, что там есть специальная велосипедная дорожка" }, 
        ],
        correctIndex: 1,
        image:"/source6/metrobus.jpg"
    },

    {
        text: { es: "La conducción en la Ciudad Autónoma de Buenos Aires, al igual que todas las conductas al movilizarse en la vía pública, debe ajustarse a la norma establecida en la Ley...", ru: "Вождение автомобиля в автономном городе Буэнос-Айрес, как и все действия при движении по дорогам общего пользования, должно соответствовать нормам, установленным Законом..." },
        options: [
            { es: "1248", ru: "1248" },
            { es: "2418", ru: "2418" },
            { es: "2148", ru: "2148" } 
        ],
        correctIndex:2
    },

    {
        text: { es: "En el marco de la responsabilidad legal, en qué consiste la \"Responsabilidad administrativa\"?", ru: "Что в рамках юридической ответственности включает в себя «Административная ответственность»?" },
        options: [
            { es: "Es aquella en la que no hay daños ni lesiones. Se trata de multas o faltas de tránsito, que pueden ser leves o graves", ru: "Это тот, в котором нет никаких повреждений или травм. Это штрафы или нарушения правил дорожного движения, которые могут быть незначительными или серьезными." },
            { es: "Se trata de una conducta antijurídica que es considerada como cuasidelito.", ru: "Это незаконное поведение, которое считается квазипреступлением." },
            { es: "Es la obligación, que recae sobre una persona, de reparar el daño ocasionado a otra por medio de un resarcimiento económico", ru: "Это обязанность возместить ущерб, причиненный другому лицу, посредством экономической компенсации." },
            { es: "Es la consecuencia jurídica de la realización de un delito descripto en el código penal, que provocó lesiones o puso en peligro la integridad física de otras personas o daños de un bien material", ru: "Это юридическое последствие совершения преступления, предусмотренного Уголовным кодексом, повлекшего телесные повреждения или создавшего угрозу физической неприкосновенности других людей или причинение ущерба материальному имуществу." }
        ],
        correctIndex: 0
    },

    {
        text: { es: "En el marco de la responsabilidad legal, en qué consiste la \"Responsabilidad civil\"?", ru: "Что же включает в себя «гражданская ответственность» в рамках юридической ответственности?" },
        options: [
            { es: "Es aquella en la que no hay daños ni lesiones. Se trata de multas o faltas de tránsito, que pueden ser leves o graves", ru: "Это тот, в котором нет никаких повреждений или травм. Это штрафы или нарушения правил дорожного движения, которые могут быть незначительными или серьезными." },
            { es: "Se trata de una conducta antijurídica que es considerada como cuasidelito.", ru: "Это незаконное поведение, которое считается квазипреступлением." },
            { es: "Es la obligación, que recae sobre una persona, de reparar el daño ocasionado a otra por medio de un resarcimiento económico", ru: "Это обязанность возместить ущерб, причиненный другому лицу, посредством экономической компенсации." },
            { es: "Es la consecuencia jurídica de la realización de un delito descripto en el código penal, que provocó lesiones o puso en peligro la integridad física de otras personas o daños de un bien material", ru: "Это юридическое последствие совершения преступления, предусмотренного Уголовным кодексом, повлекшего телесные повреждения или создавшего угрозу физической неприкосновенности других людей или причинение ущерба материальному имуществу." }
        ],
        correctIndex: 2
    },

    {
        text: { es: "En qué consiste la negligencia?", ru: "В чем заключается небрежность?" },
        options: __formas_juridicas__,
        correctIndex: 0
    },

    {
        text: { es: "En qué consiste la imprudencia?", ru: "В чем состоит безрассудство?" },
        options: __formas_juridicas__,
        correctIndex: 1
    },

    {
        text: { es: "En qué consiste la impericia?", ru: "В чем заключается некомпетентность?" },
        options: __formas_juridicas__,
        correctIndex: 2
    },

    {
        text: { es: "Conductor/a principiante: Durante e los primeros 6 meses, no podrán circular por arterias donde se permitan velocidades superiores a:", ru: "Начинающий водитель: В течение первых 6 месяцев он не сможет ездить по артериям, где скорость выше:" },
        options: [
            { es: "70 km/h", ru: "70 км/ч" },
            { es: "90 km/h", ru: "90 км/ч" },
            { es: "120 km/h", ru: "120 км/ч" }
        ],
        correctIndex: 0,
        image:"/source6/P.jpg"
    },

    {
        text: { es: "Conductor/a principiante: Durante los primeros 2 años, cuánto es el máximo permitido de alcohol por litro de sangre permitido para circular?", ru: "Начинающий водитель: Какое максимальное количество алкоголя на литр крови разрешено при вождении в течение первых 2 лет?" },
        options: [
            { es: "0,0 gramos", ru: "0,0 грамм" },
            { es: "0,1 gramos", ru: "0,1 грамм" },
            { es: "0,05 gramos", ru: "0,05 грамм" }
        ],
        correctIndex: 0,
        image:"/source6/P.jpg"
    },

    {
        text: { es: "La Cédula de identificación del vehículo...", ru: "Паспорт автомобиля...." },
        options: [
            { es: "A) Certifica que quien conduce sea el dueño/a del vehículo o tenga autorización para usarlo", ru: "А) Подтвердить, что водитель является владельцем транспортного средства или имеет разрешение на его использование." },
            { es: "B) Certifica que el vehículo esté habilitado para circular", ru: "Б) Удостоверяет, что транспортное средство имеет право на движение." },
            { es: "C) Reemplaza la cédula verde, azul, marrón y rosa que antes emitía el DNRPA", ru: "C) Заменяет зеленый, синий, коричневый и розовый идентификатор, ранее выданный DNRPA." },
            { es: "A y C", ru: "А и С" },
            { es: "B y C", ru: "Б и С" },
            { es: "A, B y C", ru: "А, Б и С" }
        ],
        correctIndex: 3,
        image:"/source6/cedula-vehiculo.jpg"
    },

    {
        text: { es: "Si un vehículo posee equipo de GNC, ¿debe llevar la cédula de identificación de dicho equipo?", ru: "Если транспортное средство оснащено оборудованием, работающим на сжатом природном газе, должно ли оно иметь удостоверение личности для такого оборудования?" },
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No hace falta", ru: "Это не обязательно" }
        ],
        correctIndex: 0,
        image:"/source6/gnc.jpg"
    },

    {
        text: { es: "Qué debe cubrir, como mínimo, la póliza de seguro de un vehículo?", ru: "Что как минимум должен покрывать полис страхования транспортного средства?" },
        options: [
            { es: "daños causados a terceras personas, sean o no transportadas.", ru: "ущерб, причиненный третьим лицам, независимо от того, транспортировались они или нет." },
            { es: "daños causados a edificaciones y vehículos de terceros", ru: "Ущерб, причиненный зданиям и транспортным средствам третьих лиц" },
            { es: "daños causados al propio vehículo por impericia del conductor", ru: "ущерб, причиненный самому транспортному средству из-за некомпетентности водителя" }
        ],
        correctIndex: 0
    },

    {
        text: { es: "Qué ley establece la obligatoriedad de la Verificación Técnica Vehicular?", ru: "Каким законом установлена ​​обязательность технического осмотра транспортного средства?" },
        options: [
            { es: "la 2652", ru: "2652" },
            { es: "la 2265", ru: "2265" }, 
            { es: "la 2562", ru: "2562" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "La primer VTV para automóviles de uso particular radicados en CABA, cuándo es obligatoria?", ru: "Первый VTV для частных автомобилей расположен в CABA, когда он станет обязательным?" },
        options: [
            { es: "A) cuando el vehículo tiene más de 3 años de antiguedad", ru: "А) когда транспортному средству более 3 лет" },
            { es: "B) cuando el vehículo tiene más de 60 mil kilómetros", ru: "Б) при пробеге автомобиля более 60 тысяч километров" },
            { es: "C) La VTV no es obligatoria", ru: "В) ВТВ не является обязательным" },
            { es: "D) la A y la B", ru: "Г) А и Б" }
        ],
        correctIndex: 3
    },

    {
        text: { es: "Según las siguientes patentes, en qué mes del año les corresponde realizar la VTV?", ru: "Согласно следующим патентам, в каком месяце года следует проводить ВТВ?" },
        image:"/source6/patente-vtv.jpg",
        options: [
            { es: "Octubre", ru: "Октябрь" },
            { es: "Enero", ru: "январь" },
            { es: "Marzo", ru: "Маршировать" },
            { es: "Abril", ru: "апрель" }
        ],
        correctIndex: 2
    },

    {
        text: { es: "En el caso que el resultado de una VTV sea \"Condicional\" y se hubiesen encontrados defectos, con qué plazo contamos para arreglarlos?", ru: "В случае, если результат ВТВ «Условный» и обнаружены дефекты, какой срок мы имеем на их устранение?" },
        options: [
            { es: "30 días hábiles", ru: "30 рабочих дней" },
            { es: "60 días hábiles", ru: "60 рабочих дней" },
            { es: "90 días hábiles", ru: "90 рабочих дней" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Según la Ley 3708, todo vehículo radicado en CABA está obligado a grabar sus autopartes en el plazo de cuántos días luego de su patentamiento?", ru: "Согласно Закону 3708, каждое транспортное средство, находящееся в CABA, обязано зарегистрировать свои автозапчасти в течение скольких дней после его регистрации?" },
        options: [
            { es: "30 días", ru: "30 дней" },
            { es: "60 días", ru: "60 дней" },
            { es: "90 días", ru: "90 дней" }
        ],
        correctIndex: 0,
        image:"/source6/autoparte.jpg"
    },

    {
        text: { es: "Cómo proceder ante un siniestro vial? Qué pasos se deben seguir?", ru: "Как действовать в случае дорожно-транспортного происшествия? Какие шаги следует предпринять?" },
        options: [
            { es: "Alertar, Socorrer y Proteger", ru: "Оповещение, помощь и защита" },
            { es: "Proteger, Alertar y Socorrer", ru: "Защищайте, предупреждайте и помогайте" },
            { es: "Socorrer, Proteger y Alertar", ru: "Помощь, защита и оповещение" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Cuántos puntos asigna por primera vez el \"Sistema de Evaluación Permanente de Conductores\" o \"Scoring\" ?", ru: "Сколько баллов «Постоянная система оценки водителей» или «Скоринг» присваивает впервые?" },
        options: [
            { es: "10 puntos", ru: "10 баллов" },
            { es: "20 puntos", ru: "20 очков" },
            { es: "30 puntos", ru: "30 очков" },
        ],
        correctIndex:1
    },

    {
        text: { es: "Sí frente a inspecciones realizadas por agentes de tránsito en la vía pública, se llegara a comprobar que la persona alcanzó los 0 puntos de \"Scoring\", se le deberá retener la licencia y se le entregará en su lugar una Boleta de Citación, que la habilitará a conducir sólo por un plazo máximo de...", ru: "Если в ходе проверок, проводимых сотрудниками ГИБДД на дорогах общего пользования, будет подтверждено, что лицо набрало 0 «зачетных» баллов, то водительское удостоверение необходимо сохранить и вместо него выдать пропуск, который позволит ему управлять автомобилем только в течение максимального периода..." },
        options: [
            { es: "1 día", ru: "1 день" },
            { es: "3 días", ru: "3 дня" },
            { es: "10 días", ru: "10 дней" },
            { es: "30 días", ru: "30 дней" }
        ],
        correctIndex:1
    },

    {
        text: { es: "Segpun la Ley 2148, si un semáforo está en verde pero una fila de conos nos impiden el paso, debemos avanzar?", ru: "Согласно Закону 2148, если светофор горит зеленым, но ряд конусов мешает нам проехать, стоит ли двигаться вперед?" },
        options: [
            { es: "Sí, el semáforo en verde nos lo permite. A pisar conos!", ru: "Да, зеленый свет позволяет нам это сделать. Давайте наступим на шишки!" },
            { es: "No, las señales transitorias tienen prioridad por sobre el semáforo", ru: "Нет, временные сигналы имеют приоритет перед светофорами." }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Qué está indicando la autoridad de control en esta imagen?", ru: "Что указывает контролирующий орган на этом изображении?" },
        options: [
            { es: "Que detengamos el vehículo", ru: "Давайте остановим машину" },
            { es: "Qué nos alejemos", ru: "Давай уйдем" },
            { es: "Que avancemos", ru: "давайте двигаться вперед" }
        ],
        correctIndex:2,
        image:"/source6/sign1.jpg"
    },

    {
        text: { es: "Qué está indicando la autoridad de control en esta imagen?", ru: "Что указывает контролирующий орган на этом изображении?" },
        options: [
            { es: "Que avanzemos hacia él", ru: "Можем ли мы двигаться к этому" },
            { es: "Que nos preparemos para acelerar a fondo", ru: "Давайте подготовимся к полному ускорению" },
            { es: "Que nos detengamos", ru: "давайте остановимся" },
            { es: "Nos está saludando", ru: "Он приветствует нас" }
        ],
        correctIndex:2,
        image:"/source6/sign2.jpg"
    },

    {
        text: { es: "Un vehículo en el carríl derecho en esta imagen podría pasar al carril izquierdo?", ru: "Может ли транспортное средство, находящееся в правой полосе на этом изображении, перестроиться в левую полосу?" },
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" }
        ],
        correctIndex:1,
        image:"/source6/linea.jpg"
    },

    {
        text: { es: "La siguiente señal es preventiva o reglamentaria?", ru: "Является ли следующий знак профилактическим или регулирующим?" },
        options: [
            { es: "Preventiva", ru: "Профилактический" },
            { es: "Reglamentaria", ru: "Регуляторный" }
        ],
        correctIndex: 0,
        image:"/source6/senal.jpg"
    },

    {
        text: { es: "Qué significa si un vehículo en movimiento tiene las balizas encendidas, emplea la bocina en forma intermitente y el conductor o un pasajero agita un pañuelo?", ru: "Что означает, если на движущемся транспортном средстве включены проблески, периодически подается звуковой сигнал, а водитель или пассажир машет носовым платком?" },
        options: [
            { es: "Que argentina ganó el mundial", ru: "Что Аргентина выиграла чемпионат мира" },
            { es: "Que se encuentra en una emergencia médica y está pidiendo prioridad de paso", ru: "Кто находится в неотложной медицинской помощи и запрашивает приоритетный проход" } 
        ],
        correctIndex: 1
    },

    {
        text: { es: "Para darle paso a una ambulancia en emergencia, estando en una vía de doble sentido, cómo deben apartarse los vehículos?", ru: "Чтобы уступить дорогу машине скорой помощи в экстренной ситуации, находясь на дороге с двусторонним движением, как транспортным средствам следует отойти в сторону?" },
        options: [
            { es: "Deben girar hacia sus respectivas derechas", ru: "Они должны повернуть направо" },
            { es: "Debemos girar hacia sus respectivas izquierdas", ru: "Мы должны повернуть налево" },
            { es: "Deben girar hacia el carril en dirección opuesta al vehículo de emergencia", ru: "Им необходимо повернуть на полосу, противоположную машине скорой помощи." }
        ],
        correctIndex: 0,
        image:"/source6/ambu1.jpg"
    },

    {
        text: { es: "Para darle paso a una ambulancia que circula por una vía de dos carriles con un mismo sentido, cómo deben apartarse los vehículos?", ru: "Как следует разъехаться в сторону, чтобы уступить дорогу машине скорой помощи, едущей по двухполосной дороге в попутном направлении?" },
        options: [
            { es: "Deben apartarse hacia el carril izquierdo", ru: "Они должны перестроиться в левый ряд" },
            { es: "Deben apartarse hacia el carril derecho", ru: "Они должны перестроиться в правую полосу." },
            { es: "Deben girar en la dirección a su banquina más próxima", ru: "Они должны повернуться в сторону ближайшего плеча." }, 
        ],
        correctIndex: 2,
        image:"/source6/ambu2.jpg"
    },

    {
        text: { es: "Para darle paso a una ambulancia que circula por una vía de 3 carriles con un mismo sentido, cómo deben apartarse los vehículos?", ru: "Как должны отойти в сторону автомобили скорой помощи, едущие по трехполосной дороге в попутном направлении, чтобы уступить дорогу машине скорой помощи?" },
        options: [
            { es: "Deben apartarse hacia el carril izquierdo", ru: "Они должны перестроиться в левый ряд" },
            { es: "Deben apartarse hacia el carril derecho", ru: "Они должны перестроиться в правую полосу." },
            { es: "El del carril izquierdo debe apartarse a su izquierda y los demás a sus derechas", ru: "Тот, кто находится в левой полосе, должен двигаться слева от вас, а остальные — справа." }, 
        ],
        correctIndex: 2,
        image:"/source6/ambu3.jpg"
    },

    {
        text: { es: "En una intersección, si el semaforo está en amarillo y aún no iniciaste el cruce, qué debes hacer?", ru: "Если на перекрестке горит желтый свет светофора, а вы еще не начали переход, что делать?" },
        options: [
            { es: "Detenerme", ru: "останови меня" },
            { es: "Apurarme a cruzar", ru: "Спешите пересечь" } 
        ],
        correctIndex: 0
    },

    {
        text: { es: "En una intersección no semaforizada donde el cruce es entre una avenida y una calle, quién tiene prioridad de paso si tu vehículo viene por la calle?", ru: "Кто имеет право проезда на нерегулируемом перекрестке между проспектом и улицей, если ваш автомобиль движется по улице?" },
        options: [ 
            { es: "El vehículo que viene por la avenida, sea cual sea la mano del tránsito", ru: "Транспортное средство движется по проспекту независимо от направления движения." },
            { es: "Mi vehículo, si estoy de la mano derecha del tránsito de la avenida", ru: "Мой автомобиль, если я нахожусь на правой стороне проспекта" },
            { es: "Es indistinto", ru: "Это нечетко" }
        ],
        correctIndex: 0 
    },

    {
        text: { es: "Es correcta esta trayectoría al circular por esta rotonda?", ru: "Правильный ли этот путь при проезде через эту кольцевую развязку?" },
        options: [
            { es: "No", ru: "Нет" },
            { es: "Sí", ru: "Ага" }
        ],
        correctIndex: 0,
        image:"/source6/rotonda.jpg"
    },

    {
        text: { es: "Quién tiene prioridad de paso en esta imagen que muestra un vehículo descendiendo y otro por realizar un ascenso a una pendiente?", ru: "Кто имеет право проезда на этом изображении, на котором изображен автомобиль, спускающийся по склону, и другой, собирающийся подняться на склон?" },
        options: [
            { es: "El vehículo que esta por realizar el ascenso", ru: "Транспортное средство, которое собирается совершить восхождение" },
            { es: "El vehículo que está descendiendo", ru: "Транспортное средство, которое спускается" }
        ],
        correctIndex: 0,
        image:"/source6/prioridad.jpg"
    },

    {
        text: { es: "Qué vehículo tiene prioridad de paso en esta imagen?", ru: "Какое транспортное средство имеет право проезда на этом изображении?" },
        options: [
            { es: "El vehículo gris", ru: "Серый автомобиль" },
            { es: "El vehículo rojo", ru: "Красный автомобиль" }
        ],
        correctIndex: 0,
        image:"/source6/prioridad2.jpg"
    },

    {
        text: { es: "Se permite la modificación de la potencia o el tipo de luces del auto una vez adquirido?", ru: "Разрешено ли изменение мощности или типа фар автомобиля после его приобретения?" },
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Al estar próximos a una detención para estacionar el vehículo, qué luces debemos encender para indicar esta intención?", ru: "Какие огни следует включить, подъезжая к остановке для парковки автомобиля, чтобы обозначить это намерение?" },
        options: [
            { es: "Las luces altas", ru: "Основные моменты" },
            { es: "Las luces de posisionamiento", ru: "Позиционирующие огни" },
            { es: "Las luces bajas", ru: "Низкий свет" },
            { es: "Las balizas", ru: "Маяки" }
        ],
        correctIndex: 3
    },

    {
        image:"/source6/car-lights.jpg",
        text: { es: "Dónde están ubicadas las luces bajas?", ru: "Где находится ближний свет?" },
        options: "12345".split("").map(n=>({ es: `En (${n})`, ru: `В (${n})` })),
        correctIndex: 2
    },

    {
        image:"/source6/car-lights.jpg",
        text: { es: "Dónde están ubicadas las luces rompe niebla?", ru: "Где находятся противотуманные фары?" },
        options: "12345".split("").map(n=>({ es: `En (${n})`, ru: `В (${n})` })),
        correctIndex: 4
    },

    {
        image:"/source6/car-lights.jpg",
        text: { es: "Dónde están ubicadas las luces de giro/balizas?", ru: "Где расположены поворотники/маяки?" },
        options: "12345".split("").map(n=>({ es: `En (${n})`, ru: `В (${n})` })),
        correctIndex: 3
    },

    {
        image:"/source6/car-lights2.jpg",
        text: { es: "Dónde están ubicadas las luces de giro/balizas?", ru: "Где расположены поворотники/маяки?" },
        options: "12345".split("").map(n=>({ es: `En (${n})`, ru: `В (${n})` })),
        correctIndex: 0
    },

    {
        image:"/source6/car-lights2.jpg",
        text: { es: "Dónde están ubicadas las luces de retroceso", ru: "Где расположены резервные фонари?" },
        options: "12345".split("").map(n=>({ es: `En (${n})`, ru: `В (${n})` })),
        correctIndex: 1
    },

    {
        image:"/source6/car-lights2.jpg",
        text: { es: "Dónde están ubicadas las luces de freno principales", ru: "Где расположены основные стоп-сигналы?" },
        options: "12345".split("").map(n=>({ es: `En (${n})`, ru: `В (${n})` })),
        correctIndex: 4
    },

    {
        image:"/source6/car-lights2.jpg",
        text: { es: "Dónde está ubicada la tercer luz de freno?", ru: "Где находится третий стоп-сигнал?" },
        options: "12345".split("").map(n=>({ es: `En (${n})`, ru: `В (${n})` })),
        correctIndex: 3
    },

    {
        text: { es: "Cuál es la velocidad mínima en autopistas?", ru: "Какая минимальная скорость на автомагистралях?" },
        options: [
            { es: "60 km/h", ru: "60 км/ч" },
            { es: "70 km/h", ru: "70 км/ч" },
            { es: "80 km/h", ru: "80 км/ч" }
        ],
        correctIndex: 0
    },

    {
        text: { es: "Cuántos metros, como mínimo, debemos circular por el carril más cercano al lado al que deseamos girar?", ru: "Сколько хотя бы метров нам следует проехать по полосе, ближайшей к той стороне, в которую мы хотим повернуть?" },
        options: [
            { es: "10 metros", ru: "10 метров" },
            { es: "30 metros", ru: "30 метров" },
            { es: "50 metros", ru: "50 метров" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Si un vehículo sobrepasa a otro vehículo que circula en otro carril, cómo se llama la maniobra?", ru: "Как называется маневр, если транспортное средство обгоняет другое транспортное средство, движущееся по другой полосе?" },
        options: [
            { es: "Adelantamiento", ru: "Обгон" },
            { es: "Sobrepaso", ru: "Переопределить" }
        ],
        correctIndex: 0
    },

    {
        text: { es: "Si un vehículo sobrepasa a otro vehículo que tiene en frente utilizando otro carril, cómo se llama la maniobra?", ru: "Как называется маневр, если транспортное средство обгоняет идущее впереди транспортное средство по другой полосе движения?" },
        options: [
            { es: "Adelantamiento", ru: "Обгон" },
            { es: "Sobrepaso", ru: "Переопределить" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Cómo se le denomina al carril resaltado en esta imagen?", ru: "Как называется полоса, выделенная на этом изображении?" },
        options: [
            { es: "Carril de aceleración", ru: "полоса ускорения" },
            { es: "Carril de desaceleración", ru: "полоса замедления" },
            { es: "Carril de empalme", ru: "Сращивание рельс" },
            { es: "Carril alterno", ru: "Альтернативная полоса" }
        ],
        correctIndex: 1,
        image:"/source6/carril-salida.jpg"
    },

    {
        text: { es: "Cuál es la velocidad máxima en la que debería adecuarse el vehículo en esta imagen dada la siguiente situación de niebla ?", ru: "Какова максимальная скорость, с которой транспортное средство на этом изображении должно адаптироваться к следующей ситуации тумана?" },
        image:"/source6/niebla.jpg",
        options: [
            { es: "a la velocidad máxima que la vía permita", ru: "на максимальной скорости, которую позволяет дорога" },
            { es: "a 60 km/h", ru: "на скорости 60 км/ч" },
            { es: "a 30 km/h", ru: "на скорости 30 км/ч" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Si un conductor detiene su vehículo al costado de la vía, se baja del mismo y se dirije hacia un departamento donde comienza una conversación que se extiende por más de 2 minutos con un vecino, el vehículo se encuentra en...", ru: "Если водитель останавливает свой автомобиль на обочине, выходит из него и направляется в сторону квартиры, где начинает разговор, продолжающийся более 2 минут, с соседом, то автомобиль находится в..." },
        options: [
            { es: "Detención", ru: "Задержание" },
            { es: "Estacionado (y es motivo de infracción)", ru: "Припаркован (и является поводом для нарушения)" } 
        ],
        correctIndex: 1
    },

    {
        text: { es: "Qué distancia aproximada debe dejar un vehículo con respecto al cordón de la vereda al estacionarlo?", ru: "На каком примерно расстоянии автомобиль должен отъехать от обочины при парковке?" },
        options: [
            { es: "10 centímetros", ru: "10 сантиметров" },
            { es: "20 centímetros", ru: "20 сантиметров" },
            { es: "50 centímetros", ru: "50 сантиметров" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "El siguiente vehículo se encuentra bien estacionado si está en frente de su casa?", ru: "Правильно ли припаркован следующий автомобиль, если он находится перед вашим домом?" },
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" }
        ],
        correctIndex: 1,
        image:"/source6/estacionado.jpg"
    },

    {
        text: { es: "Si tuvieras que estacionar tu vehículo en una pendiente descendente, cómo deberías dejar posisionadas las ruedas del auto?", ru: "Если вам пришлось припарковать автомобиль на уклоне, как следует расположить колеса автомобиля?" },
        options: [
            { es: "orientadas hacia el cordón de la vereda", ru: "лицом к обочине" },
            { es: "orientardas hacia el centro de la calzada", ru: "ориентирован на центр дороги" },
            { es: "Es indistinto, el freno de mano es suficiente", ru: "Не беда, ручника достаточно" }
        ],
        correctIndex:0
    },

    {
        text: { es: "En CABA, a menos que una señal que indique lo contrario, en una calle de un solo sentido, dónde se puede estacionar generalmente?", ru: "Где в CABA обычно можно припарковаться на улице с односторонним движением, если на знаке не указано иное?" },
        options: [
            { es: "Sobre la acera izquierda", ru: "На левом тротуаре" },
            { es: "Sobre la acera derecha", ru: "На правом тротуаре" },
            { es: "Ninguna", ru: "Никто" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Complete: Está prohibido conducir cualquier tipo de vehículo con más de ______ gramos de alcohol por litro de sangre.", ru: "Полный: Запрещается управлять транспортными средствами любого типа с содержанием алкоголя более ______ граммов на литр крови." },
        options: [
            { es: "0.2", ru: "0,2" },
            { es: "0.5", ru: "0,5" },
            { es: "1.0", ru: "1.0" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "En un procedimiento de alcoholemia, cuál de las siguientes opciones resultaría en la retención de la licencia de conducir del conductor?", ru: "Что из перечисленного ниже приведет к лишению водительских прав при проведении алкотестерной процедуры?" },
        options: [
            { es: "Poseer más de 0.5 g/l de alcohol en sangre", ru: "Наличие более 0,5 г/л алкоголя в крови." },
            { es: "Negarse a realizar una prueba de alcoholemia", ru: "Отказ от прохождения теста на алкотестер" },
            { es: "Todas las anteriores", ru: "Все вышеперечисленное" }
        ],
        correctIndex:2
    },

    //TODO... pag 96
    {
        text: { es: "Dormir pocas horas tiene influencia en el rendimiento intelectual del conductor?", ru: "Влияет ли несколько часов сна на интеллектуальную работоспособность водителя?" },
        options: [
            { es: "No, conozco un amigo que duerme 2 horas y maneja bien.", ru: "Нет, я знаю друга, который спит по 2 часа и хорошо водит машину." },
            { es: "Sí, también dificulta la concentración y la utilización de la memoria.", ru: "Да, это также мешает сконцентрироваться и использовать память." }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Si se reparte la atención entre la tarea principal (conducir) y otras secundarias se...", ru: "Если внимание разделено между основной задачей (вождением автомобиля) и другими второстепенными задачами,..." },
        options: [
            { es: "... ahorra tiempo para hacer más cosas.", ru: "...экономьте время, чтобы сделать больше." },
            { es: "... muestra destreza al volante al requerir menos atención para conducir.", ru: "... демонстрирует навыки вождения, требуя меньше внимания при вождении." },
            { es: "... resta capacidad de respuesta frente a imprevistos.", ru: "...снижает способность реагировать на непредвиденные события." } 
        ],
        correctIndex: 2
    },

    {
        text: { es: "Cuál de las siguientes actitudes al volante NO es deseada?", ru: "Какое из следующих отношений за рулем НЕжелательно?" },
        options: [
            { es: "Tolerante", ru: "Толерантный" },
            { es: "Solidario", ru: "Солидарный" },
            { es: "Exhibicionista", ru: "Эксгибиционист" },
            { es: "Prudente", ru: "Благоразумный" }
        ],
        correctIndex:2
    },

    {
        text: { es: "Cada vez que se deba hacer uso de un vehículo, qué componentes se deben verificar estén en correcto funcionamiento y nivel?", ru: "Каждый раз, когда транспортное средство необходимо использовать, какие компоненты необходимо проверять на правильность работы и уровень?" },
        options: [
            { es: "Nivel de aceite", ru: "Уровень масла" },
            { es: "Nivel del líquido refrigerante", ru: "Уровень охлаждающей жидкости" },
            { es: "Estado del limpiaparabrisas y líquido", ru: "Стеклоочиститель и состояние жидкости" },
            { es: "Luces", ru: "Свет" },
            { es: "Sistema de frenos (líquido y pastillas).", ru: "Тормозная система (жидкость и колодки)." },
            { es: "Neumáticos (estado, dibujo, presión y vencimiento)", ru: "Шины (состояние, протектор, давление и срок годности)" },
            { es: "Batería", ru: "Батарея" },
            { es: "Todas las anteriores", ru: "Все вышеперечисленное" }
        ],
        correctIndex: 7
    },

    {
        text: { es: "El Sistema de Frenos ABS es obligatorio?", ru: "Обязательно ли наличие тормозной системы ABS?" },
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" }
        ],
        correctIndex: 1
    },

    {
        text: { es: "Cuál de los siguientes factores podría incrementar de forma no deseada la distancia de frenado de un vehículo?", ru: "Какой из следующих факторов может нежелательным образом увеличить тормозной путь автомобиля?" },
        options: [
            { es: "Baja presión de los neumáticos", ru: "Низкое давление в шинах" },
            { es: "Amortiguadores en mal estado", ru: "Амортизаторы в плохом состоянии" },
            { es: "Neumáticos nuevos", ru: "Новые шины" }
        ],
        correctIndex:1
    },

    {
        text: { es: "Qué sistema del vehículo está encargado de garantizar la correcta maniobra del vehículo?", ru: "Какая система автомобиля отвечает за обеспечение правильного маневрирования автомобиля?" },
        options: [
            { es: "El Sistema de suspensión", ru: "Система подвески" },
            { es: "El sistema de dirección", ru: "Система рулевого управления" }, 
        ],
        correctIndex:1
    },

    {
        text: { es: "El siguiente neumático, se encuentra en condiciones para circular?", ru: "Находится ли следующая шина в пригодном для эксплуатации состоянии?" },
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" }
        ],
        correctIndex:1,
        image:"/source6/neumatico.jpg"
    },

    {
        text: { es: "Qué neumático de los que se muestran en la imagen posee una presión excesiva?", ru: "В какой шине, показанной на рисунке, имеется избыточное давление?" },
        options: [
            { es: "A", ru: "К" },
            { es: "B", ru: "б" },
            { es: "C", ru: "с" }
        ],
        correctIndex:1,
        image:"/source6/naumaticos.jpg" //lpm lo escribí mal...
    },

    {
        text: { es: "El siguiente conductor se encuentra sentado de forma segura para conducir?", ru: "Сидит ли следующий водитель безопасно для вождения?" },
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" } 
        ],
        correctIndex:1,
        image:"/source6/apoyacabeza.jpg"
    },

    {
        text: { es: "Según la Ley Nº 5294, es correcta la forma en la que la mujer en esta imagen lleva a su hijo?", ru: "Согласно Закону № 5294, правильно ли женщина на этом изображении носит своего ребенка?" },
        options: [
            { es: "Sí, ya que no hay nada más fuerte que el abrazo de una madre.", ru: "Да, ведь нет ничего сильнее материнских объятий." },
            { es: "No, el bebé debe viajar atrás y estar sujeto a algún sistema de retención infantil.", ru: "Нет, ребенок должен путешествовать сзади и быть закреплен в детской удерживающей системе." } 
        ],
        correctIndex:1,
        image:"/source6/baby.jpg"
    },

    {
        text: { es: "Al viajar con mascotas, dónde se las debe ubicar?", ru: "Когда вы путешествуете с домашними животными, где их следует разместить?" },
        options: [
            { es: "En el asiento de adelante", ru: "На переднем сиденье" },
            { es: "En el asiento de atrás", ru: "На заднем сиденье" },
            { es: "Es indistinto", ru: "Это нечетко" }
        ],
        correctIndex:1
    },

    {
        text: { es: "Es obligatorio llevar en el vehículo un chaleco reflectivo?", ru: "Обязательно ли носить в автомобиле светоотражающий жилет?" },
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" }, 
        ],
        correctIndex:0,
        image:"/source6/chaleco.jpg"
    },

    {
        text: { es: "En CABA, cuál es la velocidad máxima permitida en calles y colectoras de vía rápida?", ru: "Какая максимальная скорость разрешена в CABA на скоростных улицах и коллекторах?" },
        options: [
            { es: "20 km/h", ru: "20 км/ч" },
            { es: "30 km/h", ru: "30 км/ч" },
            { es: "40 km/h", ru: "40 км/ч" },
            { es: "50 km/h", ru: "50 км/ч" },
            { es: "60 km/h", ru: "60 км/ч" }
        ],
        correctIndex:2
    },

    {
        text: { es: "En CABA, cuál es la velocidad máxima permitida la Av. Gral Paz?", ru: "В CABA какая максимальная скорость разрешена на Av. Граль Пас?" },
        options: [
            { es: "60 km/h", ru: "60 км/ч" },
            { es: "70 km/h", ru: "70 км/ч" },
            { es: "80 km/h", ru: "80 км/ч" },
            { es: "100 km/h", ru: "100 км/ч" },
            { es: "120 km/h", ru: "120 км/ч" }, 
        ],
        correctIndex:2
    },

    {
        text: { es: "En CABA, cuál es la velocidad máxima permitida en la Av. Del Libertador?", ru: "В CABA какая максимальная скорость разрешена на Av. Дель Либертадор?" },
        options: [
            { es: "45 km/h", ru: "45 км/ч" },
            { es: "60 km/h", ru: "60 км/ч" },
            { es: "70 km/h", ru: "70 км/ч" },
            { es: "80 km/h", ru: "80 км/ч" },
            { es: "100 km/h", ru: "100 км/ч" },
        ],
        correctIndex:2
    },

    {
        text: { es: "En CABA, cuál es la velocidad máxima permitida en pasajes y calles de convivencia?", ru: "Какая максимальная скорость разрешена в CABA в общественных переходах и на улицах?" },
        options: [
            { es: "10 km/h", ru: "10 км/ч" },
            { es: "20 km/h", ru: "20 км/ч" },
            { es: "30 km/h", ru: "30 км/ч" },
            { es: "40 km/h", ru: "40 км/ч" }, 
        ],
        correctIndex:1
    },

    {
        text: { es: "En CABA, cuál es la velocidad mínima en autopista?", ru: "В CABA какая минимальная скорость на шоссе?" },
        options: [
            { es: "30 km/h", ru: "30 км/ч" },
            { es: "40 km/h", ru: "40 км/ч" },
            { es: "60 km/h", ru: "60 км/ч" }, 
            { es: "80 km/h", ru: "80 км/ч" }
        ],
        correctIndex:2
    },

    {
        text: { es: "En CABA, cuál es la velocidad mínima en semiautopistas y rutas?", ru: "В CABA какая минимальная скорость на полумагистралях и маршрутах?" },
        options: [
            { es: "30 km/h", ru: "30 км/ч" },
            { es: "40 km/h", ru: "40 км/ч" },
            { es: "60 km/h", ru: "60 км/ч" }, 
            { es: "80 km/h", ru: "80 км/ч" }
        ],
        correctIndex:1
    }
    

].map(q=>({ ...q, image:q.image? process.env.PUBLIC_URL+q.image : undefined}));