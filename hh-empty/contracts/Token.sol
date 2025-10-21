// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract MyToken is ERC20, Ownable {
    constructor(uint256 initialSupply) ERC20("MyToken", "MYT") Ownable(msg.sender) {
        // initialSupply tính theo wei của token (decimals mặc định 18)
        _mint(msg.sender, initialSupply);
    }

    // (tuỳ chọn) hàm mint thêm cho owner
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
