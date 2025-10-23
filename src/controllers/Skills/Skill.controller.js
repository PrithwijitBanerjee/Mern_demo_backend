import CreateError from "http-errors";
import AllStatusCodes from "../../utils/AllStatusCodes.js";
import SkillServices from "../../services/Skills/index.services.js";
import { successHandler } from "../../utils/responseHandler.js";

export const addSkill = async (req, res, next) => {
    try {
        const addedSkillData = await SkillServices.addNewSkill(req.body);
        if (!addedSkillData) {
            return next(CreateError(AllStatusCodes.BadRequest, "Unable to add new skill data!!!"));
        }
        successHandler(res, {
            status: AllStatusCodes.Created,
            message: "Skill has been added successfully",
            payload: {
                ...addedSkillData,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const fetchAllSkills = async (_, res, next) => {
    try {
        const skills = await SkillServices.getAllSkills();
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Skill list fetched successfully",
            payload: {
                skills,
            },
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const removeSkill = async (req, res, next) => {
    try {
        const { id } = req.params;
        const skill = await SkillServices.removeSkillsById(id);
        if (!skill) {
            return next(CreateError(AllStatusCodes.NotFound, `Deletion failed!!!, skill of given id: ${id} does not exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Skill deleted successfully",
            payload: skill,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};

export const updateSkill = async (req, res, next) => {
    try {
        const { id } = req.params;
        const skill = await SkillServices.updateSkillById(id);
        if (!skill) {
            return next(CreateError(AllStatusCodes.NotFound, `Updation failed!!!, skill of given id: ${id} does not exist!!!`));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: "Skill updated successfully",
            payload: skill,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error));
    }
};