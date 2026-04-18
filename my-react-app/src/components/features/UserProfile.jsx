import Card from "../ui/Card";
import Button from "../ui/Button";

const UserProfile = ({ user, onEditProfile, onCreatePost }) => {
  return (
    <Card className="user-profile">
      {user.coverImage && (
        <div className="user-profile__cover">
          <img src={user.coverImage} alt="Cover" />
        </div>
      )}

      <div className="user-profile__header">
        <img
          src={user.avatar}
          alt={user.name}
          className="user-profile__avatar"
        />
        <div className="user-profile__info">
          <h2 className="user-profile__name">{user.name}</h2>
          {user.status && (
            <p className="user-profile__status">@{user.status}</p>
          )}
        </div>
      </div>

      {user.bio && (
        <div className="user-profile__bio">
          <p>{user.bio}</p>
        </div>
      )}

      <div className="user-profile__stats">
        <div className="user-profile__stat">
          <span className="user-profile__stat-number">{user.postsCount}</span>
          <span className="user-profile__stat-label">Постов</span>
        </div>
        <div className="user-profile__stat">
          <span className="user-profile__stat-number">{user.friendsCount}</span>
          <span className="user-profile__stat-label">Друзья</span>
        </div>
        <div className="user-profile__stat">
          <span className="user-profile__stat-number">
            {user.followersCount}
          </span>
          <span className="user-profile__stat-label">Подписчики</span>
        </div>
      </div>

      <div className="user-profile__actions">
        <Button variant="primary" onClick={onCreatePost}>
          Написать пост
        </Button>
        <Button variant="secondary" onClick={onEditProfile}>
          Редактировать профиль
        </Button>
      </div>
    </Card>
  );
};

export default UserProfile;
