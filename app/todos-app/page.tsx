import { Todo } from '@/types';
import Link from 'next/link';

const fetchTodos = async () => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_page=1`);
    const todos = await res.json();
    return todos;
};

const TodosApp = async () => {
    const todos = await fetchTodos();
    return (
        <div>
            <h1>Todos App</h1>
            <ul className="todos-app">
                {todos.map((t: Todo) => (
                    <Link key={t.id} href={`/todos-app/${t.id}`}>
                        <li>{t.id + ' - ' + t.title}</li>
                    </Link>
                ))}
            </ul>
        </div>
    );
};

export default TodosApp;
