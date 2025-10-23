import express from 'express';
import TodoController from '../controllers/Todo/index.controller.js';

const TodoRouter = express.Router({
    caseSensitive: true,
});

TodoRouter
    .post('/addTodo', TodoController.addNewTodo)

    .get('/getTodos', TodoController.getAllTodos)

    .get('/getTodos/:todoId', TodoController.getTodoById)

    .delete('/deleteTodo/:todoId', TodoController.removeTodoById)

    .all('/updateTodo/:todoId', TodoController.updateTodoById);


export default TodoRouter;