import express from "express";
import EmployeeController from "../controllers/Employee/index.controller.js";

const EmployeeRouter = express.Router({
    caseSensitive: true,
});

EmployeeRouter
    /** 
    * @method POST
    * @description Add new Employee
    * @body Employee Data
    * @params none
    * **/
    .post("/addNewEmp", EmployeeController.addNewEmployee)

    /** 
    * @method GET
    * @description fetch all employees
    * @body none
    * @params none
    * **/
    .get("/empList", EmployeeController.getAllEmployees)


    /** 
    * @method GET
    * @description fetch employee by :id
    * @body none
    * @params :id
    * **/
    .get("/empList/:id", EmployeeController.getEmployeeById)

    /** 
    * @method GET
    * @description export all employee list in pdf ...
    * @body none
    * @params none
    * **/
    .get("/exportEmp/pdf", EmployeeController.exportEmpPDF)



    /** 
    * @method DELETE
    * @description delete employee by :id
    * @body none
    * @params :id
    * **/
    .delete("/removeEmp/:id", EmployeeController.deleteEmpById)



    /** 
    * @method PUT/PATCH
    * @description update employee by :id
    * @body employee data
    * @params :id
    * **/
    .all("/updateEmp/:id", EmployeeController.updateEmpById);



export default EmployeeRouter;