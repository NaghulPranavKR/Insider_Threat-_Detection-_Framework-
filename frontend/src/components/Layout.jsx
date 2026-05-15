import Navbar from "./Navbar";

export default function Layout({ children }) {
  const role = localStorage.getItem("role");

  return (
    <div className="min-h-screen bg-[#0f172a] text-white">
      <Navbar />
      <div className="p-6">
        <div className="mb-4 text-sm text-gray-400">
          Logged in as: <span className="text-blue-400">{role}</span>
        </div>

        {children}
      </div>
    </div>
  );
}