// SPDX-License-Identifier: GPL-3.0

pragma solidity >=0.7.0 <0.9.0;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyFirstToken is ERC20 {
    constructor() ERC20("MyFirstToken", "MFT") {
        _mint(msg.sender, 50 * 10 ** 18);
    }
}


// Deployed Token Contract Address: 0x536ec4249da0b643c80e23e09460a0ff9750260b