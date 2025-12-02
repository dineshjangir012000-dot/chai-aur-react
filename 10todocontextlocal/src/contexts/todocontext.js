import { createContext, useContext } from "react";

export const Todocontext = createContext({
    todos : [
        {
            id:1,
            todo : "Todo MSG",
            completed : false
        },
    ],
    addTodo : (todo) => {},
    updateTodo: (id, todo) => {},
    deleteTodo : (id) => {},
    togglecomplete: (id) => {}
})


export const useToDo = () => {
    return useContext(Todocontext)
}


export const TodoProvider = Todocontext.Provider;

