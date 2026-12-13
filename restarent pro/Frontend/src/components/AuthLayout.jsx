function AuthLayout({ children }) {
  return (
    <div className="auth-shell">
      <aside className="auth-art">
        <div className="brand">
          <span className="brand-mark">🍽</span> Restaurant Menu
        </div>

        <div>
          <h1>Keep the menu fresh.</h1>
          <p className="lead">
            Add dishes, change prices and keep every category tidy. Customers
            always see the latest menu.
          </p>
        </div>

        <div className="sample-menu" aria-hidden="true">
          <div className="row-line"><span>Meals</span><span className="dots" /><span className="price">₹120</span></div>
          <div className="row-line"><span>Masala dosa</span><span className="dots" /><span className="price">₹80</span></div>
          <div className="row-line"><span>Filter coffee</span><span className="dots" /><span className="price">₹30</span></div>
        </div>
      </aside>

      <main className="auth-panel">{children}</main>
    </div>
  );
}

export default AuthLayout;
