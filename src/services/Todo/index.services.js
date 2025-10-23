import { createNewTodo, deleteTodoById, fetchEntireTodos, fetchTodoById, updateTodoById } from "./Todo.services.js";

const TodoServices = {
    createNewTodo,
    fetchEntireTodos,
    fetchTodoById,
    updateTodoById,
    deleteTodoById,
};

export default TodoServices;