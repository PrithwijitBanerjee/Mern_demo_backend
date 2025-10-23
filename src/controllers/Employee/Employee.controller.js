import CreateError from "http-errors";
import AllStatusCodes from "../../utils/AllStatusCodes.js";
import EmployeeServices from "../../services/Employee/index.services.js";
import { successHandler } from "../../utils/responseHandler.js";

export const addNewEmployee = async (req, res, next) => {
    try {
        const empSavedData = await EmployeeServices.addNewEmployee(req.body);
        if (!empSavedData) {
            return next(CreateError(AllStatusCodes.BadRequest, "Error while adding new employee!!!"));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Employee has been added successfully",
            payload: {
                ...empSavedData,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const getAllEmployees = async (req, res, next) => {
    try {
        const employees = await EmployeeServices.getAllEmployees();
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Employee list has been fetched successfully",
            payload: {
                employees,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const getEmployeeById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const employee = await EmployeeServices.getEmployeeById(id);
        if (!employee) {
            return next(CreateError(AllStatusCodes.NotFound, `Employee of given id: ${id} does not exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: `Employee of given id: ${id} has been fetched successfully`,
            payload: {
                ...employee,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const deleteEmpById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const employee = await EmployeeServices.deleteEmpById(id);
        if (!employee) {
            return next(CreateError(AllStatusCodes.NotFound, `Deletion failed!!!, Employee of given id: ${id} does exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: `Employee of given id: ${id} has been deleted successfully`,
            payload: {
                ...employee,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};


export const updateEmpById = async (req, res, next) => {
    try {
        if (req.method !== 'PATCH' && req.method !== 'PUT') {
            return next(CreateError(AllStatusCodes.MethodNotAllowed, "Method Not Allowed"));
        }
        const { id } = req.params;
        const employee = await EmployeeServices.updateEmpById(id, req.body);
        if (!employee) {
            return next(CreateError(AllStatusCodes.NotFound, `Updation failed!!!, Employee of given id: ${id} does exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: `Employee of given id: ${id} has been updated successfully`,
            payload: {
                ...employee,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const exportEmpPDF = async (_, res, next) => {
  try {
    const employees = await EmployeeServices.getAllEmployees();
    
    if (!employees || employees.length === 0) {
      return next(CreateError(AllStatusCodes.NotFound, "No employees found to export"));
    }

    // Generate PDF
    const pdfBuffer = await EmployeeServices.generateEmployeePDF(employees);

    // Set response headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=employees-${Date.now()}.pdf`);
    res.setHeader('Content-Length', pdfBuffer.length);

    // Send PDF
    res.send(pdfBuffer);

  } catch (error) {
    next(CreateError(AllStatusCodes.InternalServerError, error.message));
  }
};