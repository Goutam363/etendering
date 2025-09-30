import { useState } from "react";

function RevealBid({ contract }) {
  const [bidAmount, setBidAmount] = useState("");
  const [secret, setSecret] = useState("");
  const [status, setStatus] = useState("");

  const reveal = async () => {
    if (!bidAmount || !secret) {
      setStatus("Please enter both bid amount and secret");
      return;
    }

    try {
      setStatus("Revealing bid...");
      const tx = await contract.revealBid(Number(bidAmount), secret);
      await tx.wait();
      setStatus("✅ Bid revealed successfully!");
    } catch (err) {
      setStatus("❌ Error: " + (err.reason || err.message || "Transaction failed"));
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
      <h2 className="text-xl font-semibold text-blue-700 dark:text-blue-300 mb-4">
        Reveal Bid (Reveal Phase)
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
            Bid Amount
          </label>
          <input
            type="number"
            placeholder="Enter bid amount"
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1">
            Secret
          </label>
          <input
            type="text"
            placeholder="Enter secret"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
        </div>
        <button
          onClick={reveal}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors"
        >
          Reveal Bid
        </button>
        <p
          className={`text-sm ${
            status.includes("Error")
              ? "text-red-600 dark:text-red-400"
              : status.includes("✅")
              ? "text-green-600 dark:text-green-400"
              : "text-gray-600 dark:text-gray-400"
          }`}
        >
          {status}
        </p>
      </div>
    </div>
  );
}

export default RevealBid;