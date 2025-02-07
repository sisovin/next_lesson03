import React from "react";
import Link from "next/link";

const PostsLayout = ({ children }) => {
  const posts = [
    { id: "blog-post-1", title: "Blog Post 1" },
    { id: "blog-post-2", title: "Blog Post 2" },
    { id: "blog-post-3", title: "Blog Post 3" },
  ];

  return (
    <div className="p-6 pb-10 sm:p-6 font-[family-name:var(--font-geist-sans)]">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-center mt-3">Posts Section</h1>
        <p className="font-[family-name:var(--font-geist-sans)] text-2xl mt-4 text-center">
          Manage your blog posts here
        </p>

        {/* Posts List */}
        <div className="mt-8 max-w-2xl mx-auto">
          <ul className="space-y-4">
            {posts.map((post) => (
              <li key={post.id} className="border p-4 rounded hover:bg-gray-50">
                <Link
                  href={`/posts/${post.id}`}
                  className="text-blue-600 hover:underline"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Nested Routes (New Post form, Individual Post pages) */}
      <div className="mt-8">
        {children}
      </div>
    </div>
  );
};

export default PostsLayout;
