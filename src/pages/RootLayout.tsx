import { ConfigProvider } from "antd";
import { NavLink, Outlet } from "react-router";
import { antdTheme } from "../theme";

const navItems = [
  { to: "/", label: "home" },
  { to: "/aboutme", label: "about" },
  { to: "/ai", label: "ai" },
];

export default function RootLayout() {
  return (
    <ConfigProvider theme={antdTheme}>
      <div className="shell">
        <header className="site-header">
          <NavLink to="/" className="brand">
            porkiedev<span className="caret" aria-hidden="true">_</span>
          </NavLink>
          <nav className="site-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="content">
          <Outlet />
        </main>
        <footer className="site-footer">
          {"Thanks to "}
          <a href="https://actix.rs/">actix web</a>
          {" for their amazing web framework. Check them out!"}
        </footer>
      </div>
    </ConfigProvider>
  );
}
