import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";

export default function TeamLeadDashboard() {

  const email = localStorage.getItem("email");

  // 🔥 TEAM LEAD NAMES
  const leadNames = {
    "lead@gmail.com": "Vikram Rao",
    "teamlead@gmail.com": "Sneha Iyer",
    "lead2@gmail.com": "Karan Patel"
  };

  const leadName =
    leadNames[email] || "Team Lead";

  // 🔥 ACTIVE MODULE
  const [activeModule, setActiveModule] =
    useState("tasks");

  const [team, setTeam] = useState([]);
  const [tasks, setTasks] = useState([]);

  const [assignedTo, setAssignedTo] =
    useState("");

  const [taskText, setTaskText] =
    useState("");

  const [toast, setToast] =
    useState("");

  // 🔥 TASK TEMPLATES
  const taskTemplates = [
    "Fix API latency issue",
    "Review backend logs",
    "Complete module integration",
    "Check suspicious system access",
    "Update deployment pipeline",
    "Review employee commits"
  ];

  // 🔥 FETCH DATA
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

      const employees =
        teamRes.data.filter(
          u =>
            u.role ===
            "employee"
        );

      setTeam(employees);

      setTasks(
        taskRes.data || []
      );

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {

    fetchAll();

    const interval =
      setInterval(
        fetchAll,
        5000
      );

    return () =>
      clearInterval(interval);

  }, []);

  // 🔥 LOGGING
  const logAction = async (
    type,
    threat
  ) => {

    try {

      await API.post(
        "/actions/log",
        {
          user_id: email,
          action_type: type,
          threat_category: threat,
          role: "team_lead"
        }
      );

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

      await logAction(
        "assign_task",
        "workflow"
      );

      setToast(
        `✅ Task assigned to ${assignedTo}`
      );

      setAssignedTo("");
      setTaskText("");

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

  // 🔥 UPDATE TASK
  const updateStatus =
    async (
      id,
      status
    ) => {

      try {

        await API.post(
          "/task/update-status",
          {
            task_id: id,
            status
          }
        );

        await logAction(
          status,
          "workflow"
        );

        setToast(
          `✔ Task moved to ${status}`
        );

        fetchAll();

      } catch {

        setToast(
          "❌ Update failed"
        );
      }

      setTimeout(
        () => setToast(""),
        2000
      );
    };

  // 🔥 STATUS
  const getStatus = () => {

    const r =
      Math.random();

    if (r > 0.7)
      return "Offline";

    if (r > 0.4)
      return "Idle";

    return "Active";
  };

  // 🔥 THREATS
  const triggerThreat =
    async (
      type
    ) => {

      await logAction(
        type,
        "lead_abuse"
      );

      setToast(
        `🚨 ${type} triggered`
      );

      setTimeout(
        () => setToast(""),
        3000
      );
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

        {/* 🔥 COMPANY HEADER */}
        <div className="h-[72px] bg-[#081028] border-b border-gray-800 flex items-center justify-between px-6 shadow-lg">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center text-2xl shadow-lg">
              🧑‍🚀
            </div>

            <div>

              <h1 className="text-2xl font-bold text-white tracking-wide">
                NexaCore Technologies
              </h1>

              <p className="text-xs text-gray-400">
                Team Leadership & Workflow Center
              </p>

            </div>

          </div>

          {/* CENTER */}
          <div className="hidden md:flex items-center gap-6 text-sm">

            <div className="text-green-400">
              ● Team Monitoring Active
            </div>

            <div className="text-blue-400">
              ● Employee Tracking
            </div>

            <div className="text-yellow-400">
              ● Task Coordination Enabled
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">

            <div className="text-right">

              <p className="font-semibold">
                {leadName}
              </p>

              <p className="text-xs text-gray-400">
                Team Lead
              </p>

            </div>

            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center font-bold">
              {leadName[0]}
            </div>

          </div>

        </div>

        <div className="flex flex-1 overflow-hidden">

          {/* 🔥 SIDEBAR */}
          <div className="w-[80px] bg-[#0f172a] border-r border-gray-800 flex flex-col items-center py-5 gap-8">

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
              📋
            </button>

            <button
              onClick={() =>
                setActiveModule(
                  "team"
                )
              }
              className={`text-3xl transition ${
                activeModule ===
                "team"
                  ? "scale-125"
                  : ""
              }`}
            >
              👥
            </button>

            <button
              onClick={() =>
                setActiveModule(
                  "threats"
                )
              }
              className={`text-3xl transition ${
                activeModule ===
                "threats"
                  ? "scale-125"
                  : ""
              }`}
            >
              🚨
            </button>

          </div>

          {/* 🔥 TASK CENTER */}
          {activeModule ===
            "tasks" && (

            <div className="flex-1 overflow-y-auto p-8">

              {/* TITLE */}
              <div className="flex justify-between items-center mb-8">

                <div>

                  <h1 className="text-3xl font-bold">
                    📋 Task Coordination Center
                  </h1>

                  <p className="text-gray-400 mt-1">
                    Assign and monitor employee tasks
                  </p>

                </div>

                <div className="text-green-400 font-bold">
                  {tasks.length} Active Tasks
                </div>

              </div>

              {/* 🔥 TOAST */}
              {toast && (
                <div className="mb-5 bg-blue-600 px-4 py-3 rounded-xl">
                  {toast}
                </div>
              )}

              {/* 🔥 KPI */}
              <div className="grid grid-cols-4 gap-5 mb-8">

                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">
                  <p className="text-gray-400">
                    Employees
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {team.length}
                  </h2>
                </div>

                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">
                  <p className="text-gray-400">
                    Pending
                  </p>

                  <h2 className="text-yellow-400 text-3xl font-bold mt-2">
                    {pending.length}
                  </h2>
                </div>

                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">
                  <p className="text-gray-400">
                    In Progress
                  </p>

                  <h2 className="text-blue-400 text-3xl font-bold mt-2">
                    {progress.length}
                  </h2>
                </div>

                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">
                  <p className="text-gray-400">
                    Completed
                  </p>

                  <h2 className="text-green-400 text-3xl font-bold mt-2">
                    {completed.length}
                  </h2>
                </div>

              </div>

              {/* 🔥 ASSIGN PANEL */}
              <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800 mb-8">

                <h2 className="text-xl font-bold mb-5">
                  🧠 Assign Employee Task
                </h2>

                <div className="grid grid-cols-3 gap-4">

                  <select
                    value={
                      assignedTo
                    }
                    onChange={(e) =>
                      setAssignedTo(
                        e.target.value
                      )
                    }
                    className="bg-[#1f2937] border border-gray-700 rounded-xl px-4 py-3"
                  >

                    <option value="">
                      Select Employee
                    </option>

                    {team.map(
                      (u, i) => (

                      <option
                        key={i}
                        value={
                          u.email
                        }
                      >
                        {u.email}
                      </option>

                    ))}

                  </select>

                  <input
                    value={
                      taskText
                    }
                    onChange={(e) =>
                      setTaskText(
                        e.target.value
                      )
                    }
                    placeholder="Enter subtask..."
                    className="bg-[#1f2937] border border-gray-700 rounded-xl px-4 py-3"
                  />

                  <button
                    onClick={
                      assignTask
                    }
                    className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-bold hover:scale-[1.02] transition"
                  >
                    Assign Task
                  </button>

                </div>

                {/* QUICK TASKS */}
                <div className="flex gap-3 mt-5 flex-wrap">

                  {taskTemplates.map(
                    (t, i) => (

                    <button
                      key={i}
                      onClick={() =>
                        setTaskText(t)
                      }
                      className="bg-[#1f2937] px-3 py-2 rounded-lg text-sm hover:bg-purple-700 transition"
                    >
                      {t}
                    </button>

                  ))}

                </div>

              </div>

              {/* 🔥 KANBAN */}
              <div className="grid grid-cols-3 gap-5">

                {/* PENDING */}
                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">

                  <h2 className="text-yellow-400 text-xl font-bold mb-5">
                    🟡 Pending
                  </h2>

                  {pending.map(
                    (t, i) => (

                    <div
                      key={i}
                      className="bg-[#1f2937] p-4 rounded-xl mb-4"
                    >

                      <p className="font-bold">
                        {
                          t.assigned_to
                        }
                      </p>

                      <p className="text-sm text-gray-400 mt-2">
                        {
                          t.description
                        }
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

                {/* PROGRESS */}
                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">

                  <h2 className="text-blue-400 text-xl font-bold mb-5">
                    🔵 In Progress
                  </h2>

                  {progress.map(
                    (t, i) => (

                    <div
                      key={i}
                      className="bg-[#1f2937] p-4 rounded-xl mb-4"
                    >

                      <p className="font-bold">
                        {
                          t.assigned_to
                        }
                      </p>

                      <p className="text-sm text-gray-400 mt-2">
                        {
                          t.description
                        }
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
                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">

                  <h2 className="text-green-400 text-xl font-bold mb-5">
                    🟢 Completed
                  </h2>

                  {completed.map(
                    (t, i) => (

                    <div
                      key={i}
                      className="bg-[#1f2937] p-4 rounded-xl mb-4 opacity-80"
                    >

                      <p className="font-bold">
                        {
                          t.assigned_to
                        }
                      </p>

                      <p className="text-sm text-gray-400 mt-2">
                        {
                          t.description
                        }
                      </p>

                      <p className="text-green-400 text-xs mt-3">
                        ✔ Done
                      </p>

                    </div>

                  ))}

                </div>

              </div>

            </div>

          )}

          {/* 🔥 TEAM PAGE */}
          {activeModule ===
            "team" && (

            <div className="flex-1 overflow-y-auto p-8">

              <h1 className="text-3xl font-bold mb-2">
                👥 Employee Activity Center
              </h1>

              <p className="text-gray-400 mb-8">
                Live employee monitoring and activity tracking
              </p>

              {team.map((u, i) => {

                const status =
                  getStatus();

                return (

                  <div
                    key={i}
                    className="bg-[#111827] p-5 rounded-2xl border border-gray-800 mb-5 flex justify-between items-center"
                  >

                    <div>

                      <h2 className="font-bold text-lg">
                        {u.email}
                      </h2>

                      <p className="text-sm text-gray-400">
                        Employee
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

                      ● {status}

                    </div>

                  </div>

                );
              })}

            </div>

          )}

          {/* 🔥 THREAT PAGE */}
          {activeModule ===
            "threats" && (

            <div className="flex-1 overflow-y-auto p-8">

              <h1 className="text-3xl font-bold mb-2 text-red-400">
                🚨 Team Lead Threat Controls
              </h1>

              <p className="text-gray-400 mb-8">
                Simulate and monitor workflow anomalies
              </p>

              <div className="grid grid-cols-3 gap-5">

                <button
                  onClick={() =>
                    triggerThreat(
                      "rapid_reassignment"
                    )
                  }
                  className="bg-red-900 border border-red-600 p-8 rounded-2xl hover:scale-[1.02] transition"
                >

                  <h2 className="text-xl font-bold mb-3">
                    Rapid Reassignment
                  </h2>

                  <p className="text-sm text-gray-300">
                    Excessive reassignment of employee tasks
                  </p>

                </button>

                <button
                  onClick={() =>
                    triggerThreat(
                      "fake_approval"
                    )
                  }
                  className="bg-yellow-900 border border-yellow-600 p-8 rounded-2xl hover:scale-[1.02] transition"
                >

                  <h2 className="text-xl font-bold mb-3">
                    Fake Approval
                  </h2>

                  <p className="text-sm text-gray-300">
                    Approving incomplete or suspicious tasks
                  </p>

                </button>

                <button
                  onClick={() =>
                    triggerThreat(
                      "ignore_alerts"
                    )
                  }
                  className="bg-purple-900 border border-purple-600 p-8 rounded-2xl hover:scale-[1.02] transition"
                >

                  <h2 className="text-xl font-bold mb-3">
                    Ignore Alerts
                  </h2>

                  <p className="text-sm text-gray-300">
                    Ignoring employee threat notifications
                  </p>

                </button>

              </div>

            </div>

          )}

        </div>

      </div>

    </Layout>
  );
}