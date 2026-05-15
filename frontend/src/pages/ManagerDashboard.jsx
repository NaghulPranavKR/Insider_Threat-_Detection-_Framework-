import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";

export default function ManagerDashboard() {

  const email = localStorage.getItem("email");

  // 🔥 MANAGER NAMES
  const managerNames = {
    "manager@gmail.com": "Vikram Reddy",
    "manager2@gmail.com": "Ananya Sharma"
  };

  const managerName =
    managerNames[email] || "Manager";

  // 🔥 MODULES
  const [activeModule, setActiveModule] =
    useState("dashboard");

  // 🔥 STATES
  const [team, setTeam] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [assignedTo, setAssignedTo] =
    useState("");

  const [taskText, setTaskText] =
    useState("");

  const [toast, setToast] =
    useState("");

  const [logs, setLogs] =
    useState([]);

  // 🔥 MANAGER MAILS
  const mails = [

    {
      from: "admin@nexacore.com",
      subject:
        "SOC Alert escalation required",
      priority: "high"
    },

    {
      from: "ceo@nexacore.com",
      subject:
        "Weekly operational performance report",
      priority: "medium"
    },

    {
      from: "hr@nexacore.com",
      subject:
        "Employee conduct investigation",
      priority: "medium"
    },

    {
      from: "security@nexacore.com",
      subject:
        "Critical insider threat detected",
      priority: "high"
    },

    {
      from: "finance@nexacore.com",
      subject:
        "Budget approval pending",
      priority: "low"
    }

  ];

  // 🔥 QUICK TASKS
  const taskTemplates = [
    "Fix authentication bug",
    "Review security logs",
    "Check suspicious activity",
    "Complete API integration",
    "Database optimization",
    "Security audit review"
  ];

  // 🔥 FETCH
  const fetchAll = async () => {

    try {

      const teamRes =
        await API.get(
          `/admin/team/${email}`
        );

      const taskRes =
        await API.get(
          `/task/list/${email}`
        );

      setTeam(teamRes.data || []);
      setTasks(taskRes.data || []);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {

    fetchAll();

    const interval =
      setInterval(fetchAll, 5000);

    return () =>
      clearInterval(interval);

  }, []);

  // 🔥 LOG ACTION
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
            role: "manager",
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

  // 🔥 ASSIGN TASK
  const assignTask = async () => {

    if (
      !assignedTo ||
      !taskText
    ) {

      setToast(
        "⚠ Fill all fields"
      );

      return;
    }

    // 🔥 DUPLICATE TASK DETECTION
    const duplicateTask =
      tasks.find(
        t =>
          t.assigned_to ===
            assignedTo &&
          t.description
            .toLowerCase()
            .trim() ===
          taskText
            .toLowerCase()
            .trim()
      );

    if (duplicateTask) {

      await logAction(
        "duplicate_task_assignment",
        "manager_abuse"
      );

      setToast(
        "🚨 Duplicate task detected"
      );

      return;
    }

    try {

      await API.post(
        "/task/assign",
        {
          assigned_to:
            assignedTo,
          assigned_by:
            email,
          description:
            taskText
        }
      );

      // 🔥 AUTO MAIL DETECTION
      await logAction(
        "task_assignment_mail",
        "normal",
        {
          target_email:
            assignedTo
        }
      );

      // 🔥 OVERLOAD DETECTION
      const employeeTasks =
        tasks.filter(
          t =>
            t.assigned_to ===
            assignedTo
        );

      if (
        employeeTasks.length >= 5
      ) {

        await logAction(
          "employee_overload",
          "overload"
        );
      }

      setToast(
        `✅ Task assigned to ${assignedTo}`
      );

      setTaskText("");
      setAssignedTo("");

      fetchAll();

    } catch {

      setToast(
        "❌ Assignment failed"
      );
    }

    setTimeout(
      () => setToast(""),
      3000
    );
  };

  // 🔥 UPDATE TASK STATUS
  const updateStatus = async (
    id,
    status
  ) => {

    try {

      await API.post(
        "/task/update-status",
        {
          task_id: id,
          status: status
        }
      );

      await logAction(
        "task_status_update",
        "normal"
      );

      fetchAll();

    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 LIVE STATUS
  const getStatus = () => {

    const r = Math.random();

    if (r > 0.7)
      return "Offline";

    if (r > 0.4)
      return "Idle";

    return "Active";
  };

  // 🔥 FILTERS
  const pending =
    tasks.filter(
      t =>
        t.status ===
        "pending"
    );

  const progress =
    tasks.filter(
      t =>
        t.status ===
        "in-progress"
    );

  const completed =
    tasks.filter(
      t =>
        t.status ===
        "completed"
    );

  return (
    <Layout>

      <div className="flex flex-col h-[90vh] bg-[#020617] text-white overflow-hidden">

        {/* 🔥 HEADER */}
        <div className="h-[72px] bg-[#081028] border-b border-gray-800 flex items-center justify-between px-6">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 flex items-center justify-center text-2xl shadow-lg">
              🛡
            </div>

            <div>

              <h1 className="text-2xl font-bold">
                NexaCore Technologies
              </h1>

              <p className="text-xs text-gray-400">
                Manager Security Operations
              </p>

            </div>

          </div>

          {/* CENTER */}
          <div className="hidden md:flex gap-6 text-sm">

            <div className="text-green-400">
              ● SOC Online
            </div>

            <div className="text-blue-400">
              ● Team Monitoring
            </div>

            <div className="text-yellow-400">
              ● Threat Analytics Active
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">

            <div className="text-right">

              <p className="font-semibold">
                {managerName}
              </p>

              <p className="text-xs text-gray-400">
                Operations Manager
              </p>

            </div>

            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center font-bold">
              {managerName[0]}
            </div>

          </div>

        </div>

        <div className="flex flex-1 overflow-hidden">

          {/* 🔥 SIDEBAR */}
          <div className="w-[85px] bg-[#0f172a] border-r border-gray-800 flex flex-col items-center py-5 gap-8">

            <button
              onClick={() =>
                setActiveModule(
                  "dashboard"
                )
              }
              className={`text-3xl ${
                activeModule ===
                "dashboard"
                  ? "scale-125"
                  : ""
              }`}
            >
              📊
            </button>

            <button
              onClick={() =>
                setActiveModule(
                  "tasks"
                )
              }
              className={`text-3xl ${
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
              className={`text-3xl ${
                activeModule ===
                "mail"
                  ? "scale-125"
                  : ""
              }`}
            >
              📧
            </button>

            <button
              onClick={() =>
                setActiveModule(
                  "team"
                )
              }
              className={`text-3xl ${
                activeModule ===
                "team"
                  ? "scale-125"
                  : ""
              }`}
            >
              👥
            </button>

          </div>

          {/* 🔥 DASHBOARD */}
          {activeModule ===
            "dashboard" && (

            <div className="flex-1 overflow-y-auto p-8">

              {/* TOAST */}
              {toast && (
                <div className="bg-blue-600 p-3 rounded mb-5">
                  {toast}
                </div>
              )}

              {/* KPI */}
              <div className="grid grid-cols-4 gap-5 mb-8">

                <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">
                  <p className="text-gray-400">
                    Team Members
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {team.length}
                  </h2>
                </div>

                <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">
                  <p className="text-gray-400">
                    Total Tasks
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {tasks.length}
                  </h2>
                </div>

                <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">
                  <p className="text-gray-400">
                    Pending
                  </p>

                  <h2 className="text-yellow-400 text-3xl font-bold mt-2">
                    {pending.length}
                  </h2>
                </div>

                <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">
                  <p className="text-gray-400">
                    Completed
                  </p>

                  <h2 className="text-green-400 text-3xl font-bold mt-2">
                    {completed.length}
                  </h2>
                </div>

              </div>

              {/* ASSIGN */}
              <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800 mb-8">

                <h2 className="text-2xl font-bold mb-5">
                  🧠 Assign Enterprise Task
                </h2>

                <div className="grid grid-cols-3 gap-4">

                  <select
                    value={assignedTo}
                    onChange={(e) =>
                      setAssignedTo(
                        e.target.value
                      )
                    }
                    className="bg-[#1f2937] p-3 rounded-xl outline-none"
                  >

                    <option value="">
                      Select Employee
                    </option>

                    {team.map(u => (

                      <option
                        key={u.email}
                        value={u.email}
                      >
                        {u.email} ({u.role})
                      </option>

                    ))}

                  </select>

                  <input
                    value={taskText}
                    onChange={(e) =>
                      setTaskText(
                        e.target.value
                      )
                    }
                    placeholder="Task Description"
                    className="bg-[#1f2937] p-3 rounded-xl outline-none"
                  />

                  <button
                    onClick={assignTask}
                    className="bg-blue-600 rounded-xl font-semibold hover:bg-blue-700 transition"
                  >
                    Assign Task
                  </button>

                </div>

                {/* QUICK TASKS */}
                <div className="flex flex-wrap gap-3 mt-5">

                  {taskTemplates.map(
                    (t, i) => (

                    <button
                      key={i}
                      onClick={() =>
                        setTaskText(t)
                      }
                      className="bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded-lg text-sm transition"
                    >
                      {t}
                    </button>

                  ))}

                </div>

              </div>

              {/* LIVE SOC */}
              <div className="bg-[#111827] p-6 rounded-2xl border border-red-800">

                <h2 className="text-2xl font-bold mb-5 text-red-400">
                  🚨 Live SOC Monitoring
                </h2>

                {logs.length === 0 ? (

                  <p className="text-gray-400">
                    No suspicious activity
                  </p>

                ) : (

                  logs.map((log, i) => (

                    <div
                      key={i}
                      className="flex justify-between border-b border-gray-800 py-3"
                    >

                      <span>
                        {log.type}
                      </span>

                      <span className={`font-bold ${
                        log.risk >= 80
                          ? "text-red-500"
                          : log.risk >= 60
                          ? "text-yellow-400"
                          : "text-green-400"
                      }`}>
                        {log.risk}
                      </span>

                    </div>

                  ))

                )}

              </div>

            </div>

          )}

          {/* 🔥 TASK PAGE */}
          {activeModule ===
            "tasks" && (

            <div className="flex-1 p-8 overflow-y-auto">

              <h1 className="text-3xl font-bold mb-8">
                📋 Team Task Pipeline
              </h1>

              <div className="grid grid-cols-3 gap-5">

                {/* PENDING */}
                <div className="bg-[#111827] p-5 rounded-2xl">

                  <h2 className="text-yellow-400 text-xl mb-5">
                    Pending
                  </h2>

                  {pending.map(t => (

                    <div
                      key={t._id}
                      className="bg-[#1f2937] p-4 rounded-xl mb-3"
                    >

                      <p className="font-bold">
                        {t.assigned_to}
                      </p>

                      <p className="text-sm text-gray-400">
                        {t.description}
                      </p>

                      <button
                        onClick={() =>
                          updateStatus(
                            t._id,
                            "in-progress"
                          )
                        }
                        className="mt-3 text-blue-400 text-sm"
                      >
                        ▶ Start
                      </button>

                    </div>

                  ))}

                </div>

                {/* IN PROGRESS */}
                <div className="bg-[#111827] p-5 rounded-2xl">

                  <h2 className="text-blue-400 text-xl mb-5">
                    In Progress
                  </h2>

                  {progress.map(t => (

                    <div
                      key={t._id}
                      className="bg-[#1f2937] p-4 rounded-xl mb-3"
                    >

                      <p className="font-bold">
                        {t.assigned_to}
                      </p>

                      <p className="text-sm text-gray-400">
                        {t.description}
                      </p>

                      <button
                        onClick={() =>
                          updateStatus(
                            t._id,
                            "completed"
                          )
                        }
                        className="mt-3 text-green-400 text-sm"
                      >
                        ✔ Complete
                      </button>

                    </div>

                  ))}

                </div>

                {/* COMPLETED */}
                <div className="bg-[#111827] p-5 rounded-2xl">

                  <h2 className="text-green-400 text-xl mb-5">
                    Completed
                  </h2>

                  {completed.map(t => (

                    <div
                      key={t._id}
                      className="bg-[#1f2937] p-4 rounded-xl mb-3 opacity-80"
                    >

                      <p className="font-bold">
                        {t.assigned_to}
                      </p>

                      <p className="text-sm text-gray-400">
                        {t.description}
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          )}

          {/* 🔥 MAIL PAGE */}
          {activeModule ===
            "mail" && (

            <div className="flex-1 p-8 overflow-y-auto">

              <h1 className="text-3xl font-bold mb-8">
                📧 Executive Mailbox
              </h1>

              {mails.map((m, i) => (

                <div
                  key={i}
                  className={`p-6 rounded-2xl mb-5 ${
                    m.priority ===
                    "high"
                      ? "bg-red-950 border border-red-700"
                      : "bg-[#111827] border border-gray-700"
                  }`}
                >

                  <h2 className="text-xl font-bold">
                    {m.subject}
                  </h2>

                  <p className="text-gray-400 mt-2">
                    {m.from}
                  </p>

                </div>

              ))}

            </div>

          )}

          {/* 🔥 TEAM PAGE */}
          {activeModule ===
            "team" && (

            <div className="flex-1 p-8 overflow-y-auto">

              <h1 className="text-3xl font-bold mb-8">
                👥 Team Monitoring
              </h1>

              <div className="grid grid-cols-2 gap-5">

                {team.map((u, i) => {

                  const status =
                    getStatus();

                  return (

                    <div
                      key={i}
                      className="bg-[#111827] p-5 rounded-2xl border border-gray-800"
                    >

                      <div className="flex justify-between">

                        <div>

                          <p className="text-xl font-bold">
                            {u.email}
                          </p>

                          <p className="text-gray-400 text-sm">
                            {u.role}
                          </p>

                        </div>

                        <div className={`font-bold ${
                          status ===
                          "Active"
                            ? "text-green-400"
                            : status ===
                              "Idle"
                            ? "text-yellow-400"
                            : "text-red-400"
                        }`}>
                          {status}
                        </div>

                      </div>

                    </div>

                  );

                })}

              </div>

            </div>

          )}

        </div>

      </div>

    </Layout>
  );
}