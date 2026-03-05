import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Home from "./pages/Home.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      {/* Offset for fixed navbar */}
      <main className="pt-16">
        <Home />
      </main>
      <Footer />
    </div>
  );
}