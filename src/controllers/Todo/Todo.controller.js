import CreateError from "http-errors";
import AllStatusCodes from "../../utils/AllStatusCodes.js";
import TodoServices from "../../services/Todo/index.services.js";
import { successHandler } from "../../utils/responseHandler.js";

export const addNewTodo = async (req, res, next) => {
    try {
        const todo = await TodoServices.createNewTodo(req.body);
        if (!todo) {
            return next(CreateError(AllStatusCodes.BadRequest, "Unable to create new todo"));
        }
        successHandler(res, {
            status: AllStatusCodes.Created,
            message: 'New Todo created successfully',
            payload: todo,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error || "Internal Server Error"));
    }
};

export const getAllTodos = async (req, res, next) => {
    try {
        const todos = await TodoServices.fetchEntireTodos();
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: 'Todos fetched successfully',
            payload: todos,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error || "Internal Server Error"));
    }
};

export const getTodoById = async (req, res, next) => {
    try {
        const { todoId } = req.params;
        const todo = await TodoServices.fetchTodoById(todoId);
        if (!todo) {
            return next(CreateError(AllStatusCodes.NotFound, "Todo not found"));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: 'Todo fetched successfully',
            payload: todo,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error || "Internal Server Error"));
    }
};

export const removeTodoById = async (req, res, next) => {
    try {
        const { todoId } = req.params;
        const deletedTodo = await TodoServices.deleteTodoById(todoId);
        if (!deletedTodo) {
            return next(CreateError(AllStatusCodes.NotFound, "Todo not found"));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: 'Todo deleted successfully',
            payload: deletedTodo,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error || "Internal Server Error"));
    }
};


export const updateTodoById = async (req, res, next) => {
    try {
        if(req.method !== 'PATCH' && req.method !== 'PUT') {
            return next(CreateError(AllStatusCodes.MethodNotAllowed, "Method Not Allowed"));
        }
        const { todoId } = req.params;
        const updatedTodo = await TodoServices.updateTodoById(todoId, req.body);
        if (!updatedTodo) {
            return next(CreateError(AllStatusCodes.NotFound, "Todo not found"));
        }
        successHandler(res, {
            status: AllStatusCodes.OK,
            message: 'Todo updated successfully',
            payload: updatedTodo,
        });
    } catch (error) {
        next(CreateError(AllStatusCodes.InternalServerError, error || "Internal Server Error"));
    }
};
