import LikeButton from "./LikeButton";
import ShareButton from "./ShareButton";
import CommentButton from "./CommentButton";

const PostCard = ({ post, onLike, onShare, onComment }) => {
  return (
    <div className="post-card">
      <div className="post-card__header">
        <img
          src={post.author.avatar}
          alt={post.author.name}
          className="post-card__avatar"
        />
        <h4 className="post-card__author-name">{post.author.name}</h4>
      </div>

      {post.image && (
        <div className="post-card__image">
          <img src={post.image} alt="Post" />
        </div>
      )}

      <div className="post-card__body">
        <p className="post-card__text">{post.text}</p>
      </div>

      <div className="post-card__footer">
        <div className="post-card__actions">
          <LikeButton likes={post.likes} onLike={() => onLike(post.id)} />
          <CommentButton
            commentsCount={post.commentsCount}
            onComment={() => onComment(post.id)}
          />
          <ShareButton onShare={() => onShare(post.id)} />
        </div>
        <span className="post-card__date">
          {new Date(post.publishedAt).toLocaleDateString()}
        </span>
      </div>
    </div>
  );
};

export default PostCard;
