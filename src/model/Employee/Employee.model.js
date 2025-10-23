import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    empName: {
        type: String,
        required: [true, "Employee Name is required!!!"],
    },
    emailId: {
        type: String,
        required: [true, "Email Id is required!!!"],
        unique: true,
    },
    designation: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "Employee Designation is required!!!"],
    },
    joiningDate: {
        type: Date,
        required: [true, "Joining Date is required!!!"],
        default: Date.now(),
    },
    contactNo: {
        type: String,
        required: [true, "Contact No is required!!!"],
        unique: true,
    },
    department: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "Department is required!!!"],
    },
    skills: {
        type: [mongoose.Schema.Types.ObjectId],
        validate: {
            validator: function (arr) {
                return arr != null && arr.length > 0; // must not be empty
            },
            message: "At least one skill is required!!!",
        },
        required: [true, "Skills is required!!!"],
    },
    status: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "Department is required!!!"],
    },
    gender: {
        type: String,
        enum: ["male", "female"],
        required: [true, "Gender is required!!!"],
    }
}, {
    timestamps: true,
}, {
    versionKey: false,
});



const EmployeeModel = new mongoose.model("Employee", employeeSchema);

export default EmployeeModel;