import mongoose from "mongoose";

const projectHelpSchema = new mongoose.Schema({
    data: {
        type: String,
        required: [true, "Data is required!!!"],
        enum: ["Active", "Inactive"],
        default: "Active",
    },
}, {
    timestamps: true,
});

const ProjectHelpModel = mongoose.model("ProjectHelp", projectHelpSchema);

export default ProjectHelpModel;
