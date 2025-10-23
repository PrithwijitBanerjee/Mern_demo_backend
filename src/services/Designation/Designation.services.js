import DesignationModel from "../../model/Designation/Designation.model.js";

export const addNewDesignation = async desgData => {
    try {
        const desgDoc = new DesignationModel({
            ...desgData,
        });
        const desgRes = await desgDoc?.save();
        return desgRes?._doc;
    } catch (error) {
        throw new Error(error);
    }
};

export const getEntireDesignations = async () => {
    try {
        const designations = await DesignationModel.aggregate([
            {
                $lookup: {
                    from: "projecthelps",
                    localField: "status",
                    foreignField: "_id",
                    as: "designationStatus",
                }
            },
            {
                $unwind: "$designationStatus",
            },
            {
                $project: {
                    "designationStatus._id": 0,
                    "designationStatus.createdAt": 0,
                    "designationStatus.updatedAt": 0,
                    "designationStatus.__v": 0,
                }
            },
            {
                $sort: {
                    createdAt: -1,
                }
            },
        ]);
        return designations?.filter(designation => designation?.designationStatus?.data === "Active"); // fetch only all active designations ...
    } catch (error) {
        throw new Error(error);
    }
};

export const removeDesignationById = async id => {
    try {
        const deletedDesg = await DesignationModel.findByIdAndDelete(id);
        return deletedDesg?._doc;
    } catch (error) {
        throw new Error(error);
    }
};

export const updateDesignationById = async (id, desgData) => {
    try {
        const updatedDesg = await DesignationModel.findByIdAndUpdate(id, {
            ...desgData,
        }, {
            new: true,
        }, {
            upsert: true,
        });
        return updatedDesg?._doc;
    } catch (error) {
        throw new Error(error);
    }
};