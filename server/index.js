import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import employee from "./employee.js";
import e from "cors";

mongoose
  .connect("mongodb://localhost:27017/EMS")
  .then(() => {
    console.log("Mongo DB Connected Succesfully");
  })
  .catch((err) => {
    console.error("Connection error", err);
  });

const server = express();
server.use(express.json());
server.use(cors({ origin: "http://localhost:5173" }));

server.listen(5000, () => {
  console.log("Server start on port 5000");
});

server.post("/adddata", async (req, res) => {
  console.log("hit");
  console.log(req.body);
  const { name, designation, age, salary } = req.body;
  try {
    const exist = await employee.findOne({ name });
    if (exist) {
      res.status(400).json({ message: "Employee already exist" });
    }
    const newemp = new employee({ name, age, designation, salary });
    await newemp.save();
    res.status(200).json({ message: "server error" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "servererror" });
  }
});

server.get("/getallemp", async (req, res) => {
  const result = await employee.find();
  res.status(200).json({ employee: result });
});

server.delete("/deletedata/:id", async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const deleteUser = await employee.findByIdAndDelete(id);
    return res.status(200).json({ message: "deleted successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "servererror" });
  }
});
server.get("/getuser/:id", async (req, res) => {
  try {
    const { id } = req.params;
    // console.log(id);
    const user=await employee.findById(id)
    return res.status(200).json({ message: " userget successfully",user:user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "servererror" });
  }
});
server.put("/editdata/:id", async (req, res) => {
  try{
 const { id } = req.params;
    console.log(id);
    const{name,designation,salary,age} =req.body;
    console.log(req.body)
  const edituser=await employee.findByIdAndUpdate(id,{name,age,designation,salary})
  return res.status(200).json({message:"edit successfully"})
  }
    catch(e){
      console.log(e);
    res.status(500).json({ message: "servererror" });
    }
})

