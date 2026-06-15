import React from 'react'
import { useState } from 'react'
import axios from 'axios'

export default function AddDoctor() {
    const[name,setName] = useState("")
    const[salary,setSalary] = useState("")
    const[gender,setGender] = useState("")
    const[age,setAge] = useState("")
    const[specialization,setSpecialization] = useState("")

    function handleSubmit(e){
        e.preventDefault();
        const newDoctor = {
            name:name,
            salary:salary,
            gender:gender,
            age:age,
            specialization:specialization
        }
        const response =axios.post("https://doc-back.onrender.com/doctors", newDoctor)
        response.then((res)=>{
            console.log(res.data);
            alert("Doctor added successfully")
        })
    }     

  return (
    <div>
      <h1>register</h1>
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
        <button>Submit</button>
      </form>
    </div>
  )
}
