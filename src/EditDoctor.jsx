import React from 'react'
import {useParams} from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

export default function EditDoctor() {   
           const[name,setName] = useState("")
            const[salary,setSalary] = useState("")
            const[gender,setGender] = useState("")
            const[age,setAge] = useState("")
            const[specialization,setSpecialization] = useState("")

            const { id } = useParams()
            useEffect(()=>{
                loadDoctor();
            },[])

            function loadDoctor(){
                axios.get(`https://doc-back.onrender.com/doctors/${id}`)
                .then((res)=>{
                    console.log("anjuuuu",res.data);
                    setName(res.data.name)
                    setSalary(res.data.salary)
                    setGender(res.data.gender)
                    setAge(res.data.age)
                    setSpecialization(res.data.specialization)
                })
                .catch((error)=>{
                    console.log(error);
                })
            }


            function handleSubmit(e){
                e.preventDefault();
                axios.put(`https://doc-back.onrender.com/doctors/${id}`,{
                    name:name,
                    salary:salary,
                    gender:gender,
                    age:age,
                    specialization:specialization
                })
                .then((res)=>{
                    console.log(res.data);
                    alert("Doctor updated successfully")
                    setName("")
                    setSalary("")
                    setGender("")
                    setAge("")
                    setSpecialization("")
                })
                
            }
  return (
    <div>
      <h1>Update Doctor</h1>

      <form action="" onSubmit={(e)=>{e.preventDefault(); handleSubmit(e);}}>
        <input type="text" placeholder=' enter your name' value={name} onChange={(e)=>setName(e.target.value)} name="name" />
        <input type="text" placeholder='enter your salary' value={salary} onChange={(e)=>setSalary(e.target.value)} name="salary" />
        <select name="gender" value={gender} onChange={(e)=>setGender(e.target.value)}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input type="text" placeholder='enter your age' value={age} onChange={(e)=>setAge(e.target.value)} name="age" />
        <input type="text" placeholder='specialization' value={specialization} onChange={(e)=>setSpecialization(e.target.value)} name="specialization" />
        <button>Update Doctor</button>
      </form>

    </div>
  )
}
