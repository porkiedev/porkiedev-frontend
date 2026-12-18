import { BrowserRouter, Route, Routes } from "react-router";
import RootLayout from "./pages/RootLayout";
import Home from "./pages/Home";
import AboutMe from "./pages/AboutMe";
import Ai from "./pages/Ai";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="aboutme" element={<AboutMe />} />
          <Route path="ai" element={<Ai />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
