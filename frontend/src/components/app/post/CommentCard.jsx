import React from "react";

const CommentCard = ({ allComments }) => {
  return (
    <div className="space-y-5">
      {allComments.map((comment) => (
        <div className=" border-gray-400 py-12 px-4" key={comment._id}>
          <p className="font-bold text-lg text-gray-900 mb-1">
            {comment.author?.username || "User"}
          </p>
          <p className="text-gray-700 text-lg leading-relaxed">
            {comment.content}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CommentCard;