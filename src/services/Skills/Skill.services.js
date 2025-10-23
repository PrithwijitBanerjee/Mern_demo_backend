import SkillModel from "../../model/Skills/Skills.model.js";

export const addNewSkill = async skillData => {
  try {
    const skillDoc = new SkillModel({
      ...skillData,
    });
    const skill = await skillDoc.save();
    return skill?._doc;
  } catch (error) {
    throw new Error(error);
  }
};


export const getAllSkills = async () => {
  try {
    const skills = await SkillModel.find({}).sort({
      createdAt: -1,
    }).exec();
    return skills;
  } catch (error) {
    throw new Error(error);
  }
};

export const removeSkillsById = async skillId => {
  try {
    const deletedSkill = await SkillModel.findByIdAndDelete(skillId);
    return deletedSkill?._doc;
  } catch (error) {
    throw new Error(error);
  }
};

export const updateSkillById = async (id, skillData) => {
  try {
    const updatedSkillData = await SkillModel.findByIdAndUpdate(id, {
      ...skillData,
    }, {
      new: true,
    }, {
      upsert: true,
    });
    return updatedSkillData?._doc;
  } catch (error) {
    throw new Error(error);
  }
};