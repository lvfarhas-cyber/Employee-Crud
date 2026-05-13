import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import axios from "axios";

function View() {
  const [employee, setEmpolyee] = useState([]);
  const fetchData = async () => {
    const result = await axios.get("http://localhost:5000/getallemp");
    console.log(result);
    setEmpolyee(result.data.employee);
  };

  const deleteData = async (id) => {
    try{
    const res = await axios.delete(`http://localhost:5000/deletedata/${id}`);
    console.log(res);
    alert("Data delete successfully");
    fetchData();
  }
  catch(e){
    console.log(e)
    alert("deletion failed")
  }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Age</th>
            <th>Desigantion</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employee.map((emp, index) => (
            <tr key={emp._id}>
              <td>{index + 1}</td>
              <td>{emp.name}</td>
              <td>{emp.age}</td>
              <td>{emp.designation}</td>
              <td>{emp.salary}</td>
              <td>
                <Link to={`/editdata/${emp._id}`}>
                  <Button variant="primary">Edit</Button>
                </Link>
                <Button variant="danger" onClick={() => deleteData(emp._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default View;
