import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen hidden md:block">
      <div className="p-5 text-lg font-semibold border-b border-slate-700">
        Invoice Panel
      </div>

      <nav className="p-4 space-y-2">
        <Link to="/" className="block p-2 rounded hover:bg-slate-700 transition">
          Dashboard
        </Link>
        <Link to="/add" className="block p-2 rounded hover:bg-slate-700 transition">
          Add Invoice
        </Link>
      </nav>
    </aside>
  );
}


