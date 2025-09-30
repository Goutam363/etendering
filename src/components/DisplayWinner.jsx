import { useState, useEffect } from "react";

function DisplayWinner({ contract }) {
  const [winner, setWinner] = useState(null);
  const [winningBid, setWinningBid] = useState(null);
  const [corruptionStatus, setCorruptionStatus] = useState("");
  const [currentPhase, setCurrentPhase] = useState(null);
  const [status, setStatus] = useState("Checking winner...");

  const phaseNames = {
    0: "Commit",
    1: "Reveal",
    2: "Ended",
  };

  const fetchWinnerAndPhase = async () => {
    try {
      const phase = await contract.currentPhase();
      setCurrentPhase(Number(phase));

      const isWinnerSelected = await contract.winnerSelected();
      if (!isWinnerSelected) {
        setStatus("Winner not yet selected.");
        return;
      }

      if (Number(phase) !== 2) {
        setStatus(`Tendering process in ${phaseNames[Number(phase)]} phase.`);
        return;
      }

      const winnerAddress = await contract.winner();
      setWinner(winnerAddress);

      const vendors = await Promise.all([
        contract.vendors(0),
        contract.vendors(1),
        contract.vendors(2),
      ]);

      const winningVendor = vendors.find(
        (vendor) => vendor.addr.toLowerCase() === winnerAddress.toLowerCase()
      );
      if (winningVendor) {
        setWinningBid(winningVendor.revealedBid.toString());
      }

      const corruptionMessage = await contract.checkForCorruption();
      setCorruptionStatus(corruptionMessage);

      setStatus("");
    } catch (err) {
      setStatus("❌ Error: " + (err.reason || err.message || "Transaction failed"));
    }
  };

  useEffect(() => {
    if (contract) {
      fetchWinnerAndPhase();
      const interval = setInterval(fetchWinnerAndPhase, 10000);
      return () => clearInterval(interval);
    }
  }, [contract]);

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-blue-700 dark:text-blue-300 mb-4">
        Winner Information
      </h2>
      <div className="space-y-2">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
          <strong>Current Phase:</strong>{" "}
          <span className="text-blue-600 dark:text-blue-400">
            {currentPhase !== null ? phaseNames[currentPhase] : "Loading..."}
          </span>
        </p>
        {status && (
          <p
            className={`text-sm ${
              status.includes("Error") ? "text-red-600 dark:text-red-400" : "text-gray-600 dark:text-gray-400"
            }`}
          >
            {status}
          </p>
        )}
        {winner && currentPhase === 2 && (
          <div className="bg-blue-50 dark:bg-blue-900/50 p-4 rounded-md">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
              <strong>Winner Address:</strong>{" "}
              <span className="font-mono text-blue-600 dark:text-blue-400 break-all">
                {winner}
              </span>
            </p>
            {winningBid && (
              <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
                <strong>Winning Bid Amount:</strong>{" "}
                <span className="text-blue-600 dark:text-blue-400">{winningBid}</span>
              </p>
            )}
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
              <strong>Corruption Check:</strong>{" "}
              <span
                className={
                  corruptionStatus.includes("CORRUPTION DETECTED")
                    ? "text-red-600 dark:text-red-400 font-semibold"
                    : "text-green-600 dark:text-green-400 font-semibold"
                }
              >
                {corruptionStatus}
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DisplayWinner;