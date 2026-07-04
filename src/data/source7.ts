import { Question } from "../providers/QuestionProvider";

 

export const source:Question[] = [

    {
        text: { es: "Cuál de las siguientes señales indica prohibición de avanzar?", ru: "Какой из следующих знаков указывает на запрет движения вперед?" },
        image:"/source7/signs1.jpg",
        correctIndex:0,
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La del medio", ru: "Тот, что посередине" },
            { es: "La última", ru: "Последний" },]
    },

    {
        text: { es: "Cuál de las siguientes señales indica que debemos girar a la derecha de forma obligatoria?", ru: "Какой из следующих знаков указывает на то, что нам нужно повернуть направо?" },
        image:"/source7/signs2.jpg",
        correctIndex:2,
        options: "12345".split("").map(n=>({ es: `la ${n}`, ru: ({ '1':'первый','2':'второй','3':'третий','4':'четвёртый','5':'пятый' }[n] || n) }))
    },

    {
        text: { es: "Cuál de las siguientes señales indica el sentido de la circulación?", ru: "Какой из следующих знаков указывает направление движения?" },
        image:"/source7/signs2.jpg",
        correctIndex:4,
        options: "12345".split("").map(n=>({ es: `la ${n}`, ru: ({ '1':'первый','2':'второй','3':'третий','4':'четвёртый','5':'пятый' }[n] || n) }))
    },

    {
        text: { es: "Cuál de las siguientes señales indica que no podemos detener el vehículo?", ru: "Какой из следующих признаков указывает на то, что мы не можем остановить транспортное средство?" },
        image:"/source7/signs3.jpg",
        correctIndex:1,
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },]
    },

    {
        text: { es: "Cuál de las siguientes señales indica que no podemos realizar la maniobra de aledantamiento?", ru: "Какой из следующих признаков указывает на то, что мы не можем выполнить маневр обгона?" },
        image:"/source7/signs4.jpg",
        correctIndex:0,
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },]
    },

    {
        text: { es: "Qué señal indica un límite en la velocidad mínima?", ru: "Какой знак обозначает ограничение минимальной скорости?" },
        image:"/source7/signs5.jpg",
        correctIndex:1,
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },]
    },

    {
        text: { es: "Si un vehículo tiene 3.8 metros de altura y 3.3 metros de ancho, según estas señales, podría circular?", ru: "Если по этим знакам транспортное средство высотой 3,8 метра и шириной 3,3 метра, сможет ли оно передвигаться?" },
        image:"/source7/signs6.jpg",
        correctIndex:1,
        options: [
            { es: "Sí", ru: "Ага" },
            { es: "No", ru: "Нет" },]
    },

    {
        text: { es: "Si un vehículo va por una vía estrecha de doble vía y ve esta señal, qué significa?", ru: "Если транспортное средство, движущееся по узкой дороге с двусторонним движением, видит этот знак, что это значит?" },
        image:"/source7/signs7.jpg",
        correctIndex:0,
        options: [
            { es: "Que si otro vehículo viene de la mano contraria tiene prioridad de paso", ru: "Если другое транспортное средство движется с противоположной стороны, оно имеет приоритет проезда." },
            { es: "Que el vehículo tiene prioridad de paso y deben cederle el paso", ru: "Транспортное средство имеет приоритет проезда и ему необходимо уступить дорогу." },
            { es: "Que no se permite circular en esa dirección", ru: "Движение в этом направлении запрещено." },]
    },

    {
        text: { es: "Qué señal nos indica que nos aproximamos a una curva en forma de \"S\"?", ru: "Какой знак говорит нам, что мы приближаемся к S-образной кривой?" },
        image:"/source7/curvas.jpg",
        correctIndex:2,
        options: "1234".split("").map(n=>({ es: `la ${n}`, ru: ({ '1':'первый','2':'второй','3':'третий','4':'четвёртый','5':'пятый' }[n] || n) }))
    },

    {
        text: { es: "Qué señal nos indica que nos aproximamos a un camino sinuoso?", ru: "Какой знак сообщает нам, что мы приближаемся к извилистой дороге?" },
        image:"/source7/curvas.jpg",
        correctIndex:3,
        options: "1234".split("").map(n=>({ es: `la ${n}`, ru: ({ '1':'первый','2':'второй','3':'третий','4':'четвёртый','5':'пятый' }[n] || n) }))
    },

    {
        text: { es: "Qué señal nos indica que nos aproximamos a una contracurva leve?", ru: "Какой сигнал говорит нам, что мы приближаемся к небольшой противоположной кривой?" },
        image:"/source7/curvas.jpg",
        correctIndex:1,
        options: "1234".split("").map(n=>({ es: `la ${n}`, ru: ({ '1':'первый','2':'второй','3':'третий','4':'четвёртый','5':'пятый' }[n] || n) }))
    },
 
    {
        text: { es: "Qué señal nos indica que se aproxima un estrechamiento del camino ", ru: "Какой знак сообщает нам о приближении сужения дороги?" },
        image:"/source7/estrecho.jpg",
        correctIndex:3,
        options: [
            { es: "La 1", ru: "1" },
            { es: "La 2", ru: "2" },
            { es: "La 3", ru: "3" },
            { es: "La 1 y la 2", ru: "1 и 2" },
            { es: "La 1 y la 3", ru: "1 и 3" },
            { es: "Todas", ru: "Все" },]
    },

    {
        text: { es: "Cuál de estas señales nos indica una encrucijada del tipo empalme?", ru: "Какой из этих знаков обозначает перекресток перекрестного типа?" },
        image:"/source7/tetris.jpg",
        options: "1234".split("").map(n=>({ es: `la ${n}`, ru: ({ '1':'первый','2':'второй','3':'третий','4':'четвёртый','5':'пятый' }[n] || n) })),
        correctIndex: 1
    },

    {
        text: { es: "Cuál de estas señales nos indica que nos acercamos a un cruce de caminos?", ru: "Какой из этих знаков говорит нам о том, что мы приближаемся к перепутью?" },
        image:"/source7/tetris.jpg",
        options: "1234".split("").map(n=>({ es: `la ${n}`, ru: ({ '1':'первый','2':'второй','3':'третий','4':'четвёртый','5':'пятый' }[n] || n) })),
        correctIndex: 0
    },

    {
        text: { es: "Cuál de estas señales indica que se incorporará tránsito lateralmente?", ru: "Какой из этих знаков указывает на то, что движение транспорта будет сливаться вбок?" },
        image:"/source7/incorporacion.jpg",
        options: [
            { es: "La 1", ru: "1" },
            { es: "La 2", ru: "2" },
            { es: "La 3", ru: "3" },
            { es: "La 4", ru: "4" },
            { es: "La 1 y la 2", ru: "1 и 2" },
            { es: "La 1 y la 3", ru: "1 и 3" },
            { es: "Las 4 (todas)", ru: "4 (все)" },
            { es: "Ninguna", ru: "Никто" },],
        correctIndex: 0
    },

    {
        text: { es: "Cuál de estas señales advierte sobre el riesgo de patinar el vehículo?", ru: "Какой из этих знаков предупреждает об опасности заноса автомобиля?" },
        image:"/source7/camino.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 1
    },
 
    {
        text: { es: "Cuál de estas señales nos está advirtiendo que estamos por entrar en una curva?", ru: "Какой из этих признаков предупреждает нас о том, что мы собираемся войти в поворот?" },
        image:"/source7/right.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 2
    },

    {
        text: { es: "Cuál de estas señales nos está obligando girar a la derecha?", ru: "Какой из этих знаков заставляет нас повернуть направо?" },
        image:"/source7/right.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 0
    },

    {
        text: { es: "Cuál de estas señales nos está indicando una acción que tenemos permitida?", ru: "Какой из этих знаков указывает на действие, которое нам разрешено совершать?" },
        image:"/source7/right.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 1
    },

    {
        text: { es: "Cuál de estas señales indica un desvío temporal?", ru: "Какой из этих признаков указывает на временное отклонение?" },
        image:"/source7/transitoria.jpg",
        options: "1234".split("").map(n=>({ es: `la ${n}`, ru: ({ '1':'первый','2':'второй','3':'третий','4':'четвёртый','5':'пятый' }[n] || n) })),
        correctIndex: 3
    },

    {
        text: { es: "Cuál de estas señales es de carácter obligatorio?", ru: "Какой из этих признаков является обязательным?" },
        image:"/source7/transitoria.jpg",
        options: [
            { es: "La 1 y la 2", ru: "1 и 2" },
            { es: "La 3 y la 4", ru: "3 и 4" },
            { es: "Solo la 3", ru: "Только 3" },
            { es: "Solo la 4", ru: "Всего 4" },
            { es: "Todas", ru: "Все" },],
        correctIndex: 1
    },

    {
        text: { es: "Cuál de estas señales indica una ruta Nacional?", ru: "Какой из этих знаков указывает на национальный маршрут?" },
        image:"/source7/ruta.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 1
    },

    {
        text: { es: "Cuál de estas señales indica una ruta Provincial?", ru: "Какой из этих знаков указывает на провинциальный маршрут?" },
        image:"/source7/ruta.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 2
    },

    {
        text: { es: "Cuál de estas señales indica una ruta Panamericana?", ru: "Какой из этих знаков указывает на Панамериканский маршрут?" },
        image:"/source7/ruta.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 0
    },

    {
        text: { es: "Cuál de estas vías permite que se haga cambio de carril?", ru: "На какой из этих дорог разрешена смена полосы движения?" },
        image:"/source7/vias.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "Ambas", ru: "Оба" },
            { es: "Ninguna", ru: "Никто" },],
        correctIndex: 3
    },

    {
        text: { es: "Cuál de estas vías posee carriles con circulación opuesta una de otra?", ru: "На какой из этих дорог есть полосы движения напротив друг друга?" },
        image:"/source7/vias.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "Ambas", ru: "Оба" },
            { es: "Ninguna", ru: "Никто" },],
        correctIndex: 1
    },

    {
        text: { es: "En esta vía, por dónde NO se puede cruzar de carril en ninguna de las dos vías?", ru: "Где на этой дороге НЕЛЬЗЯ переходить полосу движения на любой из дорог?" },
        image:"/source7/via2.jpg",
        options: [
            { es: "Por los extremos", ru: "По крайностям" },
            { es: "Por el medio", ru: "через середину" },
            { es: "En ninguna se puede", ru: "Ни в одном из них нельзя" },],
        correctIndex: 1
    },

    {
        text: { es: "En esta vía se puede realizar cambio de carril?", ru: "Можно ли перестроиться на этой дороге?" },
        image:"/source7/vias3.jpg",
        options: [
            { es: "En la primera", ru: "В первом" },
            { es: "En la segunda", ru: "Во втором" },
            { es: "En la tercera", ru: "В третьем" },],
        correctIndex: 0
    },

    {
        text: { es: "Cuál de estas señales tiene carácter de advertencia?", ru: "Какой из этих знаков является предупреждением?" },
        image:"/source7/peaton.jpg",
        options: [
            { es: "1) La primera", ru: "1) Первый" },
            { es: "2) La segunda", ru: "2) Второй" },
            { es: "Ambas", ru: "Оба" },],
        correctIndex: 0
    },

    {
        text: { es: "Cuál de estas señales indica sobre una zona de uso exclusivo para bicicletas?", ru: "Какой из этих знаков указывает на зону, предназначенную исключительно для велосипедов?" },
        image:"/source7/bici.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 2
    },

    {
        text: { es: "Cuál de estas señales advierte sobre un cruce de bicicletas cercano?", ru: "Какой из этих знаков предупреждает о ближайшем велосипедном переходе?" },
        image:"/source7/bici.jpg",
        options: [
            { es: "La primera", ru: "Первый" },
            { es: "La segunda", ru: "Второй" },
            { es: "La tercera", ru: "Третий" },],
        correctIndex: 0
    },

]
.map(q=>({ ...q, image:q.image? process.env.PUBLIC_URL+q.image : undefined}));