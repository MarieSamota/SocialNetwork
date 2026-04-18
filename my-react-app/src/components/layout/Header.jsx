const Header = ({ title, onSearch }) => {
  return (
    <header className="header">
      <div className="header__container">
        <h1 className="header__title">{title}</h1>

        {onSearch && (
          <div className="header__search">
            <input
              type="text"
              placeholder="Поиск..."
              onChange={(e) => onSearch(e.target.value)}
              className="header__search-input"
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
