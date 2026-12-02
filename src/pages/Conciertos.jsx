import { useState } from 'react';

import { conciertos } from '../data/concierto.js';

import '../styles/conciertos.css';

export default function Conciertos() {

    const [busqueda, setBusqueda] = useState('');

    const [filtroAnio, setFiltroAnio] = useState('Todos');

    const [filtroTipo, setFilroTipo] = useState('Todos');

    const [filtroEstado, setfiltroEstado] = useState('Todos');

    const [conciertoAbierto, setConciertoAbierto] = useState(null);

    /* estado automatico de los eventos */

    	function obtenerEstado(concierto) {

		const hoy = new Date();

		const inicio = new Date(`${concierto.inicio}T00:00:00`);

		const fin = new Date(`${concierto.fin}T23:59:59`);


		if (hoy < inicio) {

			return 'Próximamente';

		}


		if (hoy > fin) {

			return 'Finalizado';

		}


		return 'En curso';

	}


	const eventos = conciertos.map((concierto) => ({

		...concierto,

		estado: obtenerEstado(concierto)

	}));


	/* ESTADÍSTICAS */


	const eventosFinalizados = eventos.filter((concierto) => concierto.estado === 'Finalizado');

	const eventosProximos = eventos.filter((concierto) => concierto.estado === 'Próximamente');

	const eventosEnCurso = eventos.filter((concierto) => concierto.estado === 'En curso');


	/* CATEGORÍAS */


	const anios = [

		'Todos',

		...new Set(eventos.map((concierto) => concierto.anio))

	];


	const tipos = [

		'Todos',

		...new Set(eventos.map((concierto) => concierto.tipo))

	];


	/* FILTRADO DE EVENTOS */


	const conciertosFiltrados = eventos.filter((concierto) => {

		const texto = busqueda.trim().toLowerCase();


		const coincideBusqueda =

			concierto.nombre.toLowerCase().includes(texto) ||

			concierto.japones.toLowerCase().includes(texto) ||

			concierto.pais.toLowerCase().includes(texto) ||

			concierto.ciudad.toLowerCase().includes(texto) ||

			concierto.recinto.toLowerCase().includes(texto);


		const coincideAnio =

			filtroAnio === 'Todos' ||

			String(concierto.anio) === String(filtroAnio);


		const coincideTipo =

			filtroTipo === 'Todos' ||

			concierto.tipo === filtroTipo;


		const coincideEstado =

			filtroEstado === 'Todos' ||

			concierto.estado === filtroEstado;


		return coincideBusqueda && coincideAnio && coincideTipo && coincideEstado;

	});


	const conciertosOrdenados = [...conciertosFiltrados].sort((a, b) => {

		return b.inicio.localeCompare(a.inicio);

	});


	/* FUNCIONES */


	function alternarConcierto(id) {

		setConciertoAbierto((anterior) => anterior === id ? null : id);

	}


	function limpiarFiltros() {

		setBusqueda('');

		setFiltroAnio('Todos');

		setFiltroTipo('Todos');

		setFiltroEstado('Todos');

		setConciertoAbierto(null);

	}


	function obtenerClaseEstado(estado) {

		if (estado === 'Próximamente') {

			return 'conciertos-proximo';

		}


		if (estado === 'En curso') {

			return 'conciertos-en-curso';

		}


		return 'conciertos-finalizado';

	}


	return (

		<section className="conciertos">

			{/* PORTADA */}

			<div className="conciertos-portada">

				<span>KYOUGEN ARCHIVE — LIVE HISTORY</span>

				<h2>Conciertos y giras</h2>

				<h3>ライブ・ツアー</h3>

				<p>

					Descubrí la evolución de Ado sobre los escenarios,
					desde sus primeras presentaciones en Japón hasta
					sus giras internacionales y próximos proyectos musicales.

				</p>

			</div>


			{/* ESTADÍSTICAS */}

			<div className="conciertos-estadisticas">

				<div className="conciertos-estadistica">

					<strong>{eventos.length}</strong>

					<span>Eventos registrados</span>

				</div>


				<div className="conciertos-estadistica">

					<strong>{eventosFinalizados.length}</strong>

					<span>Eventos finalizados</span>

				</div>


				<div className="conciertos-estadistica">

					<strong>{eventosEnCurso.length}</strong>

					<span>Eventos en curso</span>

				</div>


				<div className="conciertos-estadistica">

					<strong>{eventosProximos.length}</strong>

					<span>Próximos eventos</span>

				</div>

			</div>


			{/* PRÓXIMOS EVENTOS */}

			<div className="conciertos-destacados">

				<div className="conciertos-titulo-seccion">

					<span>UPCOMING EVENTS</span>

					<h3>Próximos conciertos</h3>

				</div>


				{eventosProximos.length > 0 ? (

					<div className="conciertos-proximos-listado">

						{eventosProximos.map((concierto) => (

							<article className="conciertos-destacado" key={concierto.id}>

								<span className="conciertos-proximo">

									Próximamente

								</span>

								<h3>{concierto.nombre}</h3>

								<h4>{concierto.japones}</h4>

								<p>{concierto.descripcion}</p>


								<div className="conciertos-destacado-datos">

									<span>{concierto.fecha}</span>

									<span>{concierto.pais}</span>

									<span>{concierto.tipo}</span>

								</div>


								<a href={concierto.enlace} target="_blank" rel="noreferrer">

									Consultar información oficial

								</a>

							</article>

						))}

					</div>

				) : (

					<div className="conciertos-aviso">

						<h4>No hay próximos eventos registrados</h4>

						<p>

							Los nuevos conciertos y giras serán incorporados
							al archivo cuando se disponga de información.

						</p>

					</div>

				)}

			</div>


			{/* HISTORIAL */}

			<div className="conciertos-titulo-seccion">

				<span>LIVE ARCHIVE</span>

				<h3>Historial de conciertos y giras</h3>

			</div>


			{/* CONTROLES */}

			<div className="conciertos-controles">

				<div className="conciertos-control">

					<label htmlFor="buscar-concierto">

						Buscar evento

					</label>

					<input id="buscar-concierto" type="search" placeholder="Nombre, país, ciudad..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />

				</div>


				<div className="conciertos-control">

					<label htmlFor="filtrar-anio">

						Año

					</label>

					<select id="filtrar-anio" value={filtroAnio} onChange={(e) => setFiltroAnio(e.target.value)}>

						{anios.map((anio) => (

							<option key={anio} value={anio}>

								{anio}

							</option>

						))}

					</select>

				</div>


				<div className="conciertos-control">

					<label htmlFor="filtrar-tipo">

						Tipo de evento

					</label>

					<select id="filtrar-tipo" value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>

						{tipos.map((tipo) => (

							<option key={tipo} value={tipo}>

								{tipo}

							</option>

						))}

					</select>

				</div>


				<div className="conciertos-control">

					<label htmlFor="filtrar-estado">

						Estado

					</label>

					<select id="filtrar-estado" value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>

						<option value="Todos">Todos</option>

						<option value="Finalizado">Finalizado</option>

						<option value="En curso">En curso</option>

						<option value="Próximamente">Próximamente</option>

					</select>

				</div>


				<button className="conciertos-limpiar" onClick={limpiarFiltros}>

					Limpiar filtros

				</button>

			</div>


			<div className="conciertos-resultados">

				Mostrando {conciertosOrdenados.length} de {eventos.length} eventos

			</div>


			{/* LISTADO DE CONCIERTOS */}

			<div className="conciertos-listado">

				{conciertosOrdenados.map((concierto) => (

					<article className="conciertos-tarjeta" key={concierto.id}>

						<div className="conciertos-tarjeta-principal">

							<div className="conciertos-anio">

								<strong>{concierto.anio}</strong>

								<span>LIVE EVENT</span>

							</div>


							<div className="conciertos-informacion">

								<div className="conciertos-etiquetas">

									<span className="conciertos-tipo">

										{concierto.tipo}

									</span>

									<span className={obtenerClaseEstado(concierto.estado)}>

										{concierto.estado}

									</span>

								</div>


								<h3>{concierto.nombre}</h3>

								<h4>{concierto.japones}</h4>


								<div className="conciertos-detalles">

									<span>{concierto.fecha}</span>

									<span>{concierto.pais}</span>

									<span>{concierto.ciudad}</span>

								</div>


								<p>{concierto.descripcion}</p>


								<div className="conciertos-acciones">

									<button className="conciertos-boton" onClick={() => alternarConcierto(concierto.id)} aria-expanded={conciertoAbierto === concierto.id}>

										{conciertoAbierto === concierto.id

											? 'Ocultar información −'

											: 'Ver información +'}

									</button>


									<a href={concierto.enlace} target="_blank" rel="noreferrer">

										Información oficial

									</a>

								</div>

							</div>

						</div>


						{/* INFORMACIÓN DESPLEGABLE */}

						{conciertoAbierto === concierto.id && (

							<div className="conciertos-contenido">

								<div className="conciertos-titulo-seccion">

									<span>EVENT INFORMATION</span>

									<h3>Información del evento</h3>

								</div>


								<div className="conciertos-ficha">

									<div className="conciertos-ficha-dato">

										<span>Nombre original</span>

										<strong>{concierto.japones}</strong>

									</div>


									<div className="conciertos-ficha-dato">

										<span>Fecha</span>

										<strong>{concierto.fecha}</strong>

									</div>


									<div className="conciertos-ficha-dato">

										<span>País</span>

										<strong>{concierto.pais}</strong>

									</div>


									<div className="conciertos-ficha-dato">

										<span>Ciudad</span>

										<strong>{concierto.ciudad}</strong>

									</div>


									<div className="conciertos-ficha-dato">

										<span>Recinto</span>

										<strong>{concierto.recinto}</strong>

									</div>


									<div className="conciertos-ficha-dato">

										<span>Presentaciones</span>

										<strong>{concierto.presentaciones ?? 'Pendiente de verificación'}</strong>

									</div>


									<div className="conciertos-ficha-dato">

										<span>Tipo de evento</span>

										<strong>{concierto.tipo}</strong>

									</div>


									<div className="conciertos-ficha-dato">

										<span>Estado</span>

										<strong>{concierto.estado}</strong>

									</div>

								</div>


								<div className="conciertos-articulo">

									<span>01 — DESCRIPTION</span>

									<h4>Descripción del evento</h4>

									<p>{concierto.descripcion}</p>

								</div>


								<div className="conciertos-articulo">

									<span>02 — HISTORICAL IMPORTANCE</span>

									<h4>Importancia en su trayectoria</h4>

									<p>{concierto.importancia}</p>

								</div>

							</div>

						)}

					</article>

				))}


				{conciertosOrdenados.length === 0 && (

					<div className="conciertos-sin-resultados">

						<h3>No se encontraron eventos</h3>

						<p>

							Probá con otro nombre o modificá los filtros seleccionados.

						</p>

						<button className="conciertos-boton" onClick={limpiarFiltros}>

							Restablecer búsqueda

						</button>

					</div>

				)}

			</div>


			{/* FUENTES Y REFERENCIAS */}

			<div className="conciertos-fuentes">

				<h3>Acerca del archivo de conciertos</h3>

				<p>

					Kyougen Archive es un proyecto independiente dedicado
					a documentar la trayectoria musical de Ado.

					Las fechas y los detalles de los próximos eventos
					pueden estar sujetos a modificaciones.

				</p>


				<a href="https://ado-official.jp/" target="_blank" rel="noreferrer">

					Ado — Sitio web oficial

				</a>


				<a href="https://www.universal-music.co.jp/ado/" target="_blank" rel="noreferrer">

					Universal Music Japan — Ado

				</a>

			</div>

		</section>

	);

}