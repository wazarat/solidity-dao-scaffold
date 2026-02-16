# Foundry Smart Contracts

This package contains all Solidity smart contracts for the project, using **Foundry** as the development framework.

## Why Foundry?

- **No JavaScript** - Pure Solidity development and testing
- **Fast** - Blazing fast compilation and testing
- **Native Fuzzing** - Built-in fuzz testing
- **Gas Reports** - Detailed gas usage reports
- **Forge Scripts** - Solidity-based deployment scripts

## Directory Structure

```
packages/foundry/
├── src/           # Contract source files
├── test/          # Test files (*.t.sol)
├── script/        # Deployment scripts (*.s.sol)
├── lib/           # Dependencies (forge-std, openzeppelin)
├── out/           # Compiled artifacts
└── foundry.toml   # Configuration
```

## Commands

All commands can be run from the project root using `yarn`:

```bash
# Build contracts
yarn build

# Run tests
yarn test

# Run tests with verbose output
yarn test:verbose

# Run tests with gas report
yarn test:gas

# Check test coverage
yarn coverage

# Format Solidity code
yarn format:sol

# Lint Solidity code
yarn lint:sol

# Create gas snapshot
yarn snapshot

# Clean build artifacts
yarn clean
```

Or run directly with `forge`:

```bash
cd packages/foundry

# Build
forge build

# Test
forge test

# Test with verbosity
forge test -vvv

# Test specific contract
forge test --match-contract StakingTest

# Test specific function
forge test --match-test testStake

# Gas report
forge test --gas-report

# Coverage
forge coverage

# Format
forge fmt
```

## Local Development

### Start Local Chain (Anvil)

```bash
# From project root
yarn chain

# Or directly
anvil --host 0.0.0.0
```

This starts a local Ethereum node at `http://localhost:8545` with 10 pre-funded accounts.

### Deploy Contracts

```bash
# Dry run (simulation)
yarn deploy:dry

# Actual deployment
yarn deploy
```

## Dependencies

- **forge-std** - Foundry standard library
- **openzeppelin-contracts** - OpenZeppelin contracts

### Installing New Dependencies

```bash
cd packages/foundry

# Install from GitHub
forge install OpenZeppelin/openzeppelin-contracts --no-git

# Install specific version
forge install OpenZeppelin/openzeppelin-contracts@v5.0.0 --no-git
```

## Configuration

See `foundry.toml` for configuration options:

- Solidity version: 0.8.24
- Optimizer: enabled (200 runs)
- Fuzz runs: 256

## Writing Tests

Tests are written in Solidity using forge-std:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test, console} from "forge-std/Test.sol";
import {MyContract} from "../src/MyContract.sol";

contract MyContractTest is Test {
    MyContract public myContract;

    function setUp() public {
        myContract = new MyContract();
    }

    function test_Example() public {
        assertEq(myContract.value(), 0);
    }

    function testFuzz_SetValue(uint256 x) public {
        myContract.setValue(x);
        assertEq(myContract.value(), x);
    }
}
```

## Writing Deploy Scripts

Deploy scripts are also written in Solidity:

```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Script, console} from "forge-std/Script.sol";
import {MyContract} from "../src/MyContract.sol";

contract DeployScript is Script {
    function run() public {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        
        vm.startBroadcast(deployerPrivateKey);
        
        MyContract myContract = new MyContract();
        console.log("Deployed at:", address(myContract));
        
        vm.stopBroadcast();
    }
}
```

## Resources

- [Foundry Book](https://book.getfoundry.sh/)
- [Forge Standard Library](https://github.com/foundry-rs/forge-std)
- [OpenZeppelin Contracts](https://docs.openzeppelin.com/contracts/)
