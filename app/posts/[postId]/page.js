import React from "react";

// Simulate fetching post data
async function getPost(id) {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return {
    id,
    title: `Blog Post ${id}`,
    content: "This is the content of the blog post...",
  };
}

const PostPage = async ({ params }) => {
  try {
    // First, await the entire params object
    const resolvedParams = await params;
    // Then access the postId property
    const post = await getPost(resolvedParams.postId);

    return (
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
        <div className="bg-white shadow rounded-lg p-6">
          <p className="text-gray-700">{post.content}</p>
          <div className="mt-4 text-sm text-gray-500">Post ID: {post.id}</div>
        </div>
      </div>
    );
  } catch (error) {
    console.error("Error:", error);
    return <div>Error loading post</div>;
  }
};

export default PostPage;
