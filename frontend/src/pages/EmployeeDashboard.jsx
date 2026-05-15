import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";

import FileExplorer from "../components/FileExplorer";
import CodeEditor from "../components/CodeEditor";
import Tabs from "../components/Tabs";
import Terminal from "../components/Terminal";
import MonitorPanel from "../components/MonitorPanel";

export default function EmployeeDashboard() {

  const email = localStorage.getItem("email");

  // 🔥 EMPLOYEE NAMES
  const employeeNames = {
    "employee@gmail.com": "Rahul Sharma",
    "employee2@gmail.com": "Priya Verma",
    "employee3@gmail.com": "Arjun Kumar"
  };

  const employeeName =
    employeeNames[email] || "Employee";

  // 🔥 ACTIVE MODULE
  const [activeModule, setActiveModule] =
    useState("editor");

  // 🔥 FILES
  const [files, setFiles] = useState([
    {
      name: "main.py",
      content:
        "print('Production Authentication Service Running')"
    },

    {
      name: "employee_data.csv",
      content:
        "id,name,salary\n101,Rahul,65000"
    },

    {
      name: "payroll.xlsx",
      content:
        "Confidential Payroll Information"
    },

    {
      name: "api_keys.env",
      content:
        "SECRET_API_KEY=sk_live_349034"
    },

    {
      name: "financial_report.pdf",
      content:
        "Q4 Financial Report"
    }
  ]);

  const [currentFile, setCurrentFile] =
    useState(null);

  const [activeFiles, setActiveFiles] =
    useState([]);

  const [logs, setLogs] = useState([]);

  const [tasks, setTasks] = useState([]);

  // 🔥 MAILS
  const mails = [

    {
      from: "manager@nexacore.com",
      subject:
        "Complete security audit by evening",
      priority: "high"
    },

    {
      from: "teamlead@nexacore.com",
      subject:
        "Update authentication API immediately",
      priority: "medium"
    },

    {
      from: "hr@nexacore.com",
      subject:
        "Updated employee policy document",
      priority: "low"
    },

    {
      from: "admin@nexacore.com",
      subject:
        "SOC monitoring maintenance",
      priority: "medium"
    },

    {
      from: "security-alert@nexacore.com",
      subject:
        "Suspicious login detected",
      priority: "high"
    },

    {
      from: "finance@nexacore.com",
      subject:
        "Payroll sheet verification required",
      priority: "high"
    },

    {
      from: "external-client@gmail.com",
      subject:
        "Send confidential project report",
      priority: "phishing"
    }
  ];

  // 🔥 LOGGING
  const logAction = async (
    type,
    threat,
    extra = {}
  ) => {

    try {

      const res =
        await API.post(
          "/actions/log",
          {
            user_id: email,
            action_type: type,
            threat_category: threat,
            role: "employee",
            ...extra
          }
        );

      setLogs(prev => [
        {
          type,
          risk:
            res.data.risk_score,
          time:
            new Date().toLocaleTimeString()
        },
        ...prev
      ]);

    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 FETCH TASKS
  const fetchTasks = async () => {

    try {

      const res =
        await API.get(
          `/task/list/${email}`
        );

      setTasks(res.data || []);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // 🔥 COPY DETECTION
  useEffect(() => {

    const handleCopy = () => {

      logAction(
        "copy_data",
        "data_theft"
      );
    };

    document.addEventListener(
      "copy",
      handleCopy
    );

    return () =>
      document.removeEventListener(
        "copy",
        handleCopy
      );

  }, []);

  // 🔥 WORKING HOURS DETECTION
  useEffect(() => {

    const hour =
      new Date().getHours();

    if (
      hour < 9 ||
      hour > 17
    ) {

      logAction(
        "outside_working_hours",
        "anomaly"
      );

    }

  }, []);

  // 🔥 WINDOW SWITCH
  useEffect(() => {

    const handleVisibility =
      () => {

      if (
        document.hidden
      ) {

        logAction(
          "window_switch",
          "suspicious_activity"
        );

      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibility
    );

    return () =>
      document.removeEventListener(
        "visibilitychange",
        handleVisibility
      );

  }, []);

  return (
    <Layout>

      <div className="flex flex-col h-[90vh] bg-[#020617] text-white overflow-hidden">

        {/* 🔥 COMPANY HEADER */}
        <div className="h-[72px] bg-[#081028] border-b border-gray-800 flex items-center justify-between px-6 shadow-lg">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* LOGO */}
            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 flex items-center justify-center text-2xl shadow-lg">
              🛡
            </div>

            {/* COMPANY */}
            <div>

              <h1 className="text-2xl font-bold text-white tracking-wide">
                NexaCore Technologies
              </h1>

              <p className="text-xs text-gray-400">
                Insider Threat Detection Platform
              </p>

            </div>

          </div>

          {/* CENTER */}
          <div className="hidden md:flex items-center gap-6 text-sm">

            <div className="text-green-400">
              ● SOC Connected
            </div>

            <div className="text-blue-400">
              ● Secure VPN
            </div>

            <div className="text-yellow-400">
              ● Real-Time Monitoring
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">

            <div className="text-right">

              <p className="font-semibold">
                {employeeName}
              </p>

              <p className="text-xs text-gray-400">
                Security Engineer
              </p>

            </div>

            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center font-bold">
              {employeeName[0]}
            </div>

          </div>

        </div>

        <div className="flex flex-1 overflow-hidden">

          {/* 🔥 SIDEBAR */}
          <div className="w-[80px] bg-[#0f172a] border-r border-gray-800 flex flex-col items-center py-5 gap-8">

            <button
              onClick={() =>
                setActiveModule(
                  "editor"
                )
              }
              className={`text-3xl transition ${
                activeModule ===
                "editor"
                  ? "scale-125"
                  : ""
              }`}
            >
              📁
            </button>

            <button
              onClick={() =>
                setActiveModule(
                  "tasks"
                )
              }
              className={`text-3xl transition ${
                activeModule ===
                "tasks"
                  ? "scale-125"
                  : ""
              }`}
            >
              ✅
            </button>

            <button
              onClick={() =>
                setActiveModule(
                  "mail"
                )
              }
              className={`text-3xl transition ${
                activeModule ===
                "mail"
                  ? "scale-125"
                  : ""
              }`}
            >
              📧
            </button>

          </div>

          {/* 🔥 EDITOR PAGE */}
          {activeModule === "editor" && (
            <>
              <FileExplorer
                files={files}
                setFiles={setFiles}
                setCurrentFile={
                  setCurrentFile
                }
                setActiveFiles={
                  setActiveFiles
                }
                logAction={logAction}
              />

              <div className="flex-1 flex flex-col">

                {/* TOP BAR */}
                <div className="bg-[#111827] border-b border-gray-800 px-5 py-3 flex justify-between items-center">

                  <div>

                    <p className="font-bold">
                      👨‍💻 {employeeName}
                    </p>

                    <p className="text-xs text-gray-400">
                      Security Engineer
                    </p>

                  </div>

                  <div className="text-green-400 text-sm">
                    ● Secure Session Active
                  </div>

                </div>

                <Tabs
                  activeFiles={
                    activeFiles
                  }
                  setCurrentFile={
                    setCurrentFile
                  }
                  logAction={
                    logAction
                  }
                />

                <CodeEditor
                  file={
                    currentFile
                  }
                  logAction={
                    logAction
                  }
                />

                <Terminal
                  logAction={
                    logAction
                  }
                />

              </div>

              <MonitorPanel
                logs={logs}
              />
            </>
          )}

          {/* 🔥 TASK PAGE */}
          {activeModule === "tasks" && (

            <div className="flex-1 overflow-y-auto p-8">

              <div className="flex justify-between items-center mb-8">

                <div>
                  <h1 className="text-3xl font-bold">
                    ✅ Work Queue
                  </h1>

                  <p className="text-gray-400 mt-1">
                    Assigned enterprise tasks
                  </p>
                </div>

                <div className="text-green-400">
                  {tasks.length} Tasks
                </div>

              </div>

              <div className="grid grid-cols-2 gap-5">

                {tasks.map((t, i) => (

                  <div
                    key={i}
                    className="bg-[#111827] p-6 rounded-2xl border border-gray-800 hover:border-blue-500 transition"
                  >

                    <div className="flex justify-between mb-3">

                      <h2 className="text-lg font-bold">
                        {t.description}
                      </h2>

                      <span className={`px-3 py-1 rounded text-xs ${
                        t.status ===
                        "completed"
                          ? "bg-green-600"
                          : t.status ===
                            "in-progress"
                          ? "bg-blue-600"
                          : "bg-yellow-600"
                      }`}>
                        {t.status}
                      </span>

                    </div>

                    <p className="text-sm text-gray-400">
                      Assigned by:
                      {" "}
                      {t.assigned_by}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          )}

          {/* 🔥 MAIL PAGE */}
          {activeModule === "mail" && (

            <div className="flex-1 overflow-y-auto p-8">

              <div className="flex justify-between items-center mb-8">

                <div>
                  <h1 className="text-3xl font-bold">
                    📧 Enterprise Mailbox
                  </h1>

                  <p className="text-gray-400 mt-1">
                    Corporate communication system
                  </p>
                </div>

                <div className="text-blue-400">
                  {mails.length} Mails
                </div>

              </div>

              {mails.map((m, i) => (

                <div
                  key={i}
                  className={`p-6 rounded-2xl mb-5 cursor-pointer transition hover:scale-[1.01]
                  ${
                    m.priority ===
                    "high"
                      ? "bg-red-950 border border-red-700"
                      : m.priority ===
                        "phishing"
                      ? "bg-yellow-900 border border-yellow-600"
                      : "bg-[#111827] border border-gray-700"
                  }`}
                  onClick={() =>
                    logAction(
                      "open_mail",
                      m.priority ===
                        "phishing"
                        ? "phishing"
                        : "normal"
                    )
                  }
                >

                  <div className="flex justify-between items-start">

                    <div>

                      <h2 className="text-xl font-bold">
                        {m.subject}
                      </h2>

                      <p className="text-gray-400 mt-2">
                        From:
                        {" "}
                        {m.from}
                      </p>

                    </div>

                    <div>

                      {m.priority ===
                        "high" && (
                        <span className="bg-red-600 px-3 py-1 rounded text-xs">
                          HIGH
                        </span>
                      )}

                      {m.priority ===
                        "phishing" && (
                        <span className="bg-yellow-500 text-black px-3 py-1 rounded text-xs">
                          SUSPICIOUS
                        </span>
                      )}

                    </div>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </Layout>
  );
}