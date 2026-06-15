import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function DoctorDetails() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState({})

  useEffect(()=>{
    viewDoctor();
  },[])
  async function viewDoctor(){
    try{
       const result= await axios.get(`https://doc-back.onrender.com/doctors/${id}`)
         console.log(result.data);
         setDoctor(result.data);
    }
    catch(error){

    }
  }
   if(!doctor){
    return <h1>Loading...</h1>
   }
  return (
    <div>
     <p><b>Name:</b>{doctor.name}</p>
     <p><b>Salary:</b>{doctor.salary}</p>
     <p><b>Gender:</b>{doctor.gender}</p>
     <p><b>Age:</b>{doctor.age}</p>
     <p><b>Specialization:</b>{doctor.specialization}</p>
    </div>
  )
}



// doctor={name:'satya deep',salary:4000000,gender:'male',age:30,specialization:'cardio'};
