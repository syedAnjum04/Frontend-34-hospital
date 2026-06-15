import React,{useState,useEffect} from 'react'
import axios from 'axios'
import './Home.css'
import Doctorcard from './Doctorcard'

export default function Home() {
  const [doctor,setDoctor] = useState([])
  useEffect(()=>{
    loadData(); 
  },[])
  async function loadData(){
    const result = await axios.get("https://doc-back.onrender.com/doctors")
    console.log(result.data);
    setDoctor(result.data)
     
    console.log("doctorrrr:",doctor);
  }


  function deleteDoctor(deleteid){
    axios.delete(`https://doc-back.onrender.com/doctors/${deleteid}`)
    .then((res)=>{
      console.log(res.data);
      alert("Doctor deleted successfully")
      loadData();
    
    })
  }

   
  return (
    <div>
      Homeeee

      <div className='card-parent'>
      {
        doctor.map((i)=>(
          <div key={i.id}>
           {/* <div className='card-child'>
              <p><b>Doctor-Name:</b>{i.name}</p>
              <p><b>Salary:</b>{i.salary}</p>
              <p><b>Gender:</b>{i.gender}</p>
              <p><b>Age:</b>{i.age}</p>
              <p><b>Specialization:</b>{i.specialization}</p>
            </div>  */}
            <Doctorcard
            id={i.id}
            name={i.name}
            salary={i.salary}
            gender={i.gender}
            age={i.age}
            specialization={i.specialization}
            deleteDoctor={deleteDoctor}/>
          </div>
        ))
      
      }
      </div>

    </div>
  )
}

