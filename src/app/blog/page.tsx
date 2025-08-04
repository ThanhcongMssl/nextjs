import Link from "next/link";

const posts = [
  { id: 1, title: "First Post", content: "This is the first post, this is long long long content" },
  { id: 2, title: "Second Post", content: "This is the second post." },
];

export default function Blog() {
  return (
    <div>
      <h2>Post list:</h2>
      <ul className="list-disc pl-5 mt-3">
        {posts.map((post) => (
          <div key={post.id}>
            <Link className="text-sm hover:underline" href={`/blog/${post.id}?content=${post.content}`}>{post.title}</Link>
          </div>
          ))
        }
      </ul>
    </div>
    
  );
}
