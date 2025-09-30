// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract TenderingSystem {
    address public iitBhilai;

    enum Phase { Commit, Reveal, Ended }
    Phase public currentPhase;

    struct Bidder {
        address addr;
        bytes32 bidHash;
        uint256 revealedBid;
        bool hasCommitted;
        bool hasRevealed;
    }

    Bidder[3] public vendors;
    address public winner;
    bool public winnerSelected;

    constructor(address _vendor1, address _vendor2, address _vendor3) {
        iitBhilai = msg.sender;
        vendors[0].addr = _vendor1;
        vendors[1].addr = _vendor2;
        vendors[2].addr = _vendor3;
        currentPhase = Phase.Commit;
    }

    // Vendors submit their hidden bid hash in commit phase
    function submitBidHash(bytes32 _bidHash) public {
        require(currentPhase == Phase.Commit, "Not in commit phase");
        for (uint i = 0; i < 3; i++) {
            if (vendors[i].addr == msg.sender) {
                require(!vendors[i].hasCommitted, "Already committed");
                vendors[i].bidHash = _bidHash;
                vendors[i].hasCommitted = true;
                return;
            }
        }
        revert("Sender not an authorized vendor");
    }

    // IIT Bhilai moves contract from commit to reveal phase
    function moveToRevealPhase() public {
        require(msg.sender == iitBhilai, "Only IIT Bhilai can move phase");
        require(currentPhase == Phase.Commit, "Not in commit phase");
        for (uint i = 0; i < 3; i++) {
            require(vendors[i].hasCommitted, "All vendors must commit");
        }
        currentPhase = Phase.Reveal;
    }

    // Vendors reveal their bid with the original secret
    function revealBid(uint256 _bidAmount, string memory _secret) public {
        require(currentPhase == Phase.Reveal, "Not in reveal phase");
        bytes32 computedHash = keccak256(abi.encodePacked(_bidAmount, _secret));

        for (uint i = 0; i < 3; i++) {
            if (vendors[i].addr == msg.sender) {
                require(!vendors[i].hasRevealed, "Already revealed");
                require(computedHash == vendors[i].bidHash, "Hash mismatch - possible corruption");
                vendors[i].revealedBid = _bidAmount;
                vendors[i].hasRevealed = true;
                return;
            }
        }
        revert("Sender not an authorized vendor");
    }

    // IIT Bhilai selects the winner based on lowest revealed bid
    function selectWinner() public {
        require(msg.sender == iitBhilai, "Only IIT Bhilai can select winner");
        require(currentPhase == Phase.Reveal, "Not in reveal phase");
        for (uint i = 0; i < 3; i++) {
            require(vendors[i].hasRevealed, "All vendors must reveal");
        }

        uint256 lowestBid = vendors[0].revealedBid;
        uint winnerIndex = 0;

        for (uint i = 1; i < 3; i++) {
            if (vendors[i].revealedBid < lowestBid) {
                lowestBid = vendors[i].revealedBid;
                winnerIndex = i;
            }
        }

        winner = vendors[winnerIndex].addr;
        winnerSelected = true;
        currentPhase = Phase.Ended;
    }

    // Anyone can check if corruption occurred (IIT Bhilai awarding wrong winner)
    function checkForCorruption() public view returns (string memory) {
        if (!winnerSelected) {
            return "Winner not yet selected";
        }

        uint256 lowestBid = vendors[0].revealedBid;
        address lowestBidder = vendors[0].addr;

        for (uint i = 1; i < 3; i++) {
            if (vendors[i].revealedBid < lowestBid) {
                lowestBid = vendors[i].revealedBid;
                lowestBidder = vendors[i].addr;
            }
        }

        if (winner != lowestBidder) {
            return "CORRUPTION DETECTED: Winner is not the lowest bidder";
        }

        return "No corruption detected";
    }
}
