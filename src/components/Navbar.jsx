export default function Navbar({ seccion, setSeccion}) {

    return (

        <header className="header">

            <h1>Kyougen Archive</h1>

            <nav className="navegacion">


                <button

                    className={seccion === 'inicio' ? 'activo' : ''}
                    onClick={() => setSeccion('inicio')}
                
                >

                    Inicio
                </button>

                <button
                    className={seccion === 'biografia' ? 'activo' : ''}
                    onClick={() => setSeccion('biografia')}
                >
                    
                    Biografia
                </button>

                <button
                    className={seccion === 'discografia' ? 'activo' : ''}
                    onClick={() => setSeccion('discografia')}
                >
                    Discografía
                </button>


                <button
                    className={seccion === 'canciones' ? 'activo' : ''}
                    onClick={() => setSeccion('canciones')}
                >
                    Canciones
                </button>


                <button
                    className={seccion === 'conciertos' ? 'activo' : ''}
                    onClick={() => setSeccion('conciertos')}
                >
                    Conciertos
                </button>


                <button
                    className={seccion === 'comunidad' ? 'activo' : ''}
                    onClick={() => setSeccion('comunidad')}
                >
                    Comunidad
                </button>

            </nav>

        </header>

    );

}