export default function MonitorPanel({ logs }) {

  const totalRisk =
    logs.reduce((acc, l) => acc + (l.risk || 0), 0);

  const avgRisk =
    logs.length > 0
      ? Math.min(
          100,
          Math.floor(totalRisk / logs.length)
        )
      : 0;

  return (

    <div className="w-[320px] bg-[#0f172a] border-l border-gray-800 flex flex-col">

      {/* 🔥 HEADER */}
      <div className="p-4 border-b border-gray-800">

        <h2 className="text-lg font-bold text-red-400">
          SOC Monitoring
        </h2>

        <p className="text-xs text-gray-400 mt-1">
          Insider Threat Detection Engine
        </p>

      </div>

      {/* 🔥 RISK METER */}
      <div className="p-4 border-b border-gray-800">

        <div className="flex justify-between mb-2">

          <span className="text-sm">
            Live Risk Score
          </span>

          <span className={`font-bold ${
            avgRisk > 80
              ? "text-red-500"
              : avgRisk > 60
              ? "text-yellow-400"
              : "text-green-400"
          }`}>

            {avgRisk}

          </span>

        </div>

        <div className="w-full bg-gray-700 h-3 rounded-full">

          <div
            className={`h-3 rounded-full transition-all duration-500 ${
              avgRisk > 80
                ? "bg-red-500"
                : avgRisk > 60
                ? "bg-yellow-400"
                : "bg-green-500"
            }`}
            style={{
              width: `${avgRisk}%`
            }}
          />

        </div>

      </div>

      {/* 🔥 ALERT FEED */}
      <div className="flex-1 overflow-auto p-3">

        {logs.length === 0 ? (

          <p className="text-gray-500 text-sm">
            No threats detected
          </p>

        ) : (

          logs.map((log, i) => (

            <div
              key={i}
              className="bg-[#111827] rounded-lg p-3 mb-3 border border-gray-800"
            >

              {/* TOP */}
              <div className="flex justify-between items-center mb-2">

                <span className="text-xs font-semibold">

                  {log.type}

                </span>

                <span className={`text-[10px] px-2 py-1 rounded-full ${
                  log.risk > 85
                    ? "bg-red-500"
                    : log.risk > 60
                    ? "bg-yellow-500 text-black"
                    : "bg-green-500"
                }`}>

                  {log.risk > 85
                    ? "CRITICAL"
                    : log.risk > 60
                    ? "MEDIUM"
                    : "LOW"}

                </span>

              </div>

              {/* TIME */}
              <p className="text-[10px] text-gray-400 mb-2">

                {log.time}

              </p>

              {/* RISK BAR */}
              <div className="w-full bg-gray-700 h-2 rounded-full">

                <div
                  className={`h-2 rounded-full ${
                    log.risk > 85
                      ? "bg-red-500"
                      : log.risk > 60
                      ? "bg-yellow-400"
                      : "bg-green-500"
                  }`}
                  style={{
                    width: `${log.risk}%`
                  }}
                />

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}