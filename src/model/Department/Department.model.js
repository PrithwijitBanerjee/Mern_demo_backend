import mongoose from "mongoose";

const departmentSchema = new mongoose.Schema({
    deptName: {
        type: String,
        required: [true, "Department Name is required!!!"],
        unique: [true, "Department Name must be unique!!!"],
    },
    status: {
        type: mongoose.Schema.Types.ObjectId,
        // ref: "ProjectHelp",
        required: [true, "Status is required!!!"],
    }
}, {
    timestamps: true,
});

const DepartmentModel = mongoose.model("Department", departmentSchema);

export default DepartmentModel;
