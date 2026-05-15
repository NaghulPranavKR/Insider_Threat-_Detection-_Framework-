export default function Navbar() {
  const role = localStorage.getItem("role");

  return (
    <div className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center shadow">
      <h1 className="text-xl font-bold">Insider Threat System</h1>
      <div>
        <span className="mr-4 capitalize">{role}</span>
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </div>
  );
}