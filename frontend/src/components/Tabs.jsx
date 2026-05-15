export default function Tabs({
  activeFiles,
  setCurrentFile,
  logAction
}) {

  return (

    <div className="bg-[#111827] border-b border-gray-800 flex items-center">

      {/* 🔥 OPEN FILES */}
      {activeFiles.map((file, i) => (

        <div
          key={i}
          onClick={() => setCurrentFile(file)}
          className="px-4 py-2 border-r border-gray-700 cursor-pointer hover:bg-[#1e293b] text-sm"
        >

          📄 {file.name}

        </div>

      ))}

      {/* 🔥 BROWSER TAB */}
      <button
        onClick={() =>
          logAction(
            "visit_suspicious_site",
            "phishing"
          )
        }
        className="ml-4 text-xs bg-yellow-500 text-black px-2 py-1 rounded"
      >

        🌐 Suspicious Site

      </button>

      {/* 🔥 CHAT TAB */}
      <button
        onClick={() =>
          logAction(
            "external_chat_transfer",
            "data_leakage"
          )
        }
        className="ml-2 text-xs bg-blue-500 px-2 py-1 rounded"
      >

        💬 Share File

      </button>

      {/* 🔥 EMAIL TAB */}
      <button
        onClick={() =>
          logAction(
            "external_email_transfer",
            "data_leakage"
          )
        }
        className="ml-2 text-xs bg-red-500 px-2 py-1 rounded"
      >

        📧 External Mail

      </button>

    </div>
  );
}