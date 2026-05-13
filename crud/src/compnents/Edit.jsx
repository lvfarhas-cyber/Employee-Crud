import React, { useEffect, useState } from 'react'
import Form from 'react-bootstrap/Form';
import Button from "react-bootstrap/Button";
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
function Edit() {
  const navigate=useNavigate()
   const [name, setName] = useState("");
    const [age, setAge] = useState("");
    const [designation, setDesignation] = useState("");
    const [salary, setSalary] = useState("");
  const {id}=useParams()
  // console.log(id)
  const getuserdetails=async(req,res)=>{
    try {
      const res=await axios.get(`http://localhost:5000/getuser/${id}`)
      // console.log(res.data.user);
      setName(res.data.user.name)
      setAge(res.data.user.age)
      setDesignation(res.data.user.designation)
      setSalary(res.data.user.salary)
      
    } catch (error) {
      console.log(error);
      alert("backend error")
    }
  }
  useEffect(() => {
      getuserdetails();
    }, []);
    console.log(name,age,designation,salary)
    const Update=async(e)=>{
      console.log("hitt");
      
          e.preventDefault();
      try {
        const body = { name, age, designation, salary };
        const response = await axios.put(`http://localhost:5000/editdata/${id}`, body)
        alert("edit successfully")
navigate("/")
      } catch (error) {
       console.log(error);
       alert("updation failed")
        
      }
    }
    
  return (
    <div className='w-50 m-auto'>
    <h1 className="text-center">EDIT</h1>
    <form>
        <Form.Label>Name</Form.Label>
<Form.Control type="text" value={name} onChange={(e) => setName(e.target.value)}  />
      <br />
      <Form.Label>Age</Form.Label>
      <Form.Control type="text" value={age} onChange={(e) => setAge(e.target.value)} />
      <br />
      <Form.Label>Designation</Form.Label>
      <Form.Control  type="text" value={designation} onChange={(e) => setDesignation(e.target.value)}/>
       <Form.Label>Salary</Form.Label>
<Form.Control type="text" value={salary} onChange={(e) => setSalary(e.target.value)}/>
   
<Button
 onClick={(event) => {
          Update(event);
        }}
 variant="primary">Update</Button>
 </form>
    </div>
  )
}

export default Edit