import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const PostDetail = ({ posts }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((post) => post.id.toString() === id);

  if (!post) {
    return (
      <div className="text-center py-20 text-xl font-mono text-red-600">
        Post not found.
      </div>
    );
  }

  return (
    <motion.div
      className="container mx-auto px-4 py-16"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <button
        onClick={() => navigate(-1)}
        className="mb-6 border-2 border-black px-4 py-2 text-sm font-bold uppercase hover:bg-black hover:text-white transition-colors"
      >
        ← Volver
      </button>

      <img
        className="w-full h-72 object-cover border-4 border-black"
        src={post.image}
        alt={post.title}
      />

      <h1 className="text-4xl font-bold mt-8 mb-2 text-black tracking-tight">
        {post.title}
      </h1>

      <div className="text-sm text-gray-600 font-mono mb-6">
        by {post.author} · <time>{post.pubDate}</time>
      </div>

      <div className="text-lg text-black leading-relaxed max-w-3xl">
        <p>{post.content}</p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {post.tags.map((tag, index) => (
          <span
            key={index}
            className="text-xs uppercase font-mono border border-black px-2 py-1"
          >
            #{tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default PostDetail;
