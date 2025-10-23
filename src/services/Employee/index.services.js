import { addNewEmployee, deleteEmpById, generateEmployeePDF, getAllEmployees, getEmployeeById, updateEmpById } from "./Employee.services.js";

const EmployeeServices = {
    addNewEmployee,
    getAllEmployees,
    getEmployeeById,
    updateEmpById,
    deleteEmpById,
    generateEmployeePDF,
};

export default EmployeeServices;