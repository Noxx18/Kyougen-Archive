import { useState } from 'react';

import { albumes } from '../data/albumes';

import '../styles/discografia.css';


export default function Discografia() {

	const [filtro, setFiltro] = useState('Todos');

	const [albumAbierto, setAlbumAbierto] = useState(null);


	const categorias = [

		'Todos',
		'Álbum de estudio',
		'Banda sonora',
		'Álbum de versiones',
		'Álbum recopilatorio'

	];


	const albumesFiltrados = filtro === 'Todos'
		? albumes
		: albumes.filter((album) => album.tipo === filtro);


	function alternarAlbum(id) {

		setAlbumAbierto(albumAbierto === id ? null : id);

	}


	return (

		<section className="discografia">

			<div className="discografia-portada">

				<span>KYOUGEN ARCHIVE — DISCOGRAPHY</span>

				<h2>Discografía</h2>

				<h3>ディスコグラフィー</h3>

				<p>

					Un recorrido por la evolución musical de Ado,
					sus álbumes, proyectos y reinterpretaciones.

				</p>

			</div>


			<div className="discografia-estadisticas">

				<div className="discografia-estadistica">

					<strong>{albumes.length}</strong>

					<span>Proyectos musicales</span>

				</div>


				<div className="discografia-estadistica">

					<strong>

						{albumes.filter((album) => album.estado === 'Publicado').length}

					</strong>

					<span>Álbumes publicados</span>

				</div>


				<div className="discografia-estadistica">

					<strong>

						{albumes.filter((album) => album.estado === 'Próximamente').length}

					</strong>

					<span>Próximos lanzamientos</span>

				</div>

			</div>


			<div className="discografia-filtros">

				{categorias.map((categoria) => (

					<button key={categoria} className={filtro === categoria ? 'filtro-activo' : ''} onClick={() => setFiltro(categoria)}>

						{categoria}

					</button>

				))}

			</div>


			<div className="discografia-resultados">

				<span>

					Mostrando {albumesFiltrados.length} de {albumes.length} proyectos musicales

				</span>

			</div>


			<div className="discografia-albumes">

				{albumesFiltrados.map((album) => (

					<article className="discografia-album" key={album.id}>

						<div className="discografia-album-principal">

							<div className="discografia-imagen">

								<img src={album.imagen} alt={`Portada de ${album.nombre}`} loading="lazy" />

							</div>


							<div className="discografia-informacion">

								<div className="discografia-etiquetas">

									<span className="discografia-tipo">

										{album.tipo}

									</span>

									<span className={album.estado === 'Publicado' ? 'album-publicado' : 'album-proximo'}>

										{album.estado}

									</span>

								</div>


								<h3>{album.nombre}</h3>

								<h4>{album.japones}</h4>


								<div className="discografia-detalles">

									<span>{album.fecha}</span>

									<span>

										{album.canciones.length > 0
											? `${album.canciones.length} pistas listadas`
											: 'Lista de canciones pendiente'}

									</span>

								</div>


								<p>{album.descripcion}</p>


								<div className="discografia-acciones">

									<button className="discografia-boton" onClick={() => alternarAlbum(album.id)} aria-expanded={albumAbierto === album.id}>

										{albumAbierto === album.id
											? 'Ocultar canciones −'
											: 'Ver canciones +'}

									</button>

									{album.estado === 'Publicado' && (

										<div className="discografia-plataformas">

											<a href={`https://open.spotify.com/search/${encodeURIComponent('Ado ' + album.nombre)}`} target="_blank" rel="noreferrer">

												Spotify

											</a>

											<a href={`https://www.youtube.com/results?search_query=${encodeURIComponent('Ado ' + album.nombre)}`} target="_blank" rel="noreferrer">

												YouTube

											</a>

										</div>

									)}

								</div>

							</div>

						</div>


						{albumAbierto === album.id && (

							<div className="discografia-canciones">

								<span>TRACKLIST — {album.anio}</span>

								<h4>Lista de canciones</h4>


								{album.canciones.length > 0 ? (

									<div className="discografia-lista">

										{album.canciones.map((cancion, indice) => (

											<div className="discografia-cancion" key={indice}>

												<span className="discografia-numero">

													{String(indice + 1).padStart(2, '0')}

												</span>

												<p>{cancion}</p>

											</div>

										))}

									</div>

								) : (

									<p className="discografia-pendiente">

										La lista de canciones será incorporada próximamente.

									</p>

								)}

							</div>

						)}

					</article>

				))}

			</div>


			<div className="discografia-fuentes">

				<h3>Fuentes y referencias</h3>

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