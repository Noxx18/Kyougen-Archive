import { useState } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Inicio from './pages/Inicio';
import Biografia from './pages/Biografia';
import Discografia from './pages/Discografia';
import Canciones from './pages/Canciones';
import Conciertos from './pages/Conciertos';
import Comunidad from './pages/Comunidad';

import './App.css';


export default function App() {

    const [seccion, setSeccion] = useState('inicio');


    return (

        <div className="kyougen">

            <Navbar
                seccion={seccion}
                setSeccion={setSeccion}
            />


            <main className="contenido">

                {seccion === 'inicio' && <Inicio setSeccion={setSeccion} />}

                {seccion === 'biografia' && <Biografia />}

                {seccion === 'discografia' && <Discografia />}

                {seccion === 'canciones' && <Canciones />}

                {seccion === 'conciertos' && <Conciertos />}

                {seccion === 'comunidad' && <Comunidad />}

            </main>


            <Footer />

        </div>

    );

}