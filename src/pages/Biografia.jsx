
import '../styles/biografia.css';
import adoBiografia from '../assets/ado-biografia.png';


export default function Biografia() {

	const datos = [

		{ titulo: 'Nombre artístico', valor: 'Ado (アド)' },
		{ titulo: 'Nacimiento', valor: '24 de octubre de 2002' },
		{ titulo: 'Origen', valor: 'Tokio, Japón' },
		{ titulo: 'Ocupación', valor: 'Cantante y utaite' },
		{ titulo: 'Actividad', valor: '2017 — Actualidad' },
		{ titulo: 'Debut profesional', valor: '23 de octubre de 2020' },
		{ titulo: 'Géneros musicales', valor: 'J-Pop, J-Rock y pop alternativo' },
		{ titulo: 'Discográfica', valor: 'Universal Music Japan' }

	];


	const cronologia = [

		{
			anio: '2002',
			titulo: 'Nacimiento',
			descripcion: 'Ado nace el 24 de octubre en Tokio, Japón.'
		},

		{
			anio: '2017',
			titulo: 'Comienzos como utaite',
			descripcion: 'Publica su interpretación de Kimi no Taion en Niconico Douga.'
		},

		{
			anio: '2019',
			titulo: 'Primeras colaboraciones',
			descripcion: 'Participa como vocalista en Kinmokusei, del productor Kujira.'
		},

		{
			anio: '2020',
			titulo: 'Debut profesional',
			descripcion: 'Publica Usseewa, canción compuesta por syudou que impulsa su reconocimiento nacional.'
		},

		{
			anio: '2021',
			titulo: 'Consolidación musical',
			descripcion: 'Amplía su repertorio con canciones como Gira Gira, Odo y Ashura-chan.'
		},

		{
			anio: '2022',
			titulo: 'Kyougen y One Piece Film: Red',
			descripcion: 'Publica su primer álbum de estudio y se convierte en la voz cantante de Uta.'
		},

		{
			anio: '2023',
			titulo: 'Regreso a sus raíces',
			descripcion: 'Publica Ado’s Utattemita Album, dedicado a las versiones musicales.'
		},

		{
			anio: '2024',
			titulo: 'Expansión internacional',
			descripcion: 'Realiza su primera gira mundial, Wish, y publica su segundo álbum de estudio, Zanmu.'
		},

		{
			anio: '2025',
			titulo: 'Hibana y quinto aniversario',
			descripcion: 'Realiza su segunda gira mundial y publica su primer álbum recopilatorio de grandes éxitos.'
		}

	];


	return (

		<section className="biografia">

			<div className="biografia-portada">

				<div className="biografia-portada-texto">

					<span>KYOUGEN ARCHIVE — BIOGRAPHY</span>

					<h2>ADO</h2>

					<h3>アド</h3>

					<p>Una voz que trascendió las fronteras de Japón.</p>

				</div>


				<div className="biografia-portada-imagen">

					<img src={adoBiografia} alt="Ilustración de Ado — Usseewa" />

				</div>

			</div>


			<div className="biografia-contenedor">

				<aside className="biografia-ficha">

					<h3>Información general</h3>

					{datos.map((dato) => (

						<div className="biografia-dato" key={dato.titulo}>

							<span>{dato.titulo}</span>

							<p>{dato.valor}</p>

						</div>

					))}

				</aside>


				<div className="biografia-contenido">

					<article className="biografia-articulo">

						<span>01 — INTRODUCTION</span>

						<h3>¿Quién es Ado?</h3>

						<p>

							Ado es una cantante japonesa reconocida por su
							expresividad vocal, su versatilidad musical y
							su particular identidad artística. Su trayectoria
							comenzó dentro de la cultura musical de internet,
							un entorno que permitió a numerosos artistas
							compartir sus interpretaciones sin necesidad
							de pertenecer inicialmente a una discográfica.

						</p>

						<p>

							Su repertorio combina elementos del pop japonés,
							el rock, la música electrónica y la cultura
							Vocaloid. Su capacidad para interpretar emociones
							contrastantes constituye uno de los elementos
							más representativos de su propuesta musical.

						</p>

					</article>


					<article className="biografia-articulo">

						<span>02 — ORIGINS</span>

						<h3>Orígenes e influencias</h3>

						<p>

							Durante su juventud, Ado descubrió el universo
							de Vocaloid y la comunidad de cantantes que
							publicaban sus interpretaciones en internet.
							Hatsune Miku se convirtió en una de sus
							referencias musicales más importantes.

						</p>

						<p>

							Este entorno creativo le permitió explorar
							distintas maneras de utilizar su voz y encontrar
							una forma de expresión en la que su apariencia
							física no necesitaba ocupar un lugar central.

						</p>

					</article>


					<article className="biografia-articulo">

						<span>03 — ARTISTIC NAME</span>

						<h3>El significado de Ado</h3>

						<p>

							Su nombre artístico procede del kyōgen,
							una forma tradicional de teatro japonés.
							Dentro de esta tradición, el término ado
							designa a un personaje secundario que
							acompaña al protagonista, denominado shite.

						</p>

						<p>

							Ado conoció estos términos durante una
							clase escolar y eligió su nombre por la
							sonoridad que tenía. Esta referencia también
							establece una conexión con el nombre de su
							primer álbum, Kyougen.

						</p>

					</article>


					<article className="biografia-articulo">

						<span>04 — UTAITE ERA</span>

						<h3>Sus comienzos como utaite</h3>

						<p>

							El 10 de enero de 2017, Ado comenzó
							oficialmente su actividad musical en internet
							mediante una versión de Kimi no Taion,
							publicada en Niconico Douga.

						</p>

						<p>

							El término utaite se utiliza para identificar
							a intérpretes que comparten versiones musicales
							en plataformas digitales. Muchos de ellos
							proceden de comunidades relacionadas con
							Vocaloid y la música independiente japonesa.

						</p>

						<p>

							Antes de su debut profesional, Ado participó
							en colaboraciones como Kinmokusei, de Kujira,
							y Shikabanēze, de jon-YAKITORY, que ayudaron
							a ampliar su reconocimiento como vocalista.

						</p>

					</article>


					<article className="biografia-articulo">

						<span>05 — PROFESSIONAL DEBUT</span>

						<h3>Usseewa y el debut profesional</h3>

						<p>

							El 23 de octubre de 2020, un día antes de
							cumplir dieciocho años, Ado debutó bajo
							Universal Music Japan con Usseewa,
							compuesta por el productor syudou.

						</p>

						<p>

							Su interpretación desafiante, acompañada
							por una composición que cuestiona las
							expectativas sociales, llamó rápidamente
							la atención del público japonés.

						</p>

						<p>

							El éxito de la canción permitió que su
							propuesta llegara a una audiencia mucho
							mayor y estableció las bases de su
							posterior carrera profesional.

						</p>

					</article>


					<article className="biografia-articulo">

						<span>06 — GLOBAL EXPANSION</span>

						<h3>Reconocimiento internacional</h3>

						<p>

							En enero de 2022 publicó Kyougen,
							su primer álbum de estudio. Ese mismo
							año participó en One Piece Film: Red
							como voz cantante del personaje Uta.

						</p>

						<p>

							Su participación en la película acercó
							su música a nuevos públicos internacionales.
							Esta expansión continuó en 2024 con Wish,
							su primera gira mundial, y con el
							lanzamiento de Zanmu.

						</p>

						<p>

							En 2025 celebró cinco años desde su debut
							profesional mediante nuevos proyectos
							musicales y su segunda gira mundial,
							Hibana.

						</p>

					</article>


					<article className="biografia-articulo">

						<span>07 — ARTISTIC IDENTITY</span>

						<h3>Identidad artística y estilo vocal</h3>

						<p>

							El anonimato constituye una característica
							fundamental de su presentación artística.
							En lugar de centrar su imagen pública en
							su rostro, Ado utiliza ilustraciones,
							personajes y recursos visuales que
							acompañan sus interpretaciones.

						</p>

						<p>

							Su estilo vocal se distingue por los
							contrastes entre pasajes delicados,
							registros graves, voces rasgadas y
							momentos de gran intensidad.

						</p>

						<p>

							Estos recursos le permiten adaptar su
							interpretación a diferentes composiciones,
							transmitiendo emociones como la frustración,
							la vulnerabilidad, la alegría y la rebeldía.

						</p>

					</article>

				</div>

			</div>


			<div className="biografia-cronologia">

				<span>ADO — TIMELINE</span>

				<h2>Cronología musical</h2>

				<p>Un recorrido por los principales acontecimientos de su trayectoria.</p>


				<div className="biografia-linea">

					{cronologia.map((evento) => (

						<article className="biografia-evento" key={evento.anio}>

							<div className="biografia-anio">

								{evento.anio}

							</div>

							<div className="biografia-evento-contenido">

								<h3>{evento.titulo}</h3>

								<p>{evento.descripcion}</p>

							</div>

						</article>

					))}

				</div>

			</div>


			<div className="biografia-fuentes">

				<h3>Fuentes y referencias</h3>

				<a href="https://www.universal-music.co.jp/ado/biography/" target="_blank" rel="noreferrer">

					Universal Music Japan — Biografía oficial

				</a>

				<a href="https://www.universal-music.co.jp/ado/usseewa/" target="_blank" rel="noreferrer">

					Universal Music Japan — Historia de Usseewa

				</a>

				<a href="https://sp.universal-music.co.jp/ado/5thanniversary/" target="_blank" rel="noreferrer">

					Ado — Quinto aniversario

				</a>

			</div>

		</section>

	);

}
