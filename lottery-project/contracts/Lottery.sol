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
    }

    function resetLottery() public {
        delete players; // This will initialize the players array back to 0.
        delete winner; // Clear the Winner.
    }
}

// Deployed Contract Address: 0x8ed85a5c0c2034291c596247e1045b5ea9fff0b4
