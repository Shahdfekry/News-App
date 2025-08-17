import blogs from "@/data/blogs.json";

export async function PUT(req, context) {
  const { blogId } = await context.params;
  const id = parseInt(blogId);
  const updatedBlog = await req.json();

  const index = blogs.findIndex((blog) => blog.id === id);
  if (index === -1) {
    return new Response(JSON.stringify({ message: "Blog not found" }), {
      status: 404,
    });
  }

  blogs[index] = { ...blogs[index], ...updatedBlog };

  return new Response(JSON.stringify(blogs[index]), { status: 200 });
}

export async function DELETE(req, context) {
  const { blogId } = await context.params;
  const id = parseInt(blogId);

  const index = blogs.findIndex((blog) => blog.id === id);
  if (index === -1) {
    return new Response(JSON.stringify({ message: "Blog not found" }), {
      status: 404,
    });
  }

  blogs.splice(index, 1);

  return new Response(
    JSON.stringify({ message: "Blog deleted successfully" }),
    { status: 200 }
  );
}
