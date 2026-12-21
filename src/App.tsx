import { Outlet, NavLink } from "react-router-dom";

const navItems = [
  { path: "/", label: "首页" },
  { path: "/about", label: "关于" },
  { path: "/projects", label: "项目" },
];

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <NavLink
            to="/"
            className="flex items-center gap-2.5 text-base font-semibold tracking-wide"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-sage" />
            鱼腥草
          </NavLink>
          <nav>
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/"}
                    className={({ isActive }) =>
                      `block rounded-full px-4 py-1.5 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/50 ${
                        isActive
                          ? "bg-sage-soft font-medium text-sage-deep"
                          : "text-ink-mute hover:bg-line/50 hover:text-ink"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:py-16">
        <Outlet />
      </main>

      <footer className="border-t border-line/70">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6 text-xs text-ink-mute">
          <span>© {new Date().getFullYear()} 鱼腥草</span>
          <span>React · Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
