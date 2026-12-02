import { useEffect, useState } from 'react'
import "./App.css"
// funciones para tarbajar con firebase
import { doc, getDoc, setDoc, collection, query, where, getDocs } from "firebase/firestore";
import { db } from "./Firebase/config.js";

const App = () => {

  const [data, setData] = useState(null);
  const [allData, setAllData] = useState([]);

  //*************** */ TRAER UN DOCUMENTO DE FIREBASE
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

  //*************** */ TRAER TODOS LOS DOCUMENTOS DE FIREBASE QUE CUMPLAN UNA COPNDICIÓN  (SI ELIMINO EL WHERE, TRAE TODOS LOS DOCUMENTOS)
  useEffect(() => {
    const getDataAll = async () => {
      const q = query(collection(db, "Estudiante"), where("edad", ">=", 20));
      const querySnapshot = await getDocs(q);
      const students = [];
      querySnapshot.forEach((doc) => {
        // doc.data() is never undefined for query doc snapshots
        console.log(doc.id, " => ", doc.data());
        students.push({ id: doc.id, ...doc.data() });
      });
      setAllData(students);
    }
    getDataAll();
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
      {allData.length > 0 ? (
        <div>
          <h2>Lista de Estudiantes</h2>
          {allData.map((student) => (
            <div key={student.id}>
              <p>Nombre: {student.nombres}</p>
              <p>Edad: {student.edad}</p>
              <hr />
            </div>
          ))}
        </div>
      ) : (
        <p>No hay estudiantes disponibles.</p>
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