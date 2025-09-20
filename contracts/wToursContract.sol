// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@layerzerolabs/lz-evm-oapp-v2/contracts/oft/OFT.sol";
import "@layerzerolabs/lz-evm-oapp-v2/contracts/oapp/interfaces/IOAppReceiver.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract wToursContract is OFT {
    constructor(address _endpoint, address _owner)
        OFT("Wrapped Tours", "wTOURS", _endpoint, _owner) Ownable(_owner)
    {}

    function _lzReceive(
        Origin calldata _origin,
        bytes32 _guid,
        bytes calldata _message,
        address _executor,
        bytes calldata _extraData
    ) internal override {
        uint256 amount = abi.decode(_message, (uint256));
        _mint(msg.sender, amount);
    }
}
