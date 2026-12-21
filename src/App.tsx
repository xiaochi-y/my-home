import { Outlet, NavLink } from "react-router-dom";

const navItems = [
  { path: "/", label: "首页" },
  { path: "/about", label: "关于" },
  { path: "/projects", label: "项目" },
];

function App() {
  return (
    <>
      <div className="p-[10px]">
        <nav className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center gap-8 px-6">
            <span className="py-4 text-lg font-bold text-slate-900">
              ReactApp
            </span>
            <ul className="flex items-center gap-6">
              {navItems.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    end={item.path === "/home"}
                    className={({ isActive }) =>
                      `group relative py-4 text-sm font-medium transition-colors ${
                        isActive
                          ? "text-indigo-600"
                          : "text-slate-500 hover:text-slate-900"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        <span
                          className={`absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-indigo-600 transition-transform duration-300 ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-4 py-6">
          <Outlet />
        </main>
      </div>
    </>
  );
}

export default App;
