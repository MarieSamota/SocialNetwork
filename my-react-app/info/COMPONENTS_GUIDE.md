# Гайд по компонентам - SocialNetwork

## UI компоненты (Базовые блоки)

### Button (`src/components/ui/Button.jsx`)

Переиспользуемая кнопка со стилизацией.

**Props:**

- `children` - текст кнопки
- `onClick` - обработчик клика
- `variant` - стиль: 'primary', 'secondary', 'like', 'share'
- `type` - тип: 'button' или 'submit'
- `disabled` - отключить кнопку

```jsx
<Button variant="primary" onClick={handleClick}>
  Нажми
</Button>
```

---

### Card (`src/components/ui/Card.jsx`)

Базовая карточка для отображения контента.

**Props:**

- `title` - заголовок
- `description` - подробное описание
- `image` - URL изображения
- `children` - дополнительный контент
- `className` - CSS класс

```jsx
<Card title="Заголовок" description="Описание">
  Содержимое
</Card>
```

---

## Layout компоненты

### Header (`src/components/layout/Header.jsx`)

Верхняя часть приложения с логотипом и поиском.

**Props:**

- `title` - название приложения
- `onSearch` - обработчик поиска

```jsx
<Header title="SocialNetwork" onSearch={handleSearch} />
```

---

## Feature компоненты (Социальные элементы)

### LikeButton (`src/components/features/LikeButton.jsx`)

Кнопка для лайков с счетчиком.

**Props:**

- `likes` - количество лайков
- `onLike` - обработчик клика

```jsx
<LikeButton likes={45} onLike={handleLike} />
```

---

### CommentButton (`src/components/features/CommentButton.jsx`)

Кнопка для комментариев со счетчиком.

**Props:**

- `commentsCount` - количество комментариев
- `onComment` - обработчик клика

```jsx
<CommentButton commentsCount={5} onComment={handleComment} />
```

---

### ShareButton (`src/components/features/ShareButton.jsx`)

Кнопка для поделиться постом

**Props:**

- `onShare` - обработчик клика

```jsx
<ShareButton onShare={handleShare} />
```

---

### PostCard (`src/components/features/PostCard.jsx`)

Карточка поста с автором, текстом, изображением и действиями.

**Props:**

- `post` - объект с полями: id, author (name, avatar), text, image, publishedAt, likes, commentsCount
- `onLike` - обработчик лайка
- `onShare` - обработчик поделиться
- `onComment` - обработчик комментария

Использует: LikeButton, CommentButton, ShareButton

```jsx
<PostCard
  post={post}
  onLike={handleLike}
  onShare={handleShare}
  onComment={handleComment}
/>
```

---

### FriendList (`src/components/features/FriendList.jsx`)

Список друзей/рекомендуемых пользователей.

**Props:**

- `friends` - массив пользователей
- `onAddFriend` - добавить друга
- `onRemoveFriend` - удалить друга

Использует: Card, Button

```jsx
<FriendList
  friends={users}
  onAddFriend={handleAdd}
  onRemoveFriend={handleRemove}
/>
```

---

### UserProfile (`src/components/features/UserProfile.jsx`)

Профиль пользователя со статистикой.

**Props:**

- `user` - объект пользователя (name, avatar, coverImage, status, bio, postsCount, friendsCount, followersCount)
- `onEditProfile` - редактировать профиль
- `onCreatePost` - создать новый пост

Использует: Card, Button

```jsx
<UserProfile
  user={currentUser}
  onEditProfile={handleEdit}
  onCreatePost={handleCreate}
/>
```

---

## Данные (mockData.js)

Тестовые данные находятся в `src/data/mockData.js`:

- `currentUser` - информация о текущем пользователе
- `users` - массив из 5 пользователей
- `posts` - массив из 5 постов
- `comments` - массив комментариев
- `handleAddFriend` - логирует добавление друга
- `handleRemoveFriend` - логирует удаление друга

---

## Моковые данные (`src/data/mockData.js`)

### currentUser

Объект текущего пользователя с полной информацией для профиля

### users (5 пользователей)

Массив пользователей для списка друзей

### posts (5 постов)

Массив постов с авторами и изображениями

### comments (3 комментария)

Массив комментариев для демонстрации структуры

---

## Схема использования Props

```
App
├── Header (title, onSearch)
├── UserProfile (user, onEditProfile, onFollowToggle)
│   └── uses: Card, Button
├── FriendList (friends, onAddFriend, onRemoveFriend)
│   ├── uses: Card
│   └── Button (variant primary/secondary)
└── PostCard[] (post, onLike, onShare)
    ├── uses: LikeButton (likes, onLike)
    └── uses: ShareButton (onShare)
```

---

## BEM Классы (для CSS)

Компоненты используют BEM методологию для CSS классов:

- `.button` - блок кнопки
- `.btn--primary` - модификатор
- `.btn:hover` - состояние

Все CSS классы следуют паттерну: `.component__element--modifier`

Примеры:

- `.post-card` - основной блок
- `.post-card__header` - элемент
- `.post-card__author` - вложенный элемент
- `.post-card__avatar` - элемент
- `.post-card__actions` - элемент

---

## Готовность к будущим работам

Структура полностью подготовлена для:

- **ЛР8 (Управление состоянием):** Замена заглушек на useState
- **ЛР9-10 (Хуки):** Добавление useEffect для API запросов
- **ЛР11+ (Маршрутизация):** Использование React Router для навигации между страницами

Компоненты организованы по типам и готовы к масштабированию проекта.
