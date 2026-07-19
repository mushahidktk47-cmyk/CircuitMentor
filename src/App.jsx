import { Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import ExplainIt from "./pages/ExplainIt";
import Practice from "./pages/Practice";
import Library from "./pages/Library";
import Reference from "./pages/Reference";

function Shell() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-[var(--color-muted)]">
        Loading...
      </div>
    );
  }

  if (!user) return <Login />;

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<ExplainIt />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/library" element={<Library />} />
          <Route path="/reference" element={<Reference />} />
        </Routes>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
      <Analytics />
    </AuthProvider>
  );
}
