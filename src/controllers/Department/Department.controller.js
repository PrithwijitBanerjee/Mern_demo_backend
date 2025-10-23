import CreateError from "http-errors";
import AllStatusCodes from "../../utils/AllStatusCodes.js";
import DepartmentServices from "../../services/Department/index.services.js";
import { successHandler } from "../../utils/responseHandler.js";

export const addDepartment = async (req, res, next) => {
    try {
        const departmentData = await DepartmentServices.addDepartment(req.body);
        successHandler(res, {
            status: AllStatusCodes.Created,
            message: "Department added successfully",
            payload: departmentData,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const getAllDepartments = async (_, res, next) => {
    try {
        const departments = await DepartmentServices.getAllDepartments();
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Departments list has been fetched successfully",
            payload: departments,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const removeDepartmentById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedDepartment = await DepartmentServices.removeDepartmentById(id);
        if (!deletedDepartment) {
            return next(CreateError(AllStatusCodes.NotFound, `Deletion failed!!!, Department of given id: ${id} does not exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Departmemt has been deleted successfully",
            payload: deletedDepartment,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const updateDepartmentById = async (req, res, next) => {
    try {
        if(req.method !== "PUT" && req.method !== "PATCH") {
            return next(CreateError(AllStatusCodes.MethodNotAllowed, `Department Updation failed!!!, ${req.method} method is not allowed!!!`));
        }
        const {id} = req.params;
        const updatedDepartment = await DepartmentServices.updateDepartmentById(req.body, id);
        if(!updatedDepartment) {
            return next(CreateError(AllStatusCodes.NotFound, `Department Updation failed!!!, Department of given id: ${id} does not exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Department has been updated successfully",
            payload: updatedDepartment,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};