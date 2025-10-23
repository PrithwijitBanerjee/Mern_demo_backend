import express from "express";
import SkillController from "../controllers/Skills/index.controller.js";

const SkillRouter = express.Router({
    caseSensitive: true,
});

SkillRouter
    /** 
    * @method POST
    * @description Add new Skill
    * @body Skill Data
    * @params none
    * **/
    .post("/addSkill", SkillController.addSkill)

    /** 
    * @method GET
    * @description fetch all Skills
    * @body none
    * @params none
    * **/
    .get("/skills", SkillController.fetchAllSkills)


    /** 
     * 
    * @method DELETE
    * @description delete skill by :id
    * @body none
    * @params :id
    * **/
    .delete("/removeSkill/:id", SkillController.removeSkill)

    /** 
    * @method PUT/PATCH
    * @description update skill by :id
    * @body skill data
    * @params :id
    * **/
    .all("/updateSkill/:id", SkillController.updateSkill);



export default SkillRouter;