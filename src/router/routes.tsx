import Home from "@/pages/Home/index.tsx";
import About from "@/pages/About";
import Projects from "@/pages/Projects";
import App from "@/App.tsx";

export const routes = [
  {
    path: "/",
    element: <App />,   // 作为父级布局
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "projects", element: <Projects /> },
    ],
  }
];
