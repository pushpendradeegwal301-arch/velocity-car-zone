import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import FloatingButtons from "../components/FloatingButtons";
import ErrorBoundary from "../components/ErrorBoundary";
import useScrollTop from "../hooks/useScrollTop";

export default function MainLayout() {
  useScrollTop();
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <ErrorBoundary>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingButtons />
    </div>
  );
}
