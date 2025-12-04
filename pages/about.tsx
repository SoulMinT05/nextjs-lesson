// import Header from '@/app/components/Header';

import { Todo } from '@/types';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

const Header = dynamic(() => import('@/app/components/Header'), { ssr: false });

const About = () => {
    const router = useRouter();
    const [todos, setTodos] = useState([]);
    const page = router.query?.page;

    useEffect(() => {
        if (!page) return;
        (async () => {
            const res = await fetch(`https://jsonplaceholder.typicode.com/todos?_page=${page}`);
            const todos = await res.json();
            setTodos(todos);
        })();
    }, [page]);

    const handleNextClick = () => {
        router.push(
            {
                pathname: '/about',
                query: {
                    page: Number(router.query?.page) + 1,
                },
            },
            undefined,
            { shallow: true }
        );
    };

    return (
        <div>
            About
            <Header />
            <ul className="todos">
                {todos.map((t: Todo) => (
                    <li key={t.id}>{t.id + ' - ' + t.title}</li>
                ))}
            </ul>
            <button onClick={handleNextClick}>Click me</button>
        </div>
    );
};

export default About;

export const getStaticProps = async () => {
    console.log('GET STATIC PROPS');
    return {
        props: {},
    };
};
