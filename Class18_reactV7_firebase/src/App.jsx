import React from 'react'
import FormStudents from './Components/FormStudents/FormStudents'
import "./App.css"
// import FormularioEstudiante from './Components/FormularioEstudiante/FormularioEstudiante'
import FormularioEstudiante from './Components/FormularioEstudiante/FormularioEstudiante.jsx'

const App = () => {
  return (
    <main>
      <h1>RESTUDIANTES EN FIRESTORE</h1>
      <FormularioEstudiante/>
      <FormStudents/>
    </main>
  )
}

export default App