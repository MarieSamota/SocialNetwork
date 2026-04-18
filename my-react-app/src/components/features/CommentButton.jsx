import Button from "../ui/Button";

const CommentButton = ({ commentsCount, onComment }) => {
  return (
    <Button variant="secondary" onClick={onComment}>
      Комментарии {commentsCount > 0 && `(${commentsCount})`}
    </Button>
  );
};

export default CommentButton;
