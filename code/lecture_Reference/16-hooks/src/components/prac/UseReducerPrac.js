import React, { useReducer, useState } from 'react';
import './TodoApp.css'; // CSS 파일을 import

const reducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TODO':
            return [
                ...state,
                { id: Date.now(), text: action.payload, completed: false },
            ];
        case 'TOGGLE_TODO':
            return state.map((todo) =>
                todo.id === action.payload
                    ? { ...todo, completed: !todo.completed }
                    : todo
            );
        case 'DELETE_TODO':
            return state.filter((todo) => todo.id !== action.payload);
        default:
            return state;
    }
};

const UseReducerPrac = () => {
    const [todos, dispatch] = useReducer(reducer, []);
    const [input, setInput] = useState('');

    const handleAdd = () => {
        if (input.trim() === '') return;
        dispatch({ type: 'ADD_TODO', payload: input });
        setInput('');
    };

    return (
        <div className="app-container">
            <h1 className="app-title">Todo App</h1>
            <div className="input-container">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Add a new todo"
                    className="todo-input"
                />
                <button onClick={handleAdd} className="add-button">
                    Add
                </button>
            </div>

            <ul className="todo-list">
                {todos.map((todo) => (
                    <li key={todo.id} className="todo-item">
                        <span
                            className={`todo-text ${todo.completed ? 'completed' : ''}`}
                            onClick={() =>
                                dispatch({
                                    type: 'TOGGLE_TODO',
                                    payload: todo.id,
                                })
                            }
                        >
                            {todo.text}
                        </span>
                        <button
                            onClick={() =>
                                dispatch({
                                    type: 'DELETE_TODO',
                                    payload: todo.id,
                                })
                            }
                            className="delete-button"
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UseReducerPrac;
