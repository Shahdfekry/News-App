import blogs from "@/data/blogs.json";

export function GET() {
  return new Response(JSON.stringify(blogs), { status: 200 });
}

export async function POST(req) {
  const newBlog = await req.json();
  blogs.push({ ...newBlog, id: blogs.length + 1 });
  return new Response(
    JSON.stringify({ message: "Blog created successfully" }),
    { status: 200 }
  );
}
