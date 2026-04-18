import Card from "../ui/Card";
import Button from "../ui/Button";

const FriendList = ({ friends, onAddFriend, onRemoveFriend }) => {
  if (!friends || friends.length === 0) {
    return (
      <Card className="friend-list">
        <p className="friend-list__empty">Нет друзей</p>
      </Card>
    );
  }

  const myFriends = friends.filter((friend) => friend.isFriend);
  const recommended = friends.filter((friend) => !friend.isFriend);

  return (
    <Card title="Друзья и рекомендации" className="friend-list">
      <div className="friend-list__items">
        {myFriends.length > 0 && (
          <>
            <div className="friend-list__section-title">Мои друзья</div>
            {myFriends.map((friend) => (
              <div key={friend.id} className="friend-item">
                <img
                  src={friend.avatar}
                  alt={friend.name}
                  className="friend-item__avatar"
                />
                <div className="friend-item__info">
                  <h5 className="friend-item__name">{friend.name}</h5>
                </div>
                <Button
                  variant="secondary"
                  onClick={() => onRemoveFriend(friend.id)}
                >
                  Удалить
                </Button>
              </div>
            ))}
          </>
        )}

        {recommended.length > 0 && (
          <>
            <div className="friend-list__section-title">Рекомендуемые</div>
            {recommended.map((friend) => (
              <div key={friend.id} className="friend-item">
                <img
                  src={friend.avatar}
                  alt={friend.name}
                  className="friend-item__avatar"
                />
                <div className="friend-item__info">
                  <h5 className="friend-item__name">{friend.name}</h5>
                </div>
                <Button
                  variant="primary"
                  onClick={() => onAddFriend(friend.id)}
                >
                  Добавить
                </Button>
              </div>
            ))}
          </>
        )}
      </div>
    </Card>
  );
};

export default FriendList;
