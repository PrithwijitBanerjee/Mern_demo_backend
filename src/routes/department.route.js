import express from "express";
import DepartmentController from "../controllers/Department/index.controller.js";

const DepartmentRouter = express.Router({
    caseSensitive: true,
});

DepartmentRouter
    /** 
    * @method POST
    * @description Add new Department
    * @body Employee Data
    * @params none
    * **/
    .post("/addDepartment", DepartmentController.addDepartment)

    /** 
    * @method GET
    * @description fetch all departments
    * @body none
    * @params none
    * **/
    .get("/departments", DepartmentController.getAllDepartments)


    /** 
    * @method DELETE
    * @description delete department by :id
    * @body none
    * @params :id
    * **/
    .delete("/removeDepartment/:id", DepartmentController.removeDepartmentById)

    /** 
    * @method PUT/PATCH
    * @description update department by :id
    * @body employee data
    * @params :id
    * **/
    .all("/updateDepartment/:id", DepartmentController.updateDepartmentById);



export default DepartmentRouter;