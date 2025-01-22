import '../styles/TodoList.scss';
import React from 'react';
import { GToDoItem } from '../types/types';

// 제네릭을 적용한 props 타입 정의
interface TodoItemProps<T> {
    todo: GToDoItem<T>;
    toggleComplete: (id: number) => void;
}

export default function TodoItem<T>({
    todo,
    toggleComplete,
}: TodoItemProps<T>) {
    return (
        <li className={todo.completed ? 'completed' : ''}>
            <label htmlFor={`todoItem-${todo.id}`}>
                <input
                    type="checkbox"
                    defaultChecked={todo.completed}
                    id={`todoItem-${todo.id}`}
                    onChange={() => toggleComplete(todo.id)}
                />
                {todo.text}
            </label>
        </li>
    );
}
