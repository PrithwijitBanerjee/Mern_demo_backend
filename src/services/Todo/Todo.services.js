import TodoModel from "../../model/Todo/Todo.model.js";
export const createNewTodo = async todoData => {
    try {
        const todoDoc = new TodoModel(todoData);
        await todoDoc.save();
        return todoDoc?._doc;
    } catch (error) {
        return new Error(error);
    }
};

export const fetchEntireTodos = async () => {
    try {
        const todos = await TodoModel.find({});
        if (todos) {
            return todos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
        return [];
    } catch (error) {
        return new Error(error);
    }
};

export const fetchTodoById = async todoId => {
    try {
        const todo = await TodoModel.findById(todoId);
        return todo?._doc;
    } catch (error) {
        return new Error(error);
    }

};


export const deleteTodoById = async todoId => {
    try {
        const todo = await TodoModel.findByIdAndDelete(todoId);
        return todo?._doc;
    } catch (error) {
        return new Error(error);
    }

};

export const updateTodoById = async (todoId, updateData) => {
    try {
        const todo = await TodoModel.findByIdAndUpdate(todoId, updateData, { new: true });
        return todo?._doc;
    } catch (error) {
        return new Error(error);
    }

};
