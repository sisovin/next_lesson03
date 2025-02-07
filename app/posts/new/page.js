"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const NewPostPage = () => {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      console.log({ title, content });
      // Add form submission logic here
      router.push("/posts");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-6 pb-10 sm:p-6 font-[family-name:var(--font-geist-sans)]">
      <h1 className="text-4xl font-bold text-center mt-3">Create New Post</h1>
      <p className="font-[family-name:var(--font-geist-sans)] text-2xl mt-4">
        Fill out the form below to create a new post.
      </p>
      <form
        onSubmit={handleSubmit}
        className="mt-8 space-y-4 max-w-2xl mx-auto"
      >
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            className="w-full p-2 border rounded"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="content" className="block text-sm font-medium">
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Post content"
            className="w-full p-2 border rounded h-32"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:bg-gray-400"
        >
          {isLoading ? "Creating..." : "Create Post"}
        </button>
      </form>
    </div>
  );
};

export default NewPostPage;
