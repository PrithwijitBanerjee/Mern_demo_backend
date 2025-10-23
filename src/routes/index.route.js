import express from 'express';
import TodoRouter from './todo.route.js';
import EmployeeRouter from './employee.route.js';
import ProjectHelpRouter from './projectHelp.route.js';
import DepartmentRouter from './department.route.js';
import DesignationRouter from './designation.route.js';
import SkillRouter from './skill.route.js';

const RootRouter = express.Router({
    caseSensitive: true,
});

/** ... All TODO related routes ... **/
RootRouter
    .use('/todo', TodoRouter)

    /** ... All Employee related routes ... **/
    .use("/emp", EmployeeRouter)

    /** ... All ProjectHelp related routes ... **/
    .use("/projectHelp", ProjectHelpRouter)

    /** ... All Department related routes ... **/
    .use("/department", DepartmentRouter)

    /** ... All Designation related routes ... **/
    .use("/designation", DesignationRouter)

    /** ... All Skill related routes ... **/
    .use("/skill", SkillRouter);



export default RootRouter;