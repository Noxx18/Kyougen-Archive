import { useState } from 'react';

import bannerKyougen from '../assets/kyougen-banner.png';

import '../styles/comunidad.css';


export default function Comunidad() {

	const enlaceDiscord = 'https://discord.gg/B7VHatUSmt';

	const [preguntaAbierta, setPreguntaAbierta] = useState(null);


	/* INFORMACIÓN DE LA COMUNIDAD */


	const caracteristicas = [

		{

			id: 1,

			numero: '01',

			titulo: 'Música y Ado',

			descripcion: 'Un espacio para compartir canciones, álbumes, interpretaciones, conciertos y novedades relacionadas con Ado.'

		},

		{

			id: 2,

			numero: '02',

			titulo: 'Comunidad',

			descripcion: 'Conocé personas con intereses similares, participá en conversaciones y compartí tus experiencias con otros miembros.'

		},

		{

			id: 3,

			numero: '03',

			titulo: 'Eventos y actividades',

			descripcion: 'Participá en actividades comunitarias, encuentros, juegos y eventos organizados dentro del servidor.'

		},

		{

			id: 4,

			numero: '04',

			titulo: 'Creatividad',

			descripcion: 'Compartí ilustraciones, diseños, edits, proyectos y otras creaciones inspiradas en Ado y la cultura japonesa.'

		}

	];


	/* EQUIPO ADMINISTRATIVO */


	const equipo = [

		{

			id: 1,

			rol: 'Alto Mando',

			ingles: 'HIGH COMMAND',

			descripcion: 'Responsable de la dirección, organización y gestión general de Kyougen.',

			grupos: [

				{

					cargo: 'Founders',

					integrantes: ['Kuro', 'Endless Noxx']

				},

				{

					cargo: 'Owner',

					integrantes: ['Alexiz']

				},

				{

					cargo: 'Co-Owner',

					integrantes: ['Alex']

				},

				{

					cargo: 'Head Staff',

					integrantes: ['Shioniw', 'Sato']

				}

			]

		},

		{

			id: 2,

			rol: 'Staff',

			ingles: 'STAFF TEAM',

			descripcion: 'Responsable de mantener la convivencia, asistir a los miembros y organizar actividades dentro de la comunidad.',

			grupos: [

				{

					cargo: 'Administradores',

					integrantes: []

				},

				{

					cargo: 'Moderadores',

					integrantes: ['Don Pan']

				},

				{

					cargo: 'Helpers',

					integrantes: ['Laru', 'Asier', 'Ken', 'kill.haze']

				}

			]

		},

		{

			id: 3,

			rol: 'Desarrollo',

			ingles: 'DEVELOPMENT',

			descripcion: 'Responsable de la programación, diseño, mantenimiento e implementación de nuevas funcionalidades de Kyougen Archive.',

			grupos: [

				{

					cargo: 'Creador y desarrollador',

					integrantes: ['Endless Noxx']

				}

			]

		}

	];


	/* PREGUNTAS FRECUENTES */


	const preguntas = [

		{

			id: 1,

			pregunta: '¿Qué es Kyougen?',

			respuesta: 'Kyougen es una comunidad independiente de Discord inspirada en Ado, creada como un espacio de encuentro para personas que comparten intereses musicales, culturales y creativos.'

		},

		{

			id: 2,

			pregunta: '¿Qué es Kyougen Archive?',

			respuesta: 'Kyougen Archive es un proyecto web dedicado a recopilar, organizar y presentar información relacionada con la trayectoria musical de Ado, sus canciones, álbumes, conciertos y comunidad.'

		},

		{

			id: 3,

			pregunta: '¿Necesito conocer toda la discografía de Ado para unirme?',

			respuesta: 'No. Tanto quienes conocen su música desde hace años como quienes recién comienzan a descubrirla son bienvenidos.'

		},

		{

			id: 4,

			pregunta: '¿Cómo puedo participar en la comunidad?',

			respuesta: 'Podés ingresar mediante nuestro enlace de invitación de Discord, consultar las normas del servidor y comenzar a participar en sus diferentes espacios.'

		},

		{

			id: 5,

			pregunta: '¿Puedo sugerir mejoras para Kyougen Archive?',

			respuesta: 'Sí. Podés compartir sugerencias, informar errores o proponer nuevas funciones a través de la comunidad de Discord.'

		},

		{

			id: 6,

			pregunta: '¿Kyougen tiene una relación oficial con Ado?',

			respuesta: 'No. Kyougen y Kyougen Archive son proyectos independientes creados por seguidores. No están afiliados oficialmente con Ado, su equipo artístico ni su discográfica.'

		}

	];


	/* FUNCIONES */


	function alternarPregunta(id) {

		setPreguntaAbierta((anterior) => anterior === id ? null : id);

	}


	return (

		<section className="comunidad">

			{/* PORTADA */}

			<div className="comunidad-portada">

				<img
					src={bannerKyougen}
					alt="Banner de la comunidad Kyougen"
					className="comunidad-banner"
				/>


				<div className="comunidad-portada-sombra"></div>


				<div className="comunidad-portada-contenido">

					<span>KYOUGEN ARCHIVE — COMMUNITY</span>

					<h2>KYOUGEN</h2>

					<h3>狂言</h3>

					<p>

						Más que un archivo musical, un espacio para quienes
						comparten la misma pasión por la música de Ado.

					</p>


					<a
						href={enlaceDiscord}
						target="_blank"
						rel="noreferrer"
						className="comunidad-discord-boton"
					>

						Unirse a Discord

					</a>

				</div>

			</div>


			{/* PRESENTACIÓN */}


			<div className="comunidad-presentacion">

				<div className="comunidad-titulo-seccion">

					<span>01 — ABOUT US</span>

					<h3>Sobre Kyougen</h3>

				</div>


				<p>

					Kyougen es una comunidad independiente inspirada en
					Ado y su universo musical, creada con el propósito
					de reunir a personas que comparten intereses,
					experiencias y una misma pasión por la música.

				</p>


				<p>

					Su nombre proviene de Kyougen (狂言), el primer
					álbum de estudio de Ado, publicado en 2022 y
					representativo de una etapa fundamental en su
					trayectoria artística.

				</p>


				<p>

					Kyougen Archive nace como una extensión digital
					de esta comunidad, con el objetivo de conservar,
					documentar y acercar la información musical de Ado
					a todos sus seguidores.

				</p>

			</div>


			{/* CARACTERÍSTICAS */}


			<div className="comunidad-titulo-seccion">

				<span>02 — OUR COMMUNITY</span>

				<h3>¿Qué encontrarás en Kyougen?</h3>

			</div>


			<div className="comunidad-caracteristicas">

				{caracteristicas.map((caracteristica) => (

					<article
						className="comunidad-caracteristica"
						key={caracteristica.id}
					>

						<span className="comunidad-numero">

							{caracteristica.numero}

						</span>


						<h3>{caracteristica.titulo}</h3>


						<p>{caracteristica.descripcion}</p>

					</article>

				))}

			</div>


			{/* SERVIDOR DE DISCORD */}


			<div className="comunidad-discord">

				<div className="comunidad-discord-informacion">

					<span>OFFICIAL COMMUNITY SERVER</span>

					<h3>Encontranos en Discord</h3>


					<p>

						Formá parte de Kyougen, compartí tus canciones
						favoritas, descubrí nuevas interpretaciones y
						conocé a otros seguidores de Ado.

					</p>


					<div className="comunidad-discord-etiquetas">

						<span>Ado</span>

						<span>Social</span>

						<span>Gaming</span>

						<span>NTOX</span>

						<span>SFW</span>

						<span>Español Latino / España</span>

					</div>


					<a
						href={enlaceDiscord}
						target="_blank"
						rel="noreferrer"
						className="comunidad-discord-boton"
					>

						Ingresar al servidor

					</a>

				</div>


				<div className="comunidad-discord-identidad">

					<strong>狂言</strong>

					<h4>KYOUGEN</h4>

					<span>DISCORD COMMUNITY</span>

				</div>

			</div>


			{/* EQUIPO ADMINISTRATIVO */}


			{/* EQUIPO DE KYOUGEN */}


			<div className="comunidad-titulo-seccion">

				<span>03 — COMMUNITY TEAM</span>

				<h3>Equipo de Kyougen</h3>

			</div>


			<div className="comunidad-equipo">

				{equipo.map((area) => (

					<article
						className="comunidad-equipo-tarjeta"
						key={area.id}
					>

						<span>{area.ingles}</span>

						<h3>{area.rol}</h3>

						<p>{area.descripcion}</p>


						<div className="comunidad-equipo-grupos">

							{area.grupos.map((grupo) => (

								<div
									className="comunidad-equipo-grupo"
									key={grupo.cargo}
								>

									<h4>{grupo.cargo}</h4>


									{grupo.integrantes.length > 0 ? (

										<div className="comunidad-equipo-integrantes">

											{grupo.integrantes.map((nombre) => (

												<div
													className="comunidad-equipo-integrante"
													key={nombre}
												>

													<span className="comunidad-equipo-indicador"></span>

													<span>{nombre}</span>

												</div>

											))}

										</div>

									) : (

										<span className="comunidad-equipo-vacante">

											Sin integrantes actualmente

										</span>

									)}

								</div>

							))}

						</div>

					</article>

				))}

			</div>


			{/* EVENTOS Y ACTIVIDADES */}


			<div className="comunidad-titulo-seccion">

				<span>04 — COMMUNITY ACTIVITIES</span>

				<h3>Eventos y actividades</h3>

			</div>


			<div className="comunidad-eventos">

				<div className="comunidad-eventos-informacion">

					<span>COMMUNITY EVENTS</span>

					<h3>Viví la experiencia de Kyougen</h3>


					<p>

						Las actividades de la comunidad buscan generar
						nuevos espacios de interacción, entretenimiento
						y participación entre sus miembros.

					</p>

				</div>


				<div className="comunidad-eventos-aviso">

					<h4>Próximas actividades</h4>

					<p>

						Consultá los anuncios del servidor para conocer
						los próximos eventos y actividades disponibles.

					</p>


					<a
						href={enlaceDiscord}
						target="_blank"
						rel="noreferrer"
					>

						Consultar anuncios de Discord

					</a>

				</div>

			</div>


			{/* PARTICIPACIÓN */}


			<div className="comunidad-participacion">

				<div className="comunidad-titulo-seccion">

					<span>05 — CONTRIBUTE</span>

					<h3>Ayudanos a mejorar Kyougen Archive</h3>

				</div>


				<p>

					Kyougen Archive es un proyecto en constante
					desarrollo. La participación de la comunidad
					es fundamental para mejorar su contenido,
					sus funciones y la calidad de la información.

				</p>


				<div className="comunidad-contribuciones">

					<div className="comunidad-contribucion">

						<h4>Informar errores</h4>

						<p>

							Notificá información incorrecta, problemas
							visuales o errores de funcionamiento.

						</p>

					</div>


					<div className="comunidad-contribucion">

						<h4>Compartir información</h4>

						<p>

							Aportá fuentes, datos musicales y novedades
							relacionadas con Ado.

						</p>

					</div>


					<div className="comunidad-contribucion">

						<h4>Proponer funciones</h4>

						<p>

							Sugerí nuevas herramientas, mejoras y
							características para el sitio web.

						</p>

					</div>

				</div>


				<a
					href={enlaceDiscord}
					target="_blank"
					rel="noreferrer"
					className="comunidad-discord-boton"
				>

					Participar en la comunidad

				</a>

			</div>


			{/* PREGUNTAS FRECUENTES */}


			<div className="comunidad-titulo-seccion">

				<span>06 — FREQUENTLY ASKED QUESTIONS</span>

				<h3>Preguntas frecuentes</h3>

			</div>


			<div className="comunidad-preguntas">

				{preguntas.map((pregunta) => (

					<article
						className="comunidad-pregunta"
						key={pregunta.id}
					>

						<button
							className="comunidad-pregunta-boton"
							onClick={() => alternarPregunta(pregunta.id)}
							aria-expanded={preguntaAbierta === pregunta.id}
							aria-controls={`respuesta-${pregunta.id}`}
						>

							<span>{pregunta.pregunta}</span>

							<strong>

								{preguntaAbierta === pregunta.id ? '−' : '+'}

							</strong>

						</button>


						{preguntaAbierta === pregunta.id && (

							<div
								className="comunidad-respuesta"
								id={`respuesta-${pregunta.id}`}
							>

								<p>{pregunta.respuesta}</p>

							</div>

						)}

					</article>

				))}

			</div>


			{/* AVISO FINAL */}


			<div className="comunidad-aviso">

				<span>INDEPENDENT FAN PROJECT</span>

				<h3>Creado por seguidores, para seguidores.</h3>


				<p>

					Kyougen Archive es un proyecto independiente
					dedicado a la documentación y difusión de la
					trayectoria musical de Ado.

					No posee afiliación oficial con la artista,
					su equipo ni su discográfica.

				</p>


				<strong>KYOUGEN ARCHIVE — 狂言</strong>

			</div>

		</section>

	);

}