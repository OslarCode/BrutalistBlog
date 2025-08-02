import React from "react";
import PropTypes from "prop-types";

const TagList = ({ tags, onTagClick }) => {
  return (
    <div className="flex flex-wrap gap-2 my-6">
      {tags.map((tag, index) => (
        <button
          key={index}
          onClick={() => onTagClick(tag)}
          className="px-3 py-1 border-2 border-black text-xs font-mono uppercase hover:bg-black hover:text-white transition-colors"
        >
          #{tag}
        </button>
      ))}
    </div>
  );
};

TagList.propTypes = {
  tags: PropTypes.arrayOf(PropTypes.string).isRequired,
  onTagClick: PropTypes.func.isRequired,
};

export default TagList;
