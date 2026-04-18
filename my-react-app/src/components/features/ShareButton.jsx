import Button from "../ui/Button";

const ShareButton = ({ onShare }) => {
  return (
    <Button variant="share" onClick={onShare} className="share-button">
      Share
    </Button>
  );
};

export default ShareButton;
