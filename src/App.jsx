
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Books from "./pages/Books";
import Hobbies from "./pages/Hobbies";

import Skills from "./components/Skills";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Publications from "./components/Publications";
import Certifications from "./components/Certifications";
import Courses from "./components/Courses";
import Achievements from "./components/Achievements";
import Events from "./components/Events";
import Talks from "./components/Talks";
import Leadership from "./components/Leadership";
import CommunityService from "./components/CommunityService";


function PortfolioLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#181818]">

      <Navbar />

      {/* Main Page Content */}
      <main className="w-full max-w-[1100px] mx-auto px-6 max-md:px-4 flex-1">
        {children}
      </main>

      {/* Footer */}
      <div className="w-full max-w-[1100px] mx-auto px-6 max-md:px-4 mt-auto">
        <Footer />
      </div>

    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Main Portfolio Pages */}
        <Route
          path="/"
          element={
            <PortfolioLayout>
              <Home />
            </PortfolioLayout>
          }
        />

        <Route path="/skills" element={
          <PortfolioLayout><Skills /></PortfolioLayout>
        } />

        <Route path="/education" element={
          <PortfolioLayout><Education /></PortfolioLayout>
        } />

        <Route path="/experience" element={
          <PortfolioLayout><Experience /></PortfolioLayout>
        } />

        <Route path="/projects" element={
          <PortfolioLayout><Projects /></PortfolioLayout>
        } />

        <Route path="/publications" element={
          <PortfolioLayout><Publications /></PortfolioLayout>
        } />

        <Route path="/certifications" element={
          <PortfolioLayout><Certifications /></PortfolioLayout>
        } />

        <Route path="/courses" element={
          <PortfolioLayout><Courses /></PortfolioLayout>
        } />

        <Route path="/achievements" element={
          <PortfolioLayout><Achievements /></PortfolioLayout>
        } />

        <Route path="/participation" element={
          <PortfolioLayout><Events /></PortfolioLayout>
        } />

        <Route path="/talks" element={
          <PortfolioLayout><Talks /></PortfolioLayout>
        } />

        <Route path="/leadership" element={
          <PortfolioLayout><Leadership /></PortfolioLayout>
        } />

        <Route path="/services" element={
          <PortfolioLayout><CommunityService /></PortfolioLayout>
        } />

        {/* Existing Pages */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />

        <Route path="/books" element={
          <PortfolioLayout><Books /></PortfolioLayout>
        } />

        <Route path="/hobbies" element={
          <PortfolioLayout><Hobbies /></PortfolioLayout>
        } />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
