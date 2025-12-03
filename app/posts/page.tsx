async function getPosts() {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await res.json();
    return data;
}

export interface Post {
    id?: number;
    userId?: number;
    title?: string;
    body?: string;
}

const PostsPage = async () => {
    const posts = await getPosts();
    return (
        <div>
            {posts?.map((p: Post) => (
                <div key={p.id}>{p.id + '-' + p.title}</div>
            ))}
        </div>
    );
};

// export const getStaticProps = async () => {
//     console.log('static props');
//     return {
//         props: {
//             posts: [],
//         },
//     };
// };

export default PostsPage;
