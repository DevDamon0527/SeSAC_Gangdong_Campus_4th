import React, { useRef, useState } from 'react';
import { GToDoItem } from '../types/types';
import TodoItem from './TodoItem';

export default function TodoList() {
    const [todos, setTodos] = useState<GToDoItem<string>[]>([]); // 문자열 타입의 투두 목록
    const [newTodo, setNewTodo] = useState<string>('');
    const inputRef = useRef<HTMLInputElement>(null);

    const addTodo = () => {
        const updatedTodos: GToDoItem<string>[] = [
            ...todos,
            { id: Date.now(), text: newTodo, completed: false },
        ];
        setTodos(updatedTodos);
        setNewTodo('');
    };

    const focusInput = () => {
        inputRef.current?.focus();
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            addTodo();
        }
    };

    const toggleComplete = (targetId: number) => {
        const updatedTodos = todos.map((todo) =>
            todo.id === targetId
                ? { ...todo, completed: !todo.completed }
                : todo
        );
        setTodos(updatedTodos);
    };

    return (
        <>
            <div>
                <h1>TodoList</h1>
                <input
                    type="text"
                    value={newTodo}
                    placeholder="add new todo!"
                    ref={inputRef}
                    onKeyDown={handleKeyDown}
                    onChange={(e) => setNewTodo(e.target.value)}
                />
                <button onClick={addTodo}>ADD</button>
                <button onClick={focusInput}>FOCUS</button>
            </div>
            <ul>
                {todos.map((todo) => (
                    <TodoItem<string>
                        key={todo.id}
                        todo={todo}
                        toggleComplete={toggleComplete}
                    />
                ))}
            </ul>
        </>
    );
}
