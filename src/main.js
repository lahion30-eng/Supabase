import { createClient } from '@supabase/supabase-js';
import './style.css';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

const botonCargar = document.getElementById('btnCargar');
const tablaVideojuegos = document.getElementById('tablaVideojuegos');
const mensaje = document.getElementById('mensaje');

botonCargar.addEventListener('click', cargarVideojuegos);

async function cargarVideojuegos() {

    mensaje.textContent = 'Cargando videojuegos...';
    tablaVideojuegos.innerHTML = '';

    const { data, error } = await supabase
        .from('videojuegos')
        .select('*')
        .order('id', { ascending: true });

    if (error) {
        console.error(error);
        mensaje.textContent = 'Error al cargar los videojuegos.';
        return;
    }

    if (data.length === 0) {
        mensaje.textContent = 'No hay videojuegos registrados.';
        return;
    }

    data.forEach(videojuego => {

        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td>${videojuego.id}</td>
            <td>${videojuego.nombre}</td>
            <td>${videojuego.genero}</td>
            <td>${videojuego.plataforma}</td>
            <td>$${Number(videojuego.precio).toFixed(2)}</td>
            <td>${videojuego.desarrollador}</td>
        `;

        tablaVideojuegos.appendChild(fila);
    });

    mensaje.textContent = `Se cargaron ${data.length} videojuegos.`;
}