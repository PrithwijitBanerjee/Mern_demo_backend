import mongoose from "mongoose";

const designationSchema = new mongoose.Schema({
    desgName: {
        type: String,
        required: [true, "Designation Name is required!!!"],
        unique: [true, "Designation Name must be unique!!!"],
    },
    status: {
        type: mongoose.Schema.Types.ObjectId,
        // ref: "ProjectHelp",
        required: [true, "Status is required!!!"],
    }
}, {
    timestamps: true,
});

const DesignationModel = mongoose.model("Designation", designationSchema);

export default DesignationModel;
