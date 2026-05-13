import mongoose, { Schema } from "mongoose";

const employeeschema = new Schema({
  name: { type: String, required: true },
  age: { type: String, required: true },
  designation: { type: String, required: true },
  salary: { type: String, required: true },
});
const employee = mongoose.model("Employee", employeeschema);
export default employee;
