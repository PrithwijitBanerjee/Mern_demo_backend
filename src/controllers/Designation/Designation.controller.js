import CreateError from "http-errors";
import AllStatusCodes from "../../utils/AllStatusCodes.js";
import DesignationService from "../../services/Designation/index.services.js";
import { successHandler } from "../../utils/responseHandler.js";

export const addNewDesignation = async (req, res, next) => {
    try {
        const desgData = await DesignationService.addNewDesignation(req.body);
        if (!desgData) {
            return next(CreateError(AllStatusCodes.BadRequest, "Designation Data is not able to added successfully!!!"));
        }
        successHandler(res, {
            status: AllStatusCodes.Created,
            message: "Designation added successfully",
            payload: {
                ...desgData,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const fetchAllDesignations = async (_, res, next) => {
    try {
        const designations = await DesignationService.getEntireDesignations();
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Designation list has been fetched successfully",
            payload: {
                designations,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const removeDesignationById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedDesg = await DesignationService.removeDesignationById(id);
        if (!deletedDesg) {
            return next(CreateError(AllStatusCodes.NotFound, `Deletion failed!!!, Designation of given id: ${id} does not exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: `Designation of id: ${id} has been deleted successfully`,
            payload: {
                ...deletedDesg,
            }
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));

    }
};

export const updateDesignationById = async (req, res, next) => {
    try {
        if (req.method !== "PUT" && req.method !== "PATCH") {
            return next(CreateError(AllStatusCodes.MethodNotAllowed, `Updation failed!!! ${req.method} method not allowed!!!`));
        }
        const { id } = req.params;
        const updatedDesg = await DesignationService.updateDesignationById(id, req.body);
        if (!updatedDesg) {
            return next(CreateError(AllStatusCodes.NotFound, `Updation failed!!!, Designation of id: ${id} does not exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: `Designation of given id: ${id} has been updated successfully`,
            payload: updatedDesg,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};