import { GetStaticPropsContext } from 'next';

export type Todo = {
    id: number;
    userId: number;
    title: string;
    completed: boolean;
};

const TodoDetailPage = ({ todo }: { todo: Todo }) => {
    if (!todo) return null;
    return (
        <div>
            <h1>Todo Detail Page {todo.id}</h1>
            {todo.id + ' - ' + todo.title}
        </div>
    );
};

export default TodoDetailPage;

export const getStaticPaths = async () => {
    console.log('\nGET STATIC PATHS TODOS DETAIL');
    const res = await fetch('https://jsonplaceholder.typicode.com/todos?_page=1');
    const todos = await res.json();

    return {
        // paths: [{ params: { id: '1' } }, { params: { id: '2' } }, { params: { id: '3' } }, { params: { id: '4' } }],
        paths: todos.map((t: Todo) => ({ params: { id: String(t.id) } })),
        fallback: false,
    };
};

export const getStaticProps = async (context: GetStaticPropsContext) => {
    const todoId = context.params?.id;
    console.log('\nGET STATIC PROPS', todoId);
    if (!todoId) {
        return {
            notFound: true,
        };
    }

    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${todoId}`);
    const todo = await res.json();

    return {
        props: {
            // todos: todos.map((t: Todo) => ({ id: t.id, title: t.title })),
            // todos: [],
            todo,
        },
    };
};
