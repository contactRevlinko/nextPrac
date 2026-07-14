interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default async function PostsPage() {

  await new Promise((resolve) => setTimeout(resolve, 5000));

  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts",

    {
         cache: 'no-store' 
    }
  );

  console.log("Fetched at:", new Date().toLocaleTimeString());
  const posts: Post[] = await response.json();

  return (
    <main className="h-screen bg-pink-200  text-black">
      <h1>Posts</h1>

      <ul>
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </main>
  );
}