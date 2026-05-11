import mongoose, { Schema } from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    img: { type: String, required: true },
    img_key: { type: String, required: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    desc: {
      type: String,
      required: true,
    },
    dept: {
      type: String,
      required: true,
      enum: ["board", "management"],
      lowercase: true,
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

if (mongoose.models.employees) {
  delete mongoose.models.employees;
}

const employeeModel = mongoose.model("employees", employeeSchema);

export default employeeModel;
