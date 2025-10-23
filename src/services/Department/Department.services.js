import DepartmentModel from "../../model/Department/Department.model.js";
import EmployeeModel from "../../model/Employee/Employee.model.js";

export const addDepartment = async departmentData => {
    try {
        const DepartmentDoc = new DepartmentModel({
            ...departmentData,
        });
        return await DepartmentDoc.save();
    } catch (error) {
        throw error;
    }
};

export const getAllDepartments = async () => {
    try {
        const departments = await DepartmentModel.aggregate([
            {
                $lookup: {
                    from: "projecthelps",
                    localField: "status",
                    foreignField: "_id",
                    as: "departmentStatus",
                },
            },
            {
                $unwind: "$departmentStatus",
            },
            {
                $project: {
                    "departmentStatus._id": 0,
                    "departmentStatus.createdAt": 0,
                    "departmentStatus.updatedAt": 0,
                    "departmentStatus.__v": 0,
                }
            },
            {
                $sort: {
                    createdAt: -1,
                }
            }
        ]);

        return departments?.filter(department => department?.departmentStatus?.data === "Active"); // fetch only all active departments ...
    } catch (error) {
        throw error;
    }
};

export const updateDepartmentById = async (departmentData, id) => {
    try {
        const updatedDepartmentData = await DepartmentModel.findByIdAndUpdate(id, {
            ...departmentData,
        }, {
            new: true,
        }, {
            upsert: true,
        });
        return updatedDepartmentData?._doc;
    } catch (error) {
        throw error;
    }
};

export const removeDepartmentById = async id => {
    try {
        const isExist = await EmployeeModel.findOne({
            department: id,
        });
        if (!isExist) {
            return await DepartmentModel.findByIdAndDelete(id)?._doc;
        }
        throw new Error("can not delete this department as it is already used in employee table !!!");
    } catch (error) {
        throw error;
    }
};