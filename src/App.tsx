import { useState } from "react";
import { RightRail } from "./components";

function App() {
  const [premiumOverride, setPremiumOverride] = useState<boolean | null>(null);

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="w-full max-w-80">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Seeking Alpha Card Demo</h1>
        <div className="mb-4 p-4 bg-gray-100 rounded-lg">
          <label className="flex items-center gap-3 cursor-pointer">
            <span className="text-gray-700 font-medium">Premium Mode:</span>
            <button
              onClick={() => {
                if (premiumOverride === null) setPremiumOverride(true);
                else if (premiumOverride) setPremiumOverride(false);
                else setPremiumOverride(null);
              }}
              className="px-3 py-1 rounded bg-[#4a7dbe] text-white text-sm font-medium hover:bg-[#3d6aa8]"
            >
              {premiumOverride === null ? "Auto (API)" : premiumOverride ? "ON" : "OFF"}
            </button>
          </label>
          <p className="text-xs text-gray-500 mt-1">Click to cycle: Auto → ON → OFF → Auto</p>
        </div>
        <RightRail premiumOverride={premiumOverride} />
      </div>
    </div>
  );
}

export default App;
