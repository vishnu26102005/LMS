import { useState } from "react";
import Navbar from "./components/navbar";
import Sidebar from "./components/sidebar";
import Dashboard from "./components/dashboard";
import AddPage from "./pages/AddPage";
import EditPage from "./pages/EditPage";
import ListPage from "./pages/ListPage";

function App() {
  const [page, setPage] = useState("dashboard");

  const renderPage = () => {
    if (page === "dashboard") return <Dashboard />;
    if (page === "users") return <AddPage />;
    if (page === "profile") return <EditPage />;
    if (page === "courses") return <ListPage />;
  };

  return (
    <>
      <Navbar />
      <div className="layout">
        <Sidebar setPage={setPage} />
        <div className="main">{renderPage()}</div>
      </div>
    </>
  );
}

export default App;
