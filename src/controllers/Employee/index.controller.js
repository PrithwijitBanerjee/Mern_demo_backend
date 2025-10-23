import { addNewEmployee, deleteEmpById, exportEmpPDF, getAllEmployees, getEmployeeById, updateEmpById } from "./Employee.controller.js";

const EmployeeController = {
  addNewEmployee,
  getAllEmployees,
  getEmployeeById,
  deleteEmpById,
  updateEmpById,
  exportEmpPDF,
};

export default EmployeeController;