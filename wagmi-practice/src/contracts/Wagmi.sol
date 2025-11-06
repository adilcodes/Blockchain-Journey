// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;

contract Wagmi {
    address public owner;

    constructor() {
        owner = msg.sender;
    }

    function SendEthToContract() public payable {
        require(msg.value == 10 wei, "Please pay 10 weis");
    }

    function getBalance() public view returns (uint) {
        return address(this).balance;
    }
}

// Deployed Contract Address: 0xa2d8ba9e5f9672ee9da6133f7b60aa3b85fd68d1
