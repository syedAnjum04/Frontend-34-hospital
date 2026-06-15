import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Doctorcard(props) {
  const navigate = useNavigate()
  return (
     <div className='card-child'>

              <p><b>Doctor-Name:</b>{props.name}</p>
              {/* <p><b>Salary:</b>{props.salary}</p>
              <p><b>Gender:</b>{props.gender}</p>
              <p><b>Age:</b>{props.age}</p> */}
              <p><b>Specialization:</b>{props.specialization}</p>

              <button onClick={()=>navigate(`/doctors/${props.id}`)}>View</button>
              <button onClick={()=>navigate(`/edit/${props.id}`)}>Edit</button>
              <button onClick={()=>{props.deleteDoctor(props.id)}}>Delete</button>
              <button onClick={()=>navigate(`/add-doctor`)}>Add Doctor</button>
            </div>
  )
}