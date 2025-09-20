// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@layerzerolabs/lz-evm-oapp-v2/contracts/oapp/OApp.sol";
import "@layerzerolabs/lz-evm-oapp-v2/contracts/oapp/interfaces/IOAppReceiver.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract ToursBridgeContract is OApp {
    IERC20 public toursToken;

    constructor(address _endpoint, address _owner, address _toursToken) OApp(_endpoint, _owner) Ownable(_owner) {
        toursToken = IERC20(_toursToken);
    }

    function _lzReceive(
        Origin calldata _origin,
        bytes32 _guid,
        bytes calldata _message,
        address _executor,
        bytes calldata _extraData
    ) internal override {
        // Handle incoming messages if needed
    }

    function send(uint32 _dstEid, uint256 _amount) external payable {
        require(toursToken.balanceOf(msg.sender) >= _amount, "Insufficient $TOURS balance");
        require(toursToken.allowance(msg.sender, address(this)) >= _amount, "Insufficient allowance");
        require(peers[_dstEid] != bytes32(0), "No peer set");
        bytes memory _payload = abi.encode(_amount);
        bytes memory _options = "";
        MessagingFee memory fee = MessagingFee(msg.value, 0);
        toursToken.transferFrom(msg.sender, address(this), _amount);
        _lzSend(_dstEid, _payload, _options, fee, address(0));
    }
}
