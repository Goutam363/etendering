import { useEffect, useState } from "react";
import { BrowserProvider, Contract } from "ethers";
import abi from "./abi/TenderingABI.json";

import SubmitBid from "./components/SubmitBid";
import RevealBid from "./components/RevealBid";
import AdminControls from "./components/AdminControls";
import DisplayWinner from "./components/DisplayWinner";

const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

function App() {
  const [account, setAccount] = useState(null);
  const [contract, setContract] = useState(null);
  const [status, setStatus] = useState("");
  const [provider, setProvider] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  // Apply theme to document
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new BrowserProvider(window.ethereum);
        setProvider(provider);

        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);

        const tenderingContract = new Contract(CONTRACT_ADDRESS, abi, signer);
        setContract(tenderingContract);

        setStatus("Wallet connected!");
      } catch (error) {
        setStatus("Error connecting wallet: " + error.message);
      }
    } else {
      setStatus("Please install MetaMask.");
    }
  };

  useEffect(() => {
    connectWallet();

    if (window.ethereum) {
      const handleAccountsChanged = async (accounts) => {
        if (accounts.length > 0) {
          setStatus("Switching account...");
          const provider = new BrowserProvider(window.ethereum);
          setProvider(provider);

          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          setAccount(address);

          const tenderingContract = new Contract(CONTRACT_ADDRESS, abi, signer);
          setContract(tenderingContract);

          setStatus("Wallet connected!");
        } else {
          setAccount(null);
          setContract(null);
          setStatus("Wallet disconnected.");
        }
      };

      window.ethereum.on("accountsChanged", handleAccountsChanged);

      return () => {
        if (window.ethereum && window.ethereum.removeListener) {
          window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
        }
      };
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center p-4">
      <div className="w-full max-w-4xl">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-center text-blue-800 dark:text-blue-300">
            Tendering System DApp
          </h1>
          <button
            onClick={toggleTheme}
            className="p-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mb-6">
          <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
            Connected Account:{" "}
            <span className="font-mono text-blue-600 dark:text-blue-400 break-all">
              {account || "Not connected"}
            </span>
          </p>
          <p
            className={`mt-2 text-sm ${
              status.includes("Error") || status.includes("MetaMask") || status.includes("disconnected")
                ? "text-red-600 dark:text-red-400"
                : "text-green-600 dark:text-green-400"
            }`}
          >
            {status}
          </p>
        </div>

        {contract ? (
          <div className="space-y-6">
            <SubmitBid contract={contract} />
            <RevealBid contract={contract} />
            <AdminControls contract={contract} />
            <DisplayWinner contract={contract} />
          </div>
        ) : (
          <p className="text-center text-gray-600 dark:text-gray-400">
            Please connect your wallet to interact with the DApp.
          </p>
        )}
      </div>
    </div>
  );
}

export default App;