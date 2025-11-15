import React, { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router-dom";

import postsApi from "../apis/posts";

const Post = () => {
  const [title, setTitle] = useState();
  const [description, setDescription] = useState();

  const history = useHistory();
  const { slug } = useParams();

  const [pageLoading, setPageLoading] = useState(true);

  const fetchPostDetails = async () => {
    try {
      const {
        data: { post },
      } = await postsApi.show(slug);
      // setTask(task);
      setTitle(post.title);
      setDescription(post.description);
      setPageLoading(false);
    } catch (error) {
      // logger.error(error);
      history.push("/dashboard");
    }
  };

  useEffect(() => {
    fetchPostDetails();
  }, []);

  return (
    <div className="border-b pb-6 blog-post blog-container">
      <h2 className="text-xl font-semibold mb-2 post-title">{title}</h2>
      <p className="text-gray-600 mb-2 post-description">{description}</p>
      <br />
    </div>
  )
}

export default Post