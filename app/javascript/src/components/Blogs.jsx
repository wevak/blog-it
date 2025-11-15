import React, { useEffect, useState } from "react";
import postsApi from "../apis/posts";
import './Blog.css';
import { useHistory } from "react-router";

const Blogs = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  let history = useHistory();

  const fetchPosts = async () => {
    try {
      const {
        data: { posts },
      } = await postsApi.fetch();
      setPosts(posts);
      setLoading(false);
    } catch (error) {
      // logger.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen">
        <h4>Loading...</h4>
      </div>
    );
  }

  return (
    <main className="max-w-4xl mx-auto blog-container content">
      <div className="flex-space-btw">
        <h1 className="text-4xl font-bold mb-10 blog-title">Blog posts</h1>
        <h5 className="black-button" onClick={() => history.push("/posts/create")}>Create Post</h5>
      </div>
      <br/>
      <div className="space-y-8 blog-list">
        {posts.map((post, index) => (
          <div key={index} onClick={() => history.push(`/posts/${post.slug}/show`)} className="border-b pb-6 blog-post">
            <h2 className="text-xl font-semibold mb-2 post-title">{post.title}</h2>
            <p className="text-gray-600 mb-2 truncate-multi-line post-description">{post.description}</p>
            <br />
          </div>
        ))}
      </div>
    </main>
  );
};

export default Blogs;
