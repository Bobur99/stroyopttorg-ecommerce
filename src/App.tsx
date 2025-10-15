import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { lazy, Suspense } from "react";
import Comment from "./pages/comment/comment";

const Home = lazy(() => import("./pages/home"));
const About = lazy(() => import("./pages/about"));
const Admin = lazy(() => import("./pages/admin"))

export default function App() {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/comment" element={<Comment />} />
        </Route>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Suspense>
  );
}
