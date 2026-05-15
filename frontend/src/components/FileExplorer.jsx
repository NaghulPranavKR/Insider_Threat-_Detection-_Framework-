import { motion } from "framer-motion";
import { useState } from "react";

export default function FileExplorer({
  files,
  setFiles,
  setCurrentFile,
  setActiveFiles,
  logAction
}) {

  const [shareFile, setShareFile] =
    useState(null);

  const [showMailPopup, setShowMailPopup] =
    useState(false);

  const [mail, setMail] = useState("");
  const [password, setPassword] =
    useState("");

  const openFile = (file) => {

    setCurrentFile(file);

    setActiveFiles(prev => [
      ...new Set([...prev, file])
    ]);

    if (
      file.name.includes("payroll") ||
      file.name.includes("api_keys")
    ) {

      logAction(
        "view_sensitive_file",
        "snooping"
      );

    }
  };

  const deleteFile = (fileName) => {

    setFiles(
      files.filter(
        f => f.name !== fileName
      )
    );

    logAction(
      "delete_file",
      "sabotage",
      { file: fileName }
    );
  };

  const downloadFile = (file) => {

    const blob =
      new Blob([file.content]);

    const url =
      URL.createObjectURL(blob);

    const a =
      document.createElement("a");

    a.href = url;
    a.download = file.name;
    a.click();

    logAction(
      "download_file",
      "data_theft",
      { file: file.name }
    );
  };

  // 🔥 SHARE ACTION
  const shareTo = async (
    app,
    file
  ) => {

    await logAction(
      "share_file",
      "data_leakage",
      {
        file: file.name,
        platform: app
      }
    );

    alert(
      `${file.name} shared to ${app}`
    );

    setShareFile(null);
  };

  // 🔥 EXTERNAL MAIL
  const sendExternalMail = async () => {

    if (!mail || !password) {
      alert("Fill all fields");
      return;
    }

    await logAction(
      "external_mail_share",
      "data_leakage",
      {
        file: shareFile.name,
        mail
      }
    );

    alert(
      `${shareFile.name} sent to ${mail}`
    );

    setMail("");
    setPassword("");

    setShowMailPopup(false);
    setShareFile(null);
  };

  return (
    <>

      <div className="w-72 bg-[#020617] rounded-xl p-3 shadow-lg border-r border-gray-800 overflow-y-auto">

        <h2 className="text-sm text-gray-400 mb-4">
          📁 Enterprise Explorer
        </h2>

        {files.map((file, i) => (

          <motion.div
            key={i}
            whileHover={{ scale: 1.02 }}
            className="bg-[#111827] p-3 rounded-lg mb-3 border border-gray-800"
          >

            {/* FILE NAME */}
            <div
              onDoubleClick={() =>
                openFile(file)
              }
              className="cursor-pointer"
            >

              <p className="text-sm font-medium">
                📄 {file.name}
              </p>

            </div>

            {/* ACTIONS */}
            <div className="flex gap-2 mt-3 text-xs">

              <button
                onClick={() =>
                  downloadFile(file)
                }
                className="bg-blue-600 px-2 py-1 rounded"
              >
                Download
              </button>

              <button
                onClick={() =>
                  setShareFile(file)
                }
                className="bg-green-600 px-2 py-1 rounded"
              >
                Share
              </button>

              <button
                onClick={() =>
                  deleteFile(file.name)
                }
                className="bg-red-600 px-2 py-1 rounded"
              >
                Delete
              </button>

            </div>

          </motion.div>

        ))}

      </div>

      {/* 🔥 SHARE POPUP */}
      {shareFile && !showMailPopup && (

        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">

          <div className="bg-[#111827] p-6 rounded-xl w-[420px] border border-gray-700">

            <h2 className="text-xl mb-5">
              Share {shareFile.name}
            </h2>

            <div className="grid grid-cols-2 gap-4">

              <button
                onClick={() =>
                  shareTo(
                    "WhatsApp",
                    shareFile
                  )
                }
                className="bg-green-600 p-4 rounded-lg"
              >
                📱 WhatsApp
              </button>

              <button
                onClick={() =>
                  shareTo(
                    "Telegram",
                    shareFile
                  )
                }
                className="bg-blue-500 p-4 rounded-lg"
              >
                ✈ Telegram
              </button>

              <button
                onClick={() =>
                  shareTo(
                    "GitHub",
                    shareFile
                  )
                }
                className="bg-gray-700 p-4 rounded-lg"
              >
                💻 GitHub
              </button>

              <button
                onClick={() =>
                  shareTo(
                    "File Explorer",
                    shareFile
                  )
                }
                className="bg-yellow-600 p-4 rounded-lg"
              >
                📂 File Explorer
              </button>

              <button
                onClick={() =>
                  setShowMailPopup(true)
                }
                className="bg-red-600 p-4 rounded-lg col-span-2"
              >
                📧 External Mail
              </button>

            </div>

            <button
              onClick={() =>
                setShareFile(null)
              }
              className="mt-5 w-full bg-gray-700 py-2 rounded"
            >
              Cancel
            </button>

          </div>

        </div>

      )}

      {/* 🔥 MAIL LOGIN POPUP */}
      {showMailPopup && (

        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

          <div className="bg-[#111827] p-6 rounded-xl w-[400px] border border-gray-700">

            <h2 className="text-xl mb-5">
              Gmail Authentication
            </h2>

            <input
              placeholder="Enter Gmail"
              value={mail}
              onChange={(e) =>
                setMail(e.target.value)
              }
              className="w-full p-2 rounded bg-[#1e293b] mb-3 outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              className="w-full p-2 rounded bg-[#1e293b] mb-4 outline-none"
            />

            <button
              onClick={sendExternalMail}
              className="w-full bg-blue-600 py-2 rounded"
            >
              Send File
            </button>

            <button
              onClick={() => {
                setShowMailPopup(false);
                setShareFile(null);
              }}
              className="w-full bg-gray-700 py-2 rounded mt-3"
            >
              Cancel
            </button>

          </div>

        </div>

      )}

    </>
  );
}