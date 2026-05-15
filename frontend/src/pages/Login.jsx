import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const navigate =
    useNavigate();

  // 🔥 LOGIN FUNCTION
  const handleLogin = async () => {

    // 🔐 DEMO PASSWORD
    if (password !== "123") {

      alert("Wrong password");

      return;
    }

    try {

      // 🔥 BACKEND LOGIN
      const res =
        await API.post(
          "/auth/login",
          { email }
        );

      const { role } =
        res.data;

      // 🔥 SAVE SESSION
      localStorage.setItem(
        "email",
        email
      );

      localStorage.setItem(
        "role",
        role
      );

      // 🔥 ROLE ROUTING
      if (role === "admin") {

        navigate("/admin");

      }

      else if (
        role === "manager"
      ) {

        navigate("/manager");

      }

      else if (
        role === "team_lead"
      ) {

        navigate("/team-lead");

      }

      else {

        navigate("/employee");
      }

    } catch (err) {

      console.error(err);

      alert("Login failed");
    }
  };

  return (

    <div className="min-h-screen flex bg-[#020617] overflow-hidden">

      {/* 🔥 LEFT SECTION */}
      <div className="hidden lg:flex flex-1 relative items-center justify-center bg-gradient-to-br from-[#081028] via-[#0f172a] to-[#020617]">

        {/* GLOW EFFECT */}
        <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full" />

        <div className="relative z-10 px-16">

          {/* COMPANY */}
          <div className="flex items-center gap-5 mb-10">

            {/* LOGO */}
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-5xl shadow-2xl">

              🛡

            </div>

            <div>

              <h1 className="text-5xl font-extrabold text-white tracking-wide">

                NexaCore

              </h1>

              <p className="text-cyan-400 text-lg mt-1">

                Technologies Pvt Ltd

              </p>

            </div>

          </div>

          {/* TEXT */}
          <h2 className="text-4xl font-bold text-white leading-tight mb-6">

            Enterprise Insider Threat
            <br />
            Detection Platform

          </h2>

          <p className="text-gray-400 text-lg leading-relaxed max-w-xl">

            Advanced real-time security monitoring platform
            designed to detect insider threats, suspicious
            employee activities, data leakage risks and
            enterprise anomalies across organizational systems.

          </p>

          {/* FEATURES */}
          <div className="grid grid-cols-2 gap-5 mt-12">

            <div className="bg-[#111827]/70 backdrop-blur-md border border-gray-800 rounded-2xl p-5">

              <h3 className="text-cyan-400 font-bold text-lg mb-2">
                🔥 Real-Time Monitoring
              </h3>

              <p className="text-gray-400 text-sm">
                Live threat tracking with AI-based anomaly detection.
              </p>

            </div>

            <div className="bg-[#111827]/70 backdrop-blur-md border border-gray-800 rounded-2xl p-5">

              <h3 className="text-blue-400 font-bold text-lg mb-2">
                🛡 SOC Integration
              </h3>

              <p className="text-gray-400 text-sm">
                Centralized enterprise security operations dashboard.
              </p>

            </div>

            <div className="bg-[#111827]/70 backdrop-blur-md border border-gray-800 rounded-2xl p-5">

              <h3 className="text-yellow-400 font-bold text-lg mb-2">
                📊 Risk Analytics
              </h3>

              <p className="text-gray-400 text-sm">
                AI-generated risk scores and behavioral insights.
              </p>

            </div>

            <div className="bg-[#111827]/70 backdrop-blur-md border border-gray-800 rounded-2xl p-5">

              <h3 className="text-red-400 font-bold text-lg mb-2">
                🚨 Threat Prevention
              </h3>

              <p className="text-gray-400 text-sm">
                Detect phishing, data theft and privilege abuse instantly.
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* 🔥 RIGHT LOGIN SECTION */}
      <div className="flex-1 flex items-center justify-center relative">

        {/* BACKGROUND GLOW */}
        <div className="absolute w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full" />

        {/* LOGIN CARD */}
        <div className="relative z-10 w-full max-w-md px-8">

          <div className="bg-[#0f172a]/90 backdrop-blur-xl border border-gray-800 rounded-3xl p-10 shadow-2xl">

            {/* MOBILE LOGO */}
            <div className="lg:hidden flex flex-col items-center mb-8">

              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-4xl shadow-lg">

                🛡

              </div>

              <h1 className="text-3xl font-bold text-white mt-4">

                NexaCore

              </h1>

            </div>

            {/* HEADER */}
            <div className="mb-8">

              <h2 className="text-3xl font-bold text-white">

                Secure Login

              </h2>

              <p className="text-gray-400 mt-2">

                Access the enterprise monitoring platform

              </p>

            </div>

            {/* EMAIL */}
            <div className="mb-5">

              <label className="block text-sm text-gray-400 mb-2">

                Enterprise Email

              </label>

              <input
                type="email"
                placeholder="Enter your corporate email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-500 transition"
              />

            </div>

            {/* PASSWORD */}
            <div className="mb-6">

              <label className="block text-sm text-gray-400 mb-2">

                Password

              </label>

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="w-full bg-[#111827] border border-gray-700 rounded-xl px-4 py-4 text-white outline-none focus:border-cyan-500 transition"
              />

            </div>

            {/* LOGIN BUTTON */}
            <button
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.02] transition-all duration-300 py-4 rounded-xl text-white font-bold text-lg shadow-lg"
            >

              Login to Secure Portal

            </button>

            {/* DEMO INFO */}
            <div className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-5">

              <h3 className="text-cyan-400 font-semibold mb-3">

                🔐 Demo Credentials

              </h3>

              <div className="space-y-2 text-sm text-gray-400">

                <p>
                  Password:
                  <span className="text-white ml-2 font-semibold">
                    123
                  </span>
                </p>

                <p>
                  Supported Roles:
                </p>

                <div className="grid grid-cols-2 gap-2 mt-3">

                  <div className="bg-[#1e293b] rounded-lg px-3 py-2 text-center">
                    👨‍💻 Employee
                  </div>

                  <div className="bg-[#1e293b] rounded-lg px-3 py-2 text-center">
                    👨‍💼 Manager
                  </div>

                  <div className="bg-[#1e293b] rounded-lg px-3 py-2 text-center">
                    🧑‍🚀 Team Lead
                  </div>

                  <div className="bg-[#1e293b] rounded-lg px-3 py-2 text-center">
                    🛡 Admin
                  </div>

                </div>

              </div>

            </div>

            {/* FOOTER */}
            <div className="mt-8 text-center text-xs text-gray-500">

              © 2026 NexaCore Technologies • Enterprise SOC Platform

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}