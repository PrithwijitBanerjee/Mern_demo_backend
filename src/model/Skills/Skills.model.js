import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "Skill name must be required!!!"],
        unique: [true, "Skill name should be unique!!!"],
    },
}, {
    timestamps: true,
});

const SkillModel = new mongoose.model("Skill", skillSchema);

export default SkillModel;