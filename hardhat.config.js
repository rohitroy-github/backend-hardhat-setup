/*
Load environment variables from .env file into process.env.
This keeps sensitive data like API keys and private keys out of source control.
*/
require("dotenv").config();

/*
Hardhat toolbox bundles essential plugins:
- @nomicfoundation/hardhat-ethers: Ethers.js integration for contract interaction
- @nomicfoundation/hardhat-verify: Contract verification on Etherscan
- hardhat-waffle: Testing framework (Chai assertions)
*/
require("@nomicfoundation/hardhat-toolbox");

/*
Gas reporter plugin tracks gas usage during test execution.
Helps identify optimization opportunities and estimate deployment costs.
*/
require("hardhat-gas-reporter");

/*
Optional plugin for Solidity coverage reports.
Enable only when needed because it slows test execution significantly.
Uncomment to measure code coverage for your test suite:
require("solidity-coverage");
*/

/*
============================================================================
ENVIRONMENT VARIABLES
============================================================================
These are loaded from .env file. Keep secrets out of source control.
See .env.example for required variables and setup instructions.
*/

/* Sepolia testnet RPC endpoint (via Alchemy). Required for Sepolia deployments/tests. */
const SEPOLIA_ALCHEMY_RPC_URL = process.env.SEPOLIA_ALCHEMY_RPC_URL;

/* Private key for deployment account. WARNING: Never commit real private keys. */
const METAMASK_PRIVATE_KEY = process.env.METAMASK_PRIVATE_KEY;

/* Etherscan API key for source verification of deployed contracts. */
const ETHERSCAN_API_KEY = process.env.ETHERSCAN_API_KEY;

/* CoinMarketCap API key for gas reporter fiat conversion (ETH -> INR by default). */
const COINMARKETCAP_API_KEY = process.env.COINMARKETCAP_API_KEY;

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  /*
  ============================================================================
  SOLIDITY COMPILER CONFIGURATION
  ============================================================================
  */
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: {
        /* Enable optimizer to reduce runtime gas. Trade-off: longer compile times. */
        enabled: true,
        /*
        runs = estimated execution frequency.
        Higher runs (1000): better runtime gas for frequently used functions.
        Lower runs (200): smaller deployment bytecode and lower deploy cost.
        */
        runs: 1000,
      },
    },
  },

  /*
  ============================================================================
  NETWORKS
  ============================================================================
  Default network for tasks like npx hardhat test with no --network flag.
  */
  defaultNetwork: "hardhat",

  networks: {
    /* Built-in ephemeral chain for local testing; state resets on each run. */
    hardhat: {
      /* Allow contracts larger than 24 KB for local testing only. */
      allowUnlimitedContractSize: true,
    },

    /* Ethereum Sepolia testnet for staging deployments. Faucet: https://sepoliafaucet.com */
    sepolia: {
      /* RPC endpoint for Sepolia connectivity. */
      url: SEPOLIA_ALCHEMY_RPC_URL || "",
      /* Signer accounts; empty array when no private key is configured (read-only). */
      accounts: METAMASK_PRIVATE_KEY ? [METAMASK_PRIVATE_KEY] : [],
      /* Sepolia chain ID for EIP-155 replay protection. */
      chainId: 11155111,
    },

    /*
    Local Hardhat node (persistent process).
    Start with: npx hardhat node
    Useful for frontend/wallet integration testing.
    */
    localhost: {
      /* RPC endpoint for local node. */
      url: "http://127.0.0.1:8545/",
      /* Hardhat local chain ID. */
      chainId: 31337,
      /* Gas limit per transaction. */
      gas: 2100000,
      /* Gas price in wei (1 Gwei = 1e9 wei). */
      gasPrice: 8000000000,
    },
  },

  /*
  ============================================================================
  ETHERSCAN INTEGRATION
  ============================================================================
  Used by hardhat-verify for source verification on block explorers.
  Example: npx hardhat verify --network sepolia <CONTRACT_ADDRESS> "constructor args"
  */
  etherscan: {
    apiKey: ETHERSCAN_API_KEY,
  },

  /*
  ============================================================================
  GAS REPORTER CONFIGURATION
  ============================================================================
  Tracks gas usage after tests to identify expensive operations.
  */
  gasReporter: {
    /* Enable via REPORT_GAS_USAGE=true in .env; default is disabled. */
    enabled: process.env.REPORT_GAS_USAGE === "true",
    /* Use noColors=true for CI logs. */
    noColors: true,
    /* Fiat currency for conversion (requires COINMARKETCAP_API_KEY). */
    currency: "INR",
    /* Token used for gas cost calculations. */
    token: "ETH",
    /*
    Uncomment to save report to a file instead of stdout:
    outputFile: "gas-report.txt",
    */
    /* CoinMarketCap API key for live ETH-to-INR conversion. */
    coinmarketcap: COINMARKETCAP_API_KEY,
  },

  /*
  ============================================================================
  MOCHA TEST RUNNER CONFIGURATION
  ============================================================================
  Mocha is the test framework used by Hardhat.
  */
  mocha: {
    /*
    Timeout in milliseconds for each test.
    Default is 2000ms; increased for slow RPC calls/integration tests.
    */
    timeout: 60000,
  },
};
