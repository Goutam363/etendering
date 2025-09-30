import { useState } from "react";

function AdminControls({ contract }) {
  const [status, setStatus] = useState("");
  const [corruptionResult, setCorruptionResult] = useState("");

  const startReveal = async () => {
    try {
      const tx = await contract.moveToRevealPhase();
      setStatus("⏳ Moving to reveal phase...");
      await tx.wait();
      setStatus("✅ Reveal phase started.");
    } catch (err) {
      setStatus("❌ Error: " + (err.reason || err.message || "Transaction failed"));
    }
  };

  const selectWinner = async () => {
    try {
      const tx = await contract.selectWinner();
      setStatus("⏳ Selecting winner...");
      await tx.wait();
      setStatus("✅ Winner selected.");
    } catch (err) {
      setStatus("❌ Error: " + (err.reason || err.message || "Transaction failed"));
    }
  };

  const checkCorruption = async () => {
    try {
      const result = await contract.checkForCorruption();
      setCorruptionResult(result);
    } catch (err) {
      setCorruptionResult("❌ Error: " + (err.reason || err.message || "Transaction failed"));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-blue-700 dark:text-blue-300 mb-4">
        Admin Controls (IIT Bhilai)
      </h2>
      <div className="flex flex-col sm:flex-row sm:space-x-4 space-y-4 sm:space-y-0">
        <button
          onClick={startReveal}
          className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors"
        >
          Start Reveal Phase
        </button>
        <button
          onClick={selectWinner}
          className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors"
        >
          Select Winner
        </button>
        <button
          onClick={checkCorruption}
          className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors"
        >
          Check for Corruption
        </button>
      </div>
      <p
        className={`mt-4 text-sm ${
          status.includes("Error")
            ? "text-red-600 dark:text-red-400"
            : status.includes("✅")
            ? "text-green-600 dark:text-green-400"
            : "text-gray-600 dark:text-gray-400"
        }`}
      >
        {status}
      </p>
      <p
        className={`mt-2 text-sm ${
          corruptionResult.includes("CORRUPTION DETECTED")
            ? "text-red-600 dark:text-red-400"
            : corruptionResult.includes("No corruption")
            ? "text-green-600 dark:text-green-400"
            : "text-gray-600 dark:text-gray-400"
        }`}
      >
        {corruptionResult}
      </p>
    </div>
  );
}

export default AdminControls;