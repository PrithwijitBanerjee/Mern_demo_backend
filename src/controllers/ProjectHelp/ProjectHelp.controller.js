import CreateError from "http-errors";
import AllStatusCodes from "../../utils/AllStatusCodes.js";
import ProjectHelpServices from "../../services/ProjectHelp/index.services.js";
import { successHandler } from "../../utils/responseHandler.js";

export const addProjectStatus = async (req, res, next) => {
    try {
        const savedProjectHelpData = await ProjectHelpServices.addProjectStatus(req.body);
        successHandler(res, {
            status: AllStatusCodes.Created,
            message: "ProjectHelp Data Added Successfully",
            payload: savedProjectHelpData,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const getAllProjectStatus = async (_, res, next) => {
    try {
        const projectStatus = await ProjectHelpServices.getAllProjectStatus();
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "All ProjectHelp Data Fetched Successfully",
            payload: projectStatus,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const deleteProjectStatus = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedStatus = await ProjectHelpServices.removeProjectStatus(id);
        if (!deletedStatus) {
            return next(CreateError(AllStatusCodes.NotFound, "Deletion failed!!! ProjectHelp Data Not Found"));
        }
        successHandler(res, {
            status: AllStatusCodes.NoContent,
            message: "ProjectHelp Data Deleted Successfully",
            payload: res,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const updateProjectStatus = async (req, res, next) => {
    try {
        if (req.method !== "PUT" && req.method !== "PATCH") {
            return next(CreateError(AllStatusCodes.MethodNotAllowed, "This route only supports PUT method"));
        }
        const { id } = req.params;
        const updatedData = req.body;
        const updatedStatus = await ProjectHelpServices.updateProjectStatus(id, updatedData);
        if (!updatedStatus) {
            return next(CreateError(AllStatusCodes.NotFound, "Update failed!!! ProjectHelp Data Not Found"));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "ProjectHelp Data Updated Successfully",
            payload: res,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};
