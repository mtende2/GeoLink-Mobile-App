import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    content: {
      type: String,
      maxLength: 280,
    },
    image: {
      type: String,
      default: "",
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    comments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
      },
    ],

    reposts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    originalPost: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      default: null,
      index: true,
    },
  },
  { timestamps: true }
);

postSchema.index({ createdAt: -1, _id: -1 });
// Profile feed — every "posts by this user" page issues this query.
postSchema.index({ user: 1, createdAt: -1 });
// Reshare lookup — used to find an existing reshare doc for toggle.
postSchema.index({ user: 1, originalPost: 1 });

const Post = mongoose.model("Post", postSchema);

export default Post;
