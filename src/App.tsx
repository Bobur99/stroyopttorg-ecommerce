import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { lazy, Suspense } from "react";
import Comment from "./pages/comment/Comment";
import Contacts from "./pages/contacts/Contacts";
import Profil from "./pages/profil/Profil";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import PrivacyPolicy from "./pages/privacypolicy/PrivacyPolicy";
const Home = lazy(() => import("./pages/home"));
const About = lazy(() => import("./pages/about"));
const Admin = lazy(() => import("./pages/admin"))
import Answer from './pages/answer/Answer';

export default function App() {
  return (
    <Suspense fallback={<h1>Loading...</h1>}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/about" element={<About />} />
          <Route path="/comment" element={<Comment />} />
          <Route path="/answer" element={<Answer/>} />
          <Route path="/contacts" element={<Contacts/>} />
          <Route path="/Profil" element={<Profil/>} />
          <Route path="/PrivacyPolicy" element={<PrivacyPolicy/>} />
        </Route>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Suspense>
  );
}
