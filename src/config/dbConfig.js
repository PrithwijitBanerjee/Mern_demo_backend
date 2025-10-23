import mongoose from "mongoose";

import configObj from "./config.js";


export const connnectDB = async (options = {}) => {
    try {
        // console.log('db full url: ', `${dev```
        // console.log('db full url: ', `${configObj?.db?.url}/${configObj?.db?.name}`);

        await mongoose.connect(`${configObj?.db?.url}/${configObj?.db?.name}`, {
            ...options,
        });
        console.log("Connection of Db is successfully established....");

        // check error in db credentials after successfull connection established ...
        mongoose.connection.on('error', error => {
            console.log('Database Connection Error: ', error);
        });
    } catch (error) {
        console.log(`Couldn't connect to db: `, error);
        process.exit(1);
    }
};