import React from "react";
import Link from "next/link";

const PostsPage = () => {
  return (
    <div className="text-center">
      <Link
        href="/posts/new"
        className="inline-block px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Create New Post
      </Link>
    </div>
  );
};

export default PostsPage;
