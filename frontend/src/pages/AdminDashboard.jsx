import { useEffect, useState } from "react";
import API from "../api/api";
import Layout from "../components/Layout";
import RiskChart from "../components/RiskChart";

export default function AdminDashboard() {

  // 🔥 ADMIN NAME
  const adminName = "Arjun Mehta";

  // 🔥 STATES
  const [logs, setLogs] = useState([]);
  const [view, setView] = useState("dashboard");
  const [selectedLog, setSelectedLog] = useState(null);

  // 🔥 FETCH LOGS
  const fetchLogs = async () => {

    try {

      const res =
        await API.get("/admin/threats");

      // 🔥 CLEAN DATA
      const cleanLogs =
        res.data.filter(
          l =>
            l.role &&
            l.user_id
        );

      setLogs(cleanLogs);

    } catch (err) {
      console.error(err);
    }
  };

  // 🔥 AUTO REFRESH
  useEffect(() => {

    fetchLogs();

    const interval =
      setInterval(
        fetchLogs,
        3000
      );

    return () =>
      clearInterval(interval);

  }, []);

  // 🔥 FILTERS
  const highRisk =
    logs.filter(
      l =>
        l.risk_score >= 80
    );

  const criticalRisk =
    logs.filter(
      l =>
        l.risk_score >= 90
    );

  const managerThreats =
    logs.filter(
      l =>
        l.role ===
        "manager"
    );

  const employeeThreats =
    logs.filter(
      l =>
        l.role ===
        "employee"
    );

  const leadThreats =
    logs.filter(
      l =>
        l.role ===
        "team_lead"
    );

  // 🔥 ACTION RECOMMENDATION
  const getAction =
    (risk) => {

      if (risk >= 90)
        return "Immediate Account Lock";

      if (risk >= 80)
        return "SOC Investigation Required";

      if (risk >= 60)
        return "Monitor Closely";

      return "Normal";
    };

  // 🔥 VIEW DATA
  const currentLogs =
    view === "all"
      ? logs
      : view === "manager"
      ? managerThreats
      : view === "employee"
      ? employeeThreats
      : view === "lead"
      ? leadThreats
      : logs;

  return (
    <Layout>

      <div className="flex flex-col h-[90vh] bg-[#020617] text-white overflow-hidden">

        {/* 🔥 HEADER */}
        <div className="h-[72px] bg-[#081028] border-b border-gray-800 flex items-center justify-between px-6">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-2xl shadow-lg">
              🛡
            </div>

            <div>

              <h1 className="text-2xl font-bold">
                NexaCore Technologies
              </h1>

              <p className="text-xs text-gray-400">
                Security Operations Center
              </p>

            </div>

          </div>

          {/* CENTER */}
          <div className="hidden md:flex gap-6 text-sm">

            <div className="text-green-400">
              ● SOC Online
            </div>

            <div className="text-red-400">
              ● Threat Engine Active
            </div>

            <div className="text-yellow-400">
              ● Real-time Monitoring
            </div>

          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-4">

            <div className="text-right">

              <p className="font-semibold">
                {adminName}
              </p>

              <p className="text-xs text-gray-400">
                SOC Administrator
              </p>

            </div>

            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center font-bold">
              {adminName[0]}
            </div>

          </div>

        </div>

        <div className="flex flex-1 overflow-hidden">

          {/* 🔥 SIDEBAR */}
          <div className="w-[85px] bg-[#0f172a] border-r border-gray-800 flex flex-col items-center py-5 gap-8">

            <button
              onClick={() =>
                setView(
                  "dashboard"
                )
              }
              className={`text-3xl ${
                view ===
                "dashboard"
                  ? "scale-125"
                  : ""
              }`}
            >
              📊
            </button>

            <button
              onClick={() =>
                setView("all")
              }
              className={`text-3xl ${
                view === "all"
                  ? "scale-125"
                  : ""
              }`}
            >
              🧾
            </button>

            <button
              onClick={() =>
                setView(
                  "employee"
                )
              }
              className={`text-3xl ${
                view ===
                "employee"
                  ? "scale-125"
                  : ""
              }`}
            >
              👨‍💻
            </button>

            <button
              onClick={() =>
                setView(
                  "manager"
                )
              }
              className={`text-3xl ${
                view ===
                "manager"
                  ? "scale-125"
                  : ""
              }`}
            >
              👨‍💼
            </button>

            <button
              onClick={() =>
                setView(
                  "lead"
                )
              }
              className={`text-3xl ${
                view ===
                "lead"
                  ? "scale-125"
                  : ""
              }`}
            >
              🧑‍🚀
            </button>

          </div>

          {/* 🔥 DASHBOARD */}
          {view ===
            "dashboard" && (

            <div className="flex-1 overflow-y-auto p-8">

              {/* KPI */}
              <div className="grid grid-cols-5 gap-5 mb-8">

                <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">

                  <p className="text-gray-400">
                    Total Logs
                  </p>

                  <h2 className="text-3xl font-bold mt-2">
                    {logs.length}
                  </h2>

                </div>

                <div className="bg-[#111827] p-6 rounded-2xl border border-red-800">

                  <p className="text-gray-400">
                    High Risk
                  </p>

                  <h2 className="text-red-400 text-3xl font-bold mt-2">
                    {highRisk.length}
                  </h2>

                </div>

                <div className="bg-[#111827] p-6 rounded-2xl border border-red-500">

                  <p className="text-gray-400">
                    Critical
                  </p>

                  <h2 className="text-red-600 text-3xl font-bold mt-2">
                    {criticalRisk.length}
                  </h2>

                </div>

                <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">

                  <p className="text-gray-400">
                    Employees
                  </p>

                  <h2 className="text-blue-400 text-3xl font-bold mt-2">
                    {employeeThreats.length}
                  </h2>

                </div>

                <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800">

                  <p className="text-gray-400">
                    Managers
                  </p>

                  <h2 className="text-yellow-400 text-3xl font-bold mt-2">
                    {managerThreats.length}
                  </h2>

                </div>

              </div>

              {/* 🔥 CRITICAL ALERTS */}
              <div className="bg-[#111827] p-6 rounded-2xl border border-red-700 mb-8">

                <h2 className="text-2xl font-bold text-red-400 mb-5">
                  🚨 Immediate SOC Alerts
                </h2>

                {criticalRisk.length === 0 ? (

                  <p className="text-gray-400">
                    No critical incidents detected
                  </p>

                ) : (

                  criticalRisk
                    .slice(0, 8)
                    .map((log, i) => (

                    <div
                      key={i}
                      className="flex justify-between border-b border-gray-800 py-3"
                    >

                      <div>

                        <p className="font-bold text-red-400">
                          {log.user_id}
                        </p>

                        <p className="text-sm text-gray-400">
                          {log.action_type}
                        </p>

                      </div>

                      <div className="text-right">

                        <p className="text-red-500 font-bold">
                          Risk:
                          {" "}
                          {log.risk_score}
                        </p>

                        <p className="text-xs text-yellow-400">
                          {getAction(
                            log.risk_score
                          )}
                        </p>

                      </div>

                    </div>

                  ))

                )}

              </div>

              {/* 🔥 ANALYTICS */}
              <div className="bg-[#111827] p-6 rounded-2xl border border-gray-800 mb-8">

                <h2 className="text-2xl font-bold mb-5">
                  📈 Threat Analytics
                </h2>

                <RiskChart
                  logs={logs}
                />

              </div>

              {/* 🔥 THREAT CATEGORY BREAKDOWN */}
              <div className="grid grid-cols-3 gap-5">

                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">

                  <h2 className="text-xl mb-4 text-red-400">
                    Data Theft
                  </h2>

                  <p className="text-4xl font-bold">
                    {
                      logs.filter(
                        l =>
                          l.threat_category ===
                          "data_theft"
                      ).length
                    }
                  </p>

                </div>

                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">

                  <h2 className="text-xl mb-4 text-yellow-400">
                    Suspicious Activity
                  </h2>

                  <p className="text-4xl font-bold">
                    {
                      logs.filter(
                        l =>
                          l.threat_category ===
                          "suspicious_activity"
                      ).length
                    }
                  </p>

                </div>

                <div className="bg-[#111827] p-5 rounded-2xl border border-gray-800">

                  <h2 className="text-xl mb-4 text-blue-400">
                    Insider Threats
                  </h2>

                  <p className="text-4xl font-bold">
                    {
                      logs.filter(
                        l =>
                          l.threat_category?.includes(
                            "threat"
                          )
                      ).length
                    }
                  </p>

                </div>

              </div>

            </div>

          )}

          {/* 🔥 LOG TABLE */}
          {view !== "dashboard" && (

            <div className="flex-1 overflow-y-auto p-8">

              {/* 🔥 DYNAMIC PAGE HEADERS */}
              <div className="flex justify-between items-center mb-8">

                <div>

                  {/* EMPLOYEE */}
                  {view === "employee" && (
                    <>
                      <h1 className="text-3xl font-bold text-blue-400">
                        👨‍💻 Employee Threat Logs
                      </h1>

                      <p className="text-gray-400 mt-1">
                        Monitoring employee insider activities,
                        file access, phishing attempts and suspicious behavior
                      </p>
                    </>
                  )}

                  {/* MANAGER */}
                  {view === "manager" && (
                    <>
                      <h1 className="text-3xl font-bold text-yellow-400">
                        👨‍💼 Manager Threat Logs
                      </h1>

                      <p className="text-gray-400 mt-1">
                        Monitoring task abuse, overload attempts,
                        fake completions and management anomalies
                      </p>
                    </>
                  )}

                  {/* TEAM LEAD */}
                  {view === "lead" && (
                    <>
                      <h1 className="text-3xl font-bold text-purple-400">
                        🧑‍🚀 Team Lead Threat Logs
                      </h1>

                      <p className="text-gray-400 mt-1">
                        Monitoring team supervision activities,
                        privilege misuse and workflow manipulation
                      </p>
                    </>
                  )}

                  {/* ALL */}
                  {view === "all" && (
                    <>
                      <h1 className="text-3xl font-bold text-cyan-400">
                        🌐 Enterprise Threat Intelligence Logs
                      </h1>

                      <p className="text-gray-400 mt-1">
                        Real-time centralized monitoring across employees,
                        managers and team leads
                      </p>
                    </>
                  )}

                </div>

                {/* 🔥 TOTAL COUNT */}
                <div className="bg-[#111827] border border-gray-700 px-5 py-3 rounded-xl">

                  <p className="text-xs text-gray-400">
                    Total Logs
                  </p>

                  <h2 className="text-2xl font-bold text-red-400">
                    {currentLogs.length}
                  </h2>

                </div>

              </div>

              {/* 🔥 CATEGORY KPI */}
              <div className="grid grid-cols-4 gap-4 mb-6">

                <div className="bg-[#111827] p-4 rounded-xl border border-gray-800">

                  <p className="text-gray-400 text-sm">
                    Critical Threats
                  </p>

                  <h2 className="text-red-500 text-2xl font-bold mt-2">
                    {
                      currentLogs.filter(
                        l => l.risk_score >= 90
                      ).length
                    }
                  </h2>

                </div>

                <div className="bg-[#111827] p-4 rounded-xl border border-gray-800">

                  <p className="text-gray-400 text-sm">
                    Medium Threats
                  </p>

                  <h2 className="text-yellow-400 text-2xl font-bold mt-2">
                    {
                      currentLogs.filter(
                        l =>
                          l.risk_score >= 60 &&
                          l.risk_score < 90
                      ).length
                    }
                  </h2>

                </div>

                <div className="bg-[#111827] p-4 rounded-xl border border-gray-800">

                  <p className="text-gray-400 text-sm">
                    Low Threats
                  </p>

                  <h2 className="text-green-400 text-2xl font-bold mt-2">
                    {
                      currentLogs.filter(
                        l => l.risk_score < 60
                      ).length
                    }
                  </h2>

                </div>

                <div className="bg-[#111827] p-4 rounded-xl border border-gray-800">

                  <p className="text-gray-400 text-sm">
                    Highest Risk
                  </p>

                  <h2 className="text-cyan-400 text-2xl font-bold mt-2">
                    {
                      currentLogs.length > 0
                        ? Math.max(
                            ...currentLogs.map(
                              l => l.risk_score
                            )
                          )
                        : 0
                    }
                  </h2>

                </div>

              </div>

              {/* 🔥 TABLE */}
              <div className="bg-[#111827] rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">

                {/* TABLE HEADER */}
                <div className="grid grid-cols-6 bg-[#1f2937] p-4 font-bold text-sm border-b border-gray-700 sticky top-0">

                  <div>User</div>
                  <div>Action</div>
                  <div>Threat</div>
                  <div>Role</div>
                  <div>Risk</div>
                  <div>Response</div>

                </div>

                {/* TABLE DATA */}
                {currentLogs.map((log, i) => (

                  <div
                    key={i}
                    onClick={() => setSelectedLog(log)}
                    className="grid grid-cols-6 p-4 border-b border-gray-800 hover:bg-[#1e293b] cursor-pointer text-sm transition-all duration-200"
                  >

                    {/* USER */}
                    <div className="font-semibold text-gray-200">
                      {log.user_id}
                    </div>

                    {/* ACTION */}
                    <div className="text-cyan-300">
                      {log.action_type}
                    </div>

                    {/* THREAT */}
                    <div className="capitalize">
                      {log.threat_category}
                    </div>

                    {/* ROLE */}
                    <div>

                      {log.role === "employee" && (
                        <span className="text-blue-400">
                          👨‍💻 Employee
                        </span>
                      )}

                      {log.role === "manager" && (
                        <span className="text-yellow-400">
                          👨‍💼 Manager
                        </span>
                      )}

                      {log.role === "team_lead" && (
                        <span className="text-purple-400">
                          🧑‍🚀 Team Lead
                        </span>
                      )}

                    </div>

                    {/* RISK */}
                    <div className={`font-bold ${
                      log.risk_score >= 90
                        ? "text-red-600"
                        : log.risk_score >= 80
                        ? "text-red-400"
                        : log.risk_score >= 60
                        ? "text-yellow-400"
                        : "text-green-400"
                    }`}>

                      {log.risk_score}

                    </div>

                    {/* RESPONSE */}
                    <div className="text-cyan-400 text-xs">

                      {getAction(log.risk_score)}

                    </div>

                  </div>

                ))}

              </div>

            </div>

          )}

        </div>

      </div>

    </Layout>
  );
}