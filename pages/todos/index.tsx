import Link from 'next/link';

export type Todo = {
    id: number;
    userId: number;
    title: string;
    completed: boolean;
};
export type Todos = Todo[];

const TodosPage = ({ todos }: { todos: Todos }) => {
    return (
        <div>
            {todos.map((t: Todo) => (
                <div key={t.id}>
                    <Link href={`todos/${String(t.id)}`}>{t.id + '-' + t.title}</Link>
                </div>
            ))}
        </div>
    );
};

export default TodosPage;

export const getStaticProps = async () => {
    console.log('static props todos page');
    const res = await fetch('https://jsonplaceholder.typicode.com/todos?_page=1');
    const todos = await res.json();

    return {
        props: {
            todos: todos.map((t: Todo) => ({ id: t.id, title: t.title })),
        },
    };
};
