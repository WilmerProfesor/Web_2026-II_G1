import { useEffect, useState } from 'react'
import "./FormStudents.css"
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../Firebase/config.js"
import ProgressCircule from '../ProgressCircule/ProgressCircule.jsx';



const FormStudents = () => {

    const [data, setData] = useState(null);

    useEffect(() => {
        const getData=async()=>{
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
    }, [])

    return (
        <div id='containerStudent'>
            FormStudents
            { data!=null?
                <>
                    <p>Nombres(s): {data.nombres}</p>
                    <p>Apellidos(s): {data.apellidos} </p>
                    <p>Sexo: {data.sexo}</p>
                    <p>Edad: {data.edad}</p>                
                </>
                :<ProgressCircule/>
            }
        </div>
    )
}

export default FormStudents