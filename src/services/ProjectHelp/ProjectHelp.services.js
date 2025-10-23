import DepartmentModel from "../../model/Department/Department.model.js";
import ProjectHelpModel from "../../model/ProjectHelp/ProjectHelp.model.js";

export const addProjectStatus = async projectHelpData => {
    try {
        const ProjectHelpDoc = new ProjectHelpModel(projectHelpData);
        return await ProjectHelpDoc.save();
    } catch (error) {
        throw error;
    }
};

export const getAllProjectStatus = async () => {
    try {
        return await ProjectHelpModel.find({});
    } catch (error) {
        throw error;
    }
};

export const removeProjectStatus = async id => {
    try {
        const isStatusExist = await DepartmentModel.findOne({
            status: id,
        });
        if (!isStatusExist) {
            return await ProjectHelpModel.findByIdAndDelete(id);
        }
        throw new Error("Can not delete this status as it already used in department table!!!");
    } catch (error) {
        throw error;
    }
};

export const updateProjectStatus = async (id, updateData) => {
    try {
        return await ProjectHelpModel.findByIdAndUpdate(id, updateData, { new: true });
    } catch (error) {
        throw error;
    }
};
