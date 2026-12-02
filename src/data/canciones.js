import { albumes } from './albumes';


const informacionCanciones = {

	'Usseewa': {

		japones: 'うっせぇわ',
		fecha: '23 de octubre de 2020',
		compositor: 'syudou',
		productor: 'syudou',
		genero: 'J-Pop / Rock',

		descripcion: 'Canción que destaca por su intensidad vocal, sus cambios de registro y una instrumentación agresiva. Representa el debut profesional de Ado y uno de los acontecimientos más importantes de su trayectoria musical.',

		contexto: 'Fue publicada cuando Ado tenía 17 años. Su éxito la convirtió en una de las nuevas figuras de la música japonesa y permitió que su estilo interpretativo alcanzara una audiencia internacional.',

		significado: 'La canción puede interpretarse como una crítica a las expectativas sociales, las normas laborales y la obligación de comportarse de acuerdo con las exigencias de los demás. Expresa frustración, rebeldía y rechazo hacia la imposición de determinados modelos de conducta.'

	},


	'Odo': {

		japones: '踊',
		fecha: '27 de abril de 2021',
		compositor: 'Giga y TeddyLoid',
		productor: 'Giga y TeddyLoid',
		genero: 'J-Pop / EDM',

		descripcion: 'Composición caracterizada por ritmos electrónicos, percusión intensa y una interpretación vocal que combina fragmentos melódicos con expresiones cercanas al rap.',

		contexto: 'Fue utilizada como tema del programa japonés NHK Vocaloid P. Representa la conexión de Ado con la cultura de los productores de Vocaloid y la música electrónica japonesa.',

		significado: 'Puede interpretarse como una invitación a liberarse de las preocupaciones, disfrutar del momento y expresar la propia identidad mediante la música y el baile.'

	},


	'Gira Gira': {

		japones: 'ギラギラ',
		fecha: '14 de febrero de 2021',
		compositor: 'Teniwoha',
		productor: 'Teniwoha',
		genero: 'J-Pop',

		descripcion: 'Canción que combina una instrumentación melódica con una interpretación vocal cargada de sensibilidad, intensidad y dramatismo.',

		contexto: 'Fue publicada durante los primeros meses de la carrera profesional de Ado, mostrando una faceta emocional diferente a la agresividad presente en Usseewa.',

		significado: 'Explora la inseguridad personal, los estándares de belleza y la dificultad de aceptarse a uno mismo. También puede interpretarse como una búsqueda del valor individual en una sociedad que juzga constantemente las apariencias.'

	},


	'Readymade': {

		japones: 'レディメイド',
		fecha: '24 de diciembre de 2020',
		compositor: 'Surii',
		productor: 'Surii',
		genero: 'J-Pop / Jazz Rock',

		descripcion: 'Composición que incorpora elementos de jazz, rock y música popular japonesa. Destaca por su ritmo dinámico y los constantes cambios expresivos de la voz de Ado.',

		contexto: 'Fue uno de los primeros sencillos publicados después del éxito de Usseewa y contribuyó a demostrar la versatilidad musical de la cantante.',

		significado: 'Puede interpretarse como una crítica a la conformidad social y a las identidades construidas según modelos preestablecidos. Plantea el conflicto entre adaptarse a las expectativas ajenas y desarrollar una personalidad propia.'

	},


	'New Genesis': {

		japones: '新時代',
		fecha: '8 de junio de 2022',
		compositor: 'Yasutaka Nakata',
		productor: 'Yasutaka Nakata',
		genero: 'J-Pop / Electropop',

		descripcion: 'Canción de carácter enérgico y optimista, construida mediante sintetizadores, ritmos electrónicos y una interpretación vocal de gran potencia.',

		contexto: 'Es el tema principal de One Piece Film: Red, película en la que Ado proporciona la voz cantante del personaje Uta.',

		significado: 'Representa el deseo de construir una nueva era mediante la música. Dentro del contexto de la película, también refleja los ideales de Uta y su aspiración de transformar el mundo.'

	},


	'Tot Musica': {

		japones: 'Tot Musica',
		fecha: '10 de agosto de 2022',
		compositor: 'Hiroyuki Sawano',
		productor: 'Hiroyuki Sawano',
		genero: 'Rock sinfónico',

		descripcion: 'Composición de carácter oscuro y cinematográfico que combina elementos orquestales, corales y electrónicos con una interpretación vocal extremadamente intensa.',

		contexto: 'Forma parte de la banda sonora de One Piece Film: Red y cumple una función narrativa importante dentro de la historia de Uta.',

		significado: 'Representa el descontrol emocional, la desesperación y las consecuencias destructivas que pueden surgir cuando una aspiración idealista se transforma en una obsesión.'

	},


	'Show': {

		japones: '唱',
		fecha: '6 de septiembre de 2023',
		compositor: 'Giga y TeddyLoid',
		productor: 'Giga y TeddyLoid',
		genero: 'J-Pop / EDM',

		descripcion: 'Canción electrónica caracterizada por una producción compleja, cambios rítmicos, una atmósfera festiva y numerosos registros vocales.',

		contexto: 'Fue desarrollada en colaboración con Universal Studios Japan para su evento Halloween Horror Nights de 2023.',

		significado: 'La composición transmite libertad expresiva, energía y celebración. Puede interpretarse como una invitación a abandonar las inhibiciones y convertirse en protagonista del espectáculo.'

	},


	'Unravel': {

		japones: 'unravel',
		fecha: '15 de noviembre de 2023',
		compositor: 'TK',
		productor: null,
		genero: 'Rock alternativo',

		descripcion: 'Versión de la canción originalmente interpretada por TK from Ling Tosite Sigure. La interpretación de Ado destaca por sus contrastes entre fragilidad vocal, intensidad y expresiones cercanas al grito.',

		contexto: 'La composición original es conocida por ser el primer opening del anime Tokyo Ghoul. Ado incorporó su propia versión en su primer álbum de versiones.',

		significado: 'Explora la pérdida de identidad, la transformación personal, el sufrimiento psicológico y el miedo a dañar a las personas cercanas.'

	},


	'Aishite Aishite Aishite': {

		japones: '愛して愛して愛して',
		fecha: '13 de diciembre de 2023',
		compositor: 'Kikuo',
		productor: null,
		genero: 'Vocaloid / J-Pop experimental',

		descripcion: 'Versión de una composición de Kikuo que combina una atmósfera inquietante con una interpretación vocal teatral, desesperada y emocionalmente intensa.',

		contexto: 'La canción original pertenece a la cultura Vocaloid. Su inclusión en el álbum de versiones representa la conexión de Ado con sus orígenes como utaite.',

		significado: 'Puede interpretarse como una representación de la necesidad obsesiva de recibir afecto, la dependencia de la aprobación externa y el sufrimiento provocado por las expectativas ajenas.'

	},

    	'Domestic De Violence': {

		japones: 'ドメスティックでバイオレンス',
		fecha: '26 de enero de 2022',
		compositor: 'Kanaria',
		productor: 'Kanaria',
		genero: 'J-Pop / Electrónica',

		descripcion: 'Composición de ritmo acelerado, instrumentación electrónica y una interpretación vocal que alterna entre momentos melódicos y expresiones agresivas.',

		contexto: 'Forma parte del primer álbum de estudio de Ado y representa su colaboración con Kanaria, productor reconocido dentro de la cultura Vocaloid.',

		significado: 'Puede interpretarse como una representación de las relaciones conflictivas, las contradicciones emocionales y las dinámicas de poder.'

	},


	'FREEDOM': {

		japones: 'FREEDOM',
		fecha: '26 de enero de 2022',
		compositor: 'jon-YAKITORY',
		productor: 'jon-YAKITORY',
		genero: 'J-Rock',

		descripcion: 'Canción de carácter enérgico, acompañada por guitarras eléctricas y una interpretación vocal intensa.',

		contexto: 'Forma parte del primer álbum de estudio de Ado, Kyougen.',

		significado: 'Expresa una búsqueda de libertad individual y una resistencia frente a las limitaciones impuestas por otras personas.'

	},


	'Hanabi': {

		japones: '花火',
		fecha: '26 de enero de 2022',
		compositor: 'Kujira',
		productor: null,
		genero: 'J-Pop',

		descripcion: 'Composición de carácter melódico y emocional que contrasta con las canciones más agresivas del álbum.',

		contexto: 'Forma parte de Kyougen y permite apreciar una faceta más introspectiva de la interpretación vocal de Ado.',

		significado: 'La imagen de los fuegos artificiales puede asociarse con la naturaleza pasajera de las emociones, los recuerdos y determinados momentos de la vida.'

	},


	'Ashura-chan': {

		japones: '阿修羅ちゃん',
		fecha: '28 de octubre de 2021',
		compositor: 'Neru',
		productor: 'Neru',
		genero: 'J-Pop / Rock',

		descripcion: 'Composición de ritmo acelerado que combina una instrumentación enérgica con una interpretación vocal rebelde, teatral y expresiva.',

		contexto: 'Fue utilizada como tema principal de la séptima temporada del drama japonés Doctor-X y posteriormente incorporada en Kyougen.',

		significado: 'Puede interpretarse como una expresión de rebeldía frente a la hipocresía, las restricciones sociales y las expectativas impuestas por los demás.'

	},


	'Aitakute': {

		japones: '会いたくて',
		fecha: '12 de agosto de 2021',
		compositor: 'Mewhan',
		productor: null,
		genero: 'J-Pop / Balada',

		descripcion: 'Balada emocional que destaca por su progresión melódica y una interpretación vocal expresiva.',

		contexto: 'Fue utilizada como canción de la película japonesa Kaguya-sama: Love Is War Final.',

		significado: 'Explora el deseo de reencontrarse con una persona importante y las dificultades para expresar sentimientos profundos.'

	},


	'Lucky Bruto': {

		japones: 'ラッキー・ブルート',
		fecha: '26 de enero de 2022',
		compositor: 'Hiiragi Kirai',
		productor: 'Hiiragi Kirai',
		genero: 'J-Pop experimental',

		descripcion: 'Canción caracterizada por una producción dinámica, ritmos electrónicos y una interpretación vocal teatral.',

		contexto: 'Forma parte de Kyougen y reúne elementos característicos de las composiciones de Hiiragi Kirai.',

		significado: 'Puede interpretarse como una reflexión sobre las contradicciones de la personalidad y las relaciones de poder entre individuos.'

	},


	'Motherland': {

		japones: 'マザーランド',
		fecha: '26 de enero de 2022',
		compositor: 'NILFRUITS',
		productor: 'NILFRUITS',
		genero: 'J-Pop experimental',

		descripcion: 'Composición que combina una producción instrumental compleja con cambios de intensidad y expresión vocal.',

		contexto: 'Forma parte del primer álbum de estudio de Ado y refleja su conexión con los productores de la cultura Vocaloid.',

		significado: 'Puede interpretarse desde la búsqueda de pertenencia, la identidad individual y la relación entre las personas y su entorno.'

	},


	'Kagakushu': {

		japones: '過学習',
		fecha: '26 de enero de 2022',
		compositor: 'INE',
		productor: 'INE',
		genero: 'J-Pop',

		descripcion: 'Composición de carácter introspectivo que combina recursos electrónicos y una interpretación vocal emocional.',

		contexto: 'Forma parte del álbum debut de Ado, Kyougen.',

		significado: 'Puede relacionarse con el exceso de pensamientos, la adaptación constante al entorno y las dificultades para comprender las propias emociones.'

	},


	'KokoroToIuNaNoFukakai': {

		japones: '心という名の不可解',
		fecha: '17 de enero de 2022',
		compositor: 'Mafumafu',
		productor: 'Mafumafu',
		genero: 'J-Pop / Rock',

		descripcion: 'Composición de gran intensidad emocional que combina momentos melódicos con una interpretación vocal potente.',

		contexto: 'Fue utilizada como tema principal del drama japonés Doctor White.',

		significado: 'Explora la complejidad de las emociones humanas y la dificultad de comprender aquello que denominamos corazón.'

	},


	'Yoru no Pierrot': {

		japones: '夜のピエロ',
		fecha: '14 de junio de 2021',
		compositor: 'biz',
		productor: 'biz',
		genero: 'J-Pop / Electrónica',

		descripcion: 'Canción de ambientación nocturna, sonidos electrónicos y una interpretación que transmite melancolía e introspección.',

		contexto: 'Fue publicada como sencillo antes del lanzamiento de Kyougen.',

		significado: 'Puede interpretarse como una representación de la soledad, las máscaras sociales y el contraste entre las apariencias externas y los sentimientos internos.'

	},

    	'I’m Invincible': {

		japones: '私は最強',
		fecha: '22 de junio de 2022',
		compositor: 'Motoki Ohmori',
		productor: 'Motoki Ohmori',
		genero: 'J-Pop / Pop Rock',

		descripcion: 'Composición de carácter triunfal que combina guitarras, instrumentos de viento y una interpretación vocal enérgica. Su estructura musical transmite confianza, determinación y entusiasmo.',

		contexto: 'Fue desarrollada en colaboración con Mrs. GREEN APPLE para One Piece Film: Red. Dentro de la película, representa la confianza de Uta en su capacidad para transformar el mundo mediante la música.',

		significado: 'Expresa la confianza en uno mismo, la superación de las dificultades y la capacidad de encontrar fortaleza mediante la conexión con otras personas.'

	},


	'Backlight': {

		japones: '逆光',
		fecha: '6 de julio de 2022',
		compositor: 'Vaundy',
		productor: 'Vaundy',
		genero: 'J-Rock / Rock alternativo',

		descripcion: 'Composición caracterizada por guitarras eléctricas distorsionadas, una instrumentación agresiva y una interpretación vocal que combina melodía, tensión y gritos controlados.',

		contexto: 'Fue compuesta por Vaundy para One Piece Film: Red. Representa una faceta más agresiva y emocionalmente conflictiva de Uta, diferenciándose del optimismo presente en otras canciones del álbum.',

		significado: 'Puede interpretarse como una expresión de ira, resentimiento y frustración acumulada. Dentro de la película, refleja el conflicto entre los ideales de Uta y la realidad que intenta cambiar.'

	},


	'Fleeting Lullaby': {

		japones: 'ウタカタララバイ',
		fecha: '10 de agosto de 2022',
		compositor: 'FAKE TYPE.',
		productor: 'FAKE TYPE.',
		genero: 'Electro Swing / Hip-Hop',

		descripcion: 'Canción de estructura compleja que combina elementos de jazz, música electrónica, rap y electro swing. Destaca por su velocidad vocal, sus cambios rítmicos y la precisión interpretativa de Ado.',

		contexto: 'Fue desarrollada por FAKE TYPE. para One Piece Film: Red. Su estilo musical refleja el carácter teatral de Uta y la creciente tensión narrativa de la película.',

		significado: 'El contraste entre su ritmo festivo y su trasfondo inquietante puede interpretarse como una representación de la pérdida de libertad y la imposición de una felicidad aparentemente perfecta.'

	},


	'The World’s Continuation': {

		japones: '世界のつづき',
		fecha: '10 de agosto de 2022',
		compositor: 'Yuta Orisaka',
		productor: 'Yuta Orisaka',
		genero: 'J-Pop / Folk / Balada',

		descripcion: 'Balada de instrumentación delicada y carácter contemplativo. La interpretación de Ado prioriza la sensibilidad, la expresión emocional y la profundidad melódica.',

		contexto: 'Fue compuesta por Yuta Orisaka para One Piece Film: Red. Está vinculada con los recuerdos, las promesas y los vínculos emocionales que forman parte de la historia de Uta.',

		significado: 'Explora la nostalgia, la esperanza y la permanencia de los recuerdos. Puede interpretarse como un deseo de conservar los vínculos importantes a pesar del paso del tiempo y las adversidades.'

	},


	'Where the Wind Blows': {

		japones: '風のゆくえ',
		fecha: '10 de agosto de 2022',
		compositor: 'Motohiro Hata',
		productor: 'Motohiro Hata',
		genero: 'J-Pop / Balada',

		descripcion: 'Composición de carácter emotivo que combina una melodía delicada con una instrumentación progresiva y acompañamientos corales. La voz de Ado transmite serenidad, tristeza y esperanza.',

		contexto: 'Fue desarrollada por Motohiro Hata para One Piece Film: Red y está estrechamente relacionada con la resolución emocional de la historia de Uta.',

		significado: 'El viento funciona como una metáfora de la libertad, la continuidad y la capacidad de seguir adelante. La canción puede interpretarse como una despedida y una expresión de esperanza hacia el futuro.'

	},


	'BINKUSUNO SAKE': {

		japones: 'ビンクスの酒',
		fecha: '10 de agosto de 2022',
		compositor: 'Kohei Tanaka',
		productor: 'Nishi-Ken',
		genero: 'Folk / Canción marinera',

		descripcion: 'Interpretación de una de las canciones más representativas del universo de One Piece. Presenta una melodía tradicional de carácter marinero, acompañada por una interpretación vocal expresiva y arreglos instrumentales.',

		contexto: 'La composición original cuenta con letra de Eiichiro Oda y música de Kohei Tanaka. La versión interpretada por Ado fue incorporada como pista especial de Uta no Uta.',

		significado: 'Representa la amistad, la aventura, la libertad y el espíritu de los piratas. También transmite la importancia de conservar los recuerdos y los vínculos con los compañeros de viaje.'

	},

    	'Dried Flowers': {

		japones: 'ドライフラワー',
		fecha: '13 de diciembre de 2023',
		compositor: 'Yuuri',
		productor: null,
		genero: 'J-Pop / Balada',

		descripcion: 'Balada que combina guitarras, piano y una instrumentación progresiva. La interpretación de Ado destaca por su sensibilidad vocal y la transición entre momentos de fragilidad e intensidad emocional.',

		contexto: 'Es una versión de la canción originalmente interpretada por Yuuri. Fue seleccionada como la primera pista del álbum de versiones de Ado.',

		significado: 'Explora las consecuencias emocionales de una ruptura amorosa, los recuerdos de una relación y la dificultad de abandonar sentimientos que todavía permanecen. Las flores secas funcionan como una metáfora de aquello que perdió su vitalidad, pero continúa existiendo.'

	},


	'Kazari ja Nai no yo Namida wa': {

		japones: '飾りじゃないのよ涙は',
		fecha: '13 de diciembre de 2023',
		compositor: 'Yosui Inoue',
		productor: null,
		genero: 'J-Pop / Rock / Kayokyoku',

		descripcion: 'Composición que combina elementos del rock y la música popular japonesa clásica. La versión de Ado incorpora una interpretación vocal potente, teatral y acompañada por una instrumentación dinámica.',

		contexto: 'La canción fue popularizada originalmente por Akina Nakamori en 1984. Su inclusión en el álbum demuestra el interés de Ado por reinterpretar composiciones pertenecientes a generaciones anteriores de la música japonesa.',

		significado: 'Puede interpretarse como una reflexión sobre la vulnerabilidad emocional y la autenticidad de los sentimientos. Las lágrimas representan emociones reales que no deberían reducirse a una simple apariencia.'

	},


	'Crime and Punishment': {

		japones: '罪と罰',
		fecha: '13 de diciembre de 2023',
		compositor: 'Sheena Ringo',
		productor: null,
		genero: 'J-Rock / Rock alternativo',

		descripcion: 'Composición de carácter intenso y oscuro, acompañada por guitarras eléctricas y una instrumentación de influencia alternativa. Ado utiliza distorsiones vocales, cambios de registro y expresiones cercanas al grito.',

		contexto: 'Es una reinterpretación de la canción publicada originalmente por Sheena Ringo en el año 2000. La versión permite apreciar la influencia del rock japonés en el estilo interpretativo de Ado.',

		significado: 'Puede interpretarse como una exploración de la soledad, la angustia emocional, la dependencia afectiva y las contradicciones internas. Transmite una búsqueda desesperada de conexión y reconocimiento.'

	},


	'Kawaikute Gomen': {

		japones: '可愛くてごめん',
		fecha: '13 de diciembre de 2023',
		compositor: 'shito',
		productor: null,
		genero: 'J-Pop',

		descripcion: 'Canción de carácter alegre y melódico, con una estructura accesible y una interpretación vocal expresiva. Contrasta con las composiciones más oscuras y agresivas del repertorio habitual de Ado.',

		contexto: 'Es una versión de una composición perteneciente al proyecto musical HoneyWorks. Su incorporación permite mostrar una faceta más juguetona y despreocupada de la cantante.',

		significado: 'Expresa la confianza personal, el amor propio y la libertad de disfrutar de la propia apariencia sin depender de las opiniones ajenas. Su tono irónico cuestiona las críticas dirigidas a quienes se sienten cómodos consigo mismos.'

	},


	'Villain': {

		japones: 'ヴィラン',
		fecha: '13 de diciembre de 2023',
		compositor: 'Teniwoha',
		productor: null,
		genero: 'Vocaloid / J-Pop',

		descripcion: 'Composición de carácter teatral que combina una producción rítmica con elementos electrónicos y una interpretación vocal cargada de personalidad. Ado alterna registros y recursos expresivos para reforzar su dramatismo.',

		contexto: 'La canción fue compuesta originalmente por Teniwoha utilizando la voz sintetizada de flower. Su reinterpretación mantiene la conexión de Ado con la comunidad Vocaloid y sus orígenes como utaite.',

		significado: 'Explora la identidad de género, los prejuicios sociales y la marginación de quienes no encajan en las expectativas convencionales. La figura del villano representa la manera en que la sociedad puede convertir injustamente a una persona diferente en alguien rechazado.'

	},


	'God-ish': {

		japones: '神っぽいな',
		fecha: '13 de diciembre de 2023',
		compositor: 'PinocchioP',
		productor: null,
		genero: 'Vocaloid / Electrónica',

		descripcion: 'Composición electrónica caracterizada por sus cambios rítmicos, estructuras repetitivas y contrastes vocales. La versión de Ado utiliza recursos teatrales para reforzar el tono irónico de la canción.',

		contexto: 'Fue compuesta originalmente por PinocchioP utilizando la voz de Hatsune Miku. Su inclusión en el álbum representa otra conexión directa con la cultura Vocaloid.',

		significado: 'Puede interpretarse como una crítica a la idolatría, la superficialidad, las tendencias populares y la admiración exagerada hacia determinadas figuras públicas. Cuestiona la facilidad con la que se idealiza a otras personas.'

	},


	'Buriki no Dance': {

		japones: 'ブリキノダンス',
		fecha: '13 de diciembre de 2023',
		compositor: 'Hinata Denko',
		productor: null,
		genero: 'Vocaloid / J-Rock',

		descripcion: 'Composición de ritmo acelerado que destaca por su complejidad vocal, sus cambios de intensidad y la velocidad de sus versos. La versión de Ado incorpora guitarras eléctricas y una interpretación enérgica.',

		contexto: 'Es una versión de una composición de Hinata Denko interpretada originalmente mediante Hatsune Miku. La dificultad técnica de la canción la convirtió en una pieza reconocida dentro de la comunidad Vocaloid y utaite.',

		significado: 'Su lenguaje simbólico incorpora referencias religiosas y filosóficas. Puede interpretarse como una crítica a la obediencia colectiva, las creencias impuestas y los comportamientos repetitivos dentro de la sociedad.'

	},


	'Dawn and Fireflies': {

		japones: '夜明けと蛍',
		fecha: '13 de diciembre de 2023',
		compositor: 'n-buna',
		productor: null,
		genero: 'Vocaloid / Balada / Rock alternativo',

		descripcion: 'Composición melancólica que combina guitarras, una melodía delicada y una interpretación vocal introspectiva. Su desarrollo musical transmite nostalgia, tranquilidad y una profunda sensibilidad emocional.',

		contexto: 'Fue compuesta originalmente por n-buna utilizando la voz de Hatsune Miku. El propio compositor participó en los arreglos de la versión de Ado, seleccionada como la última pista del álbum.',

		significado: 'Explora la nostalgia, los recuerdos, la soledad y el paso del tiempo. El amanecer y las luciérnagas pueden interpretarse como símbolos de esperanza, fragilidad y momentos que desaparecen inevitablemente.'

	},

    	'Nukegara': {

		japones: '抜け空',
		fecha: '10 de julio de 2024',
		compositor: 'Yunosuke',
		productor: 'Yunosuke',
		genero: 'J-Pop / Electrónica',

		descripcion: 'Composición que combina sintetizadores, ritmos electrónicos y una atmósfera introspectiva. Sus contrastes vocales establecen el carácter experimental del álbum.',

		contexto: 'Es la canción que abre Zanmu. Fue compuesta por Yunosuke, con letra de Gyuniku, estableciendo el comienzo de una nueva etapa musical de Ado.',

		significado: 'Puede interpretarse como una exploración del vacío emocional, la pérdida de identidad y la sensación de permanecer atrapado entre los recuerdos y el presente.'

	},


	'Missing': {

		japones: '行方知れず',
		fecha: '10 de octubre de 2022',
		compositor: 'Sheena Ringo',
		productor: 'Sheena Ringo',
		genero: 'J-Rock / Jazz Rock',

		descripcion: 'Composición de carácter oscuro y experimental que combina guitarras, percusión y cambios de intensidad. La interpretación vocal transmite inquietud y tensión.',

		contexto: 'Fue desarrollada para la película japonesa de terror Re/Member, conocida originalmente como Karada Sagashi.',

		significado: 'Puede interpretarse como una representación de la incertidumbre, la desesperación y la dificultad de encontrar respuestas cuando el entorno resulta incomprensible.'

	},


	'DIGNITY': {

		japones: 'DIGNITY',
		fecha: '18 de septiembre de 2023',
		compositor: 'Tak Matsumoto',
		productor: null,
		genero: 'Rock / Balada',

		descripcion: 'Balada de carácter cinematográfico que combina guitarras eléctricas, piano y acompañamientos de cuerdas. Su desarrollo permite apreciar la capacidad vocal de Ado para transmitir emociones mediante cambios progresivos de intensidad.',

		contexto: 'Fue creada con la participación de B’z, con música de Tak Matsumoto y letra de Koshi Inaba. Es el tema principal de la película The Silent Service.',

		significado: 'Explora la dignidad humana, la importancia de los ideales personales y la resistencia emocional frente a circunstancias difíciles.'

	},


	'Chocolat Cadabra': {

		japones: 'ショコラカタブラ',
		fecha: '31 de enero de 2024',
		compositor: 'TAKU INOUE',
		productor: 'TAKU INOUE',
		genero: 'J-Pop / Electrónica',

		descripcion: 'Composición electrónica de carácter dinámico y fantástico. Combina sintetizadores, ritmos bailables y una interpretación vocal que alterna entre momentos juguetones y expresiones teatrales.',

		contexto: 'Fue creada con música de TAKU INOUE y letra de Camellia para celebrar el sexagésimo aniversario de los chocolates de Lotte.',

		significado: 'Utiliza el chocolate y la magia como elementos simbólicos asociados con la imaginación, el disfrute y la transformación de experiencias cotidianas en momentos extraordinarios.'

	},


	'Kura Kura': {

		japones: 'クラクラ',
		fecha: '5 de octubre de 2023',
		compositor: 'meiyo',
		productor: 'meiyo y Yoko Kanno',
		genero: 'J-Pop / Jazz Pop',

		descripcion: 'Composición de ritmo acelerado que incorpora instrumentos de viento, elementos de jazz y una estructura musical dinámica. Ado utiliza diferentes registros vocales para acompañar sus constantes cambios de ritmo.',

		contexto: 'Fue seleccionada como tema de apertura de la segunda temporada de SPY×FAMILY. Sus arreglos musicales estuvieron a cargo de Yoko Kanno y SEATBELTS.',

		significado: 'Puede interpretarse como una representación de las contradicciones humanas, las identidades ocultas y la dificultad de distinguir entre las apariencias y la realidad.'

	},


	'I’m a Controversy': {

		japones: 'アタシは問題作',
		fecha: '20 de febrero de 2023',
		compositor: 'PinocchioP',
		productor: 'PinocchioP',
		genero: 'J-Pop / Electrónica',

		descripcion: 'Composición de carácter irónico que combina sonidos electrónicos, estructuras repetitivas y una interpretación vocal teatral. Su melodía contrasta con las inseguridades expresadas en la letra.',

		contexto: 'Fue desarrollada en colaboración con PinocchioP, uno de los productores más reconocidos de la cultura Vocaloid.',

		significado: 'Explora la presión de ser considerado una figura problemática, las críticas públicas y la distancia entre la imagen que otras personas construyen de alguien y su verdadera personalidad.'

	},


	'Rebellion': {

		japones: 'リベリオン',
		fecha: '19 de septiembre de 2022',
		compositor: 'Chinozo',
		productor: 'Chinozo',
		genero: 'J-Pop / Rock electrónico',

		descripcion: 'Canción de carácter enérgico que combina elementos electrónicos con una interpretación vocal agresiva y decidida. Presenta una estructura musical acelerada y numerosos cambios expresivos.',

		contexto: 'Fue compuesta por Chinozo e incorporada como canción de inserción en la película Re/Member.',

		significado: 'Representa la rebeldía, la resistencia frente a las imposiciones externas y la determinación de continuar avanzando incluso cuando las circunstancias parecen adversas.'

	},


	'All Night Radio': {

		japones: 'オールナイトレディオ',
		fecha: '14 de octubre de 2023',
		compositor: 'Mitchie M',
		productor: 'Mitchie M',
		genero: 'City Pop / Funk / J-Pop',

		descripcion: 'Composición de estilo retro que incorpora elementos del city pop, el funk y la música bailable. Su instrumentación transmite una atmósfera nocturna, alegre y nostálgica.',

		contexto: 'Fue desarrollada por Mitchie M para la producción teatral Ano Yoru de Aetara, vinculada con el ambiente de los programas radiofónicos nocturnos.',

		significado: 'Representa la conexión entre las personas mediante la música y la comunicación. La radio nocturna funciona como un espacio de compañía, entretenimiento y escape de la soledad cotidiana.'

	},


	'Himawari': {

		japones: '向日葵',
		fecha: '11 de julio de 2023',
		compositor: 'Mewhan',
		productor: null,
		genero: 'J-Pop / Balada',

		descripcion: 'Balada de carácter cálido y emocional que presenta una instrumentación delicada y una interpretación vocal expresiva. Su desarrollo progresivo transmite serenidad y esperanza.',

		contexto: 'Fue compuesta por Mewhan, con arreglos de 40mP, para el drama televisivo japonés 18/40 - Futari nara Yume mo Koi mo.',

		significado: 'El girasol representa la admiración, el afecto y la búsqueda de luz en momentos difíciles. La canción puede interpretarse como una expresión de gratitud hacia aquellas personas que brindan apoyo emocional.'

	},


	'Eien no Akuruhi': {

		japones: '永遠のあくる日',
		fecha: '14 de marzo de 2022',
		compositor: 'Teniwoha',
		productor: 'Teniwoha',
		genero: 'J-Pop / Balada',

		descripcion: 'Composición de carácter romántico y melancólico que combina una melodía delicada con una interpretación vocal profundamente emocional. Destaca por sus contrastes entre fragilidad y potencia.',

		contexto: 'Fue desarrollada por Teniwoha, quien anteriormente había colaborado con Ado en Gira Gira. Su lanzamiento coincidió con la celebración japonesa del White Day.',

		significado: 'Explora el amor, la eternidad y la naturaleza imperfecta de los sentimientos humanos. También puede interpretarse como una reflexión sobre la permanencia emocional de los vínculos, incluso cuando las circunstancias cambian.'

	},


	'MIRROR': {

		japones: 'MIRROR',
		fecha: '31 de mayo de 2024',
		compositor: 'natori',
		productor: 'natori',
		genero: 'J-Pop / Funk / Electrónica',

		descripcion: 'Composición de carácter rítmico que combina elementos electrónicos, líneas de bajo y una interpretación vocal sofisticada. Presenta una atmósfera elegante y nocturna.',

		contexto: 'Fue desarrollada en colaboración con natori, artista y compositor japonés reconocido por combinar elementos del pop contemporáneo con sonidos electrónicos.',

		significado: 'El espejo puede interpretarse como una representación de la percepción personal, la identidad y las contradicciones entre aquello que una persona muestra y aquello que realmente siente.'

	},


	'RuLe': {

		japones: 'ルル',
		fecha: '5 de julio de 2024',
		compositor: 'MARETU',
		productor: 'MARETU',
		genero: 'J-Pop experimental / Rock electrónico',

		descripcion: 'Composición de carácter agresivo que combina sonidos electrónicos distorsionados, estructuras rítmicas intensas y una interpretación vocal cargada de teatralidad.',

		contexto: 'Fue desarrollada por MARETU para el drama televisivo japonés Billion x School e incorporada posteriormente en Zanmu.',

		significado: 'Expresa rechazo hacia las reglas impuestas, las estructuras autoritarias y las expectativas sociales. Puede interpretarse como una defensa de la autonomía individual frente a sistemas que intentan controlar el comportamiento.'

	},


	'Ibara': {

		japones: 'いばら',
		fecha: '9 de mayo de 2023',
		compositor: 'Vaundy',
		productor: 'Vaundy',
		genero: 'J-Pop / Pop Rock',

		descripcion: 'Composición de carácter emotivo y esperanzador que combina elementos del pop rock con una instrumentación progresiva. La interpretación vocal transmite determinación y sensibilidad.',

		contexto: 'Fue desarrollada por Vaundy como tema musical del programa televisivo matutino japonés Mezamashi TV.',

		significado: 'Las espinas funcionan como una metáfora de las dificultades y los obstáculos de la vida. La canción transmite la importancia de continuar avanzando y encontrar fortaleza incluso durante experiencias dolorosas.'

	},


	'Value': {

		japones: 'Value',
		fecha: '23 de febrero de 2024',
		compositor: 'Police Piccadilly',
		productor: 'Police Piccadilly',
		genero: 'J-Pop / Electrónica',

		descripcion: 'Composición que combina sonidos electrónicos, una producción atmosférica y una interpretación vocal que alterna entre introspección e intensidad emocional.',

		contexto: 'Fue desarrollada por Police Piccadilly, productor vinculado con la cultura Vocaloid, y publicada como sencillo antes del lanzamiento de Zanmu.',

		significado: 'Puede interpretarse como una reflexión sobre el valor personal, la necesidad de reconocimiento y las dificultades para definir la propia identidad sin depender de las expectativas de otras personas.'

	},


	'0': {

		japones: '0',
		fecha: '10 de julio de 2024',
		compositor: 'Sheeno Mirin',
		productor: 'Sheeno Mirin',
		genero: 'Electrónica experimental / J-Pop',

		descripcion: 'Composición de carácter experimental que utiliza sonidos electrónicos, estructuras poco convencionales y contrastes vocales para construir una atmósfera inquietante e introspectiva.',

		contexto: 'Es la última canción de Zanmu. Fue desarrollada por Sheeno Mirin y funciona como cierre conceptual del segundo álbum de estudio de Ado.',

		significado: 'El número cero puede interpretarse como una representación del vacío, el final de un ciclo o la posibilidad de comenzar nuevamente. Su posición dentro del álbum permite relacionarla con la desaparición de los sueños y la reconstrucción de la identidad.'

	},

    	'Episode X': {

		japones: 'Episode X',
		fecha: '6 de diciembre de 2024',
		compositor: 'Ayase',
		productor: null,
		genero: 'J-Pop / Rock electrónico',

		descripcion: 'Composición de carácter enérgico que combina sonidos electrónicos, guitarras y una interpretación vocal intensa. Destaca por sus cambios de ritmo y su atmósfera cinematográfica.',

		contexto: 'Fue compuesta por Ayase, integrante de YOASOBI, con arreglos musicales del propio Ayase y Rockwell. Fue utilizada como tema principal de la película Doctor-X.',

		significado: 'Puede interpretarse como una expresión de determinación, independencia y perseverancia frente a situaciones difíciles. Representa la voluntad de continuar avanzando sin renunciar a los ideales personales.'

	},


	'ROCKSTAR': {

		japones: 'ROCKSTAR',
		fecha: '9 de abril de 2025',
		compositor: 'jon-YAKITORY',
		productor: 'jon-YAKITORY',
		genero: 'J-Rock / Rock alternativo',

		descripcion: 'Composición de carácter explosivo que combina guitarras eléctricas, bajo, batería y una interpretación vocal cargada de energía. Destaca por su actitud rebelde y su intensidad instrumental.',

		contexto: 'Fue presentada como una de las dos canciones inéditas de Ado’s Best Adobum. También fue utilizada en una campaña publicitaria de la empresa japonesa Marubeni.',

		significado: 'Puede interpretarse como una representación de la ambición artística, la libertad de expresión y la determinación de perseguir los propios sueños sin dejarse limitar por las expectativas externas.'

	},


	'Shoka': {

		japones: '初夏',
		fecha: '24 de octubre de 2024',
		compositor: 'Ado',
		productor: null,
		genero: 'J-Rock / Rock alternativo',

		descripcion: 'Composición de carácter emocional que combina guitarras eléctricas con una interpretación vocal intensa. Presenta contrastes entre momentos introspectivos y expresiones vocales cercanas al grito.',

		contexto: 'Fue escrita y compuesta por la propia Ado, con arreglos musicales de Ritsuo Mitsui. Representa un momento importante en su trayectoria al mostrar su faceta como compositora y letrista, además de intérprete.',

		significado: 'Explora la frustración, las inseguridades, el sufrimiento emocional y las contradicciones personales. Su carácter introspectivo permite relacionarla con experiencias y sentimientos difíciles de expresar abiertamente.'

	},


	'Hello Signals': {

		japones: 'Hello Signals',
		fecha: 'Pendiente de verificación',
		compositor: 'INE',
		productor: null,
		genero: 'J-Pop / Electrónica',

		descripcion: 'Composición que combina elementos electrónicos con una estructura melódica dinámica y una interpretación vocal expresiva.',

		contexto: 'Fue escrita, compuesta y arreglada por INE, quien también participó en otras composiciones del repertorio de Ado, como Kagakushu. Forma parte del segundo disco de Ado’s Best Adobum.',

		significado: 'Puede interpretarse a partir de la comunicación, la búsqueda de conexión y la necesidad de transmitir sentimientos que no siempre pueden expresarse directamente.'

	},


	'Elf': {

		japones: 'エルフ',
		fecha: '24 de enero de 2025',
		compositor: 'Teniwoha',
		productor: null,
		genero: 'J-Pop / Balada',

		descripcion: 'Composición de carácter emotivo que combina una instrumentación melódica con una interpretación vocal profunda. Su atmósfera transmite melancolía, sensibilidad y determinación.',

		contexto: 'Fue desarrollada por Teniwoha, compositor que anteriormente colaboró con Ado en canciones como Gira Gira y Eien no Akuruhi. Fue utilizada como tema principal del drama japonés The Great Escape.',

		significado: 'Puede interpretarse como una reflexión sobre la soledad, la resistencia emocional y la búsqueda de esperanza. Invita a considerar la importancia de continuar viviendo y encontrar un sentido propio frente a las adversidades.'

	},


	'Bouquet for Me': {

		japones: 'わたしに花束',
		fecha: '9 de abril de 2025',
		compositor: 'shito',
		productor: 'HoneyWorks',
		genero: 'J-Pop / Pop Rock',

		descripcion: 'Composición de carácter melódico y esperanzador que combina una instrumentación alegre con una interpretación vocal emotiva. Presenta una atmósfera cálida y optimista.',

		contexto: 'Fue presentada como una de las dos canciones inéditas de Ado’s Best Adobum. Cuenta con letra de shito y Gom, música de shito y arreglos musicales de HoneyWorks.',

		significado: 'El ramo de flores puede interpretarse como un símbolo de reconocimiento personal, gratitud y aceptación. La canción transmite la importancia de valorar el propio esfuerzo y reconocer los logros alcanzados.'

	},


	'Sakura Biyori and Time Machine (with Hatsune Miku)': {

		japones: '桜日和とタイムマシン',
		fecha: '24 de octubre de 2024',
		compositor: 'Mafumafu',
		productor: null,
		genero: 'J-Pop / Vocaloid / Balada',

		descripcion: 'Composición de carácter melancólico que combina piano, instrumentos de cuerda y elementos electrónicos. Destaca por el contraste entre la voz humana de Ado y la voz sintetizada de Hatsune Miku.',

		contexto: 'Fue escrita, compuesta y arreglada por Mafumafu. La colaboración con Hatsune Miku representa un vínculo especialmente significativo con los orígenes de Ado dentro de la comunidad Vocaloid y la cultura utaite.',

		significado: 'Explora la nostalgia, los recuerdos y el deseo de regresar a momentos importantes del pasado. Las flores de cerezo simbolizan la naturaleza efímera de las experiencias, mientras que la máquina del tiempo representa el deseo de recuperar aquello que se ha perdido.'

	},

    	'Kawaki wo Ameku': {

		japones: 'カワキヲアメク',
		fecha: null,
		compositor: 'Minami',
		productor: null,
		genero: 'J-Rock / Rock alternativo',

		descripcion: 'La composición original combina guitarras eléctricas, cambios de intensidad y una interpretación vocal cargada de emociones.',

		contexto: 'Fue interpretada originalmente por Minami y utilizada como tema de apertura del anime Domestic Girlfriend.',

		significado: 'Explora las contradicciones emocionales, las relaciones afectivas y la frustración provocada por los sentimientos difíciles de comunicar.'

	},


	'Mousou Shikkan■Girl': {

		japones: '妄想疾患■ガール',
		fecha: null,
		compositor: 'Moja',
		productor: null,
		genero: 'Vocaloid / J-Pop',

		descripcion: 'La composición original presenta una estructura rítmica dinámica, elementos electrónicos y una marcada influencia del jazz.',

		contexto: 'Es una composición vinculada con Moja y rerulili, perteneciente a la cultura Vocaloid.',

		significado: 'Puede interpretarse como una representación de las inseguridades personales, las fantasías y las dificultades para establecer relaciones sociales.'

	},


	'Kuchibashi ni Cherry': {

		japones: 'くちばしにチェリー',
		fecha: null,
		compositor: null,
		productor: null,
		genero: 'Jazz / Swing / J-Pop',

		descripcion: 'La canción original combina instrumentos de viento, ritmos de jazz y una estructura musical enérgica con influencias del swing.',

		contexto: 'Fue interpretada originalmente por EGO-WRAPPIN’ y publicada en 2002. También fue utilizada como tema del drama japonés Shiritsu Tantei Hama Mike.',

		significado: 'Su lenguaje metafórico permite interpretarla desde el deseo, la libertad y la espontaneidad de las emociones.'

	},


	'Minagoroshi': {

		japones: 'みなごろし',
		fecha: null,
		compositor: 'Nakiso',
		productor: null,
		genero: 'Vocaloid / Electrónica experimental',

		descripcion: 'La composición original presenta una atmósfera oscura, sonidos electrónicos y estructuras musicales inquietantes.',

		contexto: 'Fue compuesta por Nakiso, productor reconocido dentro de la comunidad Vocaloid por sus composiciones de carácter experimental y perturbador.',

		significado: 'Puede interpretarse como una representación simbólica de emociones destructivas, conflictos internos y sentimientos extremos.'

	},


	'Enter Sandman': {

		japones: 'エンター・サンドマン',
		fecha: null,
		compositor: 'James Hetfield, Lars Ulrich y Kirk Hammett',
		productor: null,
		genero: 'Heavy Metal',

		descripcion: 'La composición original destaca por sus guitarras eléctricas distorsionadas, un riff reconocible y una atmósfera musical oscura e intensa.',

		contexto: 'Fue publicada originalmente por Metallica en 1991 como parte de su quinto álbum de estudio, conocido popularmente como The Black Album.',

		significado: 'Explora los miedos nocturnos, las pesadillas y la transformación de elementos aparentemente inocentes de la infancia en experiencias inquietantes.'

	},


	'La Gata Bajo La Lluvia': {

		japones: null,
		fecha: null,
		compositor: 'Rafael Pérez-Botija',
		productor: null,
		genero: 'Balada romántica / Pop latino',

		descripcion: 'La composición original es una balada en español caracterizada por su melodía emotiva, sus arreglos instrumentales y su intensidad sentimental.',

		contexto: 'Fue popularizada por la cantante española Rocío Dúrcal en 1981, convirtiéndose en una de las canciones más reconocidas de su repertorio.',

		significado: 'Explora la resignación frente al final de una relación amorosa. La imagen de una gata bajo la lluvia simboliza la soledad, la vulnerabilidad y el abandono emocional.'

	},


	'Natsuyoru no Magic': {

		japones: '夏夜のマジック',
		fecha: null,
		compositor: 'Enon Kawatani',
		productor: null,
		genero: 'J-Pop / Indie Rock',

		descripcion: 'La composición original presenta guitarras melódicas, una instrumentación delicada y una atmósfera nocturna y nostálgica.',

		contexto: 'Fue interpretada originalmente por indigo la End, agrupación japonesa liderada por Enon Kawatani.',

		significado: 'Explora los recuerdos románticos, la nostalgia y la naturaleza pasajera de los momentos especiales experimentados durante las noches de verano.'

	},


	'Unknown Mother-Goose': {

		japones: 'アンノウン・マザーグース',
		fecha: null,
		compositor: 'wowaka',
		productor: null,
		genero: 'Vocaloid / Rock electrónico',

		descripcion: 'La composición original combina una producción electrónica compleja, estructuras rítmicas aceleradas y melodías de gran dificultad vocal.',

		contexto: 'Fue publicada por wowaka en 2017 utilizando la voz sintetizada de Hatsune Miku, convirtiéndose en una de sus composiciones más reconocidas.',

		significado: 'Explora la identidad, la expresión artística, el amor y las dificultades para comunicar emociones mediante las palabras y la música.'

	},


	'Fairytale,': {

		japones: 'Fairytale,',
		fecha: null,
		compositor: 'buzzG',
		productor: null,
		genero: 'Vocaloid / J-Rock / Balada',

		descripcion: 'La composición original combina guitarras eléctricas, melodías emotivas y una estructura musical que alterna entre momentos tranquilos e intensos.',

		contexto: 'Fue compuesta por buzzG utilizando la voz sintetizada de GUMI y publicada originalmente en 2012.',

		significado: 'Puede interpretarse como una reflexión sobre las promesas, los recuerdos y la distancia entre las historias idealizadas y la realidad de las relaciones humanas.'

	},


	'Gerende ga Tokeru Hodo Koi Shitai (Live ver.)': {

		japones: 'ゲレンデがとけるほど恋したい',
		fecha: null,
		compositor: 'Kohmi Hirose',
		productor: null,
		genero: 'J-Pop',

		descripcion: 'La composición original presenta una melodía alegre, una instrumentación dinámica y una temática romántica vinculada con la temporada invernal.',

		contexto: 'Fue escrita, compuesta e interpretada originalmente por Kohmi Hirose en 1995. La versión en vivo de Ado figura en nuestro catálogo como pista adicional de la edición física del álbum.',

		significado: 'Expresa el entusiasmo del enamoramiento y la intensidad de los sentimientos románticos, utilizando la nieve y el invierno como elementos simbólicos.'

	}

};


const informacionPorNombre = new Map(

	Object.entries(informacionCanciones).map(([nombre, informacion]) => [

		nombre.trim().toLowerCase(),
		informacion

	])

);


const cancionesPorNombre = new Map();


albumes.forEach((album) => {

	album.canciones.forEach((nombre) => {

		const clave = nombre.trim().toLowerCase();

		const informacion = informacionPorNombre.get(clave);


		if (cancionesPorNombre.has(clave)) {

			const cancionExistente = cancionesPorNombre.get(clave);

			cancionExistente.albumes.push(album.nombre);

			return;

		}


		cancionesPorNombre.set(clave, {

			id: clave,

			nombre: nombre,

			japones: informacion?.japones || null,

			album: album.nombre,

			albumes: [album.nombre],

			imagen: album.imagen,

			anio: album.anio,

			estado: album.estado,

			fecha: informacion?.fecha || null,

			compositor: informacion?.compositor || null,

			productor: informacion?.productor || null,

			genero: informacion?.genero || null,

			descripcion: informacion?.descripcion || null,

			contexto: informacion?.contexto || null,

			significado: informacion?.significado || null,

			informacionCompleta: Boolean(informacion),

			spotify: `https://open.spotify.com/search/${encodeURIComponent('Ado ' + nombre)}`,

			youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent('Ado ' + nombre)}`

		});

	});

});


export const canciones = Array.from(cancionesPorNombre.values());