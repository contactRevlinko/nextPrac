async function getUser() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  console.log(data, "data");
  return data;
}

export default async function About() {
  const users = await getUser();
  return (
    <div>
      <h1>About Page</h1>
      <ul>
        {users.map((user: any) => {
          return <li key={user.id}>{user.name}</li>;
        })}
      </ul>
    </div>
  );
}
