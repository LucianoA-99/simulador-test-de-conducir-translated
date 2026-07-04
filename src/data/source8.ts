import { Question } from "../providers/QuestionProvider";

 

export const source:Question[] = [

    {
        text: { es: "La Organización Mundial de la Salud manifiesta que el riesgo en la vía pública surge como resultado de diversos factores, ¿cuáles son?", ru: "Всемирная организация здравоохранения утверждает, что риск на дорогах общего пользования возникает в результате различных факторов. Каковы они?" },
        options: [
            { es: "Vehicular y Ambiental", ru: "Транспорт и Экология" },
            { es: " Humano y Vehicular", ru: "Человек и транспорт" },
            { es: "Humano, Vehicular y Ambiental", ru: "Человек, транспорт и окружающая среда" }
        ],
        correctIndex:2 
    },

    {
        text: { es: "¿A qué factor se deben la mayoría de los siniestros viales?", ru: "С каким фактором связано большинство дорожно-транспортных происшествий?" },
        options: [
            { es: "Al humano", ru: "человеку" },{ es: "Al vehicular", ru: "Во время вождения" },{ es: "Al ambiental", ru: "К окружающей среде" }
        ],
        correctIndex:0 
    },
    {
        text: { es: "A fin de aumentar la propia seguridad y la de los demás, ¿a qué se debería poner atención durante la circulación?", ru: "На что следует обратить внимание во время вождения, чтобы повысить свою безопасность и безопасность окружающих?" },
        options: [
            { es: "Al estado del pavimento y al clima, en especial.", ru: "К состоянию асфальта и погоде особенно." },
            { es: "A las condiciones en que se encuentran: el automóvil, la infraestructura vial, las condiciones climáticas y el conductor.", ru: "К условиям, в которых они находятся: автомобиль, дорожная инфраструктура, погодные условия и водитель." },
            { es: "Ninguna de las anteriores.", ru: "Ни один из вышеперечисленных." }
        ],
        correctIndex:1 
    },
    {
        text: { es: "El factor ambiental es el principal factor de riesgo ya que las colisiones, en su mayoría, se deben a las condiciones meteorológicas o del camino", ru: "Фактор окружающей среды является основным фактором риска, поскольку столкновения в основном происходят из-за погодных или дорожных условий." },
        options: [{ es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }],
        correctIndex:1 
    },
    {
        text: { es: "Por lo general, las fallas mecánicas se deben a conductas negligentes por parte de los propietarios de los vehículos, que no se ocupan de la verificación del estado de su automóvil", ru: "Как правило, механические неисправности происходят из-за халатного поведения владельцев транспортных средств, которые не заботятся о проверке состояния своего автомобиля." },
        options: [{ es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }],
        correctIndex:0, 
    },
    {
        text: { es: "¿A qué se denomina incidente de tránsito o incidente vial? ", ru: "Что называют дорожно-транспортным происшествием или дорожным происшествием?" },
        options: [
            { es: "Hecho que puede ser evitado, en el cual se produce daño a persona o cosa, en ocasión de circulación en la vía pública.", ru: "Факт, которого можно избежать, при котором причинен вред человеку или вещи при движении по дорогам общего пользования." },
            { es: " Hecho impredecible e inevitable en ocasión de circulación en la vía pública.", ru: "Непредсказуемый и неизбежный факт при движении по дорогам общего пользования." },
            { es: "Hecho, evitable o no, que involucra daños a terceros", ru: "Факт, предотвратимый или нет, который влечет за собой ущерб третьим лицам" }
        ],
        correctIndex:0  
    },
    {
        text: { es: "“Cada usuario de la vía pública es responsable de una parte del tránsito.” ¿Es correcta ésta premisa?", ru: "«Каждый участник дорожного движения несет ответственность за часть трафика». Верна ли эта предпосылка?" },
        options: [
            { es: "No, porque los que tienen responsabilidad son aquellos que conducen cualquier tipo de vehículo", ru: "Нет, потому что ответственность несут те, кто водит любые транспортные средства." },
            { es: "No, la responsabilidad la asumen aquellos que obtienen una licencia de conducir", ru: "Нет, ответственность берут на себя те, кто получает водительские права." },
            { es: " Sí, porque se está obligado a no causar peligro ni entorpecer la circulación.", ru: "Да, потому что вы обязаны не создавать опасности и не мешать движению транспорта." }
        ],
        correctIndex:2 
    },
    {
        text: { es: "“Como usuarios de la vía pública estamos obligados a no entorpecer injustificadamente la circulación y a no causar peligro, perjuicios o molestias innecesarias a las personas o daños a los bienes.” ¿Es correcta esta premisa?", ru: "«Как пользователи дорог общего пользования мы обязаны не препятствовать неоправданному движению транспорта и не создавать опасности, вреда или ненужных неудобств людям или ущерба имуществу». Верна ли эта предпосылка?" },
        options: [
            { es: " Sí, independientemente del tipo de movilidad elegido.", ru: "Да, независимо от выбранного типа мобильности." },
            { es: "No, los peatones son usuarios de la vía pública y no están obligados.", ru: "Нет, пешеходы являются пользователями дорог общего пользования и не обязаны это делать." },
            { es: "Sí pero sólo si estamos conduciendo un vehículo.", ru: "Да, но только если мы едем на автомобиле." }
        ],
        correctIndex:0 
    },
    {
        text: { es: "Además de provocar víctimas fatales o lesionados graves, ¿qué otras consecuencias puede generar un siniestro de tránsito?", ru: "Какие еще последствия может вызвать дорожно-транспортное происшествие, помимо гибели или серьезных травм?" },
        options: [
            { es: "Daños materiales, costos sanitarios y administrativos", ru: "Материальный ущерб, медицинские и административные расходы" },
            { es: "Daños materiales y costos sanitarios.", ru: "Материальный ущерб и затраты на здоровье." },
            { es: "Sólo daños materiales.", ru: "Только материальный ущерб." }
        ],
        correctIndex:0 
    },

    {
        text: { es: "Todo usuario de la vía pública debe, como premisa básica…", ru: "Каждый пользователь дорог общего пользования должен, в первую очередь,..." },
        options: [
            { es: "Asumir la obligación de no entorpecer la circulación y no causar peligro, perjuicios o molestias innecesarias a las personas o daños a los bienes", ru: "Принять на себя обязательство не препятствовать обращению и не причинять опасности, вреда или ненужных неудобств людям, а также ущерба имуществу." },
            { es: "Acreditar experiencia de manejo en vehículos por más de un año.", ru: "Подтвердить стаж вождения автотранспортными средствами более одного года." },
            { es: "Concurrir a cursos de actualización en temática vial, con una frecuencia no mayor a seis meses.", ru: "Посещать курсы повышения квалификации по дорожным вопросам, с периодичностью не более полугода." }
        ],
        correctIndex: 0 
    },
    {
        text: { es: "¿Cuáles son los dos principios básicos de todo sistema de tránsito en el mundo?", ru: "Каковы два основных принципа любой транзитной системы в мире?" },
        options: [
            { es: "Velocidad y confort.", ru: "Скорость и комфорт." },
            { es: "Fluidez y seguridad", ru: "Гибкость и безопасность" },
            { es: "Comodidad y agilidad.", ru: "Комфорт и маневренность." }
        ],
        correctIndex: 1, 
    },
    {
        text: { es: "Indique cuál de las siguientes situaciones conlleva mayor probabilidad de siniestralidad", ru: "Укажите, какая из следующих ситуаций влечет за собой большую вероятность несчастных случаев" },
        options: [
            { es: "Opción A", ru: "Вариант А" },
            { es: "Opción B", ru: "Вариант Б" },
            { es: " Ambas respuestas, A y B, son correctas", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex: 1,
        image:"aob.jpg"
    },
    {
        text: { es: "Indique cuál es la premisa correcta:", ru: "Укажите, какое положение верно:" },
        options: [
            { es: "A menor cantidad de vehículos, mayor probabilidad de siniestralidad.", ru: "Чем меньше транспортных средств, тем больше вероятность аварий." },
            { es: "A mayor cantidad de vehículos, menor probabilidad de siniestralidad.", ru: "Чем больше количество транспортных средств, тем ниже вероятность аварий." },
            { es: "A menor cantidad de vehículos, menor probabilidad de siniestralidad.", ru: "Чем меньше транспортных средств, тем ниже вероятность аварий." }
        ],
        correctIndex: 2 
    },
    {
        text: { es: "¿Cuál de las siguientes opciones representa a los usuarios de la vía, ordenados de más a menos vulnerable?", ru: "Что из перечисленного представляет участников дорожного движения в порядке убывания от наиболее до наименее уязвимых?" },
        options: [
            { es: "Camión - Colectivo - Moto - Ciclista - Peatón - Taxi/Automóvil.", ru: "Грузовик - Автобус - Мотоцикл - Велосипедист - Пешеход - Такси/Автомобиль." },
            { es: " Peatón - Ciclista - Moto - Colectivo - Taxi/Automóvil - Camión.", ru: "Пешеход - Велосипедист - Мотоцикл - Автобус - Такси/Автомобиль - Грузовик." },
            { es: " Peatón - Ciclista - Colectivo - Moto - Taxi/Automóvil - Camión", ru: "Пешеход - Велосипедист - Автобус - Мотоцикл - Такси/Автомобиль - Грузовик" }
        ],
        correctIndex: 1, 
    },
    {
        text: { es: "En esta situación, ¿es correcto que el vehículo avance?", ru: "Правильно ли в этой ситуации движение автомобиля вперед?" },
        options: [
            { es: "Sí, porque por allí no circulan peatones y no hay peligro. ", ru: "Да потому, что там нет пешеходов и нет опасности." },
            { es: "No, porque aún hay peatones cruzando de un lado al otro de la arteria.", ru: "Нет, потому что пешеходы все еще переходят с одной стороны артерии на другую." },
            { es: "Sí, aunque haya peatones cruzando tiene el espacio suficiente para avanzar.", ru: "Да, даже если пешеходы переходят дорогу, у вас достаточно места, чтобы двигаться вперед." }
        ],
        correctIndex: 1,
        image:"taxi.jpg"
    },
    {
        text: { es: "¿Cómo debe proceder, si al llegar a esta intersección, se desea continuar en línea recta?", ru: "Как действовать, если, доехав до этого перекрестка, вы хотите продолжить движение по прямой?" },
        options: [
            { es: "Detener el vehículo para que el peatón termine de cruzar y, antes de avanzar, hacer contacto visual con los peatones que aún no comenzaron a cruzar, aun sabiendo que obstruiré por un momento la bocacalle.", ru: "Остановите транспортное средство, чтобы пешеход мог закончить переход, и, прежде чем двигаться вперед, установите зрительный контакт с пешеходами, которые еще не начали переходить дорогу, даже зная, что я на мгновение перекрою обочину улицы." },
            { es: "Avanzar porque la luz verde del semáforo me habilita pero tocando bocina para que los peatones no se distraigan. Es importante no obstruir la bocacalle.", ru: "Двигаться вперед, потому что зеленый свет светофора мне позволяет только сигналом, чтобы пешеходы не отвлекались. Важно не загораживать вход с улицы." }
        ],
        correctIndex: 0,
        image:"taxi.jpg"
    },
    {
        text: { es: "Desde el punto de vista del conductor frente a esta situación, ¿cuál es la acción adecuada?", ru: "Какие действия следует предпринять в этой ситуации с точки зрения водителя?" },
        options: [
            { es: "Esquivar a la peatona y tocarle bocina para que no se distraiga.", ru: "Избегайте пешехода и сигнальте ей, чтобы она не отвлекалась." },
            { es: "Frenar y esperar a que termine de cruzar la peatona, aun sabiendo que el vehículo pueda obstaculizar el flujo vehicular.", ru: "Тормозите и подождите, пока пешеход закончит переход, даже зная, что транспортное средство может помешать движению транспорта." }
        ],
        correctIndex: 1,
        image:"peatona.jpg"
    },
    {
        text: { es: "Dadas las características de esta intersección, ¿el peatón también tiene prioridad?", ru: "Учитывая характеристики этого перекрестка, имеет ли пешеход также приоритет?" },
        options: [
            { es: "No, pero si el peatón se encuentra cruzando, el conductor debe dejarlo pasar para no producir un siniestro vial.", ru: "Нет, но если пешеход переходит дорогу, водитель должен его пропустить, чтобы не стать причиной дорожно-транспортного происшествия." },
            { es: "Sí, siempre.", ru: "Да, всегда." }
        ],
        correctIndex: 1,
        image:"prioridad.jpg"
    },
    {
        text: { es: "Frente a la siguiente situación, ¿qué actitud debe tomar usted como conductor? ", ru: "Какую позицию следует занять водителю, столкнувшись со следующей ситуацией?" },
        options: [
            { es: "A) Hacer contacto visual con la peatona y en el caso de que comience a cruzar cederle el paso.", ru: "А) Смотрите в глаза пешеходу и, если она начнет переходить дорогу, уступите ей дорогу." },
            { es: "B) Avanzar ya que se tiene prioridad sobre la peatona por circular desde la derecha.", ru: "Б) Двигайтесь вперед, так как у вас есть приоритет перед пешеходами при движении справа." },
            { es: "Ambas respuestas, la A y la B, son incorrectas.", ru: "Оба ответа А и Б неверны." }
        ],
        correctIndex: 0,
        image:"prioridad2.jpg"
    },
    {
        text: { es: "Cuando no hay demarcación de la senda peatonal, ¿por dónde deben cruzar los peatones?", ru: "Где пешеходы должны переходить дорогу, если нет разграничения пешеходной дорожки?" },
        options: [
            { es: " Es indistinto, siempre que miren a ambos lados antes de hacerlo.", ru: "Это нечетко, пока они смотрят в обе стороны, прежде чем сделать это." },
            { es: "En coincidencia con las paradas de transporte.", ru: "Приурочено к остановкам транспорта." },
            { es: "Por la esquina, por la prolongación longitudinal de la vereda sobre la calle.", ru: "На углу, по продольному продолжению тротуара над улицей." }
        ],
        correctIndex: 2, 
    },
    {
        text: { es: "Como conductor, observa que esta luz se encuentra intermitente, ¿qué debería esperar que haga el peatón?", ru: "Как водитель, вы замечаете, что этот свет мигает. Чего следует ожидать от пешехода?" },
        options: [
            { es: "Que no comience a cruzar la calzada.", ru: "Не позволяйте ему переходить дорогу." },
            { es: "Si inició el cruce, que lo finalice con mucha precaución.", ru: "Если вы начали переход, заканчивайте его с большой осторожностью." },
            { es: "Ambas respuestas, la A y la B son correctas.", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex: 2,
        image:"semaforo.jpg"
    },
    {
        text: { es: "¿Qué indica la señal horizontal que se encuentra demarcada sobre la calzada?", ru: "Что обозначает горизонтальный знак, нанесенный на дороге?" },
        options: [
            { es: "Carril exclusivo de colectivo de pasajeros.", ru: "Эксклюзивная полоса для пассажирских автобусов." },
            { es: " Cruce exclusivo de vehículos de emergencia.", ru: "Эксклюзивный переезд для машин скорой помощи." },
            { es: " Ceda el paso.", ru: "Урожай." }
        ],
        correctIndex: 0,
        image:"rombo.jpg"
    },
    {
        text: { es: "¿Qué son los carriles exclusivos?", ru: "Что такое эксклюзивные полосы?" },
        options: [
            { es: "Vías con un único sentido de circulación.", ru: "Дороги только с одним направлением движения." },
            { es: "Bandas longitudinales demarcadas en la calzada, destinadas a la circulación de determinados vehículos.", ru: "На дороге разграничиваются продольные полосы, предназначенные для движения определенных транспортных средств." },
            { es: "Lugar por donde circulan ambulancias, bomberos y/o vehículos policiales, en cumplimiento o no de sus funciones.", ru: "Место, где передвигаются машины скорой помощи, пожарные и/или полицейские машины в соответствии или с нарушением своих обязанностей." }
        ],
        correctIndex: 1 
    },
    {
        text: { es: "¿Qué indica la demarcación horizontal que se visualiza en la imagen?", ru: "Что означает горизонтальная граница, показанная на изображении?" },
        options: [
            { es: "Estacionamiento para micros escolares.", ru: "Парковка для школьных автобусов." },
            { es: " Carril de detención para el ascenso y descenso de escolares.", ru: "Стоп-полоса для посадки и высадки школьников." },
            { es: " Zona de ascenso y descenso de pasajeros de transporte público.", ru: "Зона посадки и высадки пассажиров общественного транспорта." }
        ],
        correctIndex: 1,
        image:"calzada.jpg"
    },
    {
        text: { es: "La siguiente imagen corresponde a:", ru: "Следующее изображение соответствует:" },
        options: [
            { es: " Calle Prioridad Peatón.", ru: "Пешеходная приоритетная улица." },
            { es: "Calle con Intervención Peatonal.", ru: "Улица с вмешательством пешеходов." },
            { es: "Calle con Bicisenda.", ru: "Улица с велосипедной дорожкой." }
        ],
        correctIndex: 0,
        image:"prioridad3.jpg"
    },
    {
        text: { es: "¿Para qué sirve la demarcación horizontal de color amarillo que se visualiza en la imagen?", ru: "Какова цель желтого горизонтального разграничения, отображаемого на изображении?" },
        options: [
            { es: "Ampliar la zona permitida de estacionamiento para motos.", ru: "Расширить разрешенную зону парковки для мотоциклов." },
            { es: "Reducir la velocidad y radio de giro de los vehículos.", ru: "Уменьшите скорость и радиус поворота транспортных средств." },
            { es: "Ampliar la zona permitida de estacionamiento para vehículos de emergencia.", ru: "Расширить разрешенную парковку для автомобилей экстренных служб." }
        ],
        correctIndex: 1,
        image:"calle.jpg"
    },
    {
        text: { es: "La señal que está presente en la imagen corresponde a las informativas que orientan al peatón", ru: "Знак, присутствующий на изображении, соответствует информации, направляющей пешехода." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image:"sign.jpg"
    },
    {
        text: { es: "¿Qué debe hacer usted si su vehículo queda inmovilizado en un túnel?", ru: "Что делать, если ваш автомобиль застрял в туннеле?" },
        options: [
            { es: "Dejar el vehículo cerrado y salir del túnel cuanto antes.", ru: "Оставьте автомобиль закрытым и как можно скорее покиньте туннель." },
            { es: "Apagar todas las luces si el túnel está iluminado y solicitar auxilio a través del teléfono móvil.", ru: "Выключите все освещение, если туннель освещен, и обратитесь за помощью по мобильному телефону." },
            { es: "Apagar el motor, colocar las balizas portátiles, mantener encendidas las luces de posición e intermitentes y llamar al número de asistencia.", ru: "Выключите двигатель, установите переносные маяки, оставьте включенными габаритные огни и указатели поворота и позвоните по номеру службы поддержки." }
        ],
        correctIndex: 2, 
    },
    {
        text: { es: "En caso de participar de un siniestro vial en una avenida, es recomendable señalizar la zona para que no se produzcan más incidentes viales.", ru: "Если вы попали в дорожно-транспортное происшествие на проспекте, желательно обозначить этот район указателями, чтобы больше не происходило дорожно-транспортных происшествий." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0 
    },
    {
        text: { es: "En caso de un siniestro vial en este tipo de calle, ¿cómo es recomendable señalizar la zona del vehículo inmovilizado?", ru: "В случае дорожно-транспортного происшествия на улице такого типа, как целесообразно обозначить зону обездвиженного транспортного средства?" },
        options: [
            { es: " Se deben encender las luces bajas y, en lo posible, colocar balizas portátiles delante y detrás del mismo.", ru: "Должен быть включен ближний свет и, по возможности, перед ним и позади него должны быть размещены переносные маячки." },
            { es: "Se deben encender las luces altas y, en lo posible, colocar balizas portátiles detrás del mismo.", ru: "Должен быть включен дальний свет и, по возможности, размещены за ним переносные маячки." },
            { es: " Se deben encender las balizas y, en lo posible, colocar balizas portátiles del lado de donde provienen los vehículos a una distancia adecuada del vehículo.", ru: "Должны быть включены маяки и, по возможности, переносные маяки размещены со стороны, с которой приближаются транспортные средства, на соответствующем расстоянии от транспортного средства." }
        ],
        correctIndex: 2,
        image:"zona.jpg"
    },
    {
        text: { es: "En el caso de que un vehículo quede inmovilizado por un siniestro vial o desperfecto mecánico en los carriles marcados de esta vía, ¿qué es recomendable hacer?", ru: "Что рекомендуется делать в случае, если транспортное средство обездвижено вследствие дорожно-транспортного происшествия или механической неисправности на размеченных полосах этой дороги?" },
        options: [
            { es: "Colocar las balizas portátiles, ponerse a resguardo detrás de una defensa si las hubiere y llamar al número de emergencia de la Autopista.", ru: "Разместите переносные маяки, укройтесь за защитой, если она есть, и позвоните по номеру службы экстренной помощи на шоссе." },
            { es: "Descender del vehículo usando un chaleco reflectante para hacer señas al resto de los vehículos y llamar al número de emergencia de la Autopista", ru: "Выйдите из автомобиля, используя светоотражающий жилет, чтобы подать сигнал остальным транспортным средствам, и позвоните по номеру службы экстренной помощи на шоссе." },
            { es: "Permanecer dentro del vehículo con el cinturón de seguridad abrochado, encender las balizas y llamar al número de emergencia de la Autopista.", ru: "Оставайтесь в автомобиле с пристегнутым ремнем безопасности, включите маячки и позвоните по номеру службы экстренной помощи на шоссе." }
        ],
        correctIndex: 2,
        image:"vias.jpg"
    },
    {
        text: { es: "En caso de un siniestro vial o desperfecto mecánico, ¿qué es recomendable hacer cuando el vehículo queda inmovilizado en el sector señalado?", ru: "Что рекомендуется делать при дорожно-транспортном происшествии или механической неисправности в случае блокировки транспортного средства в указанном секторе?" },
        options: [
            { es: "A) Encender las luces intermitentes, colocar las balizas portátiles y llamar al número de emergencia de la Autopista.", ru: "А) Включите мигающие огни, установите переносные маяки и позвоните по номеру службы экстренной помощи на шоссе." },
            { es: "B) Descender del vehículo usando un chaleco reflectante y ponerse a resguardo detrás de una defensa si las hubiere.", ru: "Б) Выйдите из автомобиля, надев светоотражающий жилет, и укройтесь за защитой, если таковая имеется." },
            { es: "Ambas respuestas, la A y la B, son correctas", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex: 2,
        image:"zona2.jpg"
    },
    {
        text: { es: "En un procedimiento judicial de un siniestro vial, al ser convocados en carácter de testigo, no es obligatorio presentarse a declarar en la Fiscalía correspondiente. ", ru: "В судебном производстве по делу о дорожно-транспортном происшествии при вызове в качестве свидетеля явка для дачи показаний в соответствующую прокуратуру не обязательна." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 1, 
    },
    {
        text: { es: "La persona que se da a la fuga en un siniestro vial, dejando a alguien herido, puede ser juzgada por el delito de abandono de persona.", ru: "Лицо, которое скрылось в результате дорожно-транспортного происшествия, оставив кого-либо раненым, может быть привлечено к ответственности за преступление, связанное с оставлением человека." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0, 
    },
    {
        text: { es: "En caso de participar de un siniestro vial, ¿de cuánto tiempo se dispone para dar aviso sobre el hecho a la compañía aseguradora del vehículo?", ru: "Если вы попали в дорожно-транспортное происшествие, сколько времени у вас есть, чтобы уведомить страховую компанию о происшествии?" },
        options: [
            { es: "24 horas.", ru: "24 часа." },
            { es: "48 horas", ru: "48 часов" },
            { es: "72 horas", ru: "72 часа" }
        ],
        correctIndex: 2, 
    },
    {
        text: { es: "En caso de participar en un siniestro vial, en el que resultaron personas heridas, el personal \
        policial que acuda al lugar se encargará de preservar la escena del hecho, brindando los \
        medios para que los servicios de emergencia atiendan a los heridos y resguardando los \
        vehículos y otras pruebas del incidente para una adecuada resolución del caso.", ru: "В случае участия в дорожно-транспортном происшествии, в результате которого пострадали люди, сотрудники полиции, выезжающие на место происшествия, будут нести ответственность за охрану места происшествия, предоставление экстренным службам возможности оказать помощь пострадавшим, а также обеспечить охрану транспортных средств и других доказательств происшествия для надлежащего разрешения дела." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0, 
    },
    {
        text: { es: "En caso de participar en un siniestro vial, ¿qué es recomendable hacer como primer paso?", ru: "Если вы попали в дорожно-транспортное происшествие, что рекомендуется сделать в первую очередь?" },
        options: [
            { es: "Detenerse inmediatamente y permanecer en el lugar del hecho.", ru: "Немедленно остановитесь и оставайтесь на месте." },
            { es: "Conducir hasta la comisaría más cercana.", ru: "Езжайте в ближайший полицейский участок." },
            { es: "Llamar al 911 y continuar el viaje.", ru: "Позвоните 911 и продолжайте путешествие." }
        ],
        correctIndex: 0,
    },


    {
        text: { es: "En caso de siniestro, el orden de actuación recomendado es…", ru: "Рекомендуемый порядок действий в случае аварии:" },
        options: [
            { es: "Alertar - Socorrer - Proteger.", ru: "Оповещение – Помощь – Защита." },
            { es: "Proteger - Alertar - Socorrer.", ru: "Защита – Оповещение – Помощь." },
            { es: "Socorrer - Proteger - Alertar.", ru: "Помощь – Защита – Оповещение." }
        ],
        correctIndex:1 
    },
    {
        text: { es: "¿Qué obligaciones impone la ley a aquel conductor que participe de un siniestro?", ru: "Какие обязанности налагает закон на водителя, попавшего в ДТП?" },
        options: [
            { es: "A) Detenerse inmediatamente, solicitar auxilio para atender a las víctimas si las hubiera y \
            brindar su colaboración para evitar mayores daños para la circulación.", ru: "А) Немедленно остановитесь, попросите помощи для оказания помощи пострадавшим, если таковые имеются, и предложите свое сотрудничество, чтобы избежать дальнейшего ущерба дорожному движению." },
            { es: "B) Suministrar sus datos personales, del vehículo, de la licencia de conducir y del seguro \
            obligatorio a los demás siniestrados y a la autoridad interviniente", ru: "Б) Предоставьте свои личные данные, транспортное средство, водительские права и обязательную страховку другим жертвам несчастного случая и вмешавшемуся органу." },
            { es: "Ambas respuestas, A y B, son correctas.", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "¿Quién es el responsable civil por un incidente de tránsito producido por un menor de edad \
        poseedor de una licencia de conducir?", ru: "Кто несет гражданскую ответственность за дорожно-транспортное происшествие, произошедшее по вине несовершеннолетнего лица, имеющего водительские права?" },
        options: [
            { es: "El que firmó la autorización para obtener la licencia.", ru: "Тот, кто подписал доверенность на получение лицензии." },
            { es: "El que lo acompaña.", ru: "Тот, кто его сопровождает." },
            { es: "El que le autorizó el uso del vehículo.", ru: "Тот, кто разрешил использование транспортного средства." }
        ],
        correctIndex:0, 
    },
    {
        text: { es: "En materia de Responsabilidad Civil, ¿qué es lo que se considera como factor determinante \
        para dar inicio a una demanda?", ru: "Что является определяющим фактором для возбуждения иска в вопросах гражданской ответственности?" },
        options: [
            { es: " La intención de la conducta dañosa.", ru: "Намерение вредного поведения." },
            { es: "La existencia de un daño real, que afecte a algún particular, provocado como consecuencia del incidente", ru: "Наличие реального ущерба, причиненного физическому лицу в результате происшествия" },
            { es: "Los antecedentes de la persona que provoca el daño", ru: "Личность, причинившая ущерб" }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "Frente a un incidente de tránsito, ¿puede transferirse la Responsabilidad Penal del \
        conductor de un vehículo al dueño del mismo?", ru: "Может ли в случае дорожно-транспортного происшествия перенести уголовную ответственность с водителя транспортного средства на собственника транспортного средства?" },
        options: [
            { es: "No, porque la responsabilidad penal es intransferible", ru: "Нет, поскольку уголовная ответственность не подлежит передаче." },
            { es: "Sí. Además, del dueño también puede transferirse a la Compañía de Seguros", ru: "Да. Кроме того, от собственника он также может быть передан Страховой компании." },
            { es: "Lo resolverá el Juez, en función de la gravedad del incidente y sus consecuencias.", ru: "Судья решит его в зависимости от серьезности происшествия и его последствий." }
        ],
        correctIndex:0, 
    },
    {
        text: { es: "En un incidente de tránsito, ¿qué significa que el conductor sea considerado responsable \
        por negligencia?", ru: "Что означает привлечение водителя к ответственности за халатность в случае дорожно-транспортного происшествия?" },
        options: [
            { es: "Que no ha respondido adecuadamente a una circunstancia del tránsito por falta de práctica en la conducción.", ru: "Вы не отреагировали должным образом на дорожную ситуацию из-за отсутствия опыта вождения." },
            { es: "Que ha realizado un acto con su vehículo que las reglas de prudencia indican no hacer, o \
            sea, que ha actuado peligrosamente.", ru: "Что вы совершили с вашим транспортным средством действие, которое правила благоразумия предписывают не совершать, то есть вы действовали опасно." },
            { es: "Que ha actuado no conforme a las exigencias de la Ley. ", ru: "Что он действовал не в соответствии с требованиями Закона." }
        ],
        correctIndex:2, 
    },

    //2) Preguntas para todas las clases: Documentación

    {
        text: { es: "Al tener la licencia vencida, ¿por cuánto tiempo puede seguir conduciendo sin estar en infracción?", ru: "Если у вас истек срок действия водительских прав, как долго вы можете продолжать водить машину, не нарушая правил?" },
        options: [
            { es: "30 días corridos desde su vencimiento", ru: "30 календарных дней с момента истечения срока действия" },
            { es: "Hasta las 00 horas del día de cumpleaños", ru: "До полуночи в день рождения" },
            { es: " No está permitido conducir con la licencia vencida", ru: "Вождение автомобиля с просроченными правами запрещено." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "En caso de comprobar una falta, ¿puede un agente de tránsito retener la licencia de conducir?", ru: "Если нарушение будет доказано, может ли сотрудник ГИБДД сохранить водительское удостоверение?" },
        options: [
            { es: "No, porque es un documento personal.", ru: "Нет, потому что это личный документ." },
            { es: "Sólo en los casos que la normativa vigente así lo indique.", ru: "Только в тех случаях, когда это предусмотрено действующим законодательством." },
            { es: "Sólo en casos de incidentes que involucren a terceros.", ru: "Только в случаях инцидентов с участием третьих лиц." }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "Cuando se vence la licencia de conducir, ¿cuánto tiempo puede transcurrir para su \
        renovación antes de que se necesite tramitarla como si fuese un otorgamiento?", ru: "Когда срок действия водительских прав истекает, сколько времени может занять их продление, прежде чем их нужно будет обработать так, как если бы они были выданы?" },
        options: [
            { es: "30 días corridos desde su vencimiento.", ru: "30 календарных дней с момента истечения срока действия." },
            { es: "Para que se la pueda renovar, siempre debe hacerse antes de su vencimiento. Una vez \
            vencida se la debe tramitar como licencia nueva.", ru: "Чтобы его продлить, это всегда нужно делать до истечения его срока действия. По истечении срока действия ее необходимо оформить как новую лицензию." },
            { es: "90 días corridos desde su vencimiento.", ru: "90 календарных дней с момента истечения срока действия." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "¿Cuánto dura en su totalidad la condición de principiante?", ru: "Как долго длится статус новичка в полном объеме?" },
        options: [
            { es: "2 años, sólo en el caso de los menores de 21 años de edad.", ru: "2 года, только для лиц моложе 21 года." },
            { es: "6 meses, sólo para quien la tramita por primera vez", ru: "6 месяцев, только для тех, кто обрабатывает впервые" },
            { es: "1 año, independientemente de la edad", ru: "1 год, независимо от возраста" }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "Con esta documentación, ¿quién está autorizado a conducir el vehículo?", ru: "Кто имеет право управлять транспортным средством при наличии этой документации?" },
        options: [
            { es: "Nadie, porque está vencida y debe renovarse.", ru: "Никто, потому что срок его действия истек и его необходимо продлить." },
            { es: "Sólo el titular.", ru: "Просто заголовок." },
            { es: "El titular y sus familiares directos, por tener el mismo apellido.", ru: "Владелец и его прямые родственники, в связи с одинаковой фамилией." }
        ],
        correctIndex:0,
        image:"cedula-verde.jpg"
    },
    {
        text: { es: "¿Cuántas “cédulas para autorizados a conducir” podrán otorgarse para un mismo vehículo?", ru: "Сколько «лицензий для авторизованных водителей» может быть выдано на одно и то же транспортное средство?" },
        options: [
            { es: "Sólo una.", ru: "Всего один." },
            { es: " La cantidad que solicite el titular del vehículo.", ru: "Сумма, запрашиваемая владельцем транспортного средства." },
            { es: " Hasta cinco.", ru: "До пяти." }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "¿Se puede manejar un vehículo con “cédula para autorizado a conducir” a nombre de otra persona?", ru: "Можете ли вы управлять транспортным средством с «разрешенными водительскими правами» на имя другого человека?" },
        options: [
            { es: "Siempre y cuando se encuentre vigente.", ru: "Пока это актуально." },
            { es: "Sólo si es un familiar directo o tiene una relación laboral.", ru: "Только если вы являетесь прямым членом семьи или состоите в трудовых отношениях." },
            { es: "En ningún caso.", ru: "Ни в коем случае." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "El certificado del seguro de responsabilidad civil es obligatorio llevarlo ÚNICAMENTE \
        cuando se conduce por vías interurbanas.", ru: "Свидетельство страхования гражданской ответственности является обязательным ТОЛЬКО при движении по междугородным дорогам." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "Todo vehículo debe estar cubierto por un seguro, ¿qué daños mínimamente debe cubrir?", ru: "Каждое транспортное средство должно быть застраховано. Какой минимальный ущерб она должна покрывать?" },
        options: [
            { es: "Eventuales daños causados a terceros transportados únicamente.", ru: "Возможный ущерб причинен только транспортируемым третьим лицам." },
            { es: "Eventuales daños causados a terceros transportados o no.", ru: "Возможный ущерб, причиненный третьим лицам при транспортировке или нет." },
            { es: "Daños causados a los vehículos únicamente", ru: "Только повреждение транспортных средств" }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "¿Está permitido circular con la placa de dominio de este modo?", ru: "Можно ли таким образом циркулировать с доменной пластиной?" },
        options: [
            { es: "Sí, ya que exhibe una documentación provisoria.", ru: "Да, поскольку там представлена ​​предварительная документация." },
            { es: "No, ya que para poder cumplir su función como provisoria debe ampliarse.", ru: "Нет, поскольку для выполнения своей временной функции он должен быть расширен." },
            { es: "No, ya que debe estar colocada en el lugar y de forma reglamentaria.", ru: "Нет, поскольку он должен быть установлен на месте и в нормативном порядке." }
        ],
        correctIndex:2,
        image:"placa.jpg"
    },
    {
        text: { es: "Al sufrir la pérdida de la placa de dominio de un vehículo, ¿dónde se puede solicitar su reposición?", ru: "Если вы потеряли номерной знак автомобиля, где вы можете потребовать его замену?" },
        options: [
            { es: "A) Se la puede solicitar en cualquier establecimiento comercial que la realice.", ru: "А) Вы можете запросить его в любом коммерческом учреждении, которое его осуществляет." },
            { es: "B) Se la debe solicitar en el Registro Nacional de la Propiedad del Automotor que corresponde al vehículo.", ru: "Б) Его необходимо запросить в Национальном реестре автомобильной собственности, соответствующей транспортному средству." },
            { es: " Ambas respuestas, la A y la B, son correctas", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "La ubicación y posición de las placas de dominio del vehículo, ¿puede sufrir algún tipo de modificación?", ru: "Могут ли быть изменены расположение и положение номерных знаков транспортного средства?" },
        options: [
            { es: "Sólo pueden, eventualmente, ampliarse para mejorar su visibilidad.", ru: "В конечном итоге их можно только увеличить, чтобы улучшить их видимость." },
            { es: "No, deben estar colocadas en el lugar y de forma reglamentaria.", ru: "Нет, они должны быть установлены на месте и в нормативном порядке." },
            { es: "Sólo está prohibido modificar la placa de dominio trasera, no así la delantera.", ru: "Запрещено модифицировать только заднюю панель управления, но не переднюю." }
        ],
        correctIndex:1, 
    },
    {
        text: { es: " ¿Cuál es el objetivo de la Verificación Técnica Vehicular?", ru: "Какова цель технической проверки транспортного средства?" },
        options: [
            { es: "A) Reducir la contaminación y mejorar la calidad del medio ambiente.", ru: "А) Уменьшить загрязнение и улучшить качество окружающей среды." },
            { es: "B) Garantizar el cumplimiento de las normas de seguridad de los vehículos.", ru: "Б) Гарантировать соблюдение норм безопасности транспортных средств." },
            { es: "Ambas respuestas, la A y la B, son correctas", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex:2 
    },
    {
        text: { es: "El titular de una licencia de conducir debe informar todo cambio de datos consignados en \
        la misma, en especial si realiza cambio de domicilio, tiene un plazo máximo de:", ru: "Владелец водительских прав должен сообщать о любых изменениях данных, записанных в водительских правах, особенно если он или она меняет адрес, и имеет максимальный срок:" },
        options: [
            { es: "90 días de producido el cambio", ru: "90 дней после изменения" },
            { es: "30 días de producido el cambio", ru: "30 дней с момента изменения" },
            { es: "60 días de producido el cambio", ru: "60 дней после изменения" }
        ],
        correctIndex:0, 
    },
    {
        text: { es: "Marque la documentación obligatoria que debe portar el conductor de un vehículo", ru: "Проверьте обязательную документацию, которую должен иметь водитель транспортного средства" },
        options: [
            { es: "Título de propiedad del vehículo, D.N.I, comprobante de verificación técnica.", ru: "Право собственности на транспортное средство, D.N.I, подтверждение технической проверки." },
            { es: "Carnet de manejar, botiquín de primeros auxilios, comprobante de patentes pagas.", ru: "Водительские права, аптечка, подтверждение оплаченного номерного знака." },
            { es: "Póliza de seguro vigente, tarjeta verde, licencia de conducir habilitante, DNI, Grabado de autopartes y vtv.", ru: "Действующий страховой полис, грин-карта, действующие водительские права, ДНР, гравировка автозапчастей и втв." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "Si los datos de la licencia de conducir no coinciden con los datos del DNI…", ru: "Если данные водительского удостоверения не совпадают с данными ДНИ..." },
        options: [
            { es: "No ocurre absolutamente nada.", ru: "Абсолютно ничего не происходит." },
            { es: "La licencia está vigente de todos modos.", ru: "Лицензия в любом случае действительна." },
            { es: "La licencia se encuentra caduca. Salvo que no aun este vigente el plazo de gracias de los 90 dias.", ru: "Срок действия лицензии истек. Если только 90-дневный льготный период еще не вступил в силу." }
        ],
        correctIndex:2, 
    },

    //Preguntas para todas las clases: intoxicación y otros factores de riesgo en la conducción

    {
        text: { es: "¿Consumir cuál de estas sustancias pueden afectar la capacidad para conducir?", ru: "Употребление каких из этих веществ может повлиять на способность управлять автомобилем?" },
        options: [
            { es: " Las drogas ilegales y algunas legales (como el alcohol y algunos medicamentos).", ru: "Незаконные и некоторые легальные наркотики (например, алкоголь и некоторые лекарства)." },
            { es: " Sólo las drogas ilegales", ru: "Только запрещенные наркотики" },
            { es: "Todo tipo de drogas (las legales e ilegales)", ru: "Все виды наркотиков (легальные и нелегальные)" }
        ],
        correctIndex:0, 
    },
    {
        text: { es: "La persona que conduce bajo los efectos de estupefacientes…", ru: "Человек, управляющий автомобилем в состоянии наркотического опьянения..." },
        options: [
            { es: "Se pone en grave riesgo a sí mismo y a todos los que lo rodean", ru: "Вы подвергаете себя и всех вокруг серьезному риску." },
            { es: "Sólo pone en riesgo su propia vida.", ru: "Он подвергает риску только свою жизнь." },
            { es: "Al estar desinhibido, asume menos riesgos", ru: "Будучи раскованным, вы меньше рискуете" }
        ],
        correctIndex:0, 
    },
    {
        text: { es: "¿Cuál de estas sustancias pueden afectar negativamente la capacidad de conducir?", ru: "Какие из этих веществ могут отрицательно повлиять на способность управлять автомобилем?" },
        options: [
            { es: "A) Todos los medicamentos, de venta libre, que no necesitan receta.", ru: "А) Все лекарства, отпускаемые без рецепта, не требующие рецепта." },
            { es: "B) Todos los medicamentos con efectos sedantes", ru: "Б) Все лекарства с седативным действием." },
            { es: "Ambas respuestas, la A y la B, son correctas.", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "El consumo de medicamentos, ¿puede afectar la capacidad de conducir?", ru: "Может ли прием лекарств повлиять на способность водить машину?" },
        options: [
            { es: "Siempre.", ru: "Всегда." },
            { es: "Nunca.", ru: "Никогда." },
            { es: "Depende del tipo de medicamento.", ru: "Это зависит от типа лекарства." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "Por los efectos que provoca, el consumo de drogas ilegales no está permitido al momento \
        de conducir; mientras que las drogas legales nunca afectan negativamente la capacidad \
        de conducir.", ru: "Из-за эффектов, которые он вызывает, употребление запрещенных наркотиков во время вождения запрещено; в то время как легальные наркотики никогда негативно не влияют на способность водить машину." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "Cuando se consume alcohol, ¿se pueden producir alteraciones en la visión?", ru: "Могут ли произойти изменения зрения при употреблении алкоголя?" },
        options: [
            { es: "Sí.", ru: "Ага." },
            { es: "No, solamente afecta a la capacidad motora.", ru: "Нет, это влияет только на моторику." },
            { es: "Sólo cuando se tiene más de 1 gramo de alcohol por litro de sangre.", ru: "Только если у вас более 1 грамма алкоголя на литр крови." }
        ],
        correctIndex:0, 
    },
    {
        text: { es: "Una vez que dejó de ingerir alcohol, ¿qué sucede con la concentración de alcohol que tiene en su organismo?", ru: "Как только вы перестанете употреблять алкоголь, что произойдет с концентрацией алкоголя в вашем организме?" },
        options: [
            { es: "Comienza a disminuir de forma inmediata.", ru: "Оно сразу начинает уменьшаться." },
            { es: "Continúa subiendo durante 1 hora y luego comienza a descender paulatinamente.", ru: "Он продолжает подниматься в течение 1 часа, а затем начинает постепенно опускаться." },
            { es: "Se mantiene en el mismo valor durante 1 hora y luego comienza a descender.", ru: "Оно остается на одном и том же значении в течение 1 часа, а затем начинает уменьшаться." }
        ],
        correctIndex:1, 
    },
    {
        text: { es: "Conducir al día siguiente de una noche de consumo excesivo de alcohol es riesgoso porque:", ru: "Вождение автомобиля на следующий день после ночи, проведенной в пьяном виде, рискованно, потому что:" },
        options: [
            { es: " Los efectos del alcohol no terminan con la ingesta, sino que se extienden hasta haberlo \
            eliminado del organismo.", ru: "Воздействие алкоголя не заканчивается с приемом внутрь, а продолжается до тех пор, пока он не будет выведен из организма." },
            { es: "Conducir con resaca es equiparable, por sus efectos en el organismo, a conducir alcoholizado.", ru: "Вождение автомобиля в состоянии похмелья по своему воздействию на организм сравнимо с вождением автомобиля в нетрезвом виде." },
            { es: "Ambas respuestas, la A y la B, son correctas", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "¿La resaca tiene efectos en el organismo que puedan afectar la conducción?", ru: "Оказывает ли похмелье воздействие на организм, которое может повлиять на вождение автомобиля?" },
        options: [
            { es: "Sí, pero sólo cuando la bebida alcohólica que se ingirió tiene un alto grado de concentración.", ru: "Да, но только тогда, когда употребляемый алкогольный напиток имеет высокую степень концентрации." },
            { es: "No, el nivel de alcohol se ve reducido en cuestión de horas, por ello conducir con resaca \
            no altera las percepciones.", ru: "Нет, уровень алкоголя снижается за считанные часы, поэтому вождение с похмелья не меняет восприятия." },
            { es: "Sí, puede afectar la coordinación, la atención y el tiempo de reacción.", ru: "Да, это может повлиять на координацию, внимание и время реакции." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "Si el conductor de un vehículo se niega a realizar este test, ¿constituye ésto una falta?", ru: "Если водитель транспортного средства отказывается сдавать этот тест, является ли это правонарушением?" },
        options: [
            { es: "Sólo si se ha participado de un siniestro vial.", ru: "Только если вы попали в дорожно-транспортное происшествие." },
            { es: "No. Sólo la prueba positiva, efectivamente realizada, se considera una falta.", ru: "Нет. Только фактически проведенный положительный тест считается ошибкой." },
            { es: "Sí, la misma se toma como una presunción de alcoholemia positiva.", ru: "Да, это считается презумпцией положительного уровня алкоголя." }
        ],
        correctIndex:2,
        image:"test.jpg"
    },
    {
        text: { es: "Frente a la negativa por parte del conductor a realizar una prueba de alcoholemia, ¿el \
        agente de control podrá prohibirle continuar conduciendo?", ru: "Если водитель отказывается пройти алкотестер, может ли контролер запретить ему продолжать управлять автомобилем?" },
        options: [
            { es: "A) Sí, ya que se presume el estado de alcoholemia positiva.", ru: "А) Да, поскольку предполагается положительный уровень алкоголя." },
            { es: "B) Sí, deberá ordenar la remoción del vehículo.", ru: "Б) Да, вы должны заказать эвакуацию автомобиля." },
            { es: "Ambas respuestas, la A y la B, son correctas.", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex:2, 
    },
    {
        text: { es: "¿cuál es el nivel máximo de alcoholemia admitido para un conductor profesional?", ru: "Какой максимальный уровень алкоголя разрешен для профессионального водителя?" },
        options: [
            { es: "0,5 gramos de alcohol por litro de sangre.", ru: "0,5 грамма алкоголя на литр крови." },
            { es: "0,0 gramos de alcohol por litro de sangre.", ru: "0,0 грамма алкоголя на литр крови." },
            { es: "0,2 gramos de alcohol por litro de sangre.", ru: "0,2 грамма алкоголя на литр крови." }
        ],
        correctIndex:1, 
    },

    {
        text: { es: "¿Cada cuánto tiempo es recomendable parar si se realiza un viaje largo?", ru: "Как часто целесообразно останавливаться, если вам предстоит дальняя поездка?" },
        options: [
            { es: "Cada 2 horas aproximadamente.", ru: "Примерно каждые 2 часа." },
            { es: "Cada 4 horas aproximadamente.", ru: "Примерно каждые 4 часа." },
            { es: "Cada 1 hora aproximadamente", ru: "Примерно каждый 1 час" }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Si se va a conducir por un largo tiempo, lo recomendable es dormir la noche anterior...", ru: "Если вы собираетесь ехать на долгое время, желательно поспать накануне..." },
        options: [
            { es: " Aproximadamente 8 horas.", ru: "Примерно 8 часов." },
            { es: "Al menos 4 horas.", ru: "Минимум 4 часа." },
            { es: " Algunas horas, su cantidad no influye en la conducción ya que lo importante es realizar paradas de descanso.", ru: "В некоторые часы их количество не влияет на вождение, поскольку важно делать остановки для отдыха." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿Estar 17 horas despierto provoca tener el mismo nivel de reacción que una persona con \
        un nivel de alcohol en sangre mayor al permitido por Ley?", ru: "Вызывает ли у вас бодрствование в течение 17 часов такой же уровень реакции, как у человека, у которого уровень алкоголя в крови превышает разрешенный законом?" },
        options: [
            { es: " Sí, ya que ambas condiciones aumentan el tiempo de reacción.", ru: "Да, поскольку оба условия увеличивают время реакции." },
            { es: "No, ya que sólo tener alcoholemia positiva aumenta el tiempo de reacción.", ru: "Нет, поскольку только положительный уровень алкоголя в крови увеличивает время реакции." },
            { es: " No, el descanso no tiene nada que ver con el consumo de alcohol.", ru: "Нет, отдых не имеет ничего общего с употреблением алкоголя." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "El cansancio puede verse inducido por ingerir:", ru: "Усталость может быть вызвана приемом внутрь:" },
        options: [
            { es: "A) Bebidas alcohólicas", ru: "А) Алкогольные напитки" },
            { es: "B) Comidas abundantes.", ru: "Б) Обильное питание." },
            { es: "Ambas respuestas, la A y la B, son correctas.", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "¿Cuáles de éstos son los síntomas que advierten sobre la fatiga en la conducción?", ru: "Какие из перечисленных симптомов предупреждают об усталости во время вождения?" },
        options: [
            { es: "La sensación de euforia.", ru: "Ощущение эйфории." },
            { es: "La visión borrosa y el aumento del número y duración de parpadeos.", ru: "Затуманивание зрения и увеличение количества и продолжительности морганий." },
            { es: "No realizar movimientos en el asiento, ni cambios de postura.", ru: "Не делайте движений на сиденье и не меняйте позу." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Un conductor principiante, ¿puede sentirse más fácilmente fatigado?", ru: "Может ли новый водитель быстрее чувствовать усталость?" },
        options: [
            { es: "Sí, por la falta de experiencia en la conducción.", ru: "Да, из-за отсутствия опыта вождения." },
            { es: " No, porque todos somos iguales ante la Ley", ru: "Нет, потому что мы все равны перед законом" },
            { es: "Únicamente cuando se trata de una persona que padece de fatiga crónica.", ru: "Только если речь идет о человеке, страдающем хронической усталостью." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Para evitar o retrasar la aparición de la fatiga, es aconsejable que el conductor:", ru: "Чтобы избежать или отсрочить наступление усталости, водителю желательно:" },
        options: [
            { es: "Escuche música a alto volúmen.", ru: "Слушайте музыку на высокой громкости." },
            { es: " Mantenga el interior del vehículo a una temperatura superior a 25 °C.", ru: "Поддерживайте температуру в салоне автомобиля выше 25°C." },
            { es: "Mantenga bien ventilado el interior del vehículo.", ru: "Обеспечьте хорошую вентиляцию салона автомобиля." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "¿Puede afectar negativamente la conducción, si el acompañante comienza una discusión \
        con el conductor o con otra persona de la vía pública?", ru: "Может ли это отразиться на вождении, если пассажир начнет спорить с водителем или другим человеком на дороге?" },
        options: [
            { es: "Sólo si es con el conductor. Si la discusión es con otra persona, lo mantiene en alerta ya \
            que la tensión evita la somnolencia.", ru: "Только если это с водителем. Если разговор ведется с другим человеком, это держит вас в напряжении, поскольку напряжение предотвращает сонливость." },
            { es: "Sí, puede entorpecer su capacidad de atención al contexto, ya que las discusiones generan un estado de estrés.", ru: "Да, это может помешать вам обращать внимание на контекст, поскольку дискуссии вызывают состояние стресса." },
            { es: "No genera ningún efecto, siempre y cuando el conductor esté en condiciones legales para conducir.", ru: "Это не имеет никакого эффекта, пока водитель имеет законное право управлять автомобилем." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Bajo los efectos del estrés, la conducción se vuelve:", ru: "Под воздействием стресса вождение становится:" },
        options: [
            { es: "Más temeraria.", ru: "Более безрассудный." },
            { es: "Menos segura.", ru: "Менее безопасно." },
            { es: "Ambas respuestas, A y B, son correctas.", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "El estrés no necesariamente puede alterar las capacidades para conducir de manera segura.", ru: "Стресс не обязательно может повлиять на способность безопасного вождения." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "¿Cuál es el tiempo promedio de reacción de un conductor desde que percibe un peligro \
        hasta que acciona el freno?", ru: "Каково среднее время реакции водителя с момента ощущения опасности до момента нажатия на тормоз?" },
        options: [
            { es: "Aproximadamente 1 segundo.", ru: "Примерно 1 секунда." },
            { es: "Entre 2 y 3 segundos.", ru: "Между 2 и 3 секундами." },
            { es: "Es inmediato, no transcurre tiempo entre estas acciones", ru: "Это немедленно, между этими действиями не проходит времени." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Durante esta situación, ¿es riesgoso que el conductor utilice el teléfono celular?", ru: "Опасно ли в этой ситуации водителю пользоваться мобильным телефоном?" },
        options: [
            { es: "No, ya que no hay otros vehículos junto a él.", ru: "Нет, поскольку рядом с ним нет других транспортных средств." },
            { es: "Sí, ya que a pesar de estar detenido, está en la vía de circulación y su atención no está \
            dirigida al contexto.", ru: "Да, поскольку, несмотря на задержание, он находится в полосе движения и его внимание не направлено на контекст." },
            { es: "No, ya que el vehículo no está en movimiento.", ru: "Нет, поскольку машина не движется." }
        ],
        correctIndex: 1,
        image: "atencion.jpg"
    },
    {
        text: { es: "¿Cuál de estos sistemas de comunicación telefónica no es considerado riesgoso al momento \
        de conducir un vehículo?", ru: "Какая из этих систем телефонной связи не считается опасной при управлении транспортным средством?" },
        options: [
            { es: " Opción A. Ya que al utilizar un sólo auricular la audición no se encuentra afectada.", ru: "Вариант А. Так как при использовании только одного наушника слух не страдает." },
            { es: "Opción B. Ya que al activar el manos libres las manos quedan disponibles para la conducción.", ru: "Вариант Б. Так как при активации громкой связи ваши руки доступны для вождения." },
            { es: "Ambos sistemas son riesgosos.", ru: "Обе системы рискованны." }
        ],
        correctIndex: 2,
        image: "com.jpg"
    },
    {
        text: { es: "La siguiente acción del conductor es riesgosa porque:", ru: "Следующие действия водителя являются рискованными, поскольку:" },
        options: [
            { es: "Disminuye su capacidad atencional, limita el sentido de la audición, reduce la capacidad \
            de reacción y aumenta el tiempo necesario para responder ante un estímulo", ru: "Это уменьшает концентрацию внимания, ограничивает слух, снижает способность реакции и увеличивает время, необходимое для реакции на раздражитель." },
            { es: "El conductor debe mantener ambas manos comprometidas en la acción de conducir y al manipularlo, reduciría su capacidad para maniobrar.", ru: "Водитель должен держать обе руки во время вождения, и манипулирование ими может снизить способность водителя маневрировать." },
            { es: "Ambas respuestas, la A y la B, son correctas", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex: 2,
        image: "celu.jpg"
    },
    {
        text: { es: "Si un conductor necesita realizar una llamada de urgencia con el teléfono celular, ¿qué \
        debe hacer para no generar una situación de riesgo en la vía pública?", ru: "Если водителю необходимо позвонить в службу экстренной помощи по мобильному телефону, что ему следует сделать, чтобы не создать опасную ситуацию на дорогах общего пользования?" },
        options: [
            { es: "Colocar balizas y detenerse en un lugar donde esté permitido.", ru: "Разместите маяки и остановитесь в разрешенном месте." },
            { es: "Ocupar el carril derecho, para circular a baja velocidad, y utilizar las balizas.", ru: "Займите правую полосу, чтобы двигаться на низкой скорости, и используйте маркеры." },
            { es: "Al tratarse de una llamada de urgencia, no importa donde se realice.", ru: "Поскольку это экстренный вызов, не имеет значения, где он сделан." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿Cuáles de las siguientes acciones son consideradas factores de distracción cuando se conduce \
        un vehículo?", ru: "Какие из следующих действий считаются отвлекающими факторами при управлении транспортным средством?" },
        options: [
            { es: "Las opciones A, B y C.", ru: "Варианты А, Б и С." },
            { es: " Las opciones A y C.", ru: "Варианты А и С." },
            { es: "Las opciones B y C.", ru: "Варианты Б и С." }
        ],
        correctIndex: 0,
        image: "abc.jpg"
    },

    //Preguntas para todas las Clases: varias 

    {
        text: { es: " La Verificación Técnica vehicular es obligatoria para...", ru: "Технический осмотр автомобиля обязателен для..." },
        options: [
            { es: "... todos los vehículos", ru: "...все транспортные средства" },
            { es: "... solamente para los destinados a transporte", ru: "...только для транспортных средств" },
            { es: "... para todos los vehículos, excepto las motos, triciclos y cuatriciclos", ru: "...для всех транспортных средств, кроме мотоциклов, трициклов и квадрициклов" }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿ Que funcion cumplen las señales de prevencion?", ru: "Какую функцию выполняют предупредительные знаки?" },
        options: [
            { es: " Indican lo que se puede hacer o lo que esta prohibido hacer durante la circulacion.", ru: "В них указано, что можно, а что запрещено делать во время вождения." },
            { es: "Avisan sobre riesgos eventuales al circular por la calle. ", ru: "Они предупреждают о возможных рисках при передвижении по улице." },
            { es: "Informan sobre destinos y servicios.", ru: "Они информируют о направлениях и услугах." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "¿A que grupo de señales pertenecen las que son (en su mayoria) de forma redonda, de colores rojas y blancas y figura negra?", ru: "К какой группе знаков относятся те, которые (в основном) круглые по форме, красно-белые по цвету и черные по форме?" },
        options: [
            { es: " De informacion.", ru: "Из информации." },
            { es: "De reglamentacion.", ru: "О регулировании." },
            { es: "De prevencion.", ru: "Профилактика" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Si desea girar a la izquierda desde una calle de sentido único, ¿qué maniobra debe realizar?  ", ru: "Какой маневр вам следует совершить, если вы хотите повернуть налево с улицы с односторонним движением?" },
        options: [
            { es: "Debo acercar el automóvil al centro de la calle y luego girar", ru: "Мне нужно подвести машину ближе к центру улицы, а затем повернуть" },
            { es: "Debo acercarme al cordón de la misma mano para luego girar. ", ru: "Я должен приблизиться к шнуру той же руки и затем повернуться." },
            { es: "Debo acercar el automóvil a la derecha y luego girar. ", ru: "Мне нужно повернуть машину вправо, а затем повернуть." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Menores de edad:", ru: "Несовершеннолетние:" },
        options: [
            { es: "Los menores de hasta DIEZ (10) años deben viajar sujetos al asiento trasero con el correaje correspondiente.", ru: "Дети до ДЕСЯТИ (10) лет должны путешествовать, пристегнутые на заднем сиденье соответствующим ремнем." },
            { es: "Los menores de hasta OCHO (8) años deben viajar sujetos al asiento trasero con el correaje correspondiente.", ru: "Дети до ВОСЕМЬ (8) лет должны путешествовать, пристегнутые на заднем сиденье соответствующим ремнем." },
            { es: "Los menores de hasta SEIS (6) años deben viajar sujetos al asiento trasero con el correaje correspondiente. ", ru: "Дети до ШЕСТИ (6) лет должны путешествовать, пристегнутые на заднем сиденье соответствующим ремнем." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Exceso de velocidad:", ru: "Превышение скорости:" },
        options: [
            { es: "Se encuentra prohibido conducir con exceso de velocidad compitiendo con otros u otros vehículos. ", ru: "Запрещено движение с превышением скорости во время соревнований с другими транспортными средствами." },
            { es: "Se encuentra prohibido conducir con exceso de velocidad compitiendo con otros u otros vehículos o animales.", ru: "Запрещено движение с превышением скорости во время соревнований с другими транспортными средствами или животными." },
            { es: "Se encuentra prohibido conducir con exceso de velocidad compitiendo con otros vehículos preparados para carrera.", ru: "Запрещается движение с превышением скорости, соревнуясь с другими транспортными средствами, подготовленными к гонкам." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: " Retención del vehiculo:", ru: "Удержание автомобиля:" },
        options: [
            { es: "El vehículo será secuestrado y retenido por 10 días si el infractor fuere el propietario. ", ru: "Транспортное средство будет конфисковано и задержано на 10 суток, если правонарушителем является его владелец." },
            { es: "El vehículo será secuestrado y retenido por 30 días si el infractor fuere el propietario.", ru: "Транспортное средство будет конфисковано и задержано на 30 дней, если правонарушитель является владельцем." },
            { es: "No es posible secuestrar el vehículo porque está prohibido legalmente.", ru: "Угнать автомобиль невозможно, поскольку это запрещено законом." }
        ],
        correctIndex: 1,
        image: undefined
    },

    {
        text: { es: "¿Cual es la edad minima para adquirir cualquier tipo de licencia según lo establecido en la Ley?", ru: "Каков минимальный возраст для получения любого типа лицензии, установленный Законом?" },
        options: [
            { es: "La edad mínima para adquirir cualquier tipo de licencia es 16 años. ", ru: "Минимальный возраст для получения любого типа лицензии составляет 16 лет." },
            { es: " La edad mínima para adquirir cualquier tipo de licencia es 18 años. ", ru: "Минимальный возраст для получения любого типа лицензии — 18 лет." },
            { es: " La edad mínima para adquirir determinada categoría de licencias es 16 años. ", ru: "Минимальный возраст для приобретения определенной категории лицензий составляет 16 лет." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: " ¿Está permitido conducir en la vía pública con auriculares puestos? ", ru: "Разрешено ли ездить по дорогам общего пользования в наушниках?" },
        options: [
            { es: " Si, ya que no genera impedimento visual ni físico", ru: "Да, поскольку это не создает визуальных или физических препятствий." },
            { es: " No, está expresamente prohibido por la ley. ", ru: "Нет, это прямо запрещено законом." },
            { es: "Depende la edad del conductor. ", ru: "Это зависит от возраста водителя." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: " ¿Cómo debe actuar el conductor ante la señal de “PARE”?", ru: "Как должен действовать водитель при появлении сигнала «СТОП»?" },
        options: [
            { es: "Debe detener por completo la marcha, reanudarla una vez que sea seguro.", ru: "Вы должны полностью остановиться и возобновить движение, как только это будет безопасно." },
            { es: "Debe aminorar la marcha y continuar sólo si es seguro. ", ru: "Вам следует замедлиться и продолжить движение, только если это безопасно." },
            { es: "Debe detener la marcha sólo si cruzan peatones", ru: "Прекращать движение следует только в том случае, если пешеходы переходят дорогу." }
        ],
        correctIndex: 0,
        image: "pare.jpg"
    },
    {
        text: { es: "Vencido el plazo para hacer la VTV se está en infracción pero podemos seguir circulando.", ru: "Как только срок выполнения VTV истечет, это будет нарушением, но мы сможем продолжить распространение." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "¿Qué es el punto ciego? ", ru: "Что такое слепое пятно?" },
        options: [
            { es: " Son las áreas de visión no cubiertas por los tres espejos retrovisores. ", ru: "Это зоны обзора, не закрытые тремя зеркалами заднего вида." },
            { es: "Son las áreas de visión cubiertas por los tres espejos retrovisores y no por la vista del conductor. ", ru: "Это зоны обзора, охватываемые тремя зеркалами заднего вида, а не обзор водителя." },
            { es: "Son las áreas de visión no cubiertas por el parabrisas. ", ru: "Это зоны обзора, не закрытые лобовым стеклом." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿Qué conductor tiene prioridad de paso en las encrucijadas?:", ru: "Какой водитель имеет преимущество на перекрестке?:" },
        options: [
            { es: "El que cruza desde su derecha. ", ru: "Тот, который переходит справа от вас." },
            { es: " El que cruza desde su izquierda. ", ru: "Тот, который переходит слева от вас." },
            { es: "Cualquiera de los dos. ", ru: "Или." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "En las vías con más de dos carriles por mano, el tránsito debe ajustarse a lo siguiente:", ru: "На дорогах с числом полос движения более двух в каждую сторону движение должно соответствовать следующим требованиям:" },
        options: [
            { es: " Se debe circular permaneciendo en un mismo carril y por el centro de éste. ", ru: "Вы должны двигаться, оставаясь в одной полосе и в ее центре." },
            { es: "Se debe circular siempre por el carril de la izquierda. ", ru: "Всегда следует ехать по левой полосе." },
            { es: "Se debe circular por cualquier carril lo más a la derecha posible", ru: "Вам следует ехать по любой полосе как можно дальше вправо." },
            { es: "Se debe circular por el carril de la derecha, por el centro de éste y utilizar el de la izquierda sólo para realizar adelantamientos.", ru: "Вам необходимо ехать по правой полосе, по ее центру, а левую полосу использовать только для обгона." }
        ],
        correctIndex: 3,
        image: undefined
    },
    {
        text: { es: "En una subida estrecha, ¿quién tiene prioridad de paso? ", ru: "На узком подъеме у кого есть преимущество?" },
        options: [
            { es: "Quien asciende por la misma.", ru: "Кто поднимается через него." },
            { es: "Quien desciende por la misma. ", ru: "Кто спускается через него." },
            { es: "Quien desciende salvo que éste lleve acoplado y el que asciende no", ru: "Кто спускается, если у него нет связки, и тот, кто поднимается, не имеет" }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "Zona de camino: todo espacio afectado a la vía de circulación y sus instalaciones \
        paralelas, comprendido entre las propiedades contiguas;", ru: "Дорожная зона: любое пространство, на которое влияет маршрут движения и параллельные ему объекты, включенное между соседними объектами недвижимости;" },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "PEATONES Y DICAPACITADOS. Los peatones transitarán: En zona urbana: Únicamente \
        por la acera u otros espacios habilitados a ese fin.", ru: "ПЕШЕХОДЫ И ИНВАЛИДЫ. Пешеходы будут передвигаться: В городских районах: Только по тротуару или другим местам, предназначенным для этой цели." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Luces bajas: mientras el vehículo transite por rutas nacionales, las luces bajas \
        permanecerán encendidas de noche, independientemente del grado de luz natural, o de \
        las condiciones de visibilidad que se registren, excepto cuando corresponda la alta y en \
        cruces ferroviales;", ru: "Ближний свет: во время движения транспортного средства по национальным маршрутам ближний свет будет оставаться включенным в ночное время, независимо от степени естественного освещения или зафиксированных условий видимости, за исключением случаев, когда применяется дальний свет, и на железнодорожных переездах;" },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "En zona rural se estacionará lo más lejos posible de la calzada y banquina, en las zonas \
        adyacentes y siempre que no se afecte la visibilidad.", ru: "В сельской местности паркуйтесь как можно дальше от дороги и обочины, в прилегающих районах и так, чтобы это не ухудшало видимость." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Se presume responsable de un accidente al que carecía de prioridad de paso o cometió \
        una infracción relacionada con la causa del mismo, sin perjuicio de la responsabilidad \
        que pueda corresponderles a los que, aun respetando las disposiciones, pudiendo haberlo \
        evitado voluntariamente, no lo hicieron.", ru: "Лицо, не воспользовавшееся приоритетом прохода или совершившее нарушение, связанное с причиной происшествия, считается ответственным за происшествие, без ущерба для ответственности, которая может соответствовать тем, кто, хотя и соблюдал положения, мог добровольно избежать его, но не сделал этого." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿Cuáles son los factores que pueden afectar al campo visual? ", ru: "Какие факторы могут повлиять на поле зрения?" },
        options: [
            { es: "Condiciones climáticas. ", ru: "Климатические условия." },
            { es: "Tamaño del vehículo. ", ru: "Размер автомобиля." },
            { es: " Iluminación propia del vehículo. ", ru: "Освещение автомобиля." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿Cuando se procede la retencion de la licencia?", ru: "Когда сохраняется лицензия?" },
        options: [
            { es: "Procede cuando estén en estado de intoxicación alcohólica", ru: "Протекает при нахождении в состоянии алкогольного опьянения" },
            { es: "Procede cuando estén en estado de intoxicación por estupefacientes", ru: "Применяется при нахождении в состоянии наркотического опьянения." },
            { es: "Procede cuando estén en estado de intoxicación alcohólica y/o por estupefacientes. ", ru: "Это целесообразно, когда они находятся в состоянии алкогольного и/или наркотического опьянения." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "Al conducir...", ru: "Во время вождения..." },
        options: [
            { es: "... los automotores serán conducidos con ambas manos sobre el volante de dirección.", ru: "...автомобилями будут управлять, держась обеими руками за руль." },
            { es: "... los automotores serán conducidos con ambas manos sobre el volante de dirección, excepto cuando sea necesario accionar otros comandos.", ru: "...автомобили будут управляться обеими руками за рулем, за исключением случаев, когда необходимо активировать другие команды." },
            { es: "... los automotores serán conducidos con al menos una mano sobre el volante de dirección.", ru: "...автомобилями будут управлять, по крайней мере, одной рукой на руле." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "¿Que es una Amonestacion?", ru: "Что такое предупреждение?" },
        options: [
            { es: "Consiste en una advertencia, reprimenda, llamado de atención, con miras a evitar que se procure su repetición.", ru: "Оно состоит из предупреждения, выговора, привлечения внимания во избежание его повторения." },
            { es: "Es la pérdida del privilegio de conducir", ru: "Это потеря права управлять автомобилем" },
            { es: "Consiste en una sanción pecuniaria.", ru: "Это финансовый штраф." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: " ¿Que es la multa?", ru: "Какой штраф?" },
        options: [
            { es: "Es la sanción que se aplica con mayor asiduidad en materia de de infracciones, pero \
            presenta el inconveniente de no resultar igualitaria. ", ru: "Это санкция, которая чаще всего применяется в случаях нарушений, но у нее есть тот недостаток, что она не является одинаковой." },
            { es: "Es la pérdida del privilegio de conducir", ru: "Это потеря права управлять автомобилем" },
            { es: "Consiste en una advertencia, reprimenda, llamado de atención, con miras a evitar que \
            se procure su repetición.", ru: "Оно состоит из предупреждения, выговора, привлечения внимания во избежание его повторения." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿Cuando se otorga la licencia de conducir reemplazada?", ru: "Когда выдается замененное водительское удостоверение?" },
        options: [
            { es: "Se otorga en caso de vencimiento del plazo de vigencia de la licencia habilitante. ", ru: "Она предоставляется в случае истечения срока действия разрешительной лицензии." },
            { es: "Corresponde al cambio de jurisdicción de un conductor. ", ru: "Соответствует смене юрисдикции водителя." },
            { es: "Será otorgada en caso de pérdida, destrucción, o deterioro que haga imposible la identificación del titular.", ru: "Его выдадут в случае утраты, уничтожения или порчи, делающей невозможным установление владельца." }
        ],
        correctIndex: 1,
        image: undefined
    },

    {
        text: { es: " Licencia de conducir duplicada ¿cuando sera otorgada?", ru: "Дубликат водительского удостоверения, когда его выдадут?" },
        options: [
            { es: "Será otorgada en caso de pérdida, destrucción, o deterioro que haga imposible la identificación del titular. ", ru: "Его выдадут в случае утраты, уничтожения или порчи, делающей невозможным установление владельца." },
            { es: "Se otorga en caso de vencimiento del plazo de vigencia de la licencia habilitante. ", ru: "Она предоставляется в случае истечения срока действия разрешительной лицензии." },
            { es: "Corresponde al cambio de jurisdicción de un conductor. ", ru: "Соответствует смене юрисдикции водителя." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Licencia de conducir renovada ¿cuando sera otorgada?", ru: "Продление водительского удостоверения, когда его выдадут?" },
        options: [
            { es: "Corresponde al cambio de jurisdicción de un conductor.", ru: "Соответствует смене юрисдикции водителя." },
            { es: "Se otorga en caso de vencimiento del plazo de vigencia de la licencia habilitante. ", ru: "Она предоставляется в случае истечения срока действия разрешительной лицензии." },
            { es: "Será otorgada en caso de pérdida, destrucción, o deterioro que haga imposible la identificación del titular. ", ru: "Его выдадут в случае утраты, уничтожения или порчи, делающей невозможным установление владельца." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Cuando no existiera senda peatonal habilitada exclusivamente para personas con \
        discapacidad se considera tal a la franja imaginaria sobre la calzada, inmediata al cordón, \
        que comunica la rampa con la senda peatonal", ru: "При отсутствии пешеходной дорожки, предусмотренной исключительно для людей с ограниченными возможностями, таковой считается воображаемая полоса на дороге, непосредственно до обочины, соединяющая пандус с пешеходной дорожкой." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "En las vías reguladas por semáforos los vehículos deben: con luz intermitente roja, que \
        advierte la presencia de cruce peligroso, detener la marcha y sólo reiniciarla cuando se \
        observe que no existe riesgo alguno.", ru: "На дорогах, регулируемых светофорами, транспортные средства должны: красным мигающим светом, предупреждающим о наличии опасного перехода, прекратить движение и возобновить движение только тогда, когда будет замечено отсутствие опасности." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Excepcionalmente se puede adelantar por la derecha cuando: El anterior ha indicado \
        su intención de girar o de detenerse a su derecha.", ru: "В исключительных случаях вы можете совершить обгон справа, если: Человек впереди вас заявил о своем намерении повернуть или остановиться справа." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: " Excepcionalmente se puede adelantar por la derecha cuando: En un embotellamiento \
        la fila de la izquierda no avanza o es más lenta.", ru: "В исключительных случаях обгонять справа можно в следующих случаях: В пробке левый ряд не движется вперед или движется медленнее." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: " Queda prohibido conducir con impedimentos físicos o psíquicos, sin la licencia especial correspondiente. ", ru: "Вождение автомобиля с физическими или умственными недостатками запрещено без соответствующего специального удостоверения." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Queda prohibido circular marcha atrás, excepto para estacionar, egresar de un garage \
        o de una calle sin salida.", ru: "Движение задним ходом запрещено, за исключением случаев парковки, выезда из гаража или тупиковой улицы." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Queda prohibido: La detención irregular sobre la calzada, el estacionamiento sobre la \
        banquina y la detención en ella sin ocurrir emergencia", ru: "Запрещается: Несанкционированная остановка на дороге, парковка на обочине и остановка на ней без возникновения аварийной ситуации." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Queda prohibido: Circular con cubiertas con fallas o sin la profundidad legal de los \
        canales en su banda de rodamiento, salvo que no sean conductores profesionales.", ru: "Запрещается: Ездить на шинах с дефектами или с недопустимой глубиной канавок в протекторе, если только они не являются профессиональными водителями." },
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Queda prohibido conducir utilizando auriculares y sistemas de comunicación de operación manual continua. ", ru: "Вождение с использованием наушников и систем связи с постоянным ручным управлением запрещено." },
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "En caso de retención de la licencia de conducir por la autoridad competente ante una \
        falta de tránsito grave, la licencia será reemplazada por la boleta de citación del inculpado, \
        que lo habilitará para conducir por un plazo de 30 días.", ru: "В случае изъятия компетентным органом водительского удостоверения в связи с серьезным нарушением правил дорожного движения, удостоверение заменяется повесткой обвиняемого, которая дает ему право управлять транспортным средством в течение 30 дней." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Es recomendable frenar sobre zona resbaladiza", ru: "Рекомендуется тормозить на скользких участках." },
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "El estacionamiento debe realizarse en no más de tres maniobras y sin tocar otros vehículos", ru: "Парковку необходимо производить не более чем за три маневра, не задевая другие транспортные средства." },
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 0,
        image: undefined
    },

    {
        text: { es: "En caso de siniestro en el que usted esté involucrado debe:", ru: "В случае аварии, в которую вы попали, вам необходимо:" },
        options: [
            { es: "continuar la marcha. ", ru: "продолжить марш." },
            { es: "detenerse en forma inmediata. ", ru: "немедленно остановитесь." },
            { es: "detenerse despacio de forma gradual inmediata. ", ru: "немедленно остановиться медленно постепенно." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "La negativa a realizar test de alcoholemia constituye infracción grave y se sanciona como tal", ru: "Отказ пройти тестирование на алкотестере является серьёзным нарушением и влечет за собой соответствующее наказание." },
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Sólo se admitirán en los vidrios los aditamentos que tengan fines de identificación (oficiales o privados)", ru: "К стеклу допускаются только аксессуары, имеющие идентификационные цели (служебные или частные)." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿Que es la responsabilidad?", ru: "Что такое ответственность?" },
        options: [
            { es: "Es la aptitud legal que tenemos para hacernos cargo por la violación de una regla de  convivencia. ", ru: "Это правоспособность, позволяющая нам нести ответственность за нарушение правила сосуществования." },
            { es: "Es el monto de una multa de transito.", ru: "Это размер штрафа за нарушение правил дорожного движения." },
            { es: "Es la aptitud psico-física para conducir.", ru: "Это психофизическая подготовленность к вождению." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: " ¿Que es la responsabilidad penal?", ru: "Что такое уголовная ответственность?" },
        options: [
            { es: " Es la responsabilidad legal que tenemos para hacernos cargo por la violación de una regla de convivencia. ", ru: "Это юридическая ответственность, заключающаяся в том, что мы должны взять на себя ответственность за нарушение правила сосуществования." },
            { es: "Es la capacidad que nos da la ley para asumir la pena que nos cabe por un delito. ", ru: "Это способность, которую закон дает нам, чтобы принять на себя наказание, которое мы получаем за преступление." },
            { es: "Es la obligación de reparar el daño que hayamos causado en circunstancias de la circulación", ru: "Это обязанность возместить ущерб, причиненный нами в дорожно-транспортных происшествиях." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Inhabilitados. Cumplida la pena:", ru: "Неполноценный. Приговор отбыл:" },
        options: [
            { es: "No podrán acceder a una licencia de cualquier categoría, aquellos conductores que hayan sido inhabilitados o que tengan o hayan sido condenados por causas referidas a accidentes de tránsito ", ru: "Водители, дисквалифицированные или осужденные по причинам, связанным с дорожно-транспортными происшествиями, не смогут получить права любой категории." },
            { es: "No podrán acceder a una licencia con categoría profesional aquellos conductores que \
            hayan sido inhabilitados o que tengan o hayan sido condenados por causas referidas a \
            accidentes de tránsito, y no hayan trancurrido diez (10) años desde la fecha de vencimiento de la pena impuesta", ru: "Водители, дисквалифицированные или имеющие или были осуждены по причинам, связанным с дорожно-транспортными происшествиями, не смогут получить права с профессиональной категорией и со дня истечения назначенного наказания не прошло 10 (десять) лет." },
            { es: "No podrán acceder a una licencia aquellos conductores que hayan sido condenados por \
            causas referidas a accidentes de tránsito.", ru: "Водители, осужденные по причинам, связанным с дорожно-транспортными происшествиями, не смогут получить права." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: " ¿Qué significa el término “culposo” en materia de accidentes de tránsito?", ru: "Что означает термин «виновник» в дорожно-транспортном происшествии?" },
        options: [
            { es: "Que es responsable por actuar con intención de provocar un daño. ", ru: "Он несет ответственность за действия с намерением причинить вред." },
            { es: " Que no obró con intención de provocar un daño. ", ru: "Что он действовал не с намерением причинить вред." },
            { es: "Que no estaba habilitado para conducir.", ru: "Что ему не разрешено водить машину." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "¿Qué vehículo tiene prioridad de paso en una intersección de calles de igual jerarquía?:", ru: "Какое транспортное средство имеет преимущество на перекрестке улиц равной иерархии?:" },
        options: [
            { es: "El que llega primero a la intersección. ", ru: "Тот, кто первым приедет на перекрёсток." },
            { es: "El vehículo de porte mayor. ", ru: "Более крупный автомобиль." },
            { es: "El que circula desde la derecha.", ru: "Тот, который циркулирует справа." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "¿Quién tiene prioridad de paso en cuestas estrechas, si se cruzan un automóvil y un \
        vehículo con acoplado o remolque, que marchan en sentido opuesto?:", ru: "Кто имеет преимущество на узких склонах, если автомобиль и транспортное средство с прицепом или прицепом, движущиеся в противоположных направлениях, пересекаются?:" },
        options: [
            { es: "El automóvil, sólo si está ascendiendo. ", ru: "Автомобиль, только если он восходящий." },
            { es: "El vehículo con acoplado, esté ascendiendo o descendiendo. ", ru: "Автомобиль с прицепом поднимается или спускается." },
            { es: "El vehículo con acoplado, únicamente si asciende. ", ru: "Автомобиль с прицепом, только если он поднимается." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Cuando se ingresa a una rotonda, ¿qué vehículo tiene prioridad de paso?:", ru: "Какое транспортное средство имеет приоритет проезда при въезде на круговой перекресток?:" },
        options: [
            { es: "El que circula desde la derecha", ru: "Тот, который циркулирует справа" },
            { es: "El que circula por la rotonda. ", ru: "Тот, который циркулирует по кольцевой развязке." },
            { es: "Depende del porte del vehículo", ru: "Зависит от размера автомобиля" }
        ],
        correctIndex: 1,
        image: undefined
    }, 

    //Preguntas para todas las clases: Semáforo

    {
        text: { es: "En vía semaforizada, avanzando con luz verde a su frente, si el vehículo realiza un giro \
        para circular por la calle transversal, ¿debe ceder el paso al peatón?", ru: "На освещенной дороге, движущейся перед вами на зеленый свет, если транспортное средство поворачивает на перекресток, должно ли оно уступить дорогу пешеходу?" },
        options: [
            { es: "A) Tener en cuenta el semáforo opuesto", ru: "А) Учитывать встречный светофор" },
            { es: "B) Debe respetar la prioridad de paso de los peatones", ru: "Б) Вы должны уважать приоритет пешеходов" },
            { es: "C) No está obligado a detenerse porque lo habilita la luz verde. ", ru: "В) Вам не обязательно останавливаться, поскольку зеленый свет разрешает это." },
            { es: "La A y la C", ru: "А и С" },
            { es: "La B y la C", ru: "Б и С" }
        ],
        correctIndex: 3,
        image: undefined
    },
    {
        text: { es: "¿Cómo deberá el conductor señalizar a los vehículos posteriores la intención de adelantarse? ", ru: "Как водитель должен подать сигнал следующим транспортным средствам о намерении совершить обгон?" },
        options: [
            { es: "Se deberán utilizar las balizas", ru: "Необходимо использовать маяки" },
            { es: "Se deberá utilizar la luz de giro derecha. ", ru: "Необходимо использовать правый указатель поворота." },
            { es: " Se deberá utilizar la luz de giro izquierda. ", ru: "Вы должны использовать левый указатель поворота." }
        ],
        correctIndex: 2,
        image: undefined
    },

    //pag 52
    {
        text: { es: "¿Qué vehículos tienen siempre prioridad de paso?:", ru: "Какие транспортные средства всегда имеют приоритет проезда?:" },
        options: [
            { es: "Ambulancias, policía y bomberos, estén o no en servicio", ru: "Машины скорой помощи, полиции и пожарных, независимо от того, находятся ли они на службе или нет." },
            { es: "Ambulancias, policía, bomberos y transporte de personas", ru: "Машины скорой помощи, полиция, пожарные и пассажирский транспорт" },
            { es: "Ambulancias, policía y bomberos, con las señales de advertencia reglamentarias activadas", ru: "Машины скорой помощи, полиция и пожарные с активированными нормативными предупреждающими знаками" }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "Los conductores principiantes deben conducir con su respectiva identificación...", ru: "Начинающие водители должны водить машину со своим удостоверением личности..." },
        options: [
            { es: "... durante los primeros 3 meses", ru: "...в течение первых 3 месяцев" },
            { es: "... durante los primeros 6 meses", ru: "...в течение первых 6 месяцев" },
            { es: "... durante los primeros 12 meses", ru: "...в течение первых 12 месяцев" },
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "La demarcación horizontal que se encuentra sobre el asfalto...", ru: "Горизонтальная демаркация, обнаруженная на асфальте..." },
        options: [
            { es: "No se debe detener el vehículo sobre ellas en ningún caso", ru: "На них ни в коем случае нельзя останавливать транспортное средство." },
            { es: "Se puede detener el vehículo sobre ellas sin problema", ru: "На них можно без проблем остановить транспортное средство" },
            { es: "Depende el tipo de demarcación que se trate, se puede detener el vehículo. ", ru: "В зависимости от типа разграничения транспортное средство может быть остановлено." },
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "¿Cómo debe comportarse con luz amarilla a su frente?:", ru: "Как следует вести себя, если перед вами желтый свет?:" },
        options: [
            { es: "Avanzar, como si se tratara de luz verde.", ru: "Двигайтесь вперед, как если бы это был зеленый свет." },
            { es: "Avanzar sólo si estima que cruzará la encrucijada antes de encenderse la roja.", ru: "Двигайтесь вперед только в том случае, если вы уверены, что перейдете перекресток до того, как загорится красный свет." },
            { es: "Sólo si la derecha le otorga prioridad de paso. ", ru: "Только если право дает вам приоритет прохода." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "¿Qué indica la luz roja intermitente a su frente?:", ru: "Что означает мигающий красный свет у вас на лбу?:" },
        options: [
            { es: "Que ha habido un accidente en el lugar", ru: "Что на месте происшествия произошел несчастный случай" },
            { es: "La presencia de un cruce peligroso. ", ru: "Наличие опасного перехода." },
            { es: "Entrada y salida de vehículos", ru: "Въезд и выезд транспортных средств" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "¿Que indica la luz roja del semáfaro?", ru: "Что означает красный свет светофора?" },
        options: [
            { es: "Que debe detenerse. ", ru: "Это должно прекратиться." },
            { es: " Que puede avanzar si no circula otro vehículo transversalmente.", ru: "Который может двигаться вперед, если в поперечном направлении не движется ни одно другое транспортное средство." },
            { es: "Que puede avanzar si no cruzan peatones.", ru: "Это может произойти, если пешеходы не перейдут дорогу." }
        ],
        correctIndex: 0,
        image: undefined
    },

    //  Peguntas para todas las clases: Velocidades

    {
        text: { es: " ¿Cuál es la velocidad máxima permitida en calles urbanas?: ", ru: "Какая максимальная скорость разрешена на городских улицах?:" },
        options: [
            { es: "40 km. ", ru: "40 км." },
            { es: "60 km.", ru: "60 км." },
            { es: "80 km. ", ru: "80 км." }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "Cuál es la velocidad máxima permitida en avenidas urbanas?:", ru: "Какая максимальная скорость разрешена на городских улицах?:" },
        options: [
            { es: "60 km", ru: "60 км" },
            { es: "80 km. ", ru: "80 км." },
            { es: "90 km. ", ru: "90 км." }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: " ¿Cuál es la distancia aproximada recorrida circulando a 80km/h?:", ru: "Каков примерный пробег, пройденный при скорости 80 км/ч?:" },
        options: [
            { es: "10 metros por segundo. ", ru: "10 метров в секунду." },
            { es: "22 metros por segundo. ", ru: "22 метра в секунду." },
            { es: "30 metros por segundo. ", ru: "30 метров в секунду." },
            
        ],
        correctIndex:1,
        image: undefined
    },
    {
        text: { es: " ¿Cual es la velocidad mínima y máxima para circular por calles en zona urbana?", ru: "Какова минимальная и максимальная скорость передвижения по улицам города?" },
        options: [
            { es: "La mínima 15 km/h y la máxima 60 km/h", ru: "Минимальная скорость 15 км/ч и максимальная 60 км/ч." },
            { es: " La mínima 20 km/h y la máxima 40 km/h. ", ru: "Минимальная скорость 20 км/ч и максимальная 40 км/ч." },
            { es: "La minima 30 km/h y la máxima 40 Km/h.", ru: "Минимальная скорость 30 км/ч и максимальная 40 км/ч." }
        ],
        correctIndex:1,
        image: undefined
    },
    {
        text: { es: "¿A qué velocidad precautoria se debe cruzar una bocacalle sin semáforo?:", ru: "С какой предупредительной скоростью следует переходить улицу без светофора?:" },
        options: [
            { es: "A la misma velocidad que la de la vía por la que circula. ", ru: "С той же скоростью, что и дорога, по которой он движется." },
            { es: "A no más de 30 km/h. ", ru: "Не более 30 км/ч." },
            { es: "A no más de 10 km/h. ", ru: "Не более 10 км/ч." }
        ],
        correctIndex:2,
        image: undefined
    },
    {
        text: { es: "Qué sistemas de comunicación, operación manual continua pueden utilizarse durante \
        la conducción?", ru: "Какие системы связи, непрерывное ручное управление можно использовать во время вождения?" },
        options: [
            { es: "Todos, mientras no se circule en el ejido urbano", ru: "Всё, до тех пор, пока вы не перемещаетесь по городской территории." },
            { es: " Sólo los del tipo “manos libres”. ", ru: "Только типа «громкая связь»." },
            { es: "  Ninguno. ", ru: "Никто." },
        ],
        correctIndex:1,
        image: undefined
    },
    {
        text: { es: " La línea blanca discontinua de trazos demarcada en el centro de calzadas y rutas indica:", ru: "Пунктирная белая линия, разграниченная в центре проезжей части и маршрутов, обозначает:" },
        options: [
            { es: "que puede ser traspasada. ", ru: "что можно передать." },
            { es: "que no debe ser traspasada.", ru: "которые не следует передавать." },
            { es: "que no se puede circular sobre ellas.", ru: "что вы не можете на них распространяться." }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: " El uso de luces durante la noche es optativo", ru: "Использование освещения в ночное время не является обязательным." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:1,
        image: undefined
    },
    {
        text: { es: "La doble línea amarilla pintada en el centro de la calzada indica: ", ru: "Двойная желтая линия, нарисованная в центре дороги, обозначает:" },
        options: [
            { es: "prohibición de adelantarse en ambos sentidos", ru: "запрет обгона в обоих направлениях" },
            { es: "solo división de manos", ru: "только разделение рук" },
            { es: "Puente angosto. ", ru: "Узкий мост." }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "Las órdenes de los agentes de tránsito pueden modificar y aún contradecir la \
        señalización, en casos de conflicto, conveniencia o emergencia", ru: "Распоряжения сотрудников ГИБДД могут изменять и даже противоречить знакам в случае противоречия, удобства или чрезвычайной ситуации." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "Para poder circular es obligatorio portar la Cédula de Identificación del Automotor", ru: "Чтобы иметь возможность передвигаться, необходимо иметь при себе автомобильное удостоверение личности." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "En oportunidad de realizarse la VTV la autoridad de aplicación puede constatar que el \
        vehículo cuente con el seguro obligatorio correspondiente", ru: "На момент проведения ВТВ орган исполнительной власти может проверить наличие у транспортного средства соответствующей обязательной страховки." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Todo automotor destinado a circular, debe contar con placa identificatoria de dominio \
        en el lugar indicado para ello, salvo excepción", ru: "Каждое транспортное средство, предназначенное для обращения, должно иметь доменный знак в указанном для него месте, за исключением исключительных случаев." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:1,
        image: undefined
    },

    // //56
    {
        text: { es: "La autoridad municipal podrá disponer con carácter general, para áreas metropolitanas, \
        la prohibición de estacionar a la izquierda en las vías de circulación urbanas", ru: "Муниципальные власти могут в целом установить для мегаполисов запрет на парковку слева на городских полосах движения." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: " El estacionamiento se debe realizar maniobrando sin empujar a los otros vehículos y \
        sin acceder a la acera.", ru: "Парковку необходимо производить маневрируя, не толкая другие транспортные средства и не выезжая на тротуар." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "Cuando no exista cordón se estacionará lo más alejado posible del centro de la calzada, \
        pero sin obstaculizar la circulación de peatones", ru: "При отсутствии бордюра паркуйтесь как можно дальше от центра дороги, но не препятствуя движению пешеходов." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "El vehículo, o cualquier otro objeto, dejado en la vía pública por mayor lapso del \
        establecido por la autoridad jurisdiccional, se considera abandonado, debiendo ser \
        removido por la autoridad local.", ru: "Транспортное средство или любой другой предмет, оставленный на дорогах общего пользования на срок, превышающий установленный компетентным органом, считается брошенным и подлежит удалению местным органом власти." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "Durante la circulación deben mantenerse limpios los elementos externos de \
        iluminación del vehículo, excepto en rutas.", ru: "Во время движения элементы внешнего освещения транспортного средства должны содержаться в чистоте, за исключением маршрутов." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:1,
        image: undefined
    },
    {
        text: { es: "La prohibición de ceder o permitir la conducción a personas sin habilitación para \
        ello, comprende a los dependientes y familiares del propietario o tenedor del vehículo, no \
        pudiendo éste invocar desconocimiento del uso indebido como eximente", ru: "Запрет на предоставление или разрешение на вождение лицам без разрешения распространяется на иждивенцев и родственников владельца или владельца транспортного средства, и последний не может ссылаться на незнание ненадлежащего использования в качестве оправдания." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "Cualquier maniobra de retroceso, en los casos permitidos, debe efectuarse a velocidad reducida", ru: "Любой маневр назад, где это разрешено, должен выполняться на пониженной скорости." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: " Los correajes de seguridad que posean los vehículos determinarán el número de \
        ocupantes que pueden ser transportados en el mismo", ru: "Ремни безопасности, которыми оснащены транспортные средства, определяют количество пассажиров, которые могут в них перевозиться." },
        options: [
            { es: "Verdadero", ru: "истинный" },{ es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image: undefined
    },

    //58
    {
        text: { es: "¿Cuando hay que usar el cinturon de seguridad?", ru: "Когда следует использовать ремень безопасности?" },
        options: [
            { es: "Hay que circular con el mismo abrochado en todos los casos. ", ru: "Во всех случаях необходимо обращаться с одним и тем же креплением." },
            { es: " Sólo si se circula a gran velocidad.", ru: "Только если едешь на высокой скорости." },
            { es: "Solo en zonas rurales.", ru: "Только в сельской местности." }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "Quienes deben utilizar el cinturón de seguridad?", ru: "Кому следует пользоваться ремнем безопасности?" },
        options: [
            { es: "El conductor", ru: "Водитель" },
            { es: " Aquellos que van en la parte delantera del vehículo", ru: "Те, которые едут в передней части автомобиля" },
            { es: "Todos los ocupantes", ru: "Все жильцы" }
        ],
        correctIndex:2,
        image: undefined
    },
    {
        text: { es: " En una interseccion, entre una semi autopista y una avenida ¿quien tiene la prioridad de paso?", ru: "Кто имеет право проезда на перекрестке между полумагистралью и проспектом?" },
        options: [
            { es: " Quien circula por la avenida. ", ru: "Кто ходит по проспекту." },
            { es: "  Quien circula por una semi autopista. ", ru: "Кто ездит по полутрассе." },
            { es: "El vehiculo de mayor porte. ", ru: "Самый большой автомобиль." }
        ],
        correctIndex:1,
        image: undefined
    },

    //Preguntas para todas las clases. : Adelantamiento

    {
        text: { es: " ¿Por donde se debe realizar el adelantamiento?", ru: "Где должен происходить обгон?" },
        options: [
            { es: "Debe hacerse siempre por la izquierda.", ru: "Это всегда следует делать слева." },
            { es: "Debe hacerse por izquierda, y por la derecha, cuando el vehículo de adelante indique \
            que va a girar o detenerse sobre el lado izquierdo.", ru: "Это необходимо делать слева и справа, когда идущий впереди автомобиль сигнализирует о том, что он собирается повернуть или остановиться с левой стороны." },
            { es: " Debe hacerse siempre por la derecha.", ru: "Это всегда следует делать справа." }
        ],
        correctIndex:1,
        image: undefined
    },
    {
        text: { es: " ¿Se puede realizar una maniobra de adelantamiento al atravesar un túnel o puente en la ruta?", ru: "Можно ли осуществлять обгон при пересечении туннеля или моста на маршруте?" },
        options: [
            { es: " Si.", ru: "Ага." },
            { es: "No.", ru: "Нет." },
            { es: " Depende de las circunstancias. ", ru: "Это зависит от обстоятельств." }
        ],
        correctIndex:1,
        image: undefined
    },
    {
        text: { es: " ¿Cuando puede producirse el adelantamiento?", ru: "Когда может произойти обгон?" },
        options: [
            { es: "No puede comenzarse el adelantamiento de un vehículo que previamente ha indicado su \
            intención de hacer lo mismo mediante la señal pertinente. ", ru: "Обгон не может начаться с транспортного средства, которое ранее сигнализировало о своем намерении совершить то же самое посредством соответствующего сигнала." },
            { es: "Puede hacerse si el vehículo viene a menor velocidad. ", ru: "Это можно сделать, если автомобиль движется с меньшей скоростью." },
            { es: "Puede hacerse si el vehículo viene a mayor velocidad.", ru: "Это возможно, если автомобиль движется с большей скоростью." }
        ],
        correctIndex:0,
        image: undefined
    },
    {
        text: { es: "¿Quien tiene prioridad de adelantamiento?", ru: "У кого приоритет при обгоне?" },
        options: [
            { es: "Cuando varios vehículos marchen encolumnados, la prioridad para adelantarse \
            corresponde al que circula inmediatamente detrás del primero. ", ru: "Когда несколько транспортных средств движутся колоннами, приоритет обгона соответствует тому, который движется сразу за первым." },
            { es: "La prioridad le corresponde al último vehículo.", ru: "Приоритет соответствует последнему автомобилю." },
            { es: "La prioridad le corresponde al primer vehículo que coloque la luz de giro. ", ru: "Приоритет отдается тому автомобилю, который первым включит указатель поворота." }
        ],
        correctIndex:0,
        image: undefined
    },
    
    {
        text: { es: "En caso de adelantamiento, ¿cómo se debe advertir al que precede la intención de sobrepasarlo?", ru: "Как в случае обгона следует предупредить идущего впереди человека о намерении его обогнать?" },
        options: [
            { es: " Por medio de destellos de las luces frontales o la bocina en zona rural. ", ru: "Через мигающие фары или звуковой сигнал в сельской местности." },
            { es: " En todos los casos, debe utilizar el indicador de giro izquierdo hasta concluir su desplazamiento lateral. ", ru: "Во всех случаях вы должны использовать указатель левого поворота до тех пор, пока не завершите боковое движение." },
            { es: "Accionando la bocina", ru: "Включение звукового сигнала" },

        ],
        correctIndex:1,
        image: undefined
    },
    {
        text: { es: " Indique en cuales de las siguientes zonas esta prohibida la maniobra de adelantamiento", ru: "Укажите, в какой из следующих зон запрещены обгоны." },
        options: [
            { es: "En puentes", ru: "на мостах" },
            { es: " En curvas", ru: "На кривых" },
            { es: " En encrucijadas", ru: "На перекрестке" },
            { es: "Todas las respuestas son correctas", ru: "Все ответы верны" }
        ],
        correctIndex: 3,
        image: undefined
    },

    //Preguntas para todas las clases: Autopistas

    {
        text: { es: " En una autopista ¿para que debe ser utilizado el carril extremo izquierdo?", ru: "Для чего следует использовать крайнюю левую полосу на шоссе на шоссе?" },
        options: [
            { es: "Para realizar la maniobra de adelantamiento y que circulen los vehiculos de carril", ru: "Для выполнения маневра обгона и обеспечения движения транспортных средств, находящихся на полосе движения." },
            { es: "Para circular a la maxima velocidad permitida y realizar la maniobra de adelantamiento", ru: "Двигаться на максимально разрешенной скорости и выполнять маневр обгона." },
            { es: "No debe utilizarse, debe estar libre para que circulen los vehiculos de emergencia.", ru: "Его нельзя использовать, он должен быть свободен для движения машин скорой помощи." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Para atravesar un cruce de vías de circulación el conductor debe", ru: "Чтобы пересечь перекресток, водитель должен" },
        options: [
            { es: "Estar preparado para frenar o eventualmente detener su vehículo. ", ru: "Будьте готовы затормозить или в конечном итоге остановить свой автомобиль." },
            { es: "No detenerse bajo ninguna circunstancia. ", ru: "Не останавливайтесь ни при каких обстоятельствах." },
            { es: "Aumentar la velocidad a los fines de cruzar rápidamente sin obstruir el tránsito. ", ru: "Увеличьте скорость, чтобы быстро пересечь дорогу, не препятствуя движению транспорта." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "Indique en cuales de las siguientes situaciones pierde la prioridad de paso quien cruza por la derecha", ru: "Укажите, в какой из следующих ситуаций тот, кто переходит дорогу справа, теряет приоритет прохода" },
        options: [
            { es: "Se desemboca de una via de tierra a una pavimentada", ru: "Течет с грунтовой дороги на асфальтированную" },
            { es: " La señalizacion especifica que indique lo contrario.", ru: "Специальные вывески указывают на обратное." },
            { es: " Cuando por la via transversal circule un vehiculo de mayor porte. ", ru: "Когда по поперечной дороге движется более крупный автомобиль." },
            { es: "Ante vehiculos de emergencia en cumplimiento de su funcion.", ru: "Перед автомобилями скорой помощи с соблюдением их функций." },
            { es: "Todas las respuestas son correctas. ", ru: "Все ответы верны." }
        ],
        correctIndex: 4,
        image: undefined
    },
    {
        text: { es: "La mejor garantía de seguridad para conducir en el horario nocturno en ruta es", ru: "Лучшая гарантия безопасности при движении по дороге в темное время суток – это" },
        options: [
            { es: "Conducir manteniendo la derecha", ru: "Двигайтесь, держась правой стороны" },
            { es: " Circular respetando la velocidad mínima permitida.", ru: "Двигайтесь с соблюдением минимально допустимой скорости." },
            { es: "Mantener una velocidad regular. ", ru: "Поддерживайте постоянную скорость." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "En días de Lluvia y conduciendo por la ciudad, debemos...", ru: "В дождливые дни и при движении по городу нам приходится..." },
        options: [
            { es: " Reducir la velocidad", ru: "Снизить скорость" },
            { es: "Mantener la velocidad con la que se estaba conduciendo", ru: "Поддерживайте скорость, с которой вы ехали" },
            { es: " Estacionar paralelo al cordón a la espera de que la lluvia cese a efectos de conducir con mayor visibilidad.", ru: "Припаркуйтесь параллельно бордюру и дождитесь окончания дождя, чтобы обеспечить лучшую видимость." }
        ],
        correctIndex: 0,
        image: undefined
    },

    //Preguntas para todas las clases: Estacionamiento
    {
        text: { es: " Estacionamiento en zona urbana ¿de que lado debe realizarse?", ru: "Парковка в городской черте, с какой стороны лучше делать?" },
        options: [
            { es: "Siempre debe realizarse a la derecha de la vía, paralelo a la acera", ru: "Это всегда следует делать справа от дороги, параллельно тротуару." },
            { es: "Puede realizarse en ambos lados", ru: "Можно сделать с обеих сторон" },
            { es: "Siempre debe realizarse a la derecha de la vía, paralelo a la acera, salvo señalización en contrario.", ru: "Это всегда следует делать справа от дороги, параллельно тротуару, если не указано иное." },
            { es: "Siempre debe realizarse a la izquierda de la vía. ", ru: "Это всегда следует делать слева от дороги." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "En zona urbana y en estacionamiento paralelo al cordón de la vereda, ¿qué distancia debe haber entre los vehículos?", ru: "Какое расстояние должно быть между транспортными средствами в городской черте и при парковке параллельно обочине?" },
        options: [
            { es: "30 cm.", ru: "30см." },
            { es: "50 cm.", ru: "50см." },
            { es: "20 cm", ru: "20 см" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: " ¿Cuándo puede detenerse y/o estacionar sobre la banquina?", ru: "Когда вы можете остановиться и/или припарковаться на обочине?" },
        options: [
            { es: "Cuando tenga necesidad y por cualquier causa.", ru: "Когда вам это нужно и по любому поводу." },
            { es: "Siempre, mientras esté colocada la señalización reglamentaria (balizas)", ru: "Всегда, пока установлены регулирующие знаки (маяки)." },
            { es: "Sólo cuando ocurra una emergencia colocando la debida señalización", ru: "Только в случае возникновения чрезвычайной ситуации установка соответствующих указателей" }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: " Estacionar en doble fila está permitido únicamente...", ru: "Двойная парковка разрешена только..." },
        options: [
            { es: "En días de lluvia, frente a establecimientos escolares", ru: "В дождливые дни перед школьными учреждениями" },
            { es: "En días de lluvia, frente a hospitales.", ru: "В дождливые дни перед больницами." },
            { es: "No está permitido el estacionamiento en doble fila. ", ru: "Двойная парковка не допускается." }
        ],
        correctIndex: 2,
        image: undefined
    },
    {
        text: { es: "¿Cómo se debe estacionar en una calle de mano única?: ", ru: "Как следует парковаться на улице с односторонним движением?:" },
        options: [
            { es: "En el mismo sentido que la circulación del tránsito.", ru: "В том же направлении, что и движение транспорта." },
            { es: "No interesa el sentido si guarda las distancias", ru: "Смысл неинтересен, если он держится на расстоянии." },
            { es: "No interesa el sentido si lo hace sobre la derecha y guardando las distancias reglamentarias por Ley", ru: "Смысл не имеет значения, если это делается правильно и с соблюдением установленных Законом расстояний." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "¿Cuándo está permitido el estacionamiento en rotondas?:", ru: "Когда разрешена парковка на кольцевых развязках?:" },
        options: [
            { es: "Cuando se estaciona sobre el lado izquierdo paralelo al cordón y en el sentido de circulación", ru: "При парковке слева параллельно обочине и по направлению движения транспорта." },
            { es: " Cuando se estaciona sobre el lado derecho. ", ru: "При парковке с правой стороны." },
            { es: "No está permitido estacionar en rotondas", ru: "Парковка запрещена на перекрестках с круговым движением" }
        ],
        correctIndex: 2,
        image: undefined
    },

    //Preguntas para todas las clases: Luces
    {
        text: { es: "Si durante la circulación entra en un “banco de niebla”, Ud. debe...", ru: "Если во время вождения вы въезжаете в «накопление тумана», вы должны..." },
        options: [
            { es: "Encender las luces altas. ", ru: "Включите дальний свет." },
            { es: "Asegurarse que las luces bajas estén encendidas. ", ru: "Убедитесь, что включен ближний свет." },
            { es: "Accionar balizas. ", ru: "Активируйте маяки." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Si durante la circulación entra en un “banco de humo” originado por quema de pastizales o proveniente de fábricas, usted debe:", ru: "Если во время вождения вы попадаете в «зону дыма», возникшую из-за горящих лугов или заводов, вы должны:" },
        options: [
            { es: "Mantener las luces bajas del vehículo. ", ru: "Держите фары автомобиля низко." },
            { es: "Accionar las balizas y disminuir la velocidad.", ru: "Включите маяки и снизьте скорость." },
            { es: " Accionar faros antinieblas y encender luces altas para ser mejor divisado", ru: "Включите противотуманные фары и включите дальний свет, чтобы вас было лучше видно." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: " En una ruta nacional ¿que juego de luces es obligatorio llevar?", ru: "Какой комплект огней необходимо иметь при себе на национальном маршруте?" },
        options: [
            { es: " Luces altas.", ru: "Высокие лучи." },
            { es: "Luces bajas.", ru: "Низкий свет." },
            { es: "Luces de posicion", ru: "Позиционные огни" }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: " Si decide detenerse por intensa niebla, debe hacerlo...", ru: "Если вы решите остановиться из-за сильного тумана, вы должны это сделать..." },
        options: [
            { es: "En la banquina, correctamente señalizado.", ru: "На плече, правильно обозначено." },
            { es: "Alejado de la calzada o banquina lo más lejos posible del camino dejando las luces y balizas encendidas. ", ru: "Отойдите от дороги или обочины как можно дальше от дороги, оставив включенными фонари и маячки." },
            { es: "En la banquina, pero con luces delanteras y traseras encendidas. ", ru: "На плече, но с включенными передними и задними фонарями." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "¿Cuando deben utilizarse las luces interiores?", ru: "Когда следует использовать внутреннее освещение?" },
        options: [
            { es: "Siempre pueden utilizarse.", ru: "Их всегда можно использовать." },
            { es: "Sólo podrán utilizarse las luces interiores cuando no incidan directamente en la visión del conductor", ru: "Внутреннее освещение можно использовать только в том случае, если оно не влияет непосредственно на обзор водителя." },
            { es: "Podrán utilizarse las luces interiores en pleno viaje y cuando no incidan directamente en la visión del conductor.", ru: "Внутреннее освещение можно использовать во время движения и в тех случаях, когда оно не влияет непосредственно на обзор водителя." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "El cambio de luz de alta por baja, ¿a que distancia se debe realizar?", ru: "Менять свет с высокого на низкий, на каком расстоянии это нужно делать?" },
        options: [
            { es: "El cambio de luz alta por baja debe realizarse a una distancia suficiente a fin de evitar el efecto de encandilamiento.", ru: "Смена яркого освещения на слабое должно осуществляться на достаточном расстоянии во избежание ослепляющего эффекта." },
            { es: "Puede realizarse en cualquier momento. ", ru: "Это можно сделать в любое время." },
            { es: "No puede realizarse nunca con un vehículo de frente. ", ru: "Этого ни в коем случае нельзя делать, когда автомобиль стоит лицом к вам." }
        ],
        correctIndex: 0,
        image: undefined
    },
    {
        text: { es: "El destello de luces sólo debe usarse...", ru: "Вспышки следует использовать только..." },
        options: [
            { es: "... para advertir una emergencia en la vía pública. ", ru: "...для предупреждения о чрезвычайной ситуации на дорогах общего пользования." },
            { es: "... en los cruces de vías y para advertir los sobrepasos.", ru: "...на железнодорожных переездах и для предупреждения обгона." },
            { es: "... únicamente en los cruces de vías.", ru: "...только на железнодорожных переездах." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Las luces intermitentes de emergencias deben usarse para indicar:", ru: "Аварийные световые сигналы следует использовать для обозначения:" },
        options: [
            { es: "Detención temporaria en “doble fila”", ru: "Временное заключение в «двойном ряду»" },
            { es: "Detención en peajes, zonas peligrosas o maniobras riesgosas.", ru: "Задержание на платных дорогах, в опасных зонах или при рискованных маневрах." },
            { es: "Solamente cuando la detención sea para entrar o salir de estacionamientos.", ru: "Только тогда, когда остановка предназначена для въезда или выезда с парковки." }
        ],
        correctIndex: 2,
        image: undefined
    },

    // 68
    {
        text: { es: "El uso de luces bajas o alcance medio es obligatorio en zona rural, ruta, carretera autopista o semiautopista", ru: "Использование фар ближнего или среднего радиуса действия является обязательным в сельской местности, на трассах, автомагистралях или полумагистралях." },
        options: [
            { es: "Desde el crepúsculo hasta el alba. ", ru: "От заката до рассвета." },
            { es: " Durante las 24 horas del día sin importar las condiciones climáticas. ", ru: "Круглосуточно, независимо от погодных условий." },
            { es: " Durante las 24 horas del día sólo si la visibilidad es escasa. ", ru: "Круглосуточно только при плохой видимости." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: " El destello de luces sólo debe usarse:", ru: "Мигающие огни следует использовать только:" },
        options: [
            { es: "Para advertir una emergencia en la vía pública. ", ru: "Для предупреждения о чрезвычайной ситуации на дорогах общего пользования." },
            { es: "En los cruces de vías y para advertir los sobrepasos", ru: "На перекрестках дорог и для предупреждения об обгоне" },
            { es: " Únicamente en los cruces de vías. ", ru: "Только на железнодорожных переездах." }
        ],
        correctIndex: 1,
        image: undefined
    },
    {
        text: { es: "Las luces intermitentes de emergencias deben usarse para indicar:", ru: "Аварийные световые сигналы следует использовать для обозначения:" },
        options: [
            { es: "Detención temporaria en “doble fila”. ", ru: "Временное заключение в «двойном ряду»." },
            { es: "Detención en peajes, zonas peligrosas o maniobras riesgosas. ", ru: "Задержание на платных дорогах, в опасных зонах или при рискованных маневрах." },
            { es: "Solamente cuando la detención sea para entrar o salir de estacionamientos. ", ru: "Только тогда, когда остановка предназначена для въезда или выезда с парковки." }
        ],
        correctIndex: 2,
        image: undefined
    },

    {
        text: { es: " Las luces de giro deben encenderse, conforme a sus fines:", ru: "Поворотники должны быть включены в соответствии с их назначением:" },
        options: [
            { es: "Aunque la luz natural sea suficiente. ", ru: "Хотя естественного света вполне достаточно." },
            { es: "Sólo en horas nocturnas. ", ru: "Только ночью." },
            { es: "Sólo en zona urbana sin importar la luz reinante. ", ru: "Только в городских условиях независимо от преобладающего освещения." }
        ],
        correctIndex:0,
        image:undefined
    },

    //Preguntas para todas las clases: Giros y rotondas:
    
    {
        text: { es: "Para realizar un giro o circular en rotondas se debe:", ru: "Чтобы совершить поворот или объехать круговое движение, необходимо:" },
        options: [
            { es: "Dar prioridad de paso al que circula desde la derecha.", ru: "Отдавайте приоритет проезду тем, кто едет справа." },
            { es: "Respetar la señalización.", ru: "Уважайте вывески." },
            { es: "Dar prioridad de paso al vehículo de mayor porte. ", ru: "Отдавайте приоритет проезду самому большому транспортному средству." }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "¿En las vías mano simple se puede girar a la izquierda?", ru: "Можно ли повернуть налево на однополосной дороге?" },
        options: [
            { es: " No, no se puede girar de ningún modo. ", ru: "Нет, его нельзя поворачивать никак." },
            { es: "No, no está permitido salvo señalización que así lo permite. ", ru: "Нет, это запрещено, за исключением знаков, которые это разрешают." },
            { es: "Si, se puede realizar ese giro. ", ru: "Да, вы можете сделать этот поворот." }
        ],
        correctIndex:2,
        image:undefined
    },
    {
        text: { es: " La maniobra de giro puede ser causante de un siniestro si no se efectúa tomando los \
        recaudos necesarios. Para realizar un giro debe respetarse la señalización, y circular: ", ru: "Маневр поворота может привести к несчастному случаю, если он не будет выполнен с соблюдением необходимых мер предосторожности. Чтобы повернуть, вы должны соблюдать знаки и двигаться:" },
        options: [
            { es: " Lo más próximo posible al vehículo que está por delante disminuyendo la velocidad.", ru: "Как можно ближе к идущему впереди автомобилю, снижая скорость." },
            { es: "Desde 30 metros antes por el costado más próximo al giro a efectuar.", ru: "За 30 метров до ближайшей к повороту стороны." },
            { es: "Desde 50 metros antes por el costado más próximo al giro a efectuar.", ru: "За 50 метров до ближайшей к повороту стороны." }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "¿Cómo debe advertir la maniobra de giro?:", ru: "Как следует заметить поворотный маневр?:" },
        options: [
            { es: "Mediante la señal luminosa correspondiente y con debida anticipación. ", ru: "С помощью соответствующего светового сигнала и с предварительным уведомлением." },
            { es: "Sacando el brazo por la ventanilla, con la señal luminosa correspondiente y con la debida anticipación", ru: "Вытягивание руки из окна при соответствующем световом сигнале и с должным предвкушением." },
            { es: "No es necesario advertir la maniobra", ru: "Предупреждать маневр не обязательно" }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "¿Puede detenerse durante la circulación en rotonda?:", ru: "Можно ли останавливаться во время движения на круговом перекрестке?:" },
        options: [
            { es: "Únicamente sobre la derecha con la debida señalización. ", ru: "Только справа с соответствующей вывеской." },
            { es: "Únicamente sobre la izquierda con la debida señalización. ", ru: "Только слева с соответствующей вывеской." },
            { es: "No está permitido detenerse. ", ru: "Остановка не допускается." }
        ],
        correctIndex:2,
        image:undefined
    },
    {
        text: { es: "Si desea girar a la derecha desde una calle de sentido único, ¿qué maniobra se debe realizar? ", ru: "Какой маневр вам следует выполнить, если вы хотите повернуть направо с улицы с односторонним движением?" },
        options: [
            { es: "Debo acercar el automóvil al centro de la calle y luego girar. ", ru: "Мне нужно переместить машину ближе к центру улицы, а затем повернуть." },
            { es: " Debo acercar el automóvil a la derecha y luego girar. ", ru: "Мне нужно повернуть машину вправо, а затем повернуть." },
            { es: " Debo acercar el automóvil a la izquierda y luego girar", ru: "Мне нужно переместить машину влево, а затем повернуть" }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "En rotonda, ¿tiene prioridad de paso el que circula por ella o el que intenta ingresar?:", ru: "На перекрестке с круговым движением имеет ли приоритет проезда лицо, проезжающее через него, или лицо, пытающееся въехать?:" },
        options: [
            { es: "El que circula por ella. ", ru: "Тот, который циркулирует через него." },
            { es: "El que circula desde la derecha. ", ru: "Тот, который циркулирует справа." },
            { es: "El que intenta ingresar. ", ru: "Тот, кто пытается войти." }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "Vías multicarriles:", ru: "Многополосные дороги:" },
        options: [
            { es: "La advertencia sobre cambio de carril, mediante la luz de giro, se realizará con una \
            antelación mínima de DIEZ SEGUNDOS (10”).", ru: "Предупреждение о смене полосы движения с помощью указателя поворота будет подано как минимум за ДЕСЯТЬ СЕКУНД (10 дюймов) заранее." },
            { es: "La advertencia sobre cambio de carril, mediante la luz de giro, se realizará con una \
            antelación mínima de CINCO SEGUNDOS (5”).", ru: "Предупреждение о смене полосы движения с помощью указателя поворота будет подано минимум за ПЯТЬ СЕКУНД (5 дюймов) заранее." },
            { es: "La advertencia sobre cambio de carril, mediante la luz de giro, se realizará con una \
            antelación mínima de QUINCE SGUNDOS (15”).", ru: "Предупреждение о смене полосы движения с помощью указателя поворота будет подано минимум за ПЯТНАДЦАТЬ СЕКУНД (15 дюймов) заранее." }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: " En el ingreso a una autopista ¿ a quien se debe ceder el paso?", ru: "Кому следует уступить право проезда при выезде на дорогу?" },
        options: [
            { es: "En el ingreso a una autopista debe cederse el paso a quienes circulan por ella.", ru: "При выезде на автомагистраль необходимо уступать дорогу едущим по ней." },
            { es: " En el ingreso a una autopista debe cederse el paso a quienes circulan por la derecha", ru: "При выезде на автомагистраль необходимо уступить дорогу тем, кто едет справа." },
            { es: "En el ingreso a una autopista debe cederse el paso a quienes circulan con mayor velocidad.", ru: "При выезде на автомагистраль необходимо уступить дорогу тем, кто едет на более высокой скорости." }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: " En una autopista ¿para que debe ser utilizado el carril extremo izquierdo?", ru: "Для чего следует использовать крайнюю левую полосу на шоссе на шоссе?" },
        options: [
            { es: " Para realizar la maniobra de adelantamiento y que circulen los vehiculos de carril.", ru: "Для выполнения маневра обгона и обеспечения движения транспортных средств, находящихся на полосе движения." },
            { es: " Para circular a la maxima velocidad permitida y realizar la maniobra de adelantamiento. ", ru: "Развернуться на максимально разрешенной скорости и выполнить маневр обгона." },
            { es: "No debe utilizarse debe estar libre para que circulen los vehiculos de emergencia. ", ru: "Его нельзя использовать, он должен быть свободен для движения машин скорой помощи." }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "Los menores de edad ¿pueden obtener licencia de conducir?", ru: "Могут ли несовершеннолетние получить водительские права?" },
        options: [
            { es: " Los menores de edad no pueden obtener licencias de conducir", ru: "Несовершеннолетние не могут получить водительские права" },
            { es: " Los menores de edad deberán contar para la obtención de la licencia con una autorización \
            expresa de padre y madre y/o tutor. ", ru: "Несовершеннолетние должны иметь явное разрешение от отца и матери и/или опекуна на получение лицензии." },
            { es: " Los menores de edad pueden conducir con autorización expresa de padre o madre. ", ru: "Несовершеннолетние могут водить машину с разрешения отца или матери." }
        ],
        correctIndex:1,
        image:undefined
    },

    // Preguntas para todas las clases: Señales de Tránsito e indicaciones
    // PAG 71
    {
        text: { es: "Ante una señal de \"pare\" Ud debe:", ru: "На знаке «стоп» необходимо:" },
        options: [
            { es: "Disminuir la velocidad", ru: "Замедлять" },
            { es: "Detener por completo el vehículo", ru: "Полностью остановить автомобиль" },
            { es: "Avanzar", ru: "Продвигать" }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "Que indica un semáforo con luz intermitente roja?", ru: "Что обозначает светофор с красным мигающим светом?" },
        options: [
            { es: "Que es un cruce riesgoso y efectuar el mismo con precaución.", ru: "Это рискованный переход, поэтому делайте это осторожно." },
            { es: "Que es un cruce riesgoso y detener la marcha", ru: "Что такое рискованный переход и остановка шествия?" },
            { es: "Que se debe girar a la izquierda", ru: "Что вам следует повернуть налево" }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "Indique el orden correcto de prioridad normativa", ru: "Укажите правильный порядок приоритетов регулирования." },
        options: [
            { es: "Ley vigente, Señales de tránsito, ordenanza", ru: "Действующее законодательство, дорожные знаки, постановления" },
            { es: "Agente de tránsito, señales de tránsito, ley vigente.", ru: "Сотрудник дорожного движения, дорожные знаки, действующее право." },
            { es: "Conductor, Señales de tránsito, Ordenanza", ru: "Водитель, Дорожные знаки, Постановления" }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "La demarcación horizontal, tiene alcance reglamentario?", ru: "Имеет ли горизонтальная демаркация нормативную базу?" },
        options: [
            { es: " Solo si va acompañada a la señalización vertical.", ru: "Только если сопровождается вертикальными вывесками." },
            { es: " Si, aunque no exista señal vertical", ru: "Да, даже если нет вертикального знака" }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "Que indica el señalamiento vertical de color azul", ru: "Что обозначает вертикальный синий знак?" },
        options: [
            { es: "Restricción", ru: "Ограничение" },
            { es: "Información ", ru: "Информация" },
            { es: " Prevención", ru: "Профилактика" }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "Que indica el señalamiento vertical con una orla roja", ru: "Что обозначает вертикальный знак с красной рамкой?" },
        options: [
            { es: "Restricción", ru: "Ограничение" },
            { es: "Información ", ru: "Информация" },
            { es: "Prevención", ru: "Профилактика" }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "Que indica el señalamiento vertical de color amarillo", ru: "Что обозначает вертикальный желтый знак?" },
        options: [
            { es: "Restricción", ru: "Ограничение" },
            { es: "Información ", ru: "Информация" },
            { es: "Prevención", ru: "Профилактика" }
        ],
        correctIndex:2,
        image:undefined
    },
    {
        text: { es: "¿Qué está indicando el agente de tránsito al realizar esta señal a un conductor?", ru: "Что указывает сотрудник ГИБДД, подавая водителю этот сигнал?" },
        options: [
            { es: " Que circule con precaución.", ru: "Двигайтесь с осторожностью." },
            { es: "Que detenga el vehículo.", ru: "Пусть он остановит машину." },
            { es: "Que continúe avanzando.", ru: "Пусть оно и дальше движется вперед." }
        ],
        correctIndex:1,
        image:"agente.jpg"
    },
    {
        text: { es: "Los Agentes de Tránsito pueden proceder a la detención de un vehículo únicamente con la \
        presencia de personal policial.", ru: "Сотрудники ГИБДД могут приступить к остановке транспортного средства только в присутствии сотрудников полиции." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex:1,
        image:undefined
    },
    {
        text: { es: "Si al circular por una vía y la persona señalada le indica detenerse, ¿está obligado usted a obedecer?", ru: "Если при движении по дороге поданный сигнал человек говорит вам остановиться, обязаны ли вы подчиниться?" },
        options: [
            { es: "Sí, porque al ser personal de obra está autorizado a regular el paso de vehículos en el tramo donde están trabajando", ru: "Да, потому что как строители они уполномочены регулировать проезд транспорта на участке, где они работают." },
            { es: "Sólo si se percibe una situación riesgosa ya que el personal de obra no tiene la autoridad \
            legal para realizar dicha indicación.", ru: "Только в том случае, если осознается рискованная ситуация, поскольку строительный персонал не имеет юридических полномочий делать такие указания." },
            { es: " No, porque no tiene autoridad ya que la Ley sólo delega dicha función a los agentes de tránsito.", ru: "Нет, потому что у него нет полномочий, поскольку Закон делегирует эту функцию только сотрудникам ГИБДД." }
        ],
        correctIndex:0,
        image:"obrero.jpg"
    },

    {
        text: { es: "Si se encuentra en esta situación y el personal ferroviario le indica que avance, ¿qué debe hacer?", ru: "Если вы оказались в такой ситуации и сотрудники железной дороги велят вам двигаться вперед, что вам следует делать?" },
        options: [
            { es: "Avanzar porque el personal ferroviario está autorizado a regular el paso de vehículos.", ru: "Двигайтесь вперед, потому что железнодорожный персонал имеет право регулировать проезд транспортных средств." },
            { es: "Detenerme y esperar hasta que la barrera se levante porque el personal ferroviario no \
            tiene la autoridad legal para realizar dicha indicación.", ru: "Остановитесь и подождите, пока шлагбаум поднимется, поскольку железнодорожный персонал не имеет законных полномочий делать такое указание." },
            { es: "Detenerme y esperar hasta que la barrera se levante, salvo que la indicación sea \
            realizada por un agente de tránsito ya que es la única autoridad competente. ", ru: "Остановитесь и подождите, пока шлагбаум не поднимется, за исключением случаев, когда указание дает сотрудник дорожного движения, поскольку он является единственным компетентным органом." }
        ],
        correctIndex:0,
        image:"vias2.jpg"
    },
    {
        text: { es: "¿Qué indican las señales transitorias naranjas ubicadas en la calzada de la presente imagen?", ru: "Что обозначают оранжевые переходные знаки, расположенные на дороге на этом изображении?" },
        options: [
            { es: "Refuerzan el significado de las líneas discontinuas del carril porque es una zona peligrosa.", ru: "Они усиливают значение прерывистых полос движения, поскольку это опасная зона." },
            { es: "Nada, no son señales de circulación y es ilegal su colocación", ru: "Ничего, это не дорожные знаки и их размещение незаконно." },
            { es: " La prohibición de sobrepasar la línea imaginaria que las une.", ru: "Запрет пересечь воображаемую линию, которая их объединяет." }
        ],
        correctIndex:2,
        image:"conos.jpg"
    },
    {
        text: { es: "Las señales transitorias señalizan la ejecución de trabajos de construcción y mantenimiento \
        en la vía, o en zonas próximas a las mismas:", ru: "Временные знаки сигнализируют о выполнении строительных и ремонтных работ на дороге или на прилегающих к ней территориях:" },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "La señalización transitoria se encuentra como prioridad normativa sobre los semáforos, si \
        es que modifica el régimen normal de uso de la vía. ", ru: "Временная сигнализация имеет нормативный приоритет перед светофорами, если она изменяет обычный режим использования дорог." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "¿Qué tipo de señal es la siguiente imagen?", ru: "Какой тип сигнала изображен на следующем изображении?" },
        options: [
            { es: "Reglamentaria.", ru: "Нормативное регулирование." },
            { es: "Transitoria.", ru: "Преходящее." },
            { es: "Informativa.", ru: "Информативный." }
        ],
        correctIndex:1,
        image:"sign2.jpg"
    },
    {
        text: { es: "Si al conducir un vehículo se encuentra en una intersección con esta señalización \
        intermitente, ¿qué actitud debe tomar?", ru: "Если, управляя транспортным средством, вы оказались на перекрестке с этим мигающим сигналом, какую позицию вам следует занять?" },
        options: [
            { es: "Tengo la obligación de detener la marcha y cuando no haya más vehículos circulando por \
            la arteria que cruza, puedo reiniciarla", ru: "Я обязан остановить марш, и когда на пересекаемой артерии больше не будет транспортных средств, я могу возобновить его." },
            { es: " Al tener prioridad, debo atravesarla rápidamente para no obstaculizar la vía.", ru: "Поскольку у меня приоритет, я должен пересечь ее быстро, чтобы не загораживать дорогу." },
            { es: " Efectuar el cruce con máxima precaución.", ru: "Переправу осуществляйте с максимальной осторожностью." }
        ],
        correctIndex:2,
        image:"yellow.jpg"
    },
    {
        text: { es: "Si al conducir un vehículo se encuentra en una intersección con esta señalización \
        intermitente, ¿qué actitud debe tomar?", ru: "Если, управляя транспортным средством, вы оказались на перекрестке с этим мигающим сигналом, какую позицию вам следует занять?" },
        options: [
            { es: "Detener la marcha y realizar el cruce cuando se tenga la certeza de que no existe riesgo alguno.", ru: "Прекратите движение и перейдите дорогу, когда будете уверены, что риска нет." },
            { es: "Al tener prioridad, debo atravesarla rápidamente para no obstaculizar la vía.", ru: "Поскольку у меня приоритет, я должен пересечь ее быстро, чтобы не загораживать дорогу." },
            { es: "Extremar precauciones al cruzar sin la necesidad de detenerme.", ru: "Будьте предельно осторожны, переходя дорогу без остановки." }
        ],
        correctIndex:0,
        image:"red.jpg"
    },
    {
        text: { es: "Frente a esta situación, ¿qué debe hacer el conductor del vehículo señalado con el círculo rojo?", ru: "Что делать в такой ситуации водителю транспортного средства, отмеченного красным кружком?" },
        options: [
            { es: "Avanzar si es que el vehículo que cruza lo hace lentamente porque la prioridad de paso \
            está dada por la luz verde.", ru: "Двигайтесь вперед, если транспортное средство переезжает дорогу медленно, поскольку приоритет проезда определяется зеленым светом." },
            { es: "No iniciar el cruce, hasta que el otro vehículo haya completado el suyo.", ru: "Не начинайте переезд, пока другое транспортное средство не завершит переезд." },
            { es: "Avanzar rápidamente si el vehículo que cruza todavía no llegó a mitad del cruce, de esa \
            manera se deja libre la intersección.", ru: "Двигайтесь быстро, если пересекающее транспортное средство еще не дошло до середины перекрестка, оставляя перекресток свободным." }
        ],
        correctIndex:1,
        image:"ojo.jpg"
    },
    {
        text: { es: "Cuando un semáforo cambia de luz roja a verde, está habilitando a reiniciar la marcha; no \
        obstante ello, ¿qué precauciones se deben adoptar?", ru: "Когда цвет светофора меняется с красного на зеленый, вы можете возобновить движение; Однако какие меры предосторожности следует предпринять?" },
        options: [
            { es: " No iniciar el cruce si no hay espacio para ubicar el vehículo del otro lado sin obstruir la \
            circulación transversal.", ru: "Не начинайте переезд, если нет места для размещения транспортного средства на другой стороне, не создавая препятствий для перекрестного движения." },
            { es: "Permitir, antes de avanzar, que complete el cruce otro vehículo o peatón que ya lo haya \
            iniciado.", ru: "Прежде чем двигаться дальше, позвольте другому транспортному средству или пешеходу, который уже начал переход, завершить переход." },
            { es: "Ambas respuestas, la A y la B, son correctas.", ru: "Оба ответа А и Б верны." }
        ],
        correctIndex:2,
        image:undefined
    },
    {
        text: { es: "Una indicación puede estar expresada con una señal vertical o con una demarcación \
        horizontal, ya que ambas tienen el mismo significado y orden jerárquico.", ru: "Указание может быть выражено вертикальным знаком или горизонтальным разграничением, поскольку оба имеют одно и то же значение и иерархический порядок." },
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso", ru: "Фальшивый" }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "¿Qué indica esta demarcación amarilla en la calzada?", ru: "Что означает эта желтая разметка на дороге?" },
        options: [
            { es: "Que es un sector destinado a la detención y al estacionamiento de vehículos.", ru: "Это сектор, предназначенный для задержания и стоянки транспортных средств." },
            { es: "Que se debe circular lentamente por su sector central.", ru: "Вам следует медленно перемещаться по его центральному сектору." },
            { es: "Que no se debe circular sobre ella.", ru: "Что не стоит на этом циркулировать." }
        ],
        correctIndex:2,
        image:"isleta.jpg"
    },
    {
        text: { es: "En materia de señalamiento horizontal, ¿qué se entiende por “isleta”?", ru: "С точки зрения горизонтальных вывесок, что подразумевается под «островком»?" },
        options: [
            { es: "Son las rotondas", ru: "Это круговые развязки" },
            { es: "Son los espacios reservados para estacionamiento exclusivo de motovehículos", ru: "Это места, отведенные для эксклюзивной парковки мотоциклов." },
            { es: "Son las marcas canalizadoras de tránsito. No se puede traspasar o circular sobre ellas", ru: "Это бренды, направляющие трафик. Вы не можете пройти или передвигаться по ним." }
        ],
        correctIndex:2,
        image:undefined
    },
    {
        text: { es: "¿Qué significa esta demarcación amarilla en la calzada?", ru: "Что означает эта желтая разметка на дороге?" },
        options: [
            { es: "Es una señalización que se utiliza únicamente para dividir los carriles de la vía.", ru: "Это знак, который используется только для разделения полос дороги." },
            { es: "Indica, para ambos sentidos de circulación, que no debe ser traspasada ni se puede \
            circular sobre ella.", ru: "Для обоих направлений движения он указывает, что его нельзя пересекать и по нему нельзя передвигаться." },
            { es: "Significa que sólo pueden circular vehículos particulares.", ru: "Это означает, что передвигаться могут только частные автомобили." }
        ],
        correctIndex:1,
        image:"doubleline.jpg"
    },
    {
        text: { es: "En la siguiente imagen, ¿qué indican las líneas centrales de la calzada señaladas?", ru: "Что обозначают на следующем изображении обозначенные центральные линии дороги?" },
        options: [
            { es: "Que se pueden traspasar.", ru: "Это можно передать." },
            { es: "Que está prohibido traspasarlas", ru: "Их запрещено передавать" },
            { es: "Que es una zona de máximo peligro", ru: "Что такое зона максимальной опасности?" }
        ],
        correctIndex:0,
        image:"dotted.jpg"
    },
    {
        text: { es: "¿Cuál es la importancia del color de las señales viales?", ru: "Какое значение имеет цвет дорожных знаков?" },
        options: [
            { es: "El color es para llamar la atención al conductor de categoría particular. ", ru: "Цвет призван привлечь внимание к водителю определенной категории." },
            { es: "El color es irrelevante para el conductor particular pero sí para el conductor profesional.", ru: "Цвет не имеет значения для частного водителя, но не имеет значения для профессионального водителя." },
            { es: "El color, además de su forma, brinda información al conductor sobre el trayecto de la vía \
            por la cual circula.", ru: "Цвет, помимо своей формы, дает водителю информацию о маршруте дороги, по которой он едет." }
        ],
        correctIndex:2,
        image:undefined
    },
    {
        text: { es: "¿Cuáles son las señales preventivas?", ru: "Каковы профилактические признаки?" },
        options: [
            { es: "Aquellas que advierten la proximidad de una circunstancia o variación de la normalidad \
            de la vía que puede resultar sorpresiva o peligrosa a la circulación", ru: "Те, которые предупреждают о близости обстоятельств или отклонений в нормальном состоянии дороги, которые могут быть неожиданными или опасными для движения." },
            { es: "Aquellas que no transmiten órdenes ni previenen sobre irregularidades o riesgos en la \
            vía. Identifican, orientan y hacen referencia a servicios, lugares, etc.", ru: "Те, которые не передают распоряжения и не предотвращают нарушения или риски на дороге. Они идентифицируют, направляют и ссылаются на услуги, места и т. д." },
            { es: "Aquellas que transmiten órdenes específicas, de cumplimiento obligatorio en el lugar \
            para el cual están destinadas.", ru: "Те, которые передают конкретные приказы, обязательные в том месте, для которого они предназначены." }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "¿Cuál de estas señales comunica “Prevención”?", ru: "Какой из этих сигналов означает «Профилактика»?" },
        options: [
            { es: "A", ru: "К" },{ es: "B", ru: "б" },{ es: "C", ru: "с" }
        ],
        correctIndex:1,
        image:"signs.jpg"
    },
    {
        text: { es: "¿De qué color es la cartelería de Permitido Estacionar?", ru: "Какого цвета знак «Разрешена парковка»?" },
        options: [
            { es: "Azul", ru: "Синий" },{ es: "Blanco", ru: "Белый" },{ es: "Rojo", ru: "Красный" }
        ],
        correctIndex:0,
        image:undefined
    },
    {
        text: { es: "¿Cuál de estas señales es “Reglamentaria“?", ru: "Какой из этих знаков является «Правилам»?" },
        options: [
            { es: "A", ru: "К" },{ es: "B", ru: "б" },{ es: "C", ru: "с" }
        ],
        correctIndex:2,
        image:"signs.jpg"
    },
    {
        text: { es: "¿Cuál de estas señales es una señal reglamentaria?", ru: "Какой из этих знаков является нормативным знаком?" },
        options: [
            { es: "A", ru: "К" },{ es: "B", ru: "б" },{ es: "C", ru: "с" }
        ],
        correctIndex:2,
        image:"signs2.jpg"
    },
    {
        text: { es: "¿Cuál de estas señales es Informativa?", ru: "Какой из этих признаков является информативным?" },
        options: [
            { es: "A", ru: "К" },{ es: "B", ru: "б" },{ es: "C", ru: "с" }
        ],
        correctIndex:0,
        image:"signs3.jpg"
    },
    {
        text: { es: "Indique qué tipo de señal es la que a continuación se muestra:", ru: "Укажите, какой тип сигнала показан ниже:" },
        options: [
            { es: "Preventiva.", ru: "Профилактический." },{ es: "Reglamentaria.", ru: "Нормативное регулирование." },{ es: "Informativa.", ru: "Информативный." }
        ],
        correctIndex:2,
        image:"sign3.jpg"
    },
    {
        text: { es: "¿Cuál de las siguientes imágenes, por forma y color, corresponde a la señal indicativa de \
        una rotonda o pendiente pronunciada?", ru: "Какое из следующих изображений по форме и цвету соответствует знаку, обозначающему кольцевую развязку или крутой склон?" },
        options: [
            { es: "A", ru: "К" },{ es: "B", ru: "б" },{ es: "C", ru: "с" }
        ],
        correctIndex:2,
        image:"shapes.jpg"
    },
    {
        text: { es: "¿Cuál de las siguientes imágenes, por forma y color, corresponde a la señal indicativa de \
        estar próximo a una zona afectada por obras?", ru: "Какое из следующих изображений по форме и цвету соответствует ориентировочному признаку близости к территории, охваченной строительством?" },
        options: [
            { es: "A", ru: "К" },{ es: "B", ru: "б" },{ es: "C", ru: "с" }
        ],
        correctIndex:1,
        image:"shapes2.jpg"
    },
    {
        text: { es: "Frente a la siguiente situación de emergencia, ¿qué deben hacer los conductores que \
        circulen en su proximidad?", ru: "Что следует делать водителям, едущим поблизости, в следующей чрезвычайной ситуации?" },
        options: [
            { es: "Aumentar la velocidad para no ser un obstáculo a este vehículo.", ru: "Увеличьте скорость, чтобы не стать препятствием для этого транспортного средства." },
            { es: "Avisar a otros conductores de la presencia de este vehículo, usando repetidamente la bocina.", ru: "Предупредите других водителей о присутствии этого автомобиля, неоднократно включив звуковой сигнал." },
            { es: "Dar lugar a este vehículo, despejar el carril de emergencias y si fuera necesario detenerse.", ru: "Уступите дорогу данному транспортному средству, освободите запасную полосу и при необходимости остановитесь." }
        ],
        correctIndex:2,
        image:"ambu.jpg"
    },
    {
        text: { es: "El siguiente símbolo indica que se trata de un carril que debe ser liberado cuando se \
        aproxima un vehículo en emergencia.", ru: "Следующий символ указывает, что эту полосу необходимо освободить при приближении машины скорой помощи." },
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },{ es: "Falso.", ru: "Фальшивый." }
        ],
        correctIndex:0,
        image:"e2.jpg"
    },
    {
        text: { es: "Frente a la siguiente situación de emergencia, ¿hacia qué sector es recomendable que se \
        aparten los vehículos de la imagen para facilitar el paso a la ambulancia?", ru: "В связи со следующей чрезвычайной ситуацией, в сторону какого сектора рекомендуется отойти транспортным средствам на изображении, чтобы облегчить проезд машине скорой помощи?" },
        options: [
            { es: "Ambos hacia su derecha", ru: "Оба справа от вас" },
            { es: "El único que debería apartarse es el auto 2 hacia su derecha.", ru: "Единственная машина, которая должна отъехать, — это машина 2 справа от вас." },
            { es: "El auto 1 hacia su izquierda y el 2 hacia su derecha.", ru: "Автомобиль 1 слева от вас, автомобиль 2 справа." }
        ],
        correctIndex:2,
        image:"emergencia.jpg"
    },
    {
        text: { es: "Frente a la siguiente situación de emergencia, ¿hacia qué sector es recomendable que se \
        aparten los vehículos de la imagen para facilitar el paso a la ambulancia?", ru: "В связи со следующей чрезвычайной ситуацией, в сторону какого сектора рекомендуется отойти транспортным средствам на изображении, чтобы облегчить проезд машине скорой помощи?" },
        options: [
            { es: "El único que debería apartarse es el auto 2 hacia su derecha.", ru: "Единственная машина, которая должна отъехать, — это машина 2 справа от вас." },
            { es: "Todos hacia su derecha.", ru: "Каждый справа от себя." },
            { es: " El auto 1 hacia su izquierda, mientras que el 2 y 3 hacia su derecha.", ru: "Автомобиль 1 слева от вас, а автомобили 2 и 3 справа." }
        ],
        correctIndex:2,
        image:"emergencia2.jpg"
    },
    {
        text: { es: "Frente a la siguiente situación de emergencia, ¿qué deben hacer los conductores que \
        circulen en su proximidad? ", ru: "Что следует делать водителям, едущим поблизости, в следующей чрезвычайной ситуации?" },
        options: [
            { es: "Aumentar la velocidad para no ser un obstáculo a este vehículo.", ru: "Увеличьте скорость, чтобы не стать препятствием для этого транспортного средства." },
            { es: "Avisar a otros conductores de la presencia de este vehículo, usando repetidamente la bocina.", ru: "Предупредите других водителей о присутствии этого автомобиля, неоднократно включив звуковой сигнал." },
            { es: "Dar lugar a este vehículo, despejar el carril de emergencias y si fuera necesario detenerse.", ru: "Уступите дорогу данному транспортному средству, освободите запасную полосу и при необходимости остановитесь." }
        ],
        correctIndex:2,
        image:"emergencia3.jpg"
    },
    {
        text: { es: "Indique cual es la correcta:", ru: "Укажите, какое из них верно:" },
        options: [
            { es: "Puesto sanitario", ru: "медицинский пост" },
            { es: "Emergencias", ru: "Чрезвычайные ситуации" },
            { es: "Policía", ru: "Полиция" }
        ],
        correctIndex:0,
        image:"sign4.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Detención transporte público.", ru: "Задержание общественного транспорта." },
            { es: "Terminal ómnibus", ru: "Автовокзал" },
            { es: "Punto panorámico", ru: "панорамная точка" }
        ],
        correctIndex:1,
        image:"sign5.jpg"
    },
    {
        text: { es: " La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Hotel ", ru: "Отель" },
            { es: "Hospital", ru: "Больница" },
            { es: "Zona de descanso", ru: "Зона отдыха" }
        ],
        correctIndex:0,
        image:"sign6.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Maquinaria especial", ru: "Специальная техника" },
            { es: "Hombres trabajando", ru: "Дорожные работы" },
            { es: "Equipo pesado en la vía ", ru: "Тяжелая техника на дороге" }
        ],
        correctIndex:2,
        image:"sign7.jpg"
    },
    {
        text: { es: " La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Permitido girar derecha", ru: "Разрешен поворот направо" },
            { es: "Dirección permitida derecha", ru: "Правое разрешенное направление" },
            { es: "Circulación obligatoria", ru: "Обязательный тираж" }
        ],
        correctIndex:0,
        image:"sign8.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "No avanzar", ru: "Не продвигайтесь вперед" },
            { es: "Contramano", ru: "Контрамано" },
            { es: "Prohibido adelantar", ru: "Обгон запрещен." }
        ],
        correctIndex:0,
        image:"sign9.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Incorporación de tránsito lateral", ru: "Включение бокового движения" },
            { es: "Inicio doble mano", ru: "Двойной ручной старт" },
            { es: "Ascenso y descenso.", ru: "Подъем и спуск." }
        ],
        correctIndex:1,
        image:"sign10.jpg"
    },
    {
        text: { es: "La siguiente señal indica", ru: "Следующий знак указывает" },
        options: [
            { es: "No estacionar", ru: "Парковка запрещена" },
            { es: "No estacionar ni detenerse ", ru: "Не паркуйтесь и не останавливайтесь" },
            { es: "Prohibición de circular autos.", ru: "Запрет на вождение автомобилей." }
        ],
        correctIndex:1,
        image:"sign11.jpg"
    },

    //pag 90

    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Puente angosto", ru: "узкий мост" },
            { es: "Estrechamiento (en sus dos manos)", ru: "Встряхивание (в обеих руках)" },
            { es: "Estrechamiento (en una sola mano)", ru: "Сужение (в одной руке)" }
        ],
        correctIndex:0,
        image:"sign12.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Incorporación de tránsito lateral", ru: "Включение бокового движения" },
            { es: "Inicio doble mano", ru: "Двойной ручной старт" },
            { es: "Ascenso y descenso.", ru: "Подъем и спуск." }
        ],
        correctIndex:1,
        image:"sign10.jpg"
    },
    {
        text: { es: "La siguiente señal indica: ", ru: "Следующий знак указывает:" },
        options: [
            { es: "Paneles de prevención", ru: "Панели профилактики" },
            { es: "Cruce ferroviario", ru: "железнодорожный переезд" },
            { es: "Curva cerrada", ru: "замкнутая кривая" }
        ],
        correctIndex:0,
        image:"sign13.jpg"
    },
    {
        text: { es: " La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "camino sinuoso  ", ru: "извилистая дорога" },
            { es: "Camino en ascenso", ru: "Восходящий путь" },
            { es: "Curva en “S”", ru: "S-образная кривая" }
        ],
        correctIndex:0,
        image:"sign14.jpg"
    },
    {
        text: { es: " La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Paso obligatorio", ru: "Обязательный шаг" },
            { es: "Giro obligatorio derecha", ru: "Обязательный поворот направо" },
            { es: "Sentido circulación (derecha) ", ru: "Направление обращения (справа)" }
        ],
        correctIndex:2,
        image:"sign15.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Vientos fuertes laterales", ru: "Сильный боковой ветер" },
            { es: "Derrumbes", ru: "Оползни" },
            { es: "Proyección de piedras", ru: "каменный выступ" }
        ],
        correctIndex:2,
        image:"sign16.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Puente móvil", ru: "мобильный мост" },
            { es: "Inicio de calzada dividida", ru: "Начало разделенной дороги" },
            { es: "Túnel", ru: "Туннель" }
        ],
        correctIndex:1,
        image:"sign17.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "incorporación de tránsito lateral", ru: "включение бокового движения" },
            { es: "encrucijada ", ru: "перекресток" },
            { es: "Doble camino ", ru: "двойной путь" }
        ],
        correctIndex:1,
        image:"sign18.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "Puesto sanitario", ru: "медицинский пост" },
            { es: "Bomberos", ru: "Пожарные" },
            { es: "Policia ", ru: "Полиция" }
        ],
        correctIndex:2,
        image:"sign19.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        options: [
            { es: "curva cerrada", ru: "замкнутая кривая" },
            { es: "camino sinuoso", ru: "извилистая дорога" },
            { es: " permitido girar a la izquierda", ru: "разрешено повернуть налево" }
        ],
        correctIndex:2,
        image:"sign20.jpg"
    }, 

    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 2,
        options: [
            { es: "camino sinuoso ", ru: "извилистая дорога" },
            { es: "curva común", ru: "общая кривая" },
            { es: "Curva en “S” \n", ru: "S-образная кривая" }
        ],
        image: "sign21.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 2,
        options: [
            { es: "No estacionar.", ru: "Парковка запрещена." },
            { es: "No estacionar ni detenerse.", ru: "Не паркуйтесь и не останавливайтесь." },
            { es: "Prohibición de circular autos. \n", ru: "Запрет на вождение автомобилей." }
        ],
        image: "sign22.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 0,
        options: [
            { es: "Incorporación de tránsito lateral.", ru: "Включение бокового движения." },
            { es: "Inicio doble mano", ru: "Двойной ручной старт" },
            { es: "encrucijada\n", ru: "перекресток" }
        ],
        image: "sign23.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 1,
        options: [
            { es: "Hotel. ", ru: "Отель." },
            { es: "Campamento. ", ru: "Лагерь." },
            { es: "Punto panorámico.\n", ru: "Панорамная точка." }
        ],
        image: "sign24.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 2,
        options: [
            { es: "Estacionamiento de casas rodantes", ru: "Парковка для автофургонов" },
            { es: "Campamento", ru: "Лагерь" },
            { es: "Punto panorámico. \n", ru: "Панорамная точка." }
        ],
        image: "sign25.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 0,
        options: [
            { es: "Límite de velocidad mínima", ru: "Минимальный предел скорости" },
            { es: "Límite de velocidad máxima", ru: "Ограничение максимальной скорости" },
            { es: "Limitación largo vehículo\n", ru: "Ограничение длины автомобиля" }
        ],
        image: "sign26.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 1,
        options: [
            { es: "Límite de velocidad mínima", ru: "Минимальный предел скорости" },
            { es: "Límite de velocidad máxima", ru: "Ограничение максимальной скорости" },
            { es: "Limitación largo vehículo\n", ru: "Ограничение длины автомобиля" }
        ],
        image: "sign27.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 2,
        options: [
            { es: "Límite de velocidad mínima", ru: "Минимальный предел скорости" },
            { es: "Límite de velocidad máxima", ru: "Ограничение максимальной скорости" },
            { es: "Limitación largo vehículo \n", ru: "Ограничение длины автомобиля" }
        ],
        image: "sign28.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 1,
        options: [
            { es: "Escolares", ru: "Школьники" },
            { es: "Niños", ru: "Дети" },
            { es: "Zona de deportes\n", ru: "спортивная площадка" }
        ],
        image: "sign29.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 2,
        options: [
            { es: "Prohibición de circular camión", ru: "Запрет на движение грузовиков" },
            { es: "Prohibición de circular carro de mano", ru: "Запрет на передвижение ручной тележки" },
            { es: "Prohibición de circular acoplado \n", ru: "Запрет на сцепленное вождение" }
        ],
        image: "sign30.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 1,
        options: [
            { es: "Prohibición de circular camión", ru: "Запрет на движение грузовиков" },
            { es: "Prohibición de circular carro de mano", ru: "Запрет на передвижение ручной тележки" },
            { es: "Prohibición de circular acoplado\n", ru: "Запрет на сцепленное вождение" }
        ],
        image: "sign31.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 0,
        options: [
            { es: "Prohibición de circular camión", ru: "Запрет на движение грузовиков" },
            { es: "Prohibición de circular carro de mano", ru: "Запрет на передвижение ручной тележки" },
            { es: "Prohibición de circular acoplado\n", ru: "Запрет на сцепленное вождение" }
        ],
        image: "sign32.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 0,
        options: [
            { es: "Escolares", ru: "Школьники" },
            { es: "Niños", ru: "Дети" },
            { es: "Hombres trabajando\n", ru: "Дорожные работы" }
        ],
        image: "sign33.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 2,
        options: [
            { es: "Zona de montaña", ru: "горная местность" },
            { es: "Niños", ru: "Дети" },
            { es: "Hombres trabajando\n", ru: "Дорожные работы" }
        ],
        image: "sign34.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 0,
        options: [
            { es: "Vallas tipo dos", ru: "Тип два забора" },
            { es: "Desvío", ru: "Объезд" },
            { es: "Delineadores\n", ru: "Подводки для глаз" }
        ],
        image: "sign35.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 1,
        options: [
            { es: "Vallas", ru: "Заборы" },
            { es: "Tambores", ru: "Барабаны" },
            { es: "Delineadores\n", ru: "Подводки для глаз" }
        ],
        image: "sign36.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 2,
        options: [
            { es: "Vallas", ru: "Заборы" },
            { es: "Tambores", ru: "Барабаны" },
            { es: "Delineadores\n", ru: "Подводки для глаз" }
        ],
        image: "sign37.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 0,
        options: [
            { es: "Ruta panamericana", ru: "Панамериканский маршрут" },
            { es: "Ruta nacional", ru: "национальный маршрут" },
            { es: "Ruta provincial\n", ru: "Провинциальный маршрут" }
        ],
        image: "sign38.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 1,
        options: [
            { es: "Ruta panamericana", ru: "Панамериканский маршрут" },
            { es: "Ruta nacional", ru: "национальный маршрут" },
            { es: "Ruta provincial\n", ru: "Провинциальный маршрут" }
        ],
        image: "sign39.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 2,
        options: [
            { es: "Ruta panamericana", ru: "Панамериканский маршрут" },
            { es: "Ruta nacional", ru: "национальный маршрут" },
            { es: "Ruta provincial\n", ru: "Провинциальный маршрут" }
        ],
        image: "sign40.jpg"
    },
    {
        text: { es: "La siguiente señal indica:", ru: "Следующий знак указывает:" },
        correctIndex: 1,
        options: [
            { es: "Estación de servicio", ru: "Станция технического обслуживания" },
            { es: "Gomería", ru: "резиновый цех" },
            { es: "Policía\n", ru: "Полиция" }
        ],
        image: "sign41.jpg"
    },
    {
        text: { es: "La siguiente señal indica", ru: "Следующий знак указывает" },
        correctIndex: 0,
        options: [
            { es: "Limitación de altura", ru: "Ограничение высоты" },
            { es: "Limitación de ancho", ru: "Ограничение ширины" },
            { es: "Limitación de largo de vehículo\n", ru: "Ограничение длины автомобиля" }
        ],
        image: "sign42.jpg"
    },
    {
        text: { es: "La siguiente señal indica", ru: "Следующий знак указывает" },
        correctIndex: 0,
        options: [
            { es: "Limitación de peso", ru: "Ограничение веса" },
            { es: "Limitación de peso por eje", ru: "Ограничение веса на ось" },
            { es: "Limitación de altura\n", ru: "Ограничение высоты" }
        ],
        image: "sign43.jpg"
    },
    {
        text: { es: "La siguiente señal indica", ru: "Следующий знак указывает" },
        correctIndex: 1,
        options: [
            { es: "Limitación de peso", ru: "Ограничение веса" },
            { es: "Limitación de peso por eje", ru: "Ограничение веса на ось" },
            { es: "Limitación de altura\n", ru: "Ограничение высоты" }
        ],
        image: "sign44.jpg"
    },
    {
        text: { es: "Las señales reglamentarias son redondas, blancas y con bordes rojos", ru: "Нормативные знаки круглые, белого цвета с красной окантовкой." },
        correctIndex: 0,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Si nos encontramos ante un cuadrado o rectángulo azul o verde se trata de:", ru: "Если перед нами синий или зеленый квадрат или прямоугольник, это:" },
        correctIndex: 2,
        options: [
            { es: "una señal reglamentaria", ru: "нормативный знак" },
            { es: "una señal preventiva", ru: "профилактический знак" },
            { es: "una señal de información y orientación\n", ru: "информационный и ориентировочный знак" }
        ]
    },
    {
        text: { es: "Las señales redondas, blancas y con bordes rojos son señales de prevención.", ru: "Круглые белые знаки с красными краями являются предупредительными знаками." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Violar o hacer caso omiso a una señal de prevención implica una sanción por parte de\nla autoridad competente.", ru: "Нарушение или игнорирование предупреждающего знака влечет за собой наказание от\nкомпетентный орган." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Violar o hacer caso omiso a una señal de información no conlleva a cometer una\ninfracción.", ru: "Нарушение или игнорирование информационного сигнала не приводит к совершению преступления.\nнарушение." },
        correctIndex: 0,
        options: [
            { es: "V", ru: "В" },
            { es: "F\n", ru: "Ф" }
        ]
    },
    {
        text: { es: "Las señales reglamentarias son normas de cumplimiento obligatorio", ru: "Нормативные знаки являются обязательными стандартами" },
        correctIndex: 0,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Las señales informativas nos alertan o advierten una cuestión determinada", ru: "Информационные сигналы предупреждают нас или предупреждают о конкретной проблеме." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Todas las señales (salvo luces) deben ser retroreflectivas", ru: "Все знаки (кроме светофоров) должны быть световозвращающими." },
        correctIndex: 0,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Las señales reglamentarias son cuadradas con diagonal vertical y amarillas", ru: "Нормативные знаки имеют квадратную форму с вертикальной диагональю и желтый цвет." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "En un cruce de dos calles sin semáforo, frente a la siguiente situación, ¿quién tiene prioridad de paso?", ru: "На перекрестке двух улиц без светофора возникла следующая ситуация, кто имеет преимущество?" },
        correctIndex: 2,
        options: [
            { es: "El vehículo A, ya que está circulando por la derecha", ru: "Транспортное средство А, поскольку оно движется справа" },
            { es: "Los vehículos B, ya que son varios los que circulan por esa calle.", ru: "Транспортные средства B, поскольку по этой улице ездят несколько машин." },
            { es: "El vehículo A, ya que está saliendo del paso a nivel ferroviario.\n", ru: "Транспортное средство А при выезде с железнодорожного переезда." }
        ],
        image: "prioridad4.jpg"
    },
    {
        text: { es: "En un cruce de dos calles sin semáforo, frente a la siguiente situación, ¿quién tiene prioridad\nde paso?", ru: "На перекрестке двух улиц без светофора столкнулся со следующей ситуацией, у кого приоритет?\nкстати?" },
        correctIndex: 1,
        options: [
            { es: "El vehículo A.", ru: "Транспортное средство А." },
            { es: "El vehículo B.\n", ru: "Транспортное средство б." }
        ],
        image: "prioridad5.jpg"
    },
    {
        text: { es: "¿Quién tiene prioridad de paso en el cruce de estas dos calles?", ru: "Кто имеет преимущество на пересечении этих двух улиц?" },
        correctIndex: 0,
        options: [
            { es: "Los vehículos que circulan por la calle A.", ru: "Транспортные средства, которые ездят по улице А." },
            { es: "Los vehículos que circulan por la calle B.\n", ru: "Транспортные средства движутся по улице Б." }
        ],
        image: "prioridad6.jpg"
    },
    {
        text: { es: "¿Qué vehículo tiene prioridad de paso en esta intersección sin semáforo?", ru: "Какое транспортное средство имеет право проезда на этом перекрестке без светофора?" },
        correctIndex: 0,
        options: [
            { es: "El vehículo A porque circula por una avenida.", ru: "Транспортное средство А, потому что оно движется по проспекту." },
            { es: "El vehículo B porque circula por la derecha.", ru: "Транспортное средство B, потому что оно движется справа." },
            { es: "Es indistinto ya que es una esquina sin semáforo.\n", ru: "Он нечеткий, так как это угол без светофора." }
        ],
        image: "prioridad7.jpg"
    },
    {
        text: { es: "Al conducir un vehículo y llegar a esta intersección, ¿cómo debe proceder frente a esta\nseñal?", ru: "Как следует действовать, если вы управляете транспортным средством и подъезжаете к данному перекрестку?\nсигнал?" },
        correctIndex: 1,
        options: [
            { es: "Disminuir un poco la velocidad y mirar que no se acerquen vehículos por la vía a la que\nse va a incorporar.", ru: "Немного сбавьте скорость и убедитесь, что к дороге, по которой вы идете, не приближаются транспортные средства.\nсобирается присоединиться." },
            { es: "Reducir la velocidad y detener el vehículo antes de la senda peatonal.", ru: "Снизьте скорость и остановите автомобиль перед пешеходной дорожкой." },
            { es: "Avanzar\n", ru: "Продвигать" }
        ],
        image: "pare2.jpg"
    },
    {
        text: { es: "Como conductor de un vehículo, ¿cómo debe proceder frente a esta señal horizontal?", ru: "Как водителю транспортного средства следует действовать, столкнувшись с этим горизонтальным знаком?" },
        correctIndex: 1,
        options: [
            { es: "Disminuir un poco la velocidad y mirar que no se acerquen vehículos por la vía a la que\nse va a incorporar.", ru: "Немного сбавьте скорость и убедитесь, что к дороге, по которой вы идете, не приближаются транспортные средства.\nсобирается присоединиться." },
            { es: "Reducir la velocidad y detener el vehículo antes de la senda peatonal.", ru: "Снизьте скорость и остановите автомобиль перед пешеходной дорожкой." },
            { es: "Avanzar.\n", ru: "Продвигать." }
        ],
        image: "pare3.jpg"
    },
    {
        text: { es: "Estas señales son las únicas que indican que se pierde la prioridad de paso en una\nbocacalle sin semáforo.", ru: "Эти знаки являются единственными, которые указывают на потерю права проезда на\nпереулок без светофора." },
        correctIndex: 0,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "False\n", ru: "ЛОЖЬ" }
        ],
        image: "paso.jpg"
    },
    {
        text: { es: "Como norma de carácter general, ¿quién tiene prioridad de paso en una encrucijada sin\nsemáforos?", ru: "По общему правилу, кто имеет право проезда на перекрестке без\nсветофоры?" },
        correctIndex: 2,
        options: [
            { es: "Los vehículos de transporte de pasajero.", ru: "Пассажирские транспортные средства." },
            { es: "El vehículo de menor tamaño.", ru: "Самый маленький автомобиль." },
            { es: "El vehículo que se presenta por el lado derecho.\n\n", ru: "Автомобиль представлен справа." }
        ]
    },
    {
        text: { es: "En la siguiente situación, ¿a quién le corresponde la prioridad de paso?", ru: "В следующей ситуации кто имеет приоритет прохода?" },
        correctIndex: 1,
        options: [
            { es: "Al automóvil.", ru: "К машине." },
            { es: "Al colectivo.", ru: "К коллективу." },
            { es: "Es indistinto\n", ru: "Это нечетко" }
        ],
        image: "prioridad8.jpg"
    },
    {
        text: { es: "Frente a esta situación de obstrucción de vía, ¿qué debe hacer el conductor del vehículo\nseñalado?", ru: "Что должен делать водитель транспортного средства, столкнувшись с такой ситуацией с препятствиями на дороге?\nуказал?" },
        correctIndex: 0,
        options: [
            { es: "Debe ceder el paso al vehículo que circula en el sentido contrario.", ru: "Вы должны уступить дорогу транспортному средству, едущему в противоположном направлении." },
            { es: "Tiene prioridad de paso sobre el otro vehículo.", ru: "Он имеет приоритет проезда перед другим транспортным средством." },
            { es: "La normativa no establece prioridad de paso ante esta situación.\n", ru: "Правила не устанавливают приоритет прохода в данной ситуации." }
        ],
        image: "bloqueo.jpg"
    },
    {
        text: { es: "En la siguiente situación, ¿a quién le corresponde la prioridad de paso?", ru: "В следующей ситуации кто имеет приоритет прохода?" },
        correctIndex: 1,
        options: [
            { es: "Al vehículo A, ya que circula por la derecha.", ru: "К транспортному средству А, поскольку оно движется справа." },
            { es: "Al vehículo B, ya que circula por una avenida.", ru: "Транспортному средству B, поскольку оно движется по проспекту." },
            { es: "Es indistinto.\n", ru: "Это нечетко." }
        ],
        image: "paso2.jpg"
    },
    {
        text: { es: "¿Quién tiene prioridad de paso en una rotonda?", ru: "Кто имеет право проезда на круговом перекрестке?" },
        correctIndex: 2,
        options: [
            { es: "El vehículo que circule por la derecha.", ru: "Транспортное средство, которое движется справа." },
            { es: "El vehículo que pretende acceder a la rotonda.", ru: "Транспортное средство, которое намеревается выехать на кольцевую развязку." },
            { es: "El vehículo que se encuentra dentro de la calzada circular.\n", ru: "Транспортное средство, находящееся на кольцевой дороге." }
        ]
    },
    {
        text: { es: "En esta situación, donde hay una calzada circular, ¿quién tiene la prioridad de paso?", ru: "В этой ситуации, когда есть кольцевая дорога, кто имеет право проезда?" },
        correctIndex: 1,
        options: [
            { es: "El vehículo A.", ru: "Транспортное средство А." },
            { es: "El vehículo B.", ru: "Транспортное средство б." },
            { es: "Es indistinto.\n", ru: "Это нечетко." }
        ],
        image: "paso3.jpg"
    },
    {
        text: { es: "Como norma general, en una arteria de doble circulación, con pendiente pronunciada y\ncon un ancho que no permite la circulación simultánea de dos vehículos, ¿quién tiene la\nprioridad de paso?", ru: "Как правило, в артерии двойного кровообращения, с крутым наклоном и\nшириной, не допускающей одновременного движения двух транспортных средств, имеющих\nприоритет прохода?" },
        correctIndex: 1,
        options: [
            { es: "El vehículo que desciende.", ru: "Спускающееся транспортное средство." },
            { es: "El vehículo que asciende.", ru: "Транспортное средство, которое поднимается." },
            { es: "No hay prioridad, cualquiera de ellos\n", ru: "Нет приоритета, любой из них" }
        ]
    },
    {
        text: { es: "En esta pendiente estrecha, ¿cuál de los dos vehículos tiene prioridad de paso?", ru: "Какая из двух машин имеет преимущество на этом узком склоне?" },
        correctIndex: 1,
        options: [
            { es: "El vehículo A.", ru: "Транспортное средство А." },
            { es: "El vehículo B.\n", ru: "Транспортное средство б." }
        ],
        image: "paso4.jpg"
    },
    {
        text: { es: "¿Cuándo se debe ceder el paso a los vehículos que desean incorporarse al tránsito desde\nel lugar donde estaban estacionados o desde un garaje?", ru: "Когда транспортным средствам, желающим влиться в поток движения, следует\nместо, где они были припаркованы или из гаража?" },
        correctIndex: 1,
        options: [
            { es: "Siempre, independientemente de cómo se encuentre el tránsito vehicular.", ru: "Всегда, независимо от типа автомобильного движения." },
            { es: "Cuando el tránsito se encuentra interrumpido por cualquier razón.", ru: "Когда движение прерывается по какой-либо причине." },
            { es: "Nunca, independientemente de cómo se encuentre el tránsito vehicular.\n", ru: "Никогда, независимо от типа движения транспорта." }
        ]
    },
    {
        text: { es: "El vehículo señalizado quiere incorporarse al tránsito, ¿tiene prioridad de paso sobre los\notros vehículos que están circulando por esta arteria?", ru: "Транспортное средство, на которое подается сигнал, хочет влиться в поток движения, имеет ли он приоритет перед движением транспорта?\nдругие транспортные средства, которые движутся по этой артерии?" },
        correctIndex: 0,
        options: [
            { es: "No, porque los vehículos de la arteria, a la que se pretende ingresar, están circulando.", ru: "Нет, потому что транспортные средства по артерии, в которую вы собираетесь въехать, движутся." },
            { es: "Sí, porque se encuentra a la derecha.", ru: "Да, потому что оно справа." },
            { es: "Sí, porque señalizó su maniobra.\n", ru: "Да, потому что он дал сигнал о своем маневре." }
        ],
        image: "paso5.jpg"
    },
    {
        text: { es: "El vehículo señalizado quiere incorporarse al tránsito, ¿tiene prioridad de paso sobre los\notros vehículos que están detenidos en la arteria?", ru: "Транспортное средство, на которое подается сигнал, хочет влиться в поток движения, имеет ли он приоритет перед движением транспорта?\nдругие транспортные средства, остановившиеся на артерии?" },
        correctIndex: 1,
        options: [
            { es: "No. La prioridad es de los otros vehículos, independientemente si están detenidos o\ncirculando.", ru: "Нет. Приоритет принадлежит другим транспортным средствам, независимо от того, остановлены они или\nциркулирующий" },
            { es: "Sí, porque se encuentra el tránsito detenido y deben cederle el paso.", ru: "Да, потому что движение остановлено и вы должны уступить дорогу." },
            { es: "No. La Ley no menciona nada al respecto, sólo se expresa sobre las prioridades en\nintersecciones no semaforizadas.\n", ru: "Нет. В Законе об этом ничего не говорится, он лишь высказывается о приоритетах в\nнерегулируемые перекрестки." }
        ],
        image: "paso6.jpg"
    },
    {
        text: { es: "En la siguiente situación, ¿el vehículo B puede sobrepasar al vehículo A?", ru: "Может ли автомобиль B обогнать автомобиль A в следующей ситуации?" },
        correctIndex: 1,
        options: [
            { es: "Sí, salvo que se acerque un vehículo en el sentido contrario.", ru: "Да, если транспортное средство не приближается с противоположной стороны." },
            { es: "No, ya que está prohibido por la demarcación horizontal.", ru: "Нет, поскольку это запрещено горизонтальным разграничением." },
            { es: "Sí, haciendo las señales de luces correspondientes y si el vehículo que circula en sentido\ncontrario está lejos\n", ru: "Да, подавая соответствующие световые сигналы и если транспортное средство движется в направлении\nнапротив далеко" }
        ],
        image: "sobrepaso.jpg"
    },
    {
        text: { es: "¿Cuáles de los siguientes vehículos NO se encuentran en infracción?", ru: "Какие из следующих транспортных средств НЕ нарушают правила?" },
        correctIndex: 2,
        options: [
            { es: "Los vehículos A y B.", ru: "Транспортные средства А и Б." },
            { es: "Los vehículos A y C.", ru: "Транспортные средства А и С." },
            { es: "Los vehículos B y C.\n", ru: "Транспортные средства Б и С." }
        ],
        image: "infraccion.jpg"
    },
    {
        text: { es: "El vehículo A pretende cambiar de carril hacia su derecha, ¿cuál de los dos vehículos tiene\nprioridad?", ru: "Транспортное средство А намеревается перестроиться справа от себя, какое из двух транспортных средств\nприоритет?" },
        correctIndex: 1,
        options: [
            { es: "El vehículo A.", ru: "Транспортное средство А." },
            { es: "El vehículo B.\n", ru: "Транспортное средство б." }
        ],
        image: "cambio.jpg"
    },
    {
        text: { es: "En este tipo de arteria, ¿quién tiene prioridad cuando se desea realizar un cambio de\ncarril?", ru: "В этом типе артерии тот, кто имеет приоритет при изменении\nпереулок?" },
        correctIndex: 0,
        options: [
            { es: "El vehículo que circula por el carril que se pretende ocupar.", ru: "Транспортное средство, которое движется по полосе, предназначенной для занятия." },
            { es: "El vehículo que realiza el cambio de carril.", ru: "Транспортное средство, которое меняет полосу движения." },
            { es: "El vehículo del carril más lento.\n", ru: "Автомобиль движется по самой медленной полосе." }
        ],
        image: "cambio2.jpg"
    },
    {
        text: { es: "Es obligatorio al finalizar un adelantamiento...", ru: "Это обязательно в конце обгона..." },
        correctIndex: 1,
        options: [
            { es: "Permanecer en el carril ocupado, independientemente de la fluidez del tránsito.", ru: "Оставайтесь на занятой полосе, независимо от потока транспорта." },
            { es: "Incorporarse al carril derecho, si éste se encuentra libre, de forma gradual y sin\nobstaculizar la fluidez de tránsito.", ru: "Выезжайте в правую полосу, если она свободна, постепенно и без\nпрепятствовать потоку транспорта." },
            { es: "Incorporarse al carril derecho, aunque ésto implique que otro vehículo deba modificar\nsu velocidad.\n", ru: "Перестройтесь в правую полосу, даже если это означает, что другому транспортному средству придется перестроиться.\nего скорость." }
        ]
    },
    {
        text: { es: "¿Cuál de estos carriles es el llamado “”carril de sobrepaso””?", ru: "Какая из этих полос является так называемой «полосой обгона»?" },
        correctIndex: 1,
        options: [
            { es: "Cualquiera de ellos.", ru: "Любой из них." },
            { es: "Sólo el carril señalado como A.", ru: "Только полоса с обозначением А." },
            { es: "Sólo el carril señalado como F.\n", ru: "Только полоса с обозначением F." }
        ],
        image: "carril.jpg"
    },
    {
        text: { es: "El vehículo, que circula por el carril destinado al tránsito lento, no puede abandonarlo para\nsobrepasar a otro vehículo que transita más lento.", ru: "Транспортное средство, движущееся по полосе, предназначенной для медленного движения, не может покинуть ее.\nобгонять другое транспортное средство, которое движется медленнее." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "El conductor del vehículo A quiere volver rápidamente al carril derecho porque ve ante él\nuna situación de peligro, ¿qué debe hacer el conductor del vehículo B?", ru: "Водитель автомобиля А хочет побыстрее вернуться на правую полосу, потому что видит впереди себя\nопасная ситуация, что должен сделать водитель транспортного средства Б?" },
        correctIndex: 1,
        options: [
            { es: "Aumentar la velocidad para que realice la maniobra detrás suyo.", ru: "Увеличьте скорость, чтобы он выполнил маневр позади вас." },
            { es: "Reducir la velocidad para facilitarle el retorno al carril.", ru: "Снизьте скорость, чтобы вам было легче вернуться на полосу движения." },
            { es: "Tocar bocina y hacer guiño de luces para indicarle que no debe realizar la maniobra\n", ru: "Подайте звуковой сигнал и замигайте огнями, чтобы указать, что вам не следует выполнять маневр." }
        ],
        image:"b116.jpg"
    },
    {
        text: { es: "En este tramo de la vía no se puede realizar un sobrepaso", ru: "На этом участке дороги обгон невозможен." },
        correctIndex: 0,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ],
        image: "sobrepaso2.jpg"
    },
    {
        text: { es: "Al advertir que está por ser sobrepasado, ¿cuál debería ser su actitud?", ru: "Когда вы замечаете, что вас вот-вот превзойдут, каким должно быть ваше отношение?" },
        correctIndex: 1,
        options: [
            { es: "A) Circular por la banquina.", ru: "А) Циркуляция по плечу." },
            { es: "B) Circular por la derecha de la calzada y mantenerse. En el caso de ser necesario, reducir\nla velocidad.", ru: "Б) Двигайтесь по правой стороне дороги и продолжайте движение. При необходимости уменьшите\nскорость." },
            { es: "Ambas respuestas, A y B, son correctas.\n", ru: "Оба ответа А и Б верны." }
        ]
    },
    {
        text: { es: "¿Está permitido sobrepasar a otro vehículo en este lugar?", ru: "Разрешено ли в этом месте обгонять другое транспортное средство?" },
        correctIndex: 1,
        options: [
            { es: "Sí, salvo que haya una señal que indique lo contrario.", ru: "Да, если нет знака, указывающего иное." },
            { es: "No, está prohibido por normativa.", ru: "Нет, это запрещено правилами." },
            { es: "Sólo en el caso de que no perjudique la circulación de otros vehículos.", ru: "Только в том случае, если это не вредит движению других транспортных средств." }
        ],
        image: "tunel.jpg"
    },
    {
        text: { es: "Cuando varios vehículos circulan encolumnados, ¿cuál de ellos tiene prioridad para realizar\nel sobrepaso?", ru: "При движении колоннами нескольких транспортных средств, какой из них имеет приоритетное право на выполнение работ?\nперерасход?" },
        correctIndex: 2,
        options: [
            { es: "El que lo intente primero.", ru: "Кто первый попробует." },
            { es: "El último de la fila.", ru: "Последний в очереди." },
            { es: "El que circula más próximo al vehículo que se desea sobrepasar.\n", ru: "Тот, который движется ближе всего к транспортному средству, которое вы хотите обогнать." }
        ]
    },
    {
        text: { es: "En esta situación, ¿quién tiene prioridad para realizar el sobrepaso al camión?", ru: "В этой ситуации у кого есть приоритет в обгоне грузовика?" },
        correctIndex: 2,
        options: [
            { es: "El vehículo A.", ru: "Транспортное средство А." },
            { es: "El vehículo B.", ru: "Транспортное средство б." },
            { es: "El vehículo C.\n", ru: "Транспортное средство С." }
        ],
        image: "prioridad9.jpg"
    },
    {
        text: { es: "Si al llegar a una intersección sin semáforos, se encuentra que el vehículo que está delante\nsuyo está detenido esperando poder doblar hacia la izquierda, ¿qué debe hacer si ud. desea\ncontinuar en línea recta?", ru: "Если, доехав до перекрестка без светофора, вы обнаружите, что впереди идущий автомобиль\nВаша машина остановилась в ожидании поворота налево. Что делать, если да? хочу\nпродолжать движение по прямой?" },
        correctIndex: 0,
        options: [
            { es: "Sobrepasarlo por la derecha de manera segura, colocando luz de giro y observando por\nlos espejos retrovisores.", ru: "Смело обгоните его справа, используя поворотник и наблюдая за\nзеркала заднего вида." },
            { es: "Sobrepaso por la izquierda, colocando la luz de giro y observando por los espejos\nretrovisores.", ru: "Overtake on the left, turning on the turn signal and looking in the mirrors\nзеркала." },
            { es: "Tocarle bocina para indicarle que debe seguir\n", ru: "посигнальте, чтобы сказать вам продолжать" }
        ]
    },
    {
        text: { es: "¿Se puede traspasar la siguiente señal horizontal?", ru: "Можно ли пересечь следующий горизонтальный знак?" },
        correctIndex: 0,
        options: [
            { es: "Sí, porque ordena la circulación de carriles e indica que se puede sobrepasar a otro\nvehículo.", ru: "Да, потому что он заказывает движение полос и указывает, что можно проехать по другой\nтранспортное средство." },
            { es: "Sólo cuando la vía tiene dos carriles por sentido de circulación.", ru: "Только тогда, когда дорога имеет две полосы в каждом направлении движения." },
            { es: "No, porque indica prohibición de sobrepaso.\n", ru: "Нет, потому что это означает запрет на обгон." }
        ],
        image: "linea.jpg"
    },
    {
        text: { es: "Como norma general, ¿dónde está prohibido el sobrepaso de un vehículo?", ru: "Как правило, где запрещен обгон транспортного средства?" },
        correctIndex: 2,
        options: [
            { es: "A. Donde la delimitación de carriles es de trazo continuo.", ru: "А. Если разграничение полос непрерывное." },
            { es: "B. En curvas, encrucijadas, pasos a nivel o puentes.", ru: "Б. На поворотах, перекрестках, железнодорожных переездах или мостах." },
            { es: "C. Ambas respuestas, A y B, son correctas.\n", ru: "C. Оба ответа А и Б верны." }
        ]
    },
    {
        text: { es: "En un túnel, con ambos sentidos de circulación, ¿está permitido sobrepasar a un vehículo?", ru: "Разрешен ли обгон транспортного средства в туннеле с обоими направлениями движения?" },
        correctIndex: 1,
        options: [
            { es: "A. Sí, cuando no haya señal que lo prohíba.", ru: "О. Да, если нет запрещающего знака." },
            { es: "B. No, ya que está prohibido por normativa.", ru: "Б. Нет, поскольку это запрещено правилами." },
            { es: "C. Sí, si hay suficiente visibilidad.\n", ru: "C. Да, если имеется достаточная видимость." }
        ]
    },
    {
        text: { es: "En una vía de doble sentido de circulación, ¿qué deberá comprobar antes de iniciar un\nsobrepaso?", ru: "Что следует проверить на дороге с двусторонним движением перед началом движения?\nпромахнуться?" },
        correctIndex: 0,
        options: [
            { es: "A. Que el vehículo que antecede, no tenga las luces intermitentes encendidas y que ningún\nvehículo circule en sentido contrario, mientras dure la maniobra de sobrepaso.", ru: "A. У идущего впереди автомобиля не включены мигающие огни и что нет\nТранспортное средство движется в противоположном направлении, пока продолжается маневр обгона." },
            { es: "B. Que ningún otro vehículo esté realizando la maniobra de sobrepaso.", ru: "B. Ни одно другое транспортное средство не выполняет маневр обгона." },
            { es: "C. Ambas respuestas, A y B, son correctas\n", ru: "C. Оба ответа А и Б верны." }
        ]
    },
    {
        text: { es: "En este lugar, ¿está permitido sobrepasar a otro vehículo?", ru: "Разрешен ли в этом месте обгон другого транспортного средства?" },
        correctIndex: 1,
        options: [
            { es: "A. Sí, salvo que haya una señal que indique lo contrario.", ru: "О. Да, если нет знака, указывающего иное." },
            { es: "B. No, está prohibido por normativa.", ru: "Б. Нет, это запрещено правилами." },
            { es: "C. Sólo si no se perjudica la circulación de otros vehículos.\n", ru: "C. Только если не нарушено движение других транспортных средств." }
        ],
        image: "puente.jpg"
    },
    {
        text: { es: "Frente a la demarcación central de la calzada señalada, ¿cuál es la conducta a seguir?", ru: "Какого поведения следует придерживаться перед центральным разграничением указанной дороги?" },
        correctIndex: 0,
        options: [
            { es: "A. Se debe respetar lo que rige con respecto a la línea más próxima; si es continua no \ntraspasarla y si es discontinua está permitido hacerlo.", ru: "А. Необходимо соблюдать то, что регулирует ближайшую линию; если это непрерывно, нет \nпередать его, и если он прерывистый, это разрешено." },
            { es: "B. Se debe respetar lo que rige con respecto a la línea más próxima; si es discontinua no\ntraspasarla y si es continua está permitido hacerlo.", ru: "Б. Необходимо соблюдать то, что регулирует ближайшую линию; Если оно прерывистое, то нет.\nпередать его, и если он непрерывен, то это разрешено." },
            { es: "C. No debe traspasarse ninguna de ellas.\n", ru: "C. Ни один из них не должен быть передан." }
        ],
        image: "via.jpg"
    },
    {
        text: { es: "¿Qué indica esta demarcación amarilla en la calzada?", ru: "Что означает эта желтая разметка на дороге?" },
        correctIndex: 1,
        options: [
            { es: "A. Indica que se puede traspasar.", ru: "А. Указывает, что его можно передать." },
            { es: "B. Divide sentidos opuestos de circulación e indica que está prohibido traspasarla.", ru: "Б. Разделяет встречные направления движения и указывает, что пересечение запрещено." },
            { es: "C. Que es una zona que se puede circular sobre ella\n", ru: "C. На какой территории можно распространять информацию?" }
        ],
        image: "via2.jpg"
    },
    {
        text: { es: "El carril de sobrepaso en una autopista sirve para...", ru: "Полоса обгона на шоссе используется для..." },
        correctIndex: 2,
        options: [
            { es: "A. Circular por él cuando a la derecha existe otro carril disponible.", ru: "А. Езжайте по ней, когда справа есть другая полоса." },
            { es: "B. Circular por él siempre que se conduzca a la mayor velocidad permitida.", ru: "B. Двигайтесь по нему, пока вы едете на максимально разрешенной скорости." },
            { es: "C. Realizar maniobras de sobrepaso.\n", ru: "C. Выполните маневры обгона." }
        ]
    },
    {
        text: { es: "¿A qué se denomina “carril de aceleración”?", ru: "Что называется «полосой ускорения»?" },
        correctIndex: 0,
        options: [
            { es: "A. Es el carril de incorporación a una autopista.", ru: "А. Это выезд на шоссе." },
            { es: "B. Es el carril derecho de una autopista.", ru: "Б. Это правая полоса шоссе." },
            { es: "C. Es el carril izquierdo de una autopista.\n", ru: "C. Это левая полоса шоссе." }
        ]
    },
    {
        text: { es: "El vehículo señalado con un círculo rojo, ¿circula correctamente?", ru: "Правильно ли едет автомобиль, отмеченный красным кружком?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, porque en esta vía las luces deben estar encendidas.", ru: "А. Да, потому что на этой дороге обязательно должен быть включен свет." },
            { es: "B. Sí, ya que mantiene una distancia prudencial respecto del resto de los vehículos.", ru: "Б. Да, поскольку он соблюдает безопасную дистанцию ​​от остальных транспортных средств." },
            { es: "C. No, dado que está circulando por la banquina.\n", ru: "С. Нет, поскольку вы путешествуете на плече." }
        ],
        image: "via3.jpg"
    },
    {
        text: { es: "Un vehículo podrá circular por la franja paralela a la calzada, indicada en la imagen, sólo\ncuando el flujo vehicular esté absolutamente congestionado.", ru: "Транспортное средство может двигаться по полосе, параллельной дороге, указанной на изображении, только\nкогда транспортный поток абсолютно перегружен." },
        correctIndex: 1,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ],
        image: "via4.jpg"
    },
    {
        text: { es: "El vehículo señalizado tiene permitido girar a la izquierda en este cruce que no tiene\nsemáforo.", ru: "Маркированному транспортному средству разрешается повернуть налево на этом перекрестке, на котором нет\nсветофор" },
        correctIndex: 1,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ],
        image: "wtf.jpg"
    },
    {
        text: { es: "El vehículo con un círculo de color rojo quería girar a la derecha y, por error continuó en\nlínea recta, de modo que:", ru: "Автомобиль с красным кругом хотел повернуть направо и по ошибке продолжил движение.\nпрямая, так что:" },
        correctIndex: 2,
        options: [
            { es: "A. Puede circular marcha atrás, porque es un tramo corto el que tiene que recorrer, y\nefectuar el giro.", ru: "А. Вы можете путешествовать задним ходом, потому что вам предстоит проехать небольшое расстояние, и\nсделай поворот." },
            { es: "B. Puede dar la vuelta en U para tomar el sentido contrario y así efectuar el giro programado.", ru: "Б. Вы можете развернуться, чтобы двигаться в противоположном направлении и, таким образом, совершить запрограммированный поворот." },
            { es: "C. Ambas respuestas, A y B, son incorrectas.\n", ru: "C. Оба ответа А и Б неверны." }
        ],
        image: "oops.jpg"
    },
    {
        text: { es: "Según las normas generales, ¿cuál es la velocidad mínima permitida en esta calle?", ru: "Согласно общим правилам, какая минимальная скорость разрешена на этой улице?" },
        correctIndex: 2,
        options: [
            { es: "A. 30 km/h.", ru: "А. 30 км/ч." },
            { es: "B. 40 km/h.", ru: "Б. 40 км/ч." },
            { es: "C. 20 km/h.\n", ru: "С. 20 км/ч." }
        ],
        image: "calle2.jpg"
    },
    {
        text: { es: "Según las normas generales, ¿cuál es la velocidad máxima permitida para un automóvil\nparticular en esta avenida?", ru: "По общим правилам, какая максимальная скорость разрешена для автомобиля\nконкретно на этом проспекте?" },
        correctIndex: 2,
        options: [
            { es: "A. 40 km/h.", ru: "А. 40 км/ч." },
            { es: "B. 70 km/h.", ru: "Б. 70 км/ч." },
            { es: "C. 60 km/h.\n", ru: "С. 60 км/ч." }
        ],
        image: "av.jpg"
    },
    {
        text: { es: "¿Cuál es la velocidad máxima permitida para un automóvil particular en este tramo de la\navenida?", ru: "Какая максимальная скорость разрешена для частного автомобиля на этом участке шоссе?\nпроспект?" },
        correctIndex: 2,
        options: [
            { es: "A. 60 km/h.", ru: "А. 60 км/ч." },
            { es: "B. 50 km/h.", ru: "Б. 50 км/ч." },
            { es: "C. 40 km/h.\n", ru: "С. 40 км/ч." }
        ],
        image: "av2.jpg"
    },
    {
        text: { es: "Al circular por una ruta a la velocidad máxima permitida sólo se está habilitado a superarla\nen el momento del sobrepaso.", ru: "При движении по маршруту с максимально разрешенной скоростью разрешается только превышать ее.\nв момент обгона." },
        correctIndex: 1,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "¿Cuál es la velocidad máxima permitida en este tramo de calle?", ru: "Какая максимальная скорость разрешена на этом участке дороги?" },
        correctIndex: 1,
        options: [
            { es: "A. 40 km/h.", ru: "А. 40 км/ч." },
            { es: "B. 20 km/h.", ru: "Б. 20 км/ч." },
            { es: "C. 30 km/h.\n", ru: "С. 30 км/ч." }
        ],
        image: "slow.jpg"
    },
    {
        text: { es: "Al pretender abandonar una autopista o semiautopista, ¿cuándo se debe reducir la\nvelocidad?", ru: "В каких случаях следует снижать скорость при попытке выехать с шоссе или полумагистрали?\nскорость?" },
        correctIndex: 1,
        options: [
            { es: "A. Poco antes de abandonar la misma.", ru: "А. Незадолго до выхода из него." },
            { es: "B. Cuando se haya entrado en el carril de desaceleración.", ru: "B. Когда вы выехали на полосу замедления." },
            { es: "C. Cuando se ingresa a la nueva vía de circulación.\n", ru: "C. Когда вы выезжаете на новую полосу движения." }
        ]
    },
    {
        text: { es: "Según la Ley Nacional N º 24.449, en carácter general, ¿cuál es la velocidad mínima\npermitida en las semiautopistas?", ru: "Согласно Национальному закону № 24449, какова вообще минимальная скорость?\nразрешено на полуавтомагистралях?" },
        correctIndex: 0,
        options: [
            { es: "A. 40 km/h.", ru: "А. 40 км/ч." },
            { es: "B. 50 km/h.", ru: "Б. 50 км/ч." },
            { es: "C. 60 km/h.\n", ru: "С. 60 км/ч." }
        ]
    },
    {
        text: { es: "¿Qué se conoce como velocidad precautoria?", ru: "Что называется предупредительной скоростью?" },
        correctIndex: 0,
        options: [
            { es: "A. A la velocidad adecuada a las circunstancias (dentro de los límites establecidos) que\npermite mantener el total dominio del vehículo sin generar riesgo.", ru: "А. Со скоростью, соответствующей обстоятельствам (в установленных пределах), которая\nпозволяет сохранять полный контроль над транспортным средством, не создавая риска." },
            { es: "B. La circulación a la velocidad mínima establecida para una vía.", ru: "Б. Движение с минимальной скоростью, установленной для дороги." },
            { es: "C. La circulación a no más de 30 km/h en calles y de 45 km/h en avenidas.\n", ru: "C. Движение со скоростью не более 30 км/ч на улицах и 45 км/ч на проспектах." }
        ]
    },
    {
        text: { es: "Los vehículos que circulan por la siguiente avenida, al llegar a esta bocacalle sin semáforos,\n¿cuál es el límite superior de velocidad precautoria que deben respetar?", ru: "Транспортные средства, которые движутся по следующему проспекту, доехав до этого переулка без светофора,\nКаков верхний предел скорости, который они должны соблюдать в целях предосторожности?" },
        correctIndex: 1,
        options: [
            { es: "A. 20 kilómetros por hora.", ru: "А. 20 километров в час." },
            { es: "B. 40 kilómetros por hora.", ru: "Б. 40 километров в час." },
            { es: "C. 30 kilómetros por hora.\n", ru: "C. 30 километров в час." }
        ],
        image: "slow3.jpg"
    },
    {
        text: { es: "¿A qué se denomina “distancia de seguridad”?", ru: "Что называется «дистанцией безопасности»?" },
        correctIndex: 0,
        options: [
            { es: "A. A la distancia mínima que se debe mantener con el vehículo que circula adelante para\ntener un mayor margen de reacción y en caso de frenada repentina no se colisione con\nél.", ru: "А. На минимальном расстоянии, которое необходимо соблюдать от впереди идущего автомобиля,\nиметь больший запас реакции и при резком торможении не сталкиваться с\nего." },
            { es: "B. A la distancia que se debe mantener con el vehículo que circula en el carril paralelo, para\nrealizar un sobrepaso seguro.", ru: "B. Дистанция, которую необходимо соблюдать при движении транспортного средства по параллельной полосе, чтобы\nвыполнить безопасный переход." },
            { es: "C. A la distancia que recorre el vehículo desde que el conductor percibe una situación de\npeligro hasta que acciona el freno.\n", ru: "C. Расстояние, которое преодолевает транспортное средство, когда водитель осознает чрезвычайную ситуацию.\nопасность, пока вы не нажмете на тормоз." }
        ]
    },
    {
        text: { es: "¿Cuál es la “distancia mínima de seguridad” a la que debe circular el vehículo A con\nrespecto al B?", ru: "Каково «минимальное безопасное расстояние», на котором транспортное средство А должно проезжать с\nотносительно Б?" },
        correctIndex: 0,
        options: [
            { es: "A. A una diferencia de dos segundos.", ru: "А. С разницей в две секунды." },
            { es: "B. A una distancia de 2 metros.", ru: "Б. На расстоянии 2 метров." },
            { es: "C. No existe una determinada. Sólo está prohibido circular inmediatamente detrás, sin\ndejar distancia.\n", ru: "C. Конкретного нет. Запрещается только передвигаться непосредственно сзади, без\nоставить расстояние." }
        ],
        image: "slow4.jpg"
    },
    {
        text: { es: "¿A qué se denomina “tiempo de reacción”?", ru: "Что называется «временем реакции»?" },
        correctIndex: 2,
        options: [
            { es: "A. Al tiempo que pasa desde que se empieza una maniobra hasta que se termina.", ru: "А. Время, которое проходит от начала маневра до его завершения." },
            { es: "B. Al tiempo que pasa desde que se enciende el vehículo hasta que se empieza a circular.", ru: "Б. Время, которое проходит с момента включения транспортного средства до начала его движения." },
            { es: "C. Al tiempo que pasa desde que se advierte una situación de riesgo hasta que se toma una\ndecisión.\n", ru: "C. Время, которое проходит с момента обнаружения рисковой ситуации до принятия мер.\nрешение." }
        ]
    },
    {
        text: { es: "¿A qué se denomina “distancia de reacción”?", ru: "Что называется «дистанцией реакции»?" },
        correctIndex: 2,
        options: [
            { es: "A. A la distancia que recorre un vehículo hasta su detención.", ru: "А. Расстояние, которое проедет транспортное средство до остановки." },
            { es: "B. A la distancia que debe guardar un vehículo, respecto de otro, para poder maniobrar.", ru: "B. Расстояние, которое одно транспортное средство должно сохранять по отношению к другому, чтобы иметь возможность маневрировать." },
            { es: "C. A la distancia que recorre un vehículo desde que el conductor percibe un peligro hasta\nque toma una decisión.\n", ru: "C. Расстояние, пройденное транспортным средством с момента, когда водитель почувствовал опасность, до\nкто принимает решение." }
        ]
    },
    {
        text: { es: "Circular por debajo del límite mínimo de velocidad puede causar incidentes.", ru: "Вождение со скоростью ниже минимального предела может привести к инцидентам." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "¿Qué relación existe entre la velocidad y el campo visual del conductor?", ru: "Какая связь существует между скоростью и полем зрения водителя?" },
        correctIndex: 0,
        options: [
            { es: "A. A mayor velocidad, menor campo visual.", ru: "А. Чем выше скорость, тем меньше поле зрения." },
            { es: "B. A menor velocidad, menor campo visual.", ru: "Б. Чем ниже скорость, тем меньше поле зрения." },
            { es: "C. A mayor velocidad, mayor campo visual.\n", ru: "C. Чем выше скорость, тем больше поле зрения." }
        ]
    },
    {
        text: { es: "Los excesos de velocidad...", ru: "Превышение скорости..." },
        correctIndex: 2,
        options: [
            { es: "A. En la actualidad apenas tienen incidencia en los incidentes, debido a la seguridad de los\nvehículos.", ru: "О. В настоящее время они практически не влияют на инциденты из-за безопасности\nтранспортные средства." },
            { es: "B. Son responsables de la mayoría de los incidentes solamente en vías de doble sentido.", ru: "Б. Они несут ответственность за большинство происшествий только на дорогах с двусторонним движением." },
            { es: "C. Son responsables de la mayoría de los incidentes fatales cualquiera sea la vía de\ncirculación.\n", ru: "C. Они несут ответственность за большинство происшествий со смертельным исходом независимо от маршрута перевозки.\nциркуляция." }
        ]
    },
    {
        text: { es: "Circular a velocidad constante y dentro de los límites establecidos por la Ley, además de\nminimizar las posibilidades de provocar un siniestro vial, puede optimizar el consumo de\ncombustible en un vehículo.", ru: "Обращаться с постоянной скоростью и в пределах, установленных Законом, помимо\nминимизировать вероятность возникновения дорожно-транспортного происшествия, можно оптимизировать расход топлива.\nтопливо в автомобиле." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "Circular a mayor velocidad de la precautoria implica que aumenten las posibilidades de\nque un siniestro vial sea más grave.", ru: "Движение со скоростью, превышающей допустимую, означает, что вероятность\nчто дорожно-транспортное происшествие является более серьезным." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "¿Cuál es la manera más adecuada de conducir un vehículo en este tramo de la ruta?", ru: "Как наиболее целесообразно управлять транспортным средством на данном участке дороги?" },
        correctIndex: 1,
        options: [
            { es: "A. Aumentar la velocidad gradualmente antes de ingresar en la curva.", ru: "А. Постепенно увеличивайте скорость перед входом в поворот." },
            { es: "B. Desacelerar antes de ingresar a la curva.", ru: "B. Снизьте скорость перед входом в поворот." },
            { es: "C. Mantener la misma velocidad antes de la curva y acelerar mientras se circula en ella.\n", ru: "C. Поддерживайте прежнюю скорость перед поворотом и ускоряйтесь при прохождении поворота." }
        ],
        image: "via5.jpg"
    },
    {
        text: { es: "Si al circular por ruta, el vehículo sale involuntariamente de la calzada, es recomendable:", ru: "Если при движении по дороге транспортное средство непроизвольно съезжает с дороги, рекомендуется:" },
        correctIndex: 1,
        options: [
            { es: "A. Usar el freno de mano.", ru: "А. Используйте ручной тормоз." },
            { es: "B. Desacelerar (no frenar).", ru: "Б. Снизьте скорость (не тормозите)." },
            { es: "C. Accionar fuertemente el pedal de freno.\n", ru: "C. Сильно нажмите педаль тормоза." }
        ]
    },
    {
        text: { es: "Si ve esta señal mientras conduce, usted debe…", ru: "Если вы видите этот знак во время вождения, вам следует…" },
        correctIndex: 0,
        options: [
            { es: "A. Reducir la velocidad del vehículo", ru: "А. Уменьшите скорость автомобиля." },
            { es: "B. Incrementar la velocidad del vehículo", ru: "Б. Увеличьте скорость автомобиля." },
            { es: "C. Dar vuelta a la izquierda y después a la derecha\n", ru: "C. Поверните налево, а затем направо" }
        ],
        image: "sign45.jpg"
    },
    {
        text: { es: "Si al circular en ruta se encuentra con esta señal, ¿qué conducta debe seguir?", ru: "Если вы столкнулись с этим знаком во время движения по дороге, что делать?" },
        correctIndex: 0,
        options: [
            { es: "A. Se debe disminuir la velocidad y prestar atención a la posible aproximación de trenes.", ru: "А. Необходимо снизить скорость и обратить внимание на возможное приближение поездов." },
            { es: "B. Se continúa con la misma velocidad, salvo que se haga efectiva la aproximación del tren.", ru: "B. Продолжайте движение с той же скоростью, если только подход поезда не сработает." },
            { es: "C. Se indica al resto de los conductores, la precaución sobre la aproximación de trenes,\ncolocando balizas.\n", ru: "В. Остальных машинистов информируют об осторожности при приближении поездов,\nустановка маяков." }
        ],
        image: "sign46.jpg"
    },
    {
        text: { es: "¿El vehículo de la imagen se encuentra en infracción?", ru: "Нарушает ли транспортное средство на изображении?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, salvo que el propietario del vehículo sea el mismo que el de la vivienda.", ru: "О. Да, если только владелец транспортного средства не является владельцем дома." },
            { es: "B. No, ya que hay espacio suficiente para el paso del peatón.", ru: "Б. Нет, поскольку пешеходам достаточно места для перехода." },
            { es: "C. Ambas respuestas, A y B, son incorrectas.\n", ru: "C. Оба ответа А и Б неверны." }
        ],
        image: "obstaculo.jpg"
    },
    {
        text: { es: "El vehículo con la oblea universal de discapacidad que se muestra en esta imagen, ¿se\nencuentra en infracción?", ru: "Показан ли на этом изображении автомобиль с пластиной универсальной инвалидности?\nнашли нарушение?" },
        correctIndex: 1,
        options: [
            { es: "A. No, ya que al portar la oblea universal de discapacidad tiene libre estacionamiento y por\nello puede estacionar en este lugar.", ru: "О. Нет, поскольку, имея при себе универсальную карту инвалидности, вы получаете бесплатную парковку и, следовательно,\nВы можете припарковаться в этом месте." },
            { es: "B. Sí. Todo vehículo tiene prohibido estacionar en este sector ya que pone en riesgo a\npasajeros y peatones.\n", ru: "Б. Да. Всем транспортным средствам запрещено парковаться в этом секторе, поскольку это подвергает опасности других.\nпассажиров и пешеходов." }
        ],
        image: "parked.jpg"
    },
    {
        text: { es: "¿Es correcta la detención del vehículo en este sector?", ru: "Правильно ли останавливать транспортное средство на этом участке?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, ya que se encuentra con balizas encendidas.", ru: "О. Да, поскольку он сталкивается с горящими маяками." },
            { es: "B. Sí, porque sólo está prohibido el estacionamiento.", ru: "Б. Да, потому что запрещена только парковка." },
            { es: "C. No, ya que tanto la detención como el estacionamiento en este sector se encuentra\nprohibido.\n", ru: "C. Нет, поскольку и помещение под стражу, и парковка в этом секторе расположены\nзапрещено." }
        ],
        image: "parked2.jpg"
    },
    {
        text: { es: "¿Qué línea debe tomarse de referencia cuando se detiene o estaciona en proximidad de\nuna esquina?", ru: "Какую линию следует использовать в качестве ориентира при остановке или парковке возле\nугол?" },
        correctIndex: 1,
        options: [
            { es: "A. La línea peatonal.", ru: "А. Пешеходная линия." },
            { es: "B. La línea imaginaria de prolongación de ochava.", ru: "Б. Воображаемая удлиненная линия октавы." },
            { es: "C. La línea de edificación transversal.\n", ru: "C. Поперечная линия здания." }
        ]
    },
    {
        text: { es: "Como norma general, frente a esta señal, ¿está permitido detenerse para el ascenso o\ndescenso de pasajeros?", ru: "По общему правилу перед этим знаком разрешено останавливаться на подъем или\nПассажирский спуск?" },
        correctIndex: 1,
        options: [
            { es: "A. No. Está prohibido estacionar y detenerse.", ru: "О. Нет. Парковка и остановка запрещены." },
            { es: "B. Sí. Sólo está prohibido estacionar pero no detenerse.", ru: "Б. Да. Парковка запрещена, но не остановка." },
            { es: "C. Según la hora en que quiera realizarse la detención.\n", ru: "C. В зависимости от времени, в которое должен состояться арест." }
        ],
        image: "e.jpg"
    },
    {
        text: { es: "Encender las balizas permite detenerse en doble fila por un lapso de tiempo, entre 2 y 5\nminutos", ru: "Включение маяков позволяет вам остановиться двойным гуськом на период времени от 2 до 5\nминуты" },
        correctIndex: 1,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "¿Está permitida la acción que se presenta en la siguiente imagen?", ru: "Разрешено ли действие, представленное на следующем изображении?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, porque tiene las balizas encendidas y no necesita permanecer más de 5 minutos para \nque descienda un pasajero.", ru: "О. Да, потому что у вас включены маяки и вам не нужно оставаться более 5 минут, чтобы \nдля высадки пассажира." },
            { es: "B. Sí, porque la doble fila está permitida cuando se trata de ascenso y descenso de\npasajeros.", ru: "Б. Да, потому что двойная линия разрешена при входе и выходе.\nпассажиры." },
            { es: "C. No, ya que la doble fila está permitida sólo como detención previa a la maniobra de\nestacionamiento.\n", ru: "C. Нет, поскольку двойная линия разрешена только в качестве остановки перед маневром\nпарковка." }
        ],
        image: "lazy.jpg"
    },
    {
        text: { es: "¿Este vehículo se encuentra bien estacionado?", ru: "Правильно ли припаркован этот автомобиль?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí. Al no estar el cordón pintado de amarillo, está habilitado a estacionarse y detenerse.", ru: "А. Да. Поскольку бордюр не окрашен в желтый цвет, вам разрешено припарковаться и остановиться." },
            { es: "B. Sí. Al no estar el cordón pintado de rojo, está habilitado a estacionarse pero no a\ndetenerse.", ru: "Б. Да. Поскольку бордюр не окрашен в красный цвет, парковаться разрешено, но нельзя.\nостановись." },
            { es: "C. No, porque debería estar más alejado del cordón (a 20 cm de él).\n", ru: "C. Нет, потому что он должен находиться дальше от шнура (20 см от него)." }
        ],
        image: "parked3.jpg"
    },
    {
        text: { es: "¿Qué precauciones se deben tener al dejar estacionado un vehículo en esta situación?", ru: "Какие меры предосторожности следует соблюдать, оставляя автомобиль на стоянке в такой ситуации?" },
        correctIndex: 1,
        options: [
            { es: "A. Orientar las ruedas hacia el cordón de la vereda y dejar la marcha hacia atrás o en\nposición de estacionamiento en el caso de tener caja automática.", ru: "A. Направьте колеса в сторону бордюра и включите передачу заднего хода или включенную.\nпарковочное положение при наличии автоматической коробки передач." },
            { es: "B. Orientar las ruedas hacia el centro de la calzada y dejar la marcha en primera o en\nposición de estacionamiento en el caso de tener caja automática.", ru: "B. Направьте колеса к центру дороги и оставьте включенную передачу первой или\nпарковочное положение при наличии автоматической коробки передач." },
            { es: "C. Orientar las ruedas paralelas al cordón y sin cambio o en posición de estacionamiento\nen el caso de tener caja automática.\n", ru: "C. Расположите колеса параллельно бордюру и без передачи или в парковочном положении.\nв случае наличия автоматической коробки передач." }
        ],
        image: "parked4.jpg"
    },
    {
        text: { es: "¿Qué precauciones se deben tener al dejar estacionado un vehículo en esta situación?", ru: "Какие меры предосторожности следует соблюдать, оставляя автомобиль на стоянке в такой ситуации?" },
        correctIndex: 0,
        options: [
            { es: "A. Orientar las ruedas hacia el cordón de la vereda y dejar la marcha hacia atrás o en\nposición de estacionamiento en el caso de tener caja automática.", ru: "A. Направьте колеса в сторону бордюра и включите передачу заднего хода или включенную.\nпарковочное положение при наличии автоматической коробки передач." },
            { es: "B. Orientar las ruedas hacia el centro de la calzada y dejar la marcha en primera o en posición de estacionamiento en el caso de tener caja automática.", ru: "Б. Направьте колеса к центру дороги и оставьте первую передачу или парковочное положение, если у автомобиля автоматическая коробка передач." },
            { es: "C. Orientar las ruedas paralelas al cordón y sin cambio o en posición de estacionamiento\nen el caso de tener caja automática.\n", ru: "C. Расположите колеса параллельно бордюру и без передачи или в парковочном положении.\nв случае наличия автоматической коробки передач." }
        ],
        image: "parked5.jpg"
    },
    {
        text: { es: "¿Está permitido circular marcha atrás en Provincia de Buenos Aires?", ru: "Разрешено ли движение задним ходом в провинции Буэнос-Айрес?" },
        correctIndex: 0,
        options: [
            { es: "A. No, salvo que se realice para estacionar, entrar o salir de un garaje (cuando no exista\notra posibilidad) o salvar algún obstáculo.", ru: "О. Нет, за исключением случаев, когда это делается для парковки, въезда или выезда из гаража (когда нет\nдругая возможность) или преодолеть какое-то препятствие." },
            { es: "B. Sí, se puede realizar en cualquier ocasión pero el trayecto para circular debe ser de\npocos metros. C. Sí, siempre que se realice antes de llegar a la mitad de la cuadra y\nasegurándose de no poner en riesgo al resto de los vehículos\n", ru: "Б. Да, это можно сделать в любом случае, но маршрут перемещения должен быть\nнесколько метров. C. Да, при условии, что это будет сделано до достижения середины блока и\nстараясь не подвергать риску остальные транспортные средства" }
        ]
    },
    {
        text: { es: "Cuando un conductor realiza marcha atrás, ¿qué distancia puede recorrer?", ru: "Если водитель дает задний ход, какое расстояние он сможет проехать?" },
        correctIndex: 2,
        options: [
            { es: "A. No debe superar la mitad de una cuadra.", ru: "А. Оно не должно превышать полквартала." },
            { es: "B. No más de 20 metros.", ru: "Б. Не более 20 метров." },
            { es: "C. El recorrido mínimo e indispensable, siempre que se trate de una maniobra de\nestacionamiento.\n", ru: "C. Минимальное и необходимое расстояние, когда речь идет о маневре\nпарковка." }
        ]
    },
    {
        text: { es: "Si el vehículo que lo precede, circula con estas luces intermitentes encendidas, ¿qué podría\nestar indicando el conductor?", ru: "Если автомобиль перед вами едет с включенными мигалками, что может\nуказывать водителя?" },
        correctIndex: 1,
        options: [
            { es: "A. Que el vehículo circula lentamente.", ru: "А. Автомобиль движется медленно." },
            { es: "B. Que el vehículo próximamente ingresará a un garage o se detendrá.", ru: "Б. Автомобиль скоро въедет в гараж или остановится." },
            { es: "C. Que el vehículo realizará un giro en la próxima intersección.\n", ru: "C. Транспортное средство повернет на следующем перекрестке." }
        ],
        image: "abouttopark.jpg"
    },
    {
        text: { es: "¿Qué indica el uso de este tipo de luces?", ru: "О чем свидетельствует использование такого типа светильников?" },
        correctIndex: 2,
        options: [
            { es: "A. Cuando se utilizan por separado sirven para preanunciar maniobras.", ru: "А. При отдельном использовании они служат для предварительного объявления маневров." },
            { es: "B. Cuando se utilizan a la vez sirven para anunciar situaciones de emergencias o que se\nestá por detener.", ru: "Б. При одновременном использовании они служат для объявления чрезвычайных ситуаций или того, что\nсобирается остановиться." },
            { es: "C. Ambas respuestas, la A y la B, son correctas.\n", ru: "C. Оба ответа А и Б верны." }
        ],
        image: "abouttopark.jpg"
    },
    {
        text: { es: "Si el vehículo de la imagen se dispone a ingresar a un garaje, está anticipando su maniobra,\nutilizando las luces correctas.", ru: "Если автомобиль на изображении готовится въехать в гараж, он ожидает маневра.\nиспользуя правильное освещение." },
        correctIndex: 0,
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No\n", ru: "Нет" }
        ],
        image: "abouttopark.jpg"
    },
    {
        text: { es: "El ingreso hacia un garaje o estacionamiento, ¿cómo debe ser indicado por el conductor?", ru: "Въезжая в гараж или на парковку, как это должен указать водитель?" },
        correctIndex: 2,
        options: [
            { es: "A. Con la luz de giro hacia el lado donde se irá a ingresar.", ru: "А. С указателем поворота в сторону, куда вы собираетесь въехать." },
            { es: "B. Con la luz de giro hacia el lado opuesto donde se irá a ingresar.", ru: "Б. С указателем поворота в сторону противоположной стороны въезда." },
            { es: "C. Con las luces intermitentes (balizas).\n", ru: "C. С проблесками (маяками)." }
        ]
    },
    {
        text: { es: "¿Son válidas este tipo de señas?", ru: "Действительны ли такие знаки?" },
        correctIndex: 0,
        options: [
            { es: "A. Como acompañamiento al uso de balizas y/o en caso de emergencia.", ru: "А. В качестве дополнения к использованию маяков и/или в случае чрезвычайной ситуации." },
            { es: "B. Nunca.", ru: "Б. Никогда." },
            { es: "C. Sólo cuando se utilicen en calles.\n", ru: "C. Только при использовании на улице." }
        ],
        image: "handsign.jpg"
    },
    {
        text: { es: "Si usted está conduciendo y va a girar al llegar a una intersección, debe anticipar su\nmaniobra utilizando la luz de giro correspondiente por lo menos...", ru: "Если вы ведете машину и собираетесь повернуть, когда доберетесь до перекрестка, вы должны предвидеть свой поворот.\nманеврировать, используя соответствующий поворотник хотя бы..." },
        correctIndex: 2,
        options: [
            { es: "A. 20 metros antes de realizar la maniobra.", ru: "А. 20 метров до выполнения маневра." },
            { es: "B. 10 metros antes de realizar la maniobra.", ru: "Б. 10 метров до выполнения маневра." },
            { es: "C. 30 metros antes de realizar la maniobra.\n", ru: "C. 30 метров до выполнения маневра." }
        ]
    },
    {
        text: { es: "Para realizar correctamente un giro en una intersección se debe indicar...", ru: "Чтобы правильно совершить поворот на перекрестке необходимо указать..." },
        correctIndex: 1,
        options: [
            { es: "A. Tocando bocina.", ru: "А. Сигналит." },
            { es: "B. Utilizando la luz de giro del lado correspondiente, al menos 30 metros antes.", ru: "Б. Использование указателя поворота на соответствующей стороне не менее чем за 30 метров до него." },
            { es: "C. Utilizando ambos giros, metros antes de llegar a la intersección.\n", ru: "C. Используя оба поворота, за несколько метров до перекрестка." }
        ]
    },
    {
        text: { es: "Circular con la luz alta encendida está prohibido en zonas urbanas.", ru: "В городских условиях движение с включенным дальним светом запрещено." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "El vehículo, señalado con un círculo rojo, circula utilizando las luces correctas", ru: "Транспортное средство, отмеченное красным кружком, движется с использованием правильных светофоров." },
        correctIndex: 1,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ],
        image: "dark.jpg"
    },
    {
        text: { es: "Al observar las luces de este vehículo, ¿qué significado tienen en cuanto al sentido de\ncirculación?", ru: "Когда вы смотрите на огни этого автомобиля, что они означают с точки зрения вашего чувства направления?\nтираж?" },
        correctIndex: 0,
        options: [
            { es: "A. Que está circulando en mí mismo sentido.", ru: "А. Это циркулирует в том же направлении, что и я." },
            { es: "B. Que está circulando en el sentido contrario al mío.", ru: "Б. Что он циркулирует в направлении, противоположном моему." },
            { es: "C. No indican sentido de circulación sino que está descompuesto.\n", ru: "C. Они не указывают направление циркуляции, а скорее оно нарушено." }
        ],
        image: "sentido.jpg"
    },
    {
        text: { es: "¿Para qué sirven estas luces intermitentes?", ru: "Для чего нужны эти мигающие огни?" },
        correctIndex: 1,
        options: [
            { es: "A. Para advertir a los demás conductores, frente a malas condiciones climáticas, que el\nvehículo circula a baja velocidad.", ru: "А. Предупреждать других водителей в случае плохих погодных условий о том, что\nавтомобиль движется с низкой скоростью." },
            { es: "B. Para señalizar y advertir a los demás conductores que el vehículo se encuentra detenido\no próximo a una maniobra de detención, estacionamiento o emergencia.", ru: "Б. Сигнализировать и предупреждать других водителей о том, что транспортное средство остановлено.\nили рядом с остановкой, парковкой или аварийным маневром." },
            { es: "C. Ambas respuestas, A y B, son correctas.\n", ru: "C. Оба ответа А и Б верны." }
        ],
        image: "abouttopark.jpg"
    },
    {
        text: { es: "Si al circular por la siguiente arteria, se ve obligado a detener en la banquina, ¿qué luces\ndebe colocar?", ru: "Если при движении по соседней артерии вы вынуждены остановиться на обочине, что загорается?\nследует разместить?" },
        correctIndex: 1,
        options: [
            { es: "A. Luces altas y giro.", ru: "А. Дальний свет и поворот." },
            { es: "B. Luces reglamentarias y balizas.", ru: "Б. Регулирующие огни и маяки." },
            { es: "C. Luces antinieblas\n", ru: "С. Противотуманные фары" }
        ],
        image: "detener.jpg"
    },
    {
        text: { es: "¿está permitido colocar a un automóvil particular luces adicionales?", ru: "Разрешено ли устанавливать дополнительные фары на личный автомобиль?" },
        correctIndex: 0,
        options: [
            { es: "A. Está permitido el agregado de dos faros rompeniebla y de hasta dos faros elevados con\nluces de freno.", ru: "A. Добавление двух противотуманных фар и до двух приподнятых фар с\nстоп-сигналы." },
            { es: "B. Sí. Se puede agregar las luces que se deseen ya que cuanto más capacidad de iluminación\ntenga el vehículo, mejor visibilidad tendrá el conductor.", ru: "Б. Да. Вы можете добавить нужные источники света, поскольку чем больше мощность освещения\nтранспортное средство, тем лучшую видимость будет иметь водитель." },
            { es: "C. No, está prohibido agregar cualquier tipo de luz adicional. Sólo se podrá reponer las que\ntraiga de fábrica, en caso de destrucción.\n", ru: "C. Нет, запрещается добавлять любое дополнительное освещение. Заменить можно только те, которые\nпривезти с завода, в случае уничтожения." }
        ]
    },
    {
        text: { es: "El sistema de luces que posee un vehículo, además de iluminar, brinda información que\npermite la comunicación entre vehículos y también peatones.", ru: "Система освещения, которую имеет транспортное средство, помимо освещения, предоставляет информацию, которая\nЭто обеспечивает связь между транспортными средствами и пешеходами." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "¿A qué se denomina “aquaplaning”?", ru: "Что называется «аквапланированием»?" },
        correctIndex: 1,
        options: [
            { es: "A. Cuando la cantidad de agua caída en una lluvia es abundante.", ru: "А. Когда количество воды, выпадающей во время дождя, велико." },
            { es: "B. A la pérdida de adherencia del neumático al piso a causa de la capa de agua acumulada\nen el pavimento, que es mayor a la cantidad que se puede expulsar a través de los\ndibujos de los neumáticos.", ru: "Б. Потеря сцепления шины с грунтом из-за скопившегося слоя воды\nна тротуаре, что превышает количество, которое можно выбросить через\nрисунки шин." },
            { es: "C. Al estado resbaladizo en el que se encuentra la calzada luego de una llovizna.\n", ru: "C. Скользкая дорога после дождя." }
        ]
    },
    {
        text: { es: "En cuanto a la velocidad frente a esta situación, ¿qué debería considerar un conductor?", ru: "Что касается скорости в этой ситуации, что следует учитывать водителю?" },
        correctIndex: 1,
        options: [
            { es: "A. Debería circular a la mitad de la velocidad máxima establecida por Ley.", ru: "А. Он должен вращаться на половине максимальной скорости, установленной законом." },
            { es: "B. Debería adecuar la velocidad de acuerdo a las condiciones climáticas y de dicha vía de\ncirculación.", ru: "Б. Вам следует регулировать скорость в соответствии с погодными условиями и дорогой.\nциркуляция." },
            { es: "C. Lo único que debería hacer es respetar es la velocidad máxima de la arteria por la que\ncircula.\n", ru: "C. Единственное, что вам следует делать, это соблюдать максимальную скорость артерии, по которой\nциркулирует." }
        ],
        image: "rain.jpg"
    },
    {
        text: { es: "¿Cómo se define el efecto que ocurre en la siguiente imagen?", ru: "Как определяется эффект, который проявляется на следующем изображении?" },
        correctIndex: 0,
        options: [
            { es: "Aquaplaning.", ru: "Аквапланирование." },
            { es: "Off tracking.\n", ru: "От отслеживания." }
        ],
        image: "rain.jpg"
    },
    {
        text: { es: "Cuando hay agua en el camino, debe reducir su velocidad para evitar…", ru: "Когда на дороге есть вода, вам следует снизить скорость, чтобы избежать…" },
        correctIndex: 2,
        options: [
            { es: "A. Desgastar las llantas.", ru: "А. Износ шин." },
            { es: "B. Sobrecalentar las llantas.", ru: "Б. Перегрев шин." },
            { es: "C. El aquaplaning.\n", ru: "C. Аквапланирование." }
        ]
    },
    {
        text: { es: "Si la calzada está mojada y hay charcos, ¿pueden perder eficacia los frenos?", ru: "Если дорога мокрая и есть лужи, могут ли тормоза потерять эффективность?" },
        correctIndex: 1,
        options: [
            { es: "A. No, al contrario, se mejora la adherencia porque los neumáticos se limpian.", ru: "О. Нет, наоборот, сцепление улучшается, потому что шины очищаются." },
            { es: "B. Sí, porque al mojarse pueden no funcionar eficazmente.", ru: "Б. Да, потому что, намокнув, они могут работать неэффективно." },
            { es: "C. No, porque justamente los frenos sirven para contrarrestar los efectos de la calzada\nresbaladiza.\n", ru: "C. Нет, потому что тормоза как раз и служат для противодействия воздействиям дороги.\nскользкий" }
        ]
    },
    {
        text: { es: "Frente a esta condición climática, ¿se deben encender las luces bajas?", ru: "Стоит ли включать ближний свет в таких погодных условиях?" },
        correctIndex: 0,
        options: [
            { es: "A. Sí, siempre que está disminuida la visibilidad.", ru: "О. Да, когда видимость ограничена." },
            { es: "B. No, porque las luces sólo deben utilizarse por la noche.", ru: "Б. Нет, потому что освещение следует использовать только ночью." },
            { es: "C. Sí, pero sólo en rutas.\n", ru: "C. Да, но только на маршрутах." }
        ],
        image: "fog.jpg"
    },
    {
        text: { es: "Al conducir por un largo lapso de tiempo y en esta condición climática…", ru: "При длительной езде и в таких погодных условиях…" },
        correctIndex: 1,
        options: [
            { es: "A. Es menos probable que aparezca la fatiga, ya que aumenta la atención.", ru: "А. Усталость проявляется реже по мере увеличения внимания." },
            { es: "B. Es necesario descansar con más frecuencia, para evitar la fatiga.", ru: "Б. Необходимо чаще отдыхать, чтобы избежать утомления." },
            { es: "C. No influye en la aparición de fatiga, siempre y cuando se mantenga una velocidad prudente.\n", ru: "C. Не влияет на проявление усталости, пока сохраняется безопасная скорость." }
        ],
        image: "fog.jpg"
    },
    {
        text: { es: "Bajo esta condición climática, ¿es recomendable aumentar la distancia de seguridad y\nreducir la velocidad?", ru: "В таких погодных условиях целесообразно увеличить безопасную дистанцию и\nзамедлить?" },
        correctIndex: 1,
        options: [
            { es: "A. No, al reducir la velocidad, mayor es la proporción de agua en el asfalto.", ru: "О. Нет, чем снижаешь скорость, тем больше доля воды на асфальте." },
            { es: "B. Sí, con lluvia la adherencia es menor.", ru: "Б. Да, в дождь сцепление меньше." },
            { es: "C. No. La distancia de seguridad debe ser siempre la misma\n", ru: "C. Нет. Безопасное расстояние всегда должно быть одинаковым." }
        ],
        image: "fog.jpg"
    },
    {
        text: { es: "Conducir de noche aumenta el riesgo de sufrir un incidente.", ru: "Вождение в ночное время увеличивает риск возникновения дорожно-транспортного происшествия." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "Cuando conduce bajo esta condición climática, ¿a cuánto se debe incrementar la regla de 2\nsegundos en la distancia de seguridad?", ru: "Насколько следует увеличить правило 2 при движении в таких погодных условиях?\nсекунд на безопасном расстоянии?" },
        correctIndex: 0,
        options: [
            { es: "A. A 4 segundos.", ru: "А. 4 секунды." },
            { es: "B. A 3 segundos.", ru: "Б. 3 секунды." },
            { es: "C. A 5 segundos.\n", ru: "С. 5 секунд." }
        ],
        image: "rain2.jpg"
    },
    {
        text: { es: "Al conducir sobre una calzada en estas condiciones, la distancia de frenado será...", ru: "При движении по дороге в таких условиях тормозной путь составит..." },
        correctIndex: 2,
        options: [
            { es: "A. Igual que cuando la calzada se encuentra seca.", ru: "А. То же, что и при сухой дороге." },
            { es: "B. Menor que cuando la calzada se encuentra seca.", ru: "Б. Меньше, чем на сухой дороге." },
            { es: "C. Mayor que cuando la calzada se encuentra seca.\n", ru: "C. Больше, чем на сухой дороге." }
        ],
        image: "rain2.jpg"
    },
    {
        text: { es: "En estas condiciones, ¿una incorrecta regulación de la altura de las luces bajas puede\nproducir encandilamiento?", ru: "В этих условиях возможна неправильная регулировка высоты ближнего света.\nпроизвести ослепление?" },
        correctIndex: 0,
        options: [
            { es: "A. Sí, porque este efecto se produce por cambios bruscos en la intensidad de la luz.", ru: "О. Да, потому что этот эффект создается внезапными изменениями интенсивности света." },
            { es: "B. No, porque este efecto se produce sólo por el uso de la luz alta.", ru: "Б. Нет, потому что этот эффект достигается только за счет использования яркого света." },
            { es: "C. No, porque este efecto se produce en rutas con poca iluminación.\n", ru: "C. Нет, потому что этот эффект возникает на маршрутах с плохим освещением." }
        ],
        image: "dark2.jpg"
    },
    {
        text: { es: "¿Cuál es el límite de velocidad máxima en esta situación", ru: "Какова максимальная скорость в данной ситуации?" },
        correctIndex: 0,
        options: [
            { es: "A. 60 km/h.", ru: "А. 60 км/ч." },
            { es: "B. 80 km/h.", ru: "Б. 80 км/ч." },
            { es: "C. 40 km/h.\n", ru: "С. 40 км/ч." }
        ],
        image: "fog2.jpg"
    },
    {
        text: { es: "Ante la siguiente situación, ¿qué es lo que se recomienda hacer?", ru: "Что рекомендуется сделать в следующей ситуации?" },
        correctIndex: 1,
        options: [
            { es: "A. Utilizar las luces rompeniebla, lo cual es suficiente porque permite ampliar la visibilidad\ndel conductor.", ru: "А. Используйте противотуманные фары, этого достаточно, поскольку они обеспечивают лучшую видимость.\nводителя." },
            { es: "B. Conducir con ambas manos en el volante, reducir la velocidad, aumentar la distancia\nentre vehículos y utilizar las luces correspondientes del vehículo.", ru: "Б. Ездить обеими руками за руль, снизить скорость, увеличить расстояние\nмежду транспортными средствами и используйте соответствующие фары транспортного средства." },
            { es: "C. Detenerse en la banquina hasta que levante el banco de niebla.\n\n", ru: "C. Остановитесь на обочине, пока туман не поднимется." }
        ],
        image: "fog2.jpg"
    },
    {
        text: { es: "Con estas condiciones climáticas, ¿qué luces debe utilizar para poder circular en esta ruta?", ru: "Какие огни следует использовать в таких погодных условиях, чтобы можно было передвигаться по этому маршруту?" },
        correctIndex: 1,
        options: [
            { es: "A. Las luces altas, durante todo el recorrido mientras continúe la niebla.", ru: "А. Дальний свет на протяжении всего маршрута, пока сохраняется туман." },
            { es: "B. Las luces bajas y las rompeniebla (en el caso de tenerlas).", ru: "B. Ближний свет и противотуманные фары (при наличии)." },
            { es: "C. Las luces bajas, las rompenieblas (en caso de tenerlas) y las balizas\n\n", ru: "C. Ближний свет, противотуманные фары (при наличии) и проблесковые маячки." }
        ],
        image: "fog2.jpg"
    },
    {
        text: { es: "¿En qué caso deberán utilizarse estas luces?", ru: "В каком случае следует использовать эти светильники?" },
        correctIndex: 2,
        options: [
            { es: "A. Únicamente de noche y por una vía sin asfaltar.", ru: "А. Только ночью и по грунтовой дороге." },
            { es: "B. Sólo por vías sin banquina.", ru: "Б. Только на дорогах без обочин." },
            { es: "C. En vías afectadas por niebla, en cualquier horario\n", ru: "C. На дорогах, подверженных туману, в любое время." }
        ],
        image: "luces.jpg"
    },
    {
        text: { es: "Si se encuentra en esta vía bajo estas condiciones climáticas, ¿lo más conveniente es\ndetenerse en la banquina?", ru: "Если вы находитесь на этой дороге в таких погодных условиях, лучше ли\nостановиться на плече?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, cuando el banco de niebla es muy denso.", ru: "О. Да, когда туман очень плотный." },
            { es: "B. Sí, siempre y cuando se coloquen las luces altas para ser más visibles.", ru: "Б. Да, при условии, что дальний свет установлен так, чтобы его было лучше видно." },
            { es: "C. No. Si no hay posibilidad de circular, debe alejarse lo más posible de la calzada y de la\nbanquina.\n", ru: "C. Нет. Если передвигаться невозможно, вам следует отойти как можно дальше от дороги и\nплечо." }
        ],
        image: "fog2.jpg"
    },
    {
        text: { es: "La niebla, como factor de riesgo, produce modificaciones en…", ru: "Туман, как фактор риска, вызывает изменения в…" },
        correctIndex: 0,
        options: [
            { es: "A. El campo visual del conductor, su percepción del entorno, la capacidad lumínica del\nvehículo y la adherencia de las cubiertas.", ru: "А. Поле зрения водителя, его восприятие окружающей среды, светосила автомобиля\nАдгезия автомобиля и шин." },
            { es: "B. El campo visual del conductor y la capacidad lumínica del vehículo.", ru: "Б. Поле зрения водителя и светосила автомобиля." },
            { es: "C. Sólo afecta la capacidad lumínica del vehículo.\n", ru: "C. Это влияет только на светосилу автомобиля." }
        ]
    },
    {
        text: { es: "Se deben utilizar balizas mientras se conduce bajo estas condiciones climáticas.", ru: "В таких погодных условиях во время движения следует использовать маяки." },
        correctIndex: 1,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ],
        image: "fog2.jpg"
    },
    {
        text: { es: "En condiciones de viento fuerte, es recomendable realizar los sobrepasos de un camión\ncon una diferencia de velocidad no demasiado elevada.", ru: "В условиях сильного ветра желательно обгонять грузовой автомобиль.\nс не слишком большой разницей в скорости." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "Si ud. circula por la ruta y observa esta situación, debe…", ru: "Если вы едете по маршруту и ​​наблюдаете такую ​​ситуацию, вы должны…" },
        correctIndex: 2,
        options: [
            { es: "A. Aumentar la velocidad para sobrepasar al animal rápidamente", ru: "А. Увеличьте скорость, чтобы быстрее обогнать животное." },
            { es: "B. Usar la bocina para ahuyentar al animal y mantener su velocidad.", ru: "Б. Используйте рог, чтобы отпугнуть животное и сохранить его скорость." },
            { es: "C. Reducir la velocidad y si es necesario detenerse.\n", ru: "C. Снизьте скорость и при необходимости остановитесь." }
        ],
        image: "animales.jpg"
    },
    {
        text: { es: "¿Es seguro conducir con este tipo de calzado?", ru: "Безопасно ли ездить в такой обуви?" },
        correctIndex: 2,
        options: [
            { es: "A. Es indistinto mientras que no resbalen.", ru: "А. Нечетко, пока они не скользят." },
            { es: "B. Sólo puede verse afectada la conducción en viajes largos.", ru: "Б. На вождение могут повлиять только длительные поездки." },
            { es: "C. No, sólo un calzado sujeto al pie brinda seguridad en la conducción.\n", ru: "C. Нет, безопасность при вождении обеспечивает только обувь, закрепленная на ноге." }
        ],
        image: "pie.jpg"
    },
    {
        text: { es: "Si el conductor de un vehículo circula con las balizas encendidas, toca repetidamente la\nbocina y el acompañante saca el brazo agitando un pañuelo. ¿Qué está indicando?", ru: "Если водитель транспортного средства едет с включенными маячками, несколько раз коснитесь\nгудит, и пассажир вытягивает руку, размахивая носовым платком. Что это означает?" },
        correctIndex: 1,
        options: [
            { es: "A. Que el vehículo tiene un desperfecto.", ru: "А. Автомобиль имеет дефект." },
            { es: "B. Que se encuentra en emergencia, transportando a una persona en grave estado de salud.", ru: "Б. То есть в экстренных случаях, перевозка человека в тяжелом состоянии здоровья." },
            { es: "C. Ambas respuestas, la A y la B, son correctas\n", ru: "C. Оба ответа А и Б верны." }
        ]
    },
    {
        text: { es: "Si al conducir por una autopista advierte que el vehículo presenta una falla grave, pero a\npesar de ella puede seguir circulando; ¿qué se recomienda hacer en estos casos?", ru: "Если при движении по шоссе вы заметили, что автомобиль имеет серьезную неисправность, но\nНесмотря на это, он может продолжать циркулировать; Что рекомендуется делать в этих случаях?" },
        correctIndex: 1,
        options: [
            { es: "A. Seguir circulando por la autopista pero por el carril de desaceleración, destinado a los\nvehículos lentos.", ru: "А. Продолжайте движение по шоссе, но по полосе замедления, предназначенной для\nмедленные транспортные средства." },
            { es: "B. Circular por el carril derecho y en la próxima salida abandonar la autopista para llamar\nal auxilio del vehículo.", ru: "Б. Двигайтесь по правой полосе и на следующем съезде выйдите с шоссе, чтобы позвонить\nна помощь автомобилю." },
            { es: "C. Continuar a baja velocidad, manteniéndose en el carril, independientemente de cuál\nfuera.\n", ru: "C. Продолжайте движение на низкой скорости, оставаясь на полосе движения, независимо от того, на какой полосе движения.\nвне." }
        ]
    },
    {
        text: { es: "En este tipo de vía, ¿está permitido remolcar con su automóvil particular a otro que se\nencuentra descompuesto?", ru: "На этом типе дорог разрешено ли буксировать другой автомобиль своим личным автомобилем,\nнайти сломанный?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, ya que es riesgoso que quede detenido pero sólo puede hacerse hasta el lugar más\npróximo donde pueda quedar inmovilizado.", ru: "О. Да, так как задерживать рискованно, но это можно сделать только в самом крайнем месте.\nблизко к месту, где его можно обездвижить." },
            { es: "B. Sí, pero sólo si soy titular de una licencia que autoriza a conducir vehículos con remolque.", ru: "Б. Да, но только если у меня есть права, разрешающие мне управлять транспортными средствами с прицепом." },
            { es: "C. No, sólo pueden hacerlo los vehículos autorizados a tal fin.\n", ru: "C. Нет, это могут делать только транспортные средства, уполномоченные для этой цели." }
        ],
        image: "via6.jpg"
    },
    {
        text: { es: "¿A qué se denomina conducción preventiva?", ru: "Что называется профилактическим вождением?" },
        correctIndex: 1,
        options: [
            { es: "A. A controlar el buen funcionamiento del vehículo, los niveles de combustible, aceite e\ninflado de neumáticos.", ru: "А. Для проверки исправности автомобиля, уровня топлива, масла и\nнакачка шин." },
            { es: "B. A adoptar conductas cautelosas al conducir, que consideran la responsabilidad por los\nactos que se llevan a cabo y a anticipar la conducta de los demás.", ru: "Б. Придерживать осторожное поведение при вождении, предполагающее ответственность за\nсовершаемые действия и предвидеть поведение других." },
            { es: "C. A realizar cursos viales cada seis meses.\n", ru: "C. Проходить дорожные курсы каждые шесть месяцев." }
        ]
    },
    {
        text: { es: "Una conducción preventiva o anticipada prevé que todos podemos cometer errores, a pesar\nde conocer la normativa y la concientización gubernamental.", ru: "Превентивное или упреждающее вождение предполагает, что мы все можем совершать ошибки, несмотря на\nзнать правила и осведомленность правительства." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "¿A qué se denomina conducción eficiente?", ru: "Что называется эффективным вождением?" },
        correctIndex: 0,
        options: [
            { es: "A. A una conducción que disminuya los riesgos de seguridad vial y logre un menor consumo\nde combustible.", ru: "A. Вождение, снижающее риски для безопасности дорожного движения и позволяющее снизить потребление электроэнергии\nтоплива." },
            { es: "B. A una conducción que logre llegar a destino en el menor tiempo posible.", ru: "Б. Вождение, позволяющее добраться до места назначения в кратчайшие сроки." },
            { es: "C. A una conducción que mantenga durante todo el trayecto la misma velocidad.\n", ru: "C. Вождение с одинаковой скоростью на протяжении всего пути." }
        ]
    },
    {
        text: { es: "Si los espejos retrovisores de su vehículo están bien orientados, igualmente es posible que\nse produzcan puntos ciegos cuando observe por los mismos", ru: "Если зеркала заднего вида вашего автомобиля ориентированы правильно, все равно возможно, что\nслепые пятна возникают, когда вы смотрите сквозь них" },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "¿Cómo se pueden reducir los puntos ciegos al conducir un vehículo?", ru: "Как уменьшить слепые зоны при вождении автомобиля?" },
        correctIndex: 2,
        options: [
            { es: "A. Acomodar correctamente los espejos retrovisores antes de iniciar la marcha. Mientras\nse circula, además de revisar los espejos retrovisores, utilizar la visión periférica dando\nvistazos por encima de los hombros cuando sea necesario.", ru: "А. Перед началом поездки правильно отрегулируйте зеркала заднего вида. Пока\nза рулем, помимо проверки зеркал заднего вида, используйте периферийное зрение, позволяющее\nоглядывается через плечо, когда это необходимо." },
            { es: "B. Antes de realizar una maniobra se debe disminuir la velocidad de circulación, colocar\nla luz de giro y mirar por los espejos realizando un pequeño movimiento corporal hacia\nadelante para ampliar el ángulo de visión.", ru: "Б. Перед выполнением маневра необходимо снизить скорость движения, поставить\nвключите поворотник и посмотрите в зеркала, сделав небольшое движение телом в сторону\nвперед, чтобы расширить угол обзора." },
            { es: "C. Ambas respuestas, A y B, son correctas.\n", ru: "C. Оба ответа А и Б верны." }
        ]
    },
    {
        text: { es: "¿A qué se llama “Punto Ciego”?", ru: "Что называется «слепым пятном»?" },
        correctIndex: 0,
        options: [
            { es: "A. Al área de visión del entorno, a la que el conductor no tiene acceso ya sea de manera\ndirecta o porque los espejos retrovisores no la reflejan.", ru: "А. К зоне просмотра окружающей среды, к которой водитель тоже не имеет доступа\nнапрямую или потому, что зеркала заднего вида не отражают его." },
            { es: "B. Sólo al área de visión que no es cubierta por los espejos retrovisores.", ru: "Б. Только в ту зону обзора, которая не закрыта зеркалами заднего вида." },
            { es: "C. Al punto imaginario ubicado en el horizonte de una ruta.\n", ru: "C. К воображаемой точке, расположенной на горизонте маршрута." }
        ]
    },
    {
        text: { es: "Para realizar una conducción segura, ¿cuándo es recomendable verificar la orientación de\nlos espejos retrovisores?", ru: "Для безопасного вождения, когда рекомендуется проверять ориентацию\nзеркала заднего вида?" },
        correctIndex: 0,
        options: [
            { es: "A. Antes de iniciar la marcha.", ru: "А. Перед началом марша." },
            { es: "B. Durante la conducción, para poder hacer una prueba real.", ru: "Б. Во время вождения иметь возможность пройти настоящий тест." },
            { es: "C. Con el vehículo inmovilizado y el conductor fuera del mismo.\n", ru: "C. Транспортное средство обездвижено, а водитель находится вне него." }
        ]
    },
    {
        text: { es: "Indique cuál de estas imágenes muestra la manera correcta de colocar el espejo retrovisor:", ru: "Укажите, на каком из этих изображений показан правильный способ крепления зеркала заднего вида:" },
        correctIndex: 0,
        options: [
            { es: "A. Imagen A.", ru: "А. Изображение А." },
            { es: "B. Imagen B.", ru: "Б. Изображение Б." },
            { es: "C. Ambas respuestas, la A y la B, son correctas.\n", ru: "C. Оба ответа А и Б верны." }
        ],
        image: "espejo.jpg"
    },
    {
        text: { es: "Todos los cristales de un vehículo deben garantizar visibilidad...", ru: "Все окна в транспортном средстве должны обеспечивать видимость..." },
        correctIndex: 1,
        options: [
            { es: "A. Solamente de adentro del automóvil hacia afuera.", ru: "А. Только изнутри машины наружу." },
            { es: "B. Desde adentro hacia fuera y de afuera hacia adentro del vehículo.", ru: "Б. Изнутри наружу и снаружи внутрь автомобиля." },
            { es: "C. El único cristal que debe garantizar plena y total visibilidad es el parabrisas.\n", ru: "C. Единственное стекло, которое должно гарантировать полную видимость, — это лобовое стекло." }
        ]
    },
    {
        text: { es: "¿Qué se entiende por habitáculo?", ru: "Что подразумевается под кабиной?" },
        correctIndex: 0,
        options: [
            { es: "A. Al espacio a ser ocupado por el conductor y los pasajeros.", ru: "А. К месту, занимаемому водителем и пассажирами." },
            { es: "B. Al lugar en el cual se transporta el equipaje (Baúl).", ru: "Б. К месту перевозки багажа (Багажник)." },
            { es: "C. Comprende a todo el vehículo en general.\n", ru: "C. Сюда входит все транспортное средство в целом." }
        ]
    },
    {
        text: { es: "¿Cómo deben encontrarse los neumáticos para comprobar la correcta presión de aire?", ru: "Как следует располагать шины, чтобы проверить правильное давление воздуха?" },
        correctIndex: 0,
        options: [
            { es: "Fríos.", ru: "Холодный." },
            { es: "Calientes.", ru: "Горячий." },
            { es: "Es indistinto, al ser de caucho se mantienen aislados de la temperatura.\n", ru: "Они неразборчивы, поскольку изготовлены из резины, они остаются изолированными от температуры." }
        ]
    },
    {
        text: { es: "¿Cuál es la correcta presión de los neumáticos de un automóvil particular?", ru: "Какое правильное давление в шинах для частного автомобиля?" },
        correctIndex: 1,
        options: [
            { es: "A. 28 lbs.", ru: "А. 28 фунтов." },
            { es: "B. La que indique el manual del usuario de ese automóvil.", ru: "Б. Тот, который указан в руководстве пользователя данного автомобиля." },
            { es: "C. 30 lbs.\n", ru: "С. 30 фунтов." }
        ]
    },
    {
        text: { es: "Si al circular se presenta la siguiente situación, ¿cuál es la acción que se recomienda\nrealizar?", ru: "Если во время вождения возникает следующая ситуация, каковы рекомендуемые действия?\nвыполнять?" },
        correctIndex: 2,
        options: [
            { es: "A. Frenar inmediatamente.", ru: "А. Немедленно затормозите." },
            { es: "B. Desacelerar rápidamente y frenar.", ru: "B. Быстро замедлите движение и затормозите." },
            { es: "C. Desacelerar lentamente y sujetar el volante.\n", ru: "C. Медленно замедлите ход и удерживайте рулевое колесо." }
        ],
        image: "pop.jpg"
    },
    {
        text: { es: "Si el sistema de amortiguación delantero de su vehículo se encuentra en mal estado,\n¿puede afectar esta anomalía la conducción?", ru: "Если система переднего амортизатора вашего автомобиля находится в плохом состоянии,\nМожет ли эта аномалия повлиять на вождение?" },
        correctIndex: 1,
        options: [
            { es: "A. No, porque al ser el sistema de suspensión delantero el deteriorado, éste no influirá en\nla conducción.", ru: "О. Нет, потому что, поскольку система передней подвески повреждена, это не повлияет на\nвождение." },
            { es: "B. Sí, puede afectar al correcto control del vehículo.", ru: "Б. Да, это может повлиять на правильность управления автомобилем." },
            { es: "C. No, porque si se encuentra correctamente la suspensión trasera, ésta asegurará el\ncontacto adecuado de las ruedas con la calzada.\n", ru: "C. Нет, потому что если задняя подвеска расположена правильно, она обеспечит\nдостаточный контакт колес с дорогой." }
        ]
    },
    {
        text: { es: "Según la Ley N° 24.449, ¿qué ítem enumera los elementos de seguridad obligatorios que\nse deben llevar en un vehículo?", ru: "Согласно Закону № 24449, в каком пункте перечислены обязательные элементы безопасности, которые\nСтоит ли их возить в машине?" },
        correctIndex: 1,
        options: [
            { es: "A. Los elementos A, B y D.", ru: "А. Элементы А, В и D." },
            { es: "B. Los elementos B, C y D.", ru: "Б. Элементы Б, С и D." },
            { es: "C. Los elementos A, D y E.\n", ru: "C. Элементы A, D и E." }
        ],
        image: "items.jpg"
    },
    {
        text: { es: "El siguiente elemento de seguridad, está correctamente ubicado.", ru: "Следующий элемент безопасности расположен правильно." },
        correctIndex: 1,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ],
        image: "matafuegos.jpg"
    },
    {
        text: { es: "El siguiente elemento de seguridad, está correctamente ubicado", ru: "Следующий элемент безопасности расположен правильно" },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ],
        image: "matafuegos2.jpg"
    },
    {
        text: { es: "¿En qué ocasiones se permite el uso de la bocina?", ru: "В каких случаях разрешено использование звукового сигнала?" },
        correctIndex: 0,
        options: [
            { es: "A. Sólo para advertir una situación potencialmente de peligro.", ru: "А. Только для предупреждения о потенциально опасной ситуации." },
            { es: "B. Sólo para advertir de un sobrepaso.", ru: "Б. Только для предупреждения о перерегулировании." },
            { es: "C. Ambas respuestas, la A y la B, son incorrectas.\n", ru: "C. Оба ответа А и Б неверны." }
        ]
    },
    {
        text: { es: "Los objetos sueltos como lentes, celular, llaves o similares resultan muy peligrosos en caso\nde incidentes o maniobras bruscas, porque pueden ocasionar una lesión grave producto de\nla energía cinética que poseen.", ru: "Незакрепленные предметы, такие как очки, мобильные телефоны, ключи и т.п., очень опасны в случае, если\nпроисшествия или внезапные маневры, поскольку они могут привести к серьезным травмам в результате\nкинетическая энергия, которой они обладают." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "Al transportar cualquier elemento, éste debe ubicarse de modo que no perturbe la\nvisibilidad, afecte peligrosamente las condiciones aerodinámicas del vehículo, oculte luces\no sobresalga de los límites permitidos.", ru: "При транспортировке любого предмета его необходимо располагать так, чтобы он не мешал\nвидимость, опасно влиять на аэродинамические условия автомобиля, загораживать фары\nили превышает допустимые пределы." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ]
    },
    {
        text: { es: "¿En qué parte del vehículo es conveniente poner el equipaje?", ru: "Где в автомобиле удобно разместить багаж?" },
        correctIndex: 0,
        options: [
            { es: "A. Lo más pesado en el fondo del baúl, cerca del centro del auto. Eso ayuda a la estabilidad\ndireccional y al comportamiento en las curvas.", ru: "А. Самое тяжелое — внизу багажника, ближе к центру машины. Это помогает добиться стабильности.\nповедение при движении и поворотах." },
            { es: "B. Lo más pesado en el techo del vehículo, sujeto con sogas. Eso ayuda al centro de gravedad.", ru: "Б. Самый тяжелый предмет на крыше автомобиля, закрепленный тросами. Это помогает центру тяжести." },
            { es: "C. Lo más pesado en los asientos traseros (si es que se viaja sin ocupantes en esa zona).\nEso ayuda a la estabilidad direccional.\n", ru: "C. Самый тяжелый на задних сиденьях (при поездке без пассажиров в этом месте).\nЭто помогает обеспечить курсовую устойчивость." }
        ]
    },
    {
        text: { es: "¿Quién es el responsable frente a la autoridad de control, si uno de los pasajeros del\nautomóvil no lleva puesto el cinturón de seguridad?", ru: "Кто несет ответственность перед контролирующим органом, если один из пассажиров\nмашина не пристегнута ремнем безопасности?" },
        correctIndex: 2,
        options: [
            { es: "A. El tomador del seguro.", ru: "А. Страхователь." },
            { es: "B. El pasajero, si es mayor de edad.", ru: "Б. Пассажир, если он достиг совершеннолетия." },
            { es: "C. El conductor.\n", ru: "С. Водитель." }
        ]
    },
    {
        text: { es: "Este elemento de seguridad pasiva sirve para reducir el daño producido a los ocupantes de\nun vehículo al momento de un siniestro.", ru: "Этот элемент пассивной безопасности служит для уменьшения ущерба, причиняемого пассажирам автомобиля.\nтранспортное средство в момент ДТП." },
        correctIndex: 0,
        options: [
            { es: "Verdadero.", ru: "ИСТИННЫЙ." },
            { es: "Falso.\n", ru: "Фальшивый." }
        ],
        image: "air.jpg"
    },
    {
        text: { es: "Este elemento de seguridad...", ru: "Этот элемент безопасности..." },
        correctIndex: 1,
        options: [
            { es: "A. Permite prescindir del uso del cinturón de seguridad.", ru: "А. Позволяет отказаться от использования ремня безопасности." },
            { es: "B. Complementa el uso del cinturón de seguridad.", ru: "Б. Дополняет использование ремней безопасности." },
            { es: "C. Es incompatible con el uso del cinturón de seguridad.\n", ru: "C. Несовместимо с использованием ремня безопасности." }
        ],
        image: "air.jpg"
    },
    {
        text: { es: "Durante un siniestro, si el conductor del vehículo no lleva puesto el cinturón de seguridad,\nel airbag...", ru: "Во время ДТП, если водитель транспортного средства не пристегнут ремнем безопасности,\nподушка безопасности..." },
        correctIndex: 2,
        options: [
            { es: "A. Le salvará la vida ya que puede sustituir al cinturón de seguridad.", ru: "А. Это спасет вам жизнь, поскольку может заменить ремень безопасности." },
            { es: "B. Evitará que sufra lesiones, siempre y cuando el siniestro se produzca a menos de 80\nkm/h.", ru: "B. Это защитит вас от травм, если авария произошла на скорости менее 80°.\nкм/ч." },
            { es: "C. Puede provocar lesiones graves.\n", ru: "C. Может привести к серьезной травме." }
        ]
    },
    {
        text: { es: "¿Es correcta la colocación del dispositivo de retención infantil en este vehículo?", ru: "Правильно ли установлено детское удерживающее устройство в этом автомобиле?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, salvo en rutas nacionales.", ru: "О. Да, за исключением национальных маршрутов." },
            { es: "B. Sí, siempre y cuando esté debidamente ajustado.", ru: "Б. Да, если он правильно отрегулирован." },
            { es: "C. No, ya que estos dispositivos deben ir colocados en los asientos traseros.\n", ru: "C. Нет, поскольку эти устройства необходимо размещать на задних сиденьях." }
        ],
        image: "baby.jpg"
    },
    {
        text: { es: "En la siguiente imagen, ¿es correcta la colocación del dispositivo de retención infantil para\nun niño de 7 años?", ru: "На следующем изображении правильно ли установлено детское удерживающее устройство?\nмальчик 7 лет?" },
        correctIndex: 1,
        options: [
            { es: "A. Sí, ya que se encuentra bien ajustado y en el asiento trasero.", ru: "А. Да, поскольку он хорошо отрегулирован и находится на заднем сиденье." },
            { es: "B. No, ya que la orientación “a contra marcha” de los SRI es sólo para los grupos 0 y 0+ y 1\nde SRI según indique su fabricante y este niño supera la edad para esos grupos.", ru: "Б. Нет, поскольку «обратная» ориентация СРС есть только для групп 0 и 0+ и 1\nCRS, как указано его производителем, и этот ребенок не соответствует возрасту этой группы." },
            { es: "C. Sí, ya que la orientación “a contra marcha” reduce el efecto “latigazo” en caso de un\nsiniestro.\n", ru: "C. Да, поскольку ориентация «назад» снижает эффект «хлыстовой травмы» в случае\nзловещий" }
        ],
        image: "nene.jpg"
    },
    {
        text: { es: "¿Es correcta la manera en que utiliza el Sistema de Retención Infantil (SRI) esta niña?", ru: "Правильно ли эта девушка использует детскую удерживающую систему (CRS)?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, ya que se encuentra sentada en un SRI, en el asiento trasero.", ru: "О. Да, поскольку она сидит в CRS на заднем сиденье." },
            { es: "B. No, ya que la niña debería ubicarse “a contra marcha” para reducir el efecto “latigazo”.", ru: "Б. Нет, поскольку девочку следует расположить «спинкой вперед», чтобы уменьшить эффект «хлыстовой травмы»." },
            { es: "C. No, ya que la niña no utiliza el cinturón de seguridad del SRI.\n", ru: "C. Нет, поскольку девушка не пристегивается ремнем безопасности CRS." }
        ],
        image: "nena.jpg"
    },
    {
        text: { es: "El apoyacabeza está correctamente ubicado en función del conductor.", ru: "Подголовник расположен правильно для водителя." },
        correctIndex: 0,
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No\n", ru: "Нет" }
        ],
        image: "head.jpg"
    },
    {
        text: { es: "¿Es obligatoria la utilización de este elemento en todos los asientos del automóvil?", ru: "Обязательно ли использование этого элемента во всех автокреслах?" },
        correctIndex: 0,
        options: [
            { es: "A. Sí. Lo establece la normativa para evitar lesiones graves en la zona cervical.", ru: "А. Да. Это установлено нормативными актами во избежание серьезных травм шейной области." },
            { es: "B. No en todos, para los asientos traseros no cumplen ninguna función.", ru: "Б. Не во всех, для задних сидений они не выполняют никакой функции." },
            { es: "C. No, ya que no forma parte de la seguridad activa ni pasiva de los vehículos\n", ru: "C. Нет, поскольку это не является частью активной или пассивной безопасности транспортных средств." }
        ],
        image: "headseat.jpg"
    },
    {
        text: { es: "Frente a un siniestro, ¿qué puede evitar este elemento si está correctamente ubicado?", ru: "Что может предотвратить этот элемент в случае аварии, если он правильно расположен?" },
        correctIndex: 1,
        options: [
            { es: "A. Nada en especial, dado que sólo es un elemento de confort.", ru: "О. Ничего особенного, поскольку это всего лишь элемент комфорта." },
            { es: "B. Lesiones en la zona cervical.", ru: "Б. Травмы шейной области." },
            { es: "C. Lesiones en el tórax.\n", ru: "C. Травмы грудной клетки." }
        ],
        image: "headseat.jpg"
    },
    {
        text: { es: "¿Todos los ocupantes del vehículo viajan de manera correcta?", ru: "Все ли пассажиры автомобиля едут правильно?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, ya que la obligación del uso del cinturón de seguridad alcanza sólo al conductor", ru: "О. Да, поскольку обязанность пользоваться ремнем безопасности распространяется только на водителя." },
            { es: "B. Sí, ya que la obligación del uso del cinturón de seguridad alcanza sólo a las personas que\nse trasladen en los asientos delanteros.", ru: "Б. Да, поскольку обязанность пользоваться ремнем безопасности распространяется только на людей, которые\nпересядьте на передние сиденья." },
            { es: "C. No, porque la obligación del uso del cinturón de seguridad es para todas las personas\ntransportadas.\n", ru: "C. Нет, поскольку обязанность пользоваться ремнем безопасности распространяется на всех людей.\nперевезено." }
        ],
        image: "people.jpg"
    },
    {
        text: { es: "Luego de un largo viaje en ruta, realizó una parada y le faltan muy pocos kilómetros para\nllegar a destino, ¿es necesario que todos los ocupantes vuelvan a ponerse el cinturón de\nseguridad?", ru: "После долгой поездки он сделал остановку, и ему осталось проехать совсем немного километров.\nдостигли места назначения, необходимо ли всем пассажирам снова пристегнуть ремни безопасности?\nбезопасность?" },
        correctIndex: 2,
        options: [
            { es: "A. No, sólo es obligatorio para los que se ubiquen en los asientos delanteros.", ru: "О. Нет, это обязательно только для тех, кто сидит на передних сиденьях." },
            { es: "B. No, porque se está por llegar a destino.", ru: "Б. Нет, потому что пункт назначения вот-вот будет достигнут." },
            { es: "C. Sí, porque su uso es obligatorio para todos los ocupantes.\n", ru: "C. Да, потому что его использование является обязательным для всех жильцов." }
        ]
    },
    {
        text: { es: "¿Cuál de estas imágenes muestra el uso adecuado del cinturón de seguridad durante el\nembarazo?", ru: "На каком из этих изображений показано правильное использование ремня безопасности во время вождения?\nбеременность?" },
        correctIndex: 1,
        options: [
            { es: "A. Imagen A.", ru: "А. Изображение А." },
            { es: "B. Imagen B.\n", ru: "Б. Изображение Б." }
        ],
        image: "embarazada.jpg"
    },
    {
        text: { es: "¿Esta persona tiene el cinturón correctamente colocado?", ru: "Правильно ли пристегнут этот человек ремнем безопасности?" },
        correctIndex: 0,
        options: [
            { es: "A. No, porque pasa por el abdomen y debería hacerlo por los huesos de la cadera.", ru: "О. Нет, потому что он проходит через брюшную полость и должен проходить через тазовые кости." },
            { es: "B. No, porque pasa por el abdomen y debería hacerlo por los muslos.", ru: "Б. Нет, потому что он проходит через живот и должен проходить через бедра." },
            { es: "C. Sí, porque pasa por la clavícula y el abdomen.\n", ru: "C. Да, потому что он проходит через ключицу и живот." }
        ],
        image: "cinto.jpg"
    },
    {
        text: { es: "Los ocupantes de este vehículo ¿viajan de manera segura?", ru: "Безопасно ли передвигаются пассажиры этого автомобиля?" },
        correctIndex: 2,
        options: [
            { es: "A. Sí, ya que las personas se encuentran con cinturón de seguridad.", ru: "О. Да, поскольку люди пристегнуты ремнями безопасности." },
            { es: "B. No, ya que por normativa no está permitido trasladar mascotas en un automóvil particular.", ru: "Б. Нет, поскольку постановлением запрещено перевозить домашних животных в личном автомобиле." },
            { es: "C. No, ya que las mascotas deben ser transportadas en los asientos traseros sujetos con\narnés o sistema de retención correspondiente.\n", ru: "C. Нет, поскольку домашних животных необходимо перевозить на задних сиденьях, закрепленных\nсоответствующие ремни безопасности или удерживающая система." }
        ],
        image: "perro.jpg"
    },
    {
        text: { es: "El dispositivo de airbag de un vehículo constituye un elemento de seguridad de tipo Activa", ru: "Подушка безопасности автомобиля представляет собой элемент безопасности типа Activa." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "La seguridad Activa consiste", ru: "Активная безопасность состоит" },
        correctIndex: 2,
        options: [
            { es: "a) Reducir al mínimo los daños que se pueden producir cuando acontece un sienestro.", ru: "а) Минимизировать ущерб, который может возникнуть в случае аварии." },
            { es: "b) Compone el conjunto de soluciones técnicas y el contenido de los elementos que hacen\ndistendida la vida a bordo del vehículo.", ru: "б) Составляет совокупность технических решений и содержание элементов, составляющих\nнепринужденная жизнь на борту автомобиля." },
            { es: "c) Está orientada a evitar al máximo los siniestros viales y comprende el conjunto de todos\naquellos elementos que contribuyen a propocionar una mayor eficacia en la conducción\ngarantizando respuestas eficaces.\n", ru: "в) Он направлен на максимальное предотвращение дорожно-транспортных происшествий и включает в себя все из них.\nте элементы, которые способствуют обеспечению большей эффективности вождения\nгарантируя эффективное реагирование." }
        ]
    },
    {
        text: { es: "La seguridad Pasiva consiste", ru: "Пассивная безопасность состоит" },
        correctIndex: 1,
        options: [
            { es: "a) Reducir al mínimo los daños que se pueden producir cuando acontece un sienestro.", ru: "а) Минимизировать ущерб, который может возникнуть в случае аварии." },
            { es: "b) Compone el conjunto de soluciones técnicas y el contenido de los elementos que hacen\ndistendida la vida a bordo del vehículo.", ru: "б) Составляет совокупность технических решений и содержание элементов, составляющих\nнепринужденная жизнь на борту автомобиля." },
            { es: "c) Está orientada a evitar al máximo los siniestros viales y comprende el conjunto de todos\naquellos elementos que contribuyen a propocionar una mayor eficacia en la conducción\ngarantizando respuestas eficaces.\n", ru: "в) Он направлен на максимальное предотвращение дорожно-транспортных происшествий и включает в себя все из них.\nте элементы, которые способствуют обеспечению большей эффективности вождения\nгарантируя эффективное реагирование." }
        ]
    },
    {
        text: { es: "Definición de Automóvil: el automotor para el transporte de personas de hasta ocho\nplazas (excluido conductor) con cuatro o más ruedas, y los de tres ruedas que exceda los\nmil quinientos kg de peso;", ru: "Определение автомобиля: автомобиль для перевозки людей до восьми человек.\nсиденья (кроме водителя) с четырьмя или более колесами, а также сиденья с тремя колесами, превышающими\nодна тысяча пятьсот кг веса;" },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Además de ser trasladados en el asiento trasero del vehículo, deberán ubicarse en el\ndispositivo de retención infantil correspondiente:", ru: "Помимо перевозки на заднем сиденье автомобиля, их необходимо поместить в\nсоответствующее детское удерживающее устройство:" },
        correctIndex: 2,
        options: [
            { es: "a) los menores de 2 años", ru: "а) дети до 2 лет" },
            { es: "b) Los menores de 3 años", ru: "б) Дети до 3 лет" },
            { es: "c) Los menores de 4 años\n", ru: "в) Дети до 4 лет" }
        ]
    },
    {
        text: { es: "Los faros delanteros deben ser:", ru: "Фары должны быть:" },
        correctIndex: 1,
        options: [
            { es: "a) De luz blanca únicamente", ru: "а) Только белый свет" },
            { es: "b) De luz blanca o amarilla indistintamente", ru: "б) Белый или желтый свет без различия" },
            { es: "c) De luz amarilla únicamente\n", ru: "в) Только желтый свет" }
        ]
    },
    {
        text: { es: "Los faros delanteros:", ru: "Фары:" },
        correctIndex: 2,
        options: [
            { es: "a) No indican sentido de marcha", ru: "а) Они не указывают направление движения" },
            { es: "b) Sólo indican el sentido de marcha si son amarillas", ru: "б) Они указывают направление движения только в том случае, если они желтые." },
            { es: "c) Indican el sentido de marcha \n", ru: "в) Они указывают направление движения." }
        ]
    },
    {
        text: { es: "Las luces de posición traseras deben ser:", ru: "Задние габаритные огни должны быть:" },
        correctIndex: 2,
        options: [
            { es: "a) De color blanco", ru: "а) белого цвета" },
            { es: "b) De color blanco o rojo indistintamente", ru: "б) Белый или красный неясно" },
            { es: "c) De color rojo \n", ru: "в) Красный" }
        ]
    },
    {
        text: { es: "La luz de retroceso debe ser:", ru: "Резервный свет должен быть:" },
        correctIndex: 1,
        options: [
            { es: "a) De color amarillo", ru: "а) желтого цвета" },
            { es: "b) De color blanco", ru: "б) Белый" },
            { es: "c) De color rojo\n", ru: "в) Красный" }
        ]
    },
    {
        text: { es: "La profundidad del dibujo del neumático debe tener como mínimo", ru: "Глубина протектора шины должна быть не менее" },
        correctIndex: 1,
        options: [
            { es: "a) 1,4 ml", ru: "а) 1,4 мл" },
            { es: "b) 1,6 ml.", ru: "б) 1,6 мл." },
            { es: "c) 1,8 ml\n", ru: "в) 1,8 мл" }
        ]
    },
    {
        text: { es: "Que es el aquaplanning", ru: "Что такое аквапланирование" },
        correctIndex: 1,
        options: [
            { es: "a) Es una película de agua que se forma entre las cubiertas y el guardabarros del vehíuclo.", ru: "а) Это водяная пленка, которая образуется между шинами и крылом автомобиля." },
            { es: "b) Es una película de agua que se forma debajo de las cubiertas.", ru: "б) Под одеялом образуется водная пленка." },
            { es: "c) Es una película de agua que se forma por encima de las cubiertas. \n", ru: "в) Над покровами образуется водная пленка." }
        ]
    },
    {
        text: { es: "Las señales de demarcación horizontal longitudinales blancas separan las corrientes\nde tránsito en dirección opuesta. ", ru: "Белые продольные горизонтальные знаки разграничения отдельных ручьев\nдвижение в противоположном направлении." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Las señales de demarcación horizontal longitudinales blancas delimitan los carriles\nde ciruclación y tienen carácter permisivo para cambiar de carril. ", ru: "Белые продольные горизонтальные разметочные знаки разграничивают полосы движения.\nдвижения и носят разрешительный характер для смены полосы движения." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Las señales de demarcación horizontal blancas de trazo intermitente delimitan los\ncarriles de ciruclación y tienen carácter prohibitivo para cambiar de carril. ", ru: "Прерывистые белые горизонтальные демаркационные знаки ограничивают территорию.\nполосы движения и запрещают перестраиваться." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Existen tres (3) tipos de desgastes de los neumáticos. En el centro, en los talones y el\nanormal rápido. ", ru: "Существует три (3) типа износа шин. В центре, на пятках и\nненормальная быстрота." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "En las vías reguladas por semáforos, los vehículos deben:", ru: "На дорогах, регулируемых светофорами, транспортные средства обязаны:" },
        correctIndex: 0,
        options: [
            { es: "a) Con luz roja, detenerse antes de la línea marcada a tal efecto o de la senda peatonal,\nevitando luego cualquier movimiento", ru: "а) на красный свет остановиться перед размеченной для этой цели линией или пешеходной дорожкой,\nзатем избегая любого движения" },
            { es: "b) Con luz roja, detenerse sobre la línea marcada a tal efecto o de la senda peatonal,\nevitando luego cualquier movimiento.", ru: "б) на красный свет остановиться на размеченной для этого линии или на пешеходной дорожке,\nзатем избегайте любого движения." },
            { es: "c) Con luz roja, detenerse antes de la línea marcada a tal efecto o de la senda peatonal,\nrealizando movimientos hasta que se ponga la luz verde.\n", ru: "в) на красный свет остановиться перед размеченной для этой цели линией или пешеходной дорожкой,\nделая движения до тех пор, пока не загорится зеленый свет." }
        ]
    },
    {
        text: { es: "Los amortiguadores tienen como función proporcionar seguridad y confort durante la\nconducción, aportando estabilidad al vehículo. ", ru: "Амортизаторы имеют функцию обеспечения безопасности и комфорта во время движения.\nвождение автомобиля, обеспечивая устойчивость автомобиля." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "El uso correcto del apoya cabezas en un vehículo es:", ru: "Правильное использование подголовника в автомобиле заключается в следующем:" },
        correctIndex: 2,
        options: [
            { es: "a) Muy abajo, donde la parte saliente quede a la altura del cuello del usuario.", ru: "а) Очень низкий, когда выступающая часть находится на высоте шеи пользователя." },
            { es: "b) Muy atrás en relación con la posición de la cabeza.", ru: "б) Очень далеко назад по отношению к положению головы." },
            { es: "c) La distancia entre el apoya cabezas y la nunca del usuario no debe ser mayor a 5 cm\n", ru: "в) Расстояние между подголовником и головой пользователя не должно превышать 5 см." }
        ]
    },
    {
        text: { es: "El tiempo apróximado de recuperación por la ingesta de 400 cm3 de bebida alocholica\nes...", ru: "Примерное время восстановления после употребления 400 см3 алкогольного напитка\nэто..." },
        correctIndex: 1,
        options: [
            { es: "a) de 2 a 3 hs.", ru: "а) 2-3 часа." },
            { es: "b) de 2 a 4 hs.", ru: "б) от 2 до 4 часов." },
            { es: "c) de 3 a 5 hs. \n", ru: "в) от 3 до 5 часов." }
        ]
    },
    {
        text: { es: "Con una cantidad mayor a 1 gr/l de alcohol en sangre detectado en controles de\nalcoholemia se procederá al secuestro del vehículo y se incurrirá en falta grave reteniendo\nla licencia del conductor. ", ru: "При обнаружении в анализах крови количества алкоголя в крови более 1 г/л.\nтест на алкоголь, транспортное средство будет конфисковано, а удержание\nводительские права." },
        correctIndex: 0,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "El mal estado de los amortiguadores de un vehículo produce:", ru: "Плохое состояние амортизаторов автомобиля приводит к:" },
        correctIndex: 0,
        options: [
            { es: "a) Una mayor distancia de frenado y estabilidad.", ru: "а) Увеличенный тормозной путь и устойчивость." },
            { es: "b) El no desgaste de los neumáticos.", ru: "б) Неизнос шин." },
            { es: "c) Una mayor inestabilidad de la dirección. \n", ru: "в) Большая нестабильность направления." }
        ]
    },
    {
        text: { es: "El cinturón de seguridad en los vehículos:", ru: "Ремень безопасности в транспортных средствах:" },
        correctIndex: 0,
        options: [
            { es: "a) Disminuye los riesgos y consecuencias de los siniestros de tránsito.", ru: "а) Снижает риски и последствия дорожно-транспортных происшествий." },
            { es: "b) Debe usarse sólo cuando se conduce fuera del ámbito urbano (rutas, autopistas, etc.).", ru: "б) Его следует использовать только при движении за пределами городских территорий (маршруты, автомагистрали и т. д.)." },
            { es: "c) Disminuye la posibilidad de incurrir en un siniestro vial. \n", ru: "в) Снижает вероятность попасть в дорожно-транспортное происшествие." }
        ]
    },
    {
        text: { es: "¿Cual es la distancia de seguridad que debe dejarse entre vehiculos al circular en\nciudad?", ru: "Какое безопасное расстояние следует соблюдать между транспортными средствами при движении по дорогам?\nгород?" },
        correctIndex: 2,
        options: [
            { es: "a) 50 mts (3 segundos)", ru: "а) 50 метров (3 секунды)" },
            { es: "b) 80 mts (4 segundos)", ru: "б) 80 метров (4 секунды)" },
            { es: "c) 30 mts (2 segundos)\n", ru: "в) 30 метров (2 секунды)" }
        ]
    },
    {
        text: { es: "Al momento de producirse un sisniestro vial, se deben colocar los triángulos de\nemergencias a fin de señalizar el sinsiestro a una distancia de", ru: "Во время дорожно-транспортного происшествия необходимо установить треугольники безопасности.\nаварийной ситуации, чтобы сигнализировать о происшествии на расстоянии" },
        correctIndex: 0,
        options: [
            { es: "a) 50 mts del vehículo.", ru: "а) 50 метров от автомобиля." },
            { es: "b) 60 mts del vehículo.", ru: "б) 60 метров от автомобиля." },
            { es: "c) 70 mts del vehículo.\n", ru: "в) 70 метров от автомобиля." }
        ]
    },
    {
        text: { es: "¿Puede un vehículo no destinado a remolque, remolcar a otros?", ru: "Может ли автомобиль, не предназначенный для буксировки, буксировать другие?" },
        correctIndex: 1,
        options: [
            { es: "a) Si.", ru: "Так." },
            { es: "b) No, salvo casos de fuerza mayor.", ru: "б) Нет, за исключением случаев форс-мажорных обстоятельств." },
            { es: "c) No, en ningún caso.\n", ru: "в) Нет, ни в коем случае." }
        ]
    },
    {
        text: { es: "La prioridad de paso de un vehículo se pierde:", ru: "Приоритет проезда транспортного средства теряется:" },
        correctIndex: 1,
        options: [
            { es: "a) Ante el paso de vehículos de mayor porte.", ru: "а) Перед проездом более крупных транспортных средств." },
            { es: "b) Ante vehículos del servicio público de urgencia, en cumplimiento de su misión.", ru: "б) перед транспортными средствами экстренных служб в соответствии с их предназначением." },
            { es: "c) Nunca se pierde. \n", ru: "в) Никогда не теряется." }
        ]
    },
    {
        text: { es: "El titular de una licencia de conducir tiene un plazo de gracia de 60 (sesenta) días para gestionar la renovación de su licencia una vez vencida la misma. En ese lapso de tiempo\nestá en condiciones de renovar pero no de manejar", ru: "Владельцу водительских прав предоставляется льготный период продолжительностью 60 (шестьдесят) дней для продления срока действия водительских прав. В тот период времени\nОн в состоянии продлить, но не водить машину." },
        correctIndex: 1,
        options: [
            { es: "Verdadero", ru: "истинный" },
            { es: "Falso\n", ru: "Фальшивый" }
        ]
    },
    {
        text: { es: "Cuando un automóvil es conducido por un camino con nieve o hielo, ¿cuál es la\nmaniobra correcta que se debe realizar?:", ru: "Что происходит при движении автомобиля по заснеженной или обледенелой дороге?\nПравильный маневр выполнить?:" },
        correctIndex: 1,
        options: [
            { es: "a) Conducir el vehículo con el freno de manos activado, sobrepasando a los demás vehículos.", ru: "а) Ведите автомобиль с включенным ручником, обгоняя другие транспортные средства." },
            { es: "b) Conducir con regularidad, evitando frenar bruscamente y no sobrepasando a otros\nvehículos.", ru: "б) Ездите регулярно, избегая резких торможений и не обгоняя других.\nтранспортные средства." },
            { es: "c) Conducir a la menor velocidad posible con las balizas encendidas sin sobrepasar a otros. \n", ru: "в) Двигайтесь на минимально возможной скорости с включенными маячками, не обгоняя других." }
        ]
    },
    {
        text: { es: "¿Cuál es el grado máximo de alcoholemia permitido para conducir un automóvil?:", ru: "Каков максимальный уровень алкоголя в крови, разрешенный для вождения автомобиля?:" },
        correctIndex: 0,
        options: [
            { es: "a) 0,5 gramos por litro de sangre", ru: "а) 0,5 грамма на литр крови" },
            { es: "b) 0,2 gramos por litro de sangre", ru: "б) 0,2 грамма на литр крови" },
            { es: "c) 0,05 gramos por litro de sangre\n", ru: "в) 0,05 грамма на литр крови" }
        ]
    },
    {
        text: { es: "El uso de enganches sobresalientes:", ru: "Использование выступающих сцепок:" },
        correctIndex: 2,
        options: [
            { es: "a) Está permitido en vehículos de carga", ru: "а) Разрешено в грузовых транспортных средствах" },
            { es: "b) Está permitido en zonas de baja densidad de tránsito", ru: "б) Допускается в местах с низкой плотностью движения транспорта" },
            { es: "c) Está prohibido \n", ru: "в) Запрещено" }
        ]
    },
    {
        text: { es: "¿En qué circunstancia está permitido circular sin respetar distancias prudentes con\nel vehículo que va adelante?", ru: "При каких обстоятельствах разрешено передвижение без соблюдения безопасных расстояний с\nмашина впереди?" },
        correctIndex: 2,
        options: [
            { es: "a) Transitando vías multicarriles", ru: "а) Транзитные многополосные дороги" },
            { es: "b) En toda circunstancia, si no se trata de vehículos de carga", ru: "б) При любых обстоятельствах, если они не являются грузовыми транспортными средствами." },
            { es: "c) Está prohibido en toda circunstancia", ru: "в) Запрещено при любых обстоятельствах" }
        ]
    }

]

.map(q=>({ ...q, image:q.image? process.env.PUBLIC_URL+"/source8/"+q.image : undefined}));;

