import { useEffect, useState } from 'react'
import "./App.css"
// funciones para tarbajar con firebase
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "./Firebase/config.js";

const App = () => {

  const [data, setData] = useState(null);

  useEffect(() => {
    const getData = async () => {
      const docRef = doc(db, "Estudiante", "5fKfZiInYp9dRBNWZCJT");
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        console.log("Document data:", docSnap.data());
        setData(docSnap.data());
      } else {
        // docSnap.data() will be undefined in this case
        console.log("No such document!");
      }
    }
    getData();
  }, []);

  const handleCreateStudent = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const nombres = formData.get('nombres');
    const apellidos = formData.get('apellidos');
    const edad = formData.get('edad');
    const sexo = formData.get('sexo');
    const id = formData.get('id');
    console.log({ nombres, apellidos, edad, sexo });

    await setDoc(doc(db, "Estudiante", id), { nombres, apellidos, edad, sexo });
    
    e.target.reset();
  }

  return (
    <main>
      <h1>Datos del estudiante</h1>
      {data ? (
        <div>
          <p>Nombre: {data.nombres}</p>
          <p>Edad: {data.edad}</p>
        </div>
      ) : (
        <p>Cargando datos...</p>
      )}      
      <form onSubmit={handleCreateStudent}>
        <input type="text" name="nombres" placeholder='Ingrese los nombres' />
        <input type="text" name="apellidos" placeholder='Ingrese los apellidos' />
        <input type="number" name="edad" placeholder='Ingrese la edad' />
        <input type="text" name="sexo" placeholder='Ingrese el sexo' />
        <input type="text" name="id" placeholder='Ingrese el ID del estudiante' />
        <button type="submit">Crear Estudiante</button>
      </form>      
    </main>
  )
}

export default App