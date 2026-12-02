import { useState } from 'react';

import { canciones } from '../data/canciones';
import { albumes } from '../data/albumes';

import '../styles/canciones.css';


export default function Canciones() {

	const [busqueda, setBusqueda] = useState('');

	const [filtro, setFiltro] = useState('Todas');

	const [orden, setOrden] = useState('original');

	const [cancionAbierta, setCancionAbierta] = useState(null);


	const categorias = [

		'Todas',

		...albumes.map((album) => album.nombre)

	];


	const cancionesFiltradas = canciones.filter((cancion) => {

		const texto = busqueda.trim().toLowerCase();


		const coincideBusqueda =

			cancion.nombre.toLowerCase().includes(texto) ||

			(cancion.japones || '').toLowerCase().includes(texto) ||

			(cancion.compositor || '').toLowerCase().includes(texto) ||

			(cancion.genero || '').toLowerCase().includes(texto);


		const coincideAlbum =

			filtro === 'Todas' ||

			cancion.albumes.includes(filtro);


		return coincideBusqueda && coincideAlbum;

	});


	const cancionesOrdenadas = [...cancionesFiltradas].sort((a, b) => {

		if (orden === 'alfabetico') {

			return a.nombre.localeCompare(b.nombre);

		}


		if (orden === 'recientes') {

			return b.anio - a.anio;

		}


		if (orden === 'antiguas') {

			return a.anio - b.anio;

		}


		return 0;

	});


	function alternarCancion(id) {

		setCancionAbierta(cancionAbierta === id ? null : id);

	}


	function limpiarFiltros() {

		setBusqueda('');

		setFiltro('Todas');

		setOrden('original');

		setCancionAbierta(null);

	}


	return (

		<section className="canciones">

			<div className="canciones-portada">

				<span>KYOUGEN ARCHIVE — MUSIC ENCYCLOPEDIA</span>

				<h2>Enciclopedia musical</h2>

				<h3>音楽百科事典</h3>

				<p>

					Explorá las composiciones, historias, significados
					e interpretaciones detrás de la música de Ado.

				</p>

			</div>


			{/* ESTADÍSTICAS */}


			<div className="canciones-estadisticas">

				<div className="canciones-estadistica">

					<strong>{canciones.length}</strong>

					<span>Canciones registradas</span>

				</div>


				<div className="canciones-estadistica">

					<strong>

						{canciones.filter((cancion) => cancion.informacionCompleta).length}

					</strong>

					<span>Canciones documentadas</span>

				</div>


				<div className="canciones-estadistica">

					<strong>

						{canciones.filter((cancion) => !cancion.informacionCompleta).length}

					</strong>

					<span>Fichas en desarrollo</span>

				</div>

			</div>


			{/* BUSCADOR */}


			<div className="canciones-controles">

				<div className="canciones-buscador">

					<label htmlFor="buscar-cancion">

						Buscar canciones

					</label>

					<input id="buscar-cancion" type="search" placeholder="Nombre, compositor, género..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />

				</div>


				<div className="canciones-orden">

					<label htmlFor="orden-canciones">

						Ordenar por

					</label>

					<select id="orden-canciones" value={orden} onChange={(e) => setOrden(e.target.value)}>

						<option value="original">

							Orden original

						</option>

						<option value="alfabetico">

							Orden alfabético (A-Z)

						</option>

						<option value="recientes">

							Álbumes más recientes

						</option>

						<option value="antiguas">

							Álbumes más antiguos

						</option>

					</select>

				</div>


				<button className="canciones-limpiar" onClick={limpiarFiltros}>

					Limpiar filtros

				</button>

			</div>


			{/* FILTROS POR ÁLBUM */}


			<div className="canciones-filtros">

				{categorias.map((categoria) => (

					<button key={categoria} className={filtro === categoria ? 'canciones-filtro-activo' : ''} onClick={() => setFiltro(categoria)}>

						{categoria}

					</button>

				))}

			</div>


			<div className="canciones-resultados">

				Mostrando {cancionesOrdenadas.length} de {canciones.length} canciones

			</div>


			{/* LISTADO DE CANCIONES */}


			<div className="canciones-listado">

				{cancionesOrdenadas.map((cancion) => (

					<article className="canciones-tarjeta" key={cancion.id}>

						<div className="canciones-tarjeta-principal">

							<div className="canciones-imagen">

								<img src={cancion.imagen} alt={`Imagen del álbum ${cancion.album}`} loading="lazy" />

							</div>


							<div className="canciones-informacion">

								<div className="canciones-etiquetas">

									<span className="canciones-etiqueta-album">

										{cancion.album}

									</span>

									<span className={cancion.informacionCompleta ? 'canciones-documentada' : 'canciones-pendiente'}>

										{cancion.informacionCompleta
											? 'Documentada'
											: 'En desarrollo'}

									</span>

									{cancion.estado === 'Próximamente' && (

										<span className="canciones-proxima">

											Próximamente

										</span>

									)}

								</div>


								<h3>{cancion.nombre}</h3>


								{cancion.japones && (

									<h4>{cancion.japones}</h4>

								)}


								<div className="canciones-detalles">

									<span>{cancion.fecha || `Álbum de ${cancion.anio}`}</span>

									{cancion.genero && (

										<span>{cancion.genero}</span>

									)}

								</div>


								<div className="canciones-acciones">

									<button className="canciones-boton" onClick={() => alternarCancion(cancion.id)} aria-expanded={cancionAbierta === cancion.id}>

										{cancionAbierta === cancion.id
											? 'Ocultar información −'
											: 'Ver información +'}

									</button>


									{cancion.estado === 'Publicado' && (

										<div className="canciones-plataformas">

											<a href={cancion.spotify} target="_blank" rel="noreferrer">

												Spotify

											</a>

											<a href={cancion.youtube} target="_blank" rel="noreferrer">

												YouTube

											</a>

										</div>

									)}

								</div>

							</div>

						</div>


						{/* INFORMACIÓN DESPLEGABLE */}


						{cancionAbierta === cancion.id && (

							<div className="canciones-contenido">

								<div className="canciones-contenido-titulo">

									<span>MUSIC ENCYCLOPEDIA</span>

									<h3>Información de la canción</h3>

								</div>


								<div className="canciones-ficha">

									<div className="canciones-ficha-dato">

										<span>Nombre original</span>

										<strong>

											{cancion.japones || 'Pendiente'}

										</strong>

									</div>


									<div className="canciones-ficha-dato">

										<span>Fecha de lanzamiento</span>

										<strong>

											{cancion.fecha || 'Pendiente'}

										</strong>

									</div>


									<div className="canciones-ficha-dato">

										<span>Compositor</span>

										<strong>

											{cancion.compositor || 'Pendiente'}

										</strong>

									</div>


									<div className="canciones-ficha-dato">

										<span>Productor</span>

										<strong>

											{cancion.productor || 'Pendiente'}

										</strong>

									</div>


									<div className="canciones-ficha-dato">

										<span>Género musical</span>

										<strong>

											{cancion.genero || 'Pendiente'}

										</strong>

									</div>


									<div className="canciones-ficha-dato">

										<span>Intérprete</span>

										<strong>Ado</strong>

									</div>


									<div className="canciones-ficha-dato">

										<span>Álbumes</span>

										<strong>

											{cancion.albumes.join(' / ')}

										</strong>

									</div>


									<div className="canciones-ficha-dato">

										<span>Estado</span>

										<strong>{cancion.estado}</strong>

									</div>

								</div>


								{cancion.informacionCompleta ? (

									<div className="canciones-articulos">

										<div className="canciones-articulo">

											<span>01 — DESCRIPTION</span>

											<h4>Descripción musical</h4>

											<p>{cancion.descripcion}</p>

										</div>


										<div className="canciones-articulo">

											<span>02 — CONTEXT</span>

											<h4>Contexto e historia</h4>

											<p>{cancion.contexto}</p>

										</div>


										<div className="canciones-articulo">

											<span>03 — INTERPRETATION</span>

											<h4>Significado e interpretación</h4>

											<p>{cancion.significado}</p>

										</div>

									</div>

								) : (

									<div className="canciones-aviso">

										<h4>Documentación en desarrollo</h4>

										<p>

											Esta canción forma parte del archivo musical,
											pero su información detallada todavía está
											pendiente de investigación e incorporación.

										</p>

									</div>

								)}

							</div>

						)}

					</article>

				))}


				{cancionesOrdenadas.length === 0 && (

					<div className="canciones-sin-resultados">

						<h3>No se encontraron canciones</h3>

						<p>

							Probá con otro nombre o modificá los filtros seleccionados.

						</p>

						<button className="canciones-boton" onClick={limpiarFiltros}>

							Restablecer búsqueda

						</button>

					</div>

				)}

			</div>


			{/* FUENTES Y REFERENCIAS */}


			<div className="canciones-fuentes">

				<h3>Acerca de la enciclopedia</h3>

				<p>

					Kyougen Archive es un proyecto independiente dedicado
					a recopilar y documentar la trayectoria musical de Ado.

					Las interpretaciones presentadas no necesariamente
					representan el significado oficial de las composiciones.

				</p>

				<a href="https://www.universal-music.co.jp/ado/discography/" target="_blank" rel="noreferrer">

					Universal Music Japan — Discografía oficial

				</a>

				<a href="https://ado-official.jp/" target="_blank" rel="noreferrer">

					Ado — Sitio web oficial

				</a>

			</div>

		</section>

	);

}