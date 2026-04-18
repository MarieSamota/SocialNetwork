import Button from "../ui/Button";

const LikeButton = ({ likes = 0, onLike }) => {
  return (
    <Button variant="like" onClick={onLike} className="like-button">
      Like {likes > 0 && likes}
    </Button>
  );
};

export default LikeButton;
