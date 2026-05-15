import { useState } from "react";

export default function Terminal({
  logAction
}) {

  const [cmd, setCmd] =
    useState("");

  const [history, setHistory] =
    useState([]);

  // 🔥 COMMAND ENGINE
  const runCommand = () => {

    const command =
      cmd.toLowerCase();

    // 🔥 SABOTAGE
    if (
      command.includes("rm") ||
      command.includes("del")
    ) {

      logAction(
        "file_deletion_command",
        "sabotage"
      );
    }

    // 🔥 LATERAL MOVEMENT
    if (
      command.includes("curl") ||
      command.includes("wget") ||
      command.includes("ssh")
    ) {

      logAction(
        "external_network_command",
        "lateral_movement"
      );
    }

    // 🔥 PRIVILEGE ESCALATION
    if (
      command.includes("sudo") ||
      command.includes("net user")
    ) {

      logAction(
        "privilege_escalation_attempt",
        "privilege_escalation"
      );
    }

    // 🔥 RECON
    if (
      command.includes("ipconfig") ||
      command.includes("whoami")
    ) {

      logAction(
        "system_reconnaissance",
        "recon"
      );
    }

    // 🔥 NORMAL COMMAND
    if (
      command.length > 0
    ) {

      setHistory(prev => [
        ...prev,
        `$ ${cmd}`
      ]);
    }

    setCmd("");
  };

  return (

    <div className="bg-black border-t border-gray-800 h-[220px] flex flex-col">

      {/* 🔥 TERMINAL HEADER */}
      <div className="bg-[#111827] px-3 py-2 text-xs text-gray-400 border-b border-gray-700">

        TERMINAL

      </div>

      {/* 🔥 OUTPUT */}
      <div className="flex-1 overflow-auto p-3 text-green-400 text-sm font-mono">

        {history.map((h, i) => (

          <div key={i}>
            {h}
          </div>

        ))}

      </div>

      {/* 🔥 INPUT */}
      <div className="flex items-center p-2 border-t border-gray-800">

        <span className="text-green-400 mr-2">
          $
        </span>

        <input
          value={cmd}
          onChange={(e) =>
            setCmd(e.target.value)
          }
          onKeyDown={(e) =>
            e.key === "Enter"
              ? runCommand()
              : null
          }
          placeholder="Enter command..."
          className="flex-1 bg-black outline-none text-green-400"
        />

      </div>

    </div>
  );
}