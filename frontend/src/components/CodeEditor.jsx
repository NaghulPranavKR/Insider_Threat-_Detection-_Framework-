import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { useEffect } from "react";

export default function CodeEditor({
  file,
  logAction
}) {

  // 🔥 SCREENSHOT DETECTION
  useEffect(() => {

    const detectScreenshot = (e) => {

      if (
        e.key === "PrintScreen" ||
        (e.ctrlKey &&
          e.shiftKey &&
          e.key === "S")
      ) {

        logAction(
          "screen_capture_attempt",
          "data_theft"
        );
      }
    };

    window.addEventListener(
      "keydown",
      detectScreenshot
    );

    return () =>
      window.removeEventListener(
        "keydown",
        detectScreenshot
      );

  }, []);

  // 🔥 PASTE DETECTION
  useEffect(() => {

    const handlePaste = () => {

      logAction(
        "large_paste_detected",
        "suspicious_activity"
      );
    };

    document.addEventListener(
      "paste",
      handlePaste
    );

    return () =>
      document.removeEventListener(
        "paste",
        handlePaste
      );

  }, []);

  return (

    <div className="flex-1 bg-[#1e1e1e]">

      {/* 🔥 HEADER */}
      <div className="bg-[#111827] px-4 py-2 border-b border-gray-700 text-xs text-gray-400">

        SECURE DEVELOPMENT ENVIRONMENT

      </div>

      {/* 🔥 EDITOR */}
      <div className="h-full">

        {file ? (

          <CodeMirror
            value={file.content}
            extensions={[python()]}
            theme="dark"
            height="100%"
            onChange={() =>
              logAction(
                "code_edit",
                "normal"
              )
            }
          />

        ) : (

          <div className="h-full flex items-center justify-center text-gray-500">

            Open a file to begin

          </div>

        )}

      </div>

    </div>
  );
}