import { Outlet } from "react-router-dom";
import Headroom from "react-headroom";
import { MobileTabBar } from "./components/uiverse/icons";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gray-50 text-gray-900 duration-300 dark:bg-gray-950 dark:text-white">
      <ScrollToTop />
      <Headroom style={{ zIndex: 200 }} className="!overflow-visible">
        <Navbar />
      </Headroom>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileTabBar />
    </div>
  );
}

export default App;
