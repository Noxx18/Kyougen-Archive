import banner from '../assets/kyougen-banner.png';

import '../styles/Inicio.css';


export default function Inicio({ setSeccion }) {

	return (

		<section className="inicio">

			<div className="inicio-banner">

				<img src={banner} alt="Banner oficial de la comunidad Kyougen" />

			</div>


			<div className="inicio-presentacion">

				<span className="inicio-etiqueta">

					ADO — MUSIC & COMMUNITY

				</span>


				<h2>Kyougen Archive</h2>


				<h3>狂言</h3>


				<p>

					Bienvenido a Kyougen Archive, un espacio dedicado
					a Ado, su música, su trayectoria artística y
					la comunidad que comparte su admiración por ella.

				</p>


				<p>

					Explorá su discografía, descubrí las historias
					detrás de sus canciones y conocé nuestra comunidad.

				</p>


				<div className="inicio-botones">

					<button onClick={() => setSeccion('discografia')}>

						Explorar discografía

					</button>


					<button onClick={() => setSeccion('comunidad')}>

						Conocer Kyougen

					</button>

				</div>

			</div>


			<div className="inicio-tarjetas">

				<article className="inicio-tarjeta" onClick={() => setSeccion('biografia')}>

					<span>01 — HISTORY</span>

					<h3>Biografía</h3>

					<p>
						Conocé los orígenes de Ado y su evolución
						dentro de la industria musical japonesa.
					</p>

					<button>Explorar →</button>

				</article>


				<article className="inicio-tarjeta" onClick={() => setSeccion('discografia')}>

					<span>02 — DISCOGRAPHY</span>

					<h3>Discografía</h3>

					<p>
						Descubrí sus álbumes, sencillos,
						colaboraciones y lanzamientos musicales.
					</p>

					<button>Explorar →</button>

				</article>


				<article className="inicio-tarjeta" onClick={() => setSeccion('canciones')}>

					<span>03 — ENCYCLOPEDIA</span>

					<h3>Enciclopedia musical</h3>

					<p>
						Explorá el contexto, las características
						y las interpretaciones de sus canciones.
					</p>

					<button>Explorar →</button>

				</article>


				<article className="inicio-tarjeta" onClick={() => setSeccion('conciertos')}>

					<span>04 — LIVE EXPERIENCE</span>

					<h3>Conciertos</h3>

					<p>
						Recorré sus giras, presentaciones
						y momentos destacados sobre el escenario.
					</p>

					<button>Explorar →</button>

				</article>

			</div>

		</section>

	);

}