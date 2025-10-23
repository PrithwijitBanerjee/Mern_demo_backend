import express from "express";
import ProjectHelpController from "../controllers/ProjectHelp/index.controller.js";

const ProjectHelpRouter = express.Router({
    caseSensitive: true,
});

ProjectHelpRouter
    /** 
    * @method POST
    * @description Add new ProjectHelp
    * @body ProjectHelp Data
    * @params none
    * **/
    .post("/addStatus", ProjectHelpController.addProjectStatus)

    /** 
     * @method GET
     * @description Get all project statuses
     * @body none
     * @params none
     * **/

    .get("/getStatus", ProjectHelpController.getAllProjectStatus)

    /** 
     * @method DELETE
     * @description delete project status by :id
     * @body none
     * @params :id
     * **/

    .delete("/deleteStatus/:id", ProjectHelpController.deleteProjectStatus)

    /** 
     * @method PUT/PATCH
     * @description update project status by :id
     * @body none
     * @params :id
     * **/

    .all("/updateStatus/:id", ProjectHelpController.updateProjectStatus);

export default ProjectHelpRouter;
