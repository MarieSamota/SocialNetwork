import { currentUser, users, posts } from "./data/mockData";
import Header from "./components/layout/Header";
import UserProfile from "./components/features/UserProfile";
import PostCard from "./components/features/PostCard";
import FriendList from "./components/features/FriendList";
import "./App.css";

function App() {
  const handleSearch = (searchTerm) => {
    console.log("Поиск:", searchTerm);
  };

  const handleAddToCart = (product) => {
    console.log("Добавить в корзину:", product);
  };

  const handleLike = (postId) => {
    console.log("Лайк посту:", postId);
  };

  const handleShare = (postId) => {
    console.log("Поделиться постом:", postId);
  };

  const handleComment = (postId) => {
    console.log("Комментарий к посту:", postId);
  };

  const handleEditProfile = () => {
    console.log("Редактировать профиль");
  };

  const handleCreatePost = () => {
    console.log("Написать новый пост");
  };

  const handleFollowToggle = () => {
    console.log("Переключить подписку");
  };

  const handleAddFriend = (friendId) => {
    console.log("Добавить друга:", friendId);
  };

  const handleRemoveFriend = (friendId) => {
    console.log("Удалить друга:", friendId);
  };

  return (
    <div className="app">
      <Header title="SocialNetwork" onSearch={handleSearch} />

      <main className="app__main">
        <div className="app__container">
          <div className="app__layout">
            <aside className="app__sidebar">
              <div className="app__profile">
                <UserProfile
                  user={currentUser}
                  onEditProfile={handleEditProfile}
                  onCreatePost={handleCreatePost}
                />
              </div>

              <div className="app__friends-section">
                <FriendList
                  friends={users}
                  onAddFriend={handleAddFriend}
                  onRemoveFriend={handleRemoveFriend}
                />
              </div>
            </aside>

            <section className="app__feed">
              <h2>Лента новостей</h2>
              <div className="posts-list">
                {posts.map((post) => (
                  <PostCard
                    key={post.id}
                    post={post}
                    onLike={handleLike}
                    onShare={handleShare}
                    onComment={handleComment}
                  />
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
