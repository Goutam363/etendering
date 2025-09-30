# eTendering DApp

## Overview
The **eTendering DApp** is a decentralized application built with React, Vite, and Ethereum to facilitate a secure and transparent tendering process. It addresses a scenario where three vendors: L&T, Shapoorji Pallonji, and Hiranandani compete to win a contract managed by IIT Bhilai. The application ensures trust among untrusting parties by leveraging blockchain technology to prevent corruption, defined as:
- A vendor modifying their price bid after accessing others' bids.
- IIT Bhilai awarding the contract to a non-lowest bidder (second- or third-lowest).

The tendering process is implemented on the Ethereum blockchain, ensuring bid confidentiality and integrity through a commit-reveal scheme. The DApp features a user-friendly interface with light and dark theme support, MetaMask wallet integration, and real-time updates for account changes.

## Features
- **Secure Bid Submission**: Vendors submit hashed bids (commit phase) to prevent premature disclosure.
- **Bid Revelation**: Vendors reveal their bids in the reveal phase, ensuring transparency.
- **Admin Controls**: IIT Bhilai can advance phases and select the winner (lowest bidder).
- **Corruption Detection**: The smart contract checks for bid tampering or incorrect winner selection.
- **Responsive UI**: Built with React and Tailwind CSS (via CDN), with light/dark theme toggle.
- **MetaMask Integration**: Connects to Ethereum wallets, with automatic account switching without page refreshes.
- **Real-Time Winner Display**: Shows the winner and corruption status after the tender ends.

## Tendering Process
1. **Commit Phase**: Each vendor submits a hashed bid (price + secret) to the smart contract, keeping the bid hidden.
2. **Reveal Phase**: Vendors reveal their bid amount and secret, which are verified against the submitted hash.
3. **Winner Selection**: IIT Bhilai selects the vendor with the lowest bid as the winner.
4. **Corruption Check**: The contract verifies that:
   - No vendor modified(ensured by blockchain) their bid after submission.
   - The lowest bidder is awarded the contract.

## Smart Contract Architecture

The core logic of the eTendering system is implemented in the smart contract **`Etendering.sol`**.  
This contract governs the tendering workflow, enforces the commit-reveal scheme, and performs integrity and corruption checks.

The following diagram illustrates the **functional dependency graph** of the smart contract, showcasing how the internal functions and components interact:

![Functional Dependency Graph](FunctionalDependency_eTendering.png)

## Prerequisites
- **Node.js**: Version v22.16.0 or higher.
- **npm**: Version 10.9.2 or higher.
- **MetaMask**: Browser extension for Ethereum wallet integration.
- **Ethereum Network**: Access to a testnet (e.g., Sepolia) or mainnet with the deployed contract "Etendering.sol".
- **Environment Variable**: `VITE_CONTRACT_ADDRESS` set to the deployed smart contract address.

## Steps To Run
1. **Clone the Repository**:
   ```bash
   git clone https://github.com/Goutam363/etendering
   cd etendering
   ```
2. **Install Dependencies**:
   ```
   npm install
   ```
3. **Deploy the smart contract**:
   Deploy the smart contract written in the "Etendering.sol" through remix or something else.
4. **Set the ABI**:
   Copy the ABI of the deployed contract into the "TenderingABI.json" file inside /src/abi/
5. **Set Up Environment**:
Create a .env file in the project root and add the deployed contract address
    ```
    VITE_CONTRACT_ADDRESS=<Contract_address>
    ```
6. **Run the Development Server**:
    ```
    npm run dev
    ```
7. **Open http://localhost:5173 in your browser.**