// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;

contract Lottery {
    // Define a struct to store both name and address
    struct Player {
        string name;
        address payable playerAddress;
    }

    // Entities (Manager, Players, Winner)
    address public manager;
    Player[] public players;
    Player public winner;

    constructor() {
        manager = msg.sender;
    }

    function participate(string memory name) public payable {
        require(msg.value == 10 wei, "Please pay 10 weis to participate");
        players.push(Player(name, payable(msg.sender)));
    }

    function getBalance() public view returns (uint) {
        require(msg.sender == manager, "Only manager can view balance");
        return address(this).balance;
    }

    function getPlayers() public view returns (Player[] memory) {
        return players;
    }

    function random() internal view returns (uint) {
        return
            uint(
                keccak256(
                    abi.encodePacked(
                        block.prevrandao,
                        block.timestamp,
                        players.length
                    )
                )
            );
    }

    function pickWinner() public {
        require(msg.sender == manager, "Only manager can pick winner");
        require(players.length >= 3, "Players are less than 3");

        uint r = random();
        uint index = r % players.length;
        winner = players[index];
        winner.playerAddress.transfer(getBalance());
        delete players; // This will initialize the players array back to 0.
    }
}

// Deployed Contract Address: 0x47fe49286cc9d113a1d67e0a6da57a70682ea3ae