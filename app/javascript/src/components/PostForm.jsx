import React, { useState } from "react";
import postsApi from "../apis/posts";
import { useHistory } from "react-router";


const PostForm = () => {
  let history = useHistory();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(false);

  const handleSubmit = async event => {
    event.preventDefault();
    setLoading(true);
    try {
      await postsApi.create({ title, description, upvotes: 12, downvotes: 2, is_bloggable: true });
      setLoading(false);
      history.push("/dashboard");
    } catch (error) {
      // logger.error(error);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-xl shadow-lg space-y-6">
      <h2 className="text-3xl font-bold text-gray-900 text-center">Create New Post</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Post Title Input */}
        <div>
          <label htmlFor="post-title" className="block text-sm font-medium text-gray-700">
            Post Title
          </label>
          <input
            type="text"
            id="post-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="A compelling title for your post"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
          />
        </div>

        {/* Post Description Input (Textarea) */}
        <div>
          <label htmlFor="post-description" className="block text-sm font-medium text-gray-700">
            Post Description
          </label>
          <textarea
            id="post-description"
            rows="5"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write the full content of your post here..."
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out resize-none"
          ></textarea>
        </div>

        {/* Submission Button */}
        <div>
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-black hover:bg-black-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          >
            Publish Post
          </button>
        </div>
      </form>
    </div>
  );
};

export default PostForm;