import Link from "next/link";

export default async function Post({ 
  params,
  searchParams
}: { 
  params: Promise<{ slug: string }>,
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { slug } = await params;
  const { content } = await searchParams || {};
  return (
    <div>
      <h5 className="text-sm font-bold">Post ID: {slug}</h5>
      <p className="mt-5 mb-10 text-sm italic">{content}</p>

      <Link href="/blog" className="mt-10 text-sm underline">
        trở về
      </Link>
    </div>
  );
}
