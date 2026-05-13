import React, { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Add() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [designation, setDesignation] = useState("");
  const [salary, setSalary] = useState("");

  const navigate=useNavigate()

  const addEmployee = async (e) => {
    e.preventDefault();
    const body = { name, age, designation, salary };
    console.log(body);
    const response = await axios.post('http://localhost:5000/adddata', body)
    console.log(response)
    alert("Employee Added")
    navigate('/')
  };
  return (
    <div className='w-50 m-auto'>
      <h1 className="text-center">ADD</h1>
      <Form>
      <Form.Label>Name</Form.Label>
      <Form.Control type="text" onChange={(e) => setName(e.target.value)} />
      <br />
      <Form.Label>Age</Form.Label>
      <Form.Control type="text" onChange={(e) => setAge(e.target.value)} />
      <br />
      <Form.Label>Designation</Form.Label>
      <Form.Control
        type="text"
        onChange={(e) => setDesignation(e.target.value)}
      />
      <Form.Label>Salary</Form.Label>
      <Form.Control type="text" onChange={(e) => setSalary(e.target.value)} />
      <Button
        onClick={(event) => {
          addEmployee(event);
        }}
        variant="primary"
      >
        Submit
      </Button>
      </Form>
    </div>
  );
}

export default Add;
