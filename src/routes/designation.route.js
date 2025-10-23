import express from "express";
import DesignationController from "../controllers/Designation/index.controller.js";

const DesignationRouter = express.Router({
    caseSensitive: true,
});

DesignationRouter
    /** 
    * @method POST
    * @description Add new Designation
    * @body Designation Data
    * @params none
    * **/
    .post("/addDesignation", DesignationController.addNewDesignation)

    /** 
    * @method GET
    * @description fetch all Designation
    * @body none
    * @params none
    * **/
    .get("/designations", DesignationController.fetchAllDesignations)


    /** 
    * @method DELETE
    * @description delete designation by :id
    * @body none
    * @params :id
    * **/
    .delete("/removeDesignation/:id", DesignationController.removeDesignationById)

    /** 
    * @method PUT/PATCH
    * @description update designation by :id
    * @body designation data
    * @params :id
    * **/
    .all("/updateDesignation/:id", DesignationController.updateDesignationById);



export default DesignationRouter;