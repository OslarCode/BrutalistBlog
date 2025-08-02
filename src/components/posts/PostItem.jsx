import React from "react";
import { Link } from "react-router-dom";

const PostItem = ({ id, title, description, pubDate, author, image, tags }) => {
  return (
    <li className="border-2 border-black bg-white group transition-colors duration-300 hover:bg-black list-none p-0 m-0">
      <Link to={`/post/${id}`} title={title} className="flex flex-col h-full">
        {/* Imagen alineada al borde superior con efecto zoom y gris en hover */}
        <div className="w-full h-40 overflow-hidden border-b-2 border-black">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover block transform transition-all duration-300 ease-in-out group-hover:scale-105 group-hover:grayscale"
          />
        </div>

        {/* Contenido */}
        <div className="flex flex-col justify-between flex-1 p-4">
          {/* Autor + fecha */}
          <div className="flex items-center text-xs font-mono text-gray-600 group-hover:text-gray-400">
            <p>{author}</p>
            <span className="mx-2">·</span>
            <time>{pubDate}</time>
          </div>

          {/* Título */}
          <h2 className="mt-2 text-xl font-bold text-black group-hover:text-white leading-snug tracking-tight">
            {title}
          </h2>

          {/* Descripción */}
          <p className="mt-3 text-sm text-gray-600 group-hover:text-gray-400 line-clamp-3">
            {description}
          </p>

          {/* Tags con fondo negro y animación de inversión en hover de la card */}
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="text-xs font-mono uppercase tracking-wide bg-black text-white px-2 py-[2px] border border-black transition-all duration-300 ease-in-out group-hover:bg-white group-hover:text-black"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </li>
  );
};

export default PostItem;
