import express from 'express';
import CreateError from 'http-errors';
import AllStatusCodes from './src/utils/AllStatusCodes.js';
import { errorHandler } from './src/utils/responseHandler.js';
import configObj from './src/config/config.js';
import RootRouter from './src/routes/index.route.js';
import cors from 'cors'

const app = express();
app.use(express.json()); // for both mobile as well as web clients ...
app.use(express.urlencoded({ extended: true })); // for web clients ...

app.use(cors());


/** ... Basic Landling Page ... **/
app.get('/', (_, res) => {
    res.send('Hello World!');
});

app.use(configObj.app.apiUrl, RootRouter);

/** ... Handle Route Not Found Error ... **/
app.use((req, res, next) => {
    next(CreateError(AllStatusCodes.NotFound, "Route Not Found"));
});

/** Handle Error Handling Middleware **/
app.use((err, req, res, next) => {
    if (res?.headersSent) {
        return next(err); // Delegate to express default error handling middleware ...
    } else {
        errorHandler(res, {
            status: err.status || AllStatusCodes.InternalServerError,
            message: err.message || "Internal Server Error",
        });
    }
});


export default app;
