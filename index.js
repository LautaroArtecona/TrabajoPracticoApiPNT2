/*
SpaceX API: https://api.spacexdata.com/v4/launches
Ideal para obtener información sobre lanzamientos espaciales y otros datos relacionados
con SpaceX.
*/

import axios from 'axios';
import 'dotenv/config';
/* Ejercicio 1: Mostrar Títulos de alguna información obtenida
Usa fetch para obtener los títulos de los 10 primeros de alguna de las APIs y mostrar en la
consola.
Resultado Esperado: Deberías ver una lista en la consola. */

fetch('https://api.spacexdata.com/v4/launches')
  .then(response => response.json())
  .then(data => {
    const titles = data.slice(0, 10).map(launch => launch.name);
    console.log(titles);
  })
  .catch(error => console.error('Error:', error));


/*Ejercicio 2: Eliminar un Post
Con axios, realiza una petición para eliminar un post utilizando la API de JSONPlaceholder
en https://jsonplaceholder.typicode.com/posts/1.
Resultado Esperado: Deberías recibir una confirmación en la consola de que el post ha
sido eliminado (aunque en JSONPlaceholder, en realidad no se elimina).*/


axios.delete("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => {
    console.log("Post eliminado correctamente");
    console.log(response.data);
  })
  .catch(error => {
    console.error("Error al eliminar el post:", error);
  });



/*
Ejercicio 3: Listar Álbumes de Fotos
Implementa una función async que utilice axios para obtener y mostrar en consola los
álbumes de un usuario desde https://jsonplaceholder.typicode.com/albums?userId=1.
Resultado Esperado: Obtener y mostrar una lista de álbumes para el userId especificado.
*/

const listarAlbumes = async () => {
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/albums?userId=1');
    const albums = response.data;
    console.log(albums);
  } catch (error) {
    console.error('Error al obtener los álbumes:', error);
  }
};

listarAlbumes();


/*
Ejercicio 4: Mostrar Información de Usuario
Usa fetch y async/await para obtener la información del usuario con ID 5 de
JSONPlaceholder y muéstrala en la consola.
Resultado Esperado:
Los detalles del usuario con ID 5 deberían mostrarse en la consola.
*/

const mostrarInfoUsuario = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users/5');
    const userInfo = await response.json();
    console.log(userInfo);
  } catch (error) {
    console.error('Error al obtener la información del usuario:', error);
  }
};

mostrarInfoUsuario();



/*
Ejercicio 5: Eliminar un To-Do
Con axios, envía una petición DELETE para eliminar un TO-DO con un ID específico en
https://jsonplaceholder.typicode.com/todos/1.
Resultado Esperado: La consola debe mostrar una confirmación del lo eliminado.
*/

const eliminarToDo = async () => {
  try {
    const response = await axios.delete('https://jsonplaceholder.typicode.com/todos/1');
    console.log("TO-DO eliminado correctamente");
    console.log(response.data);
  } catch (error) {
    console.error("Error al eliminar el TO-DO:", error);
  }
};

eliminarToDo();





/*
Ejercicio 6: Mostrar Comentarios de un Post
Escribe una función async que obtenga los comentarios del post con ID 2 usando fetch
desde https://jsonplaceholder.typicode.com/comments?postId=2.
*/

const mostrarComentarios = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/comments?postId=2');
    const comments = await response.json();
    console.log(comments);
  } catch (error) {
    console.error('Error al obtener los comentarios:', error);
  }
};

mostrarComentarios();



/*
Ejercicio 7: Eliminar una Foto
Usa fetch y async/await para eliminar una foto con ID 1 desde
https://jsonplaceholder.typicode.com/photos/1
*/

const eliminarFoto = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/photos/1', {
      method: 'DELETE'
    });
    console.log("Foto eliminada correctamente");
    console.log(response);
  } catch (error) {
    console.error("Error al eliminar la foto:", error);
  }
};

eliminarFoto();



/*
Ejercicio 8: Mostrar Datos del Clima
Implementa una función async para obtener y mostrar datos del clima de una ciudad
específica usando axios y la API de OpenWeatherMap.
Resultado Esperado: Información del clima para la ciudad especificada se mostrará en
consola. (Necesitas una API key para esto).

este ejercicio no supe como terminarlo


const API_KEY = process.env.API_KEY;

const mostrarClima = async () => {
  try {
    const response = await axios.get(`https://api.openweathermap.org/data/3.0/onecall?lat=33.44&lon=-94.04&appid=${API_KEY}`);
    console.log(response.data);
  } catch (error) {
    console.error('Error al obtener los datos del clima:', error);
  }
};

mostrarClima();
*/ 
/*
Ejercicio 9: Obtener Lista de Tareas
Escribe una función async que use fetch para obtener y mostrar en consola las tareas
pendientes del usuario con ID 3 desde https://jsonplaceholder.typicode.com/todos?userId=3
*/

const obtenerTareas = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?userId=3');
    const tareas = await response.json();
    console.log(tareas);
  } catch (error) {
    console.error('Error al obtener las tareas:', error);
  }
};

obtenerTareas();


/*
Ejercicio 10: Obtener y Mostrar Artículos
Escribe una función obtenerArticulos que haga una solicitud a una API para obtener
artículos y luego muestre los resultados en la consola. Usa la API de JSONPlaceholder para
obtener posts como un ejemplo.
Resultado Esperado: La función debe retornar una nueva promesa.


const obtenerArticulos = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const articulos = await response.json();
    console.log(articulos.data.slice(0, 3)); // Mostramos solo los primeros 3 artículos para no llenar la consola
  } catch (error) {
    console.error('Error al obtener los artículos:', error);
  }
};

obtenerArticulos();
*/


function obtenerArticulos2() {

  return new Promise((res, rej) => {
    
    axios.get('https://jsonplaceholder.typicode.com/posts')
      .then(respuesta => {
        console.log("✅ ¡Artículos obtenidos con éxito!");       

        console.log(respuesta.data.slice(0, 3)); 
        
        res(respuesta.data);
      })
      .catch(error => {
        console.error("❌ Hubo un error al conectar con la API:", error);
        
        rej(error);
      });
  });
}

obtenerArticulos2();
