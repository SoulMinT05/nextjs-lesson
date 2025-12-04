export const dynamic = 'force-static'; // ép static nếu cần

export const revalidate = 60; // nếu muốn ISR 60 giây

const fetchTodoDetail = async (id: string) => {
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        cache: 'force-cache',
    });
    const todo = await res.json();
    return todo;
};

const TodoAppDetail = async ({ params }: { params: Promise<{ id: string }> }) => {
    const { id } = await params;
    const todo = await fetchTodoDetail(id);

    return (
        <div>
            Todos App Id {id}
            <p>{todo.title}</p>
            <p>Completed: {todo.completed ? '✅' : '❌'}</p>
        </div>
    );
};

export default TodoAppDetail;
