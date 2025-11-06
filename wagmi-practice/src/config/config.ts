import { createConfig, http } from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";

// 👇 This code creates a configuration object called config using the function createConfig().
export const config = createConfig({
  chains: [mainnet, sepolia], // Specifies the Blockchain Networks to be used
  transports: {
    [mainnet.id]: http(
      "https://mainnet.infura.io/v3/236520d8970845bdb7e36fcab2e7d255" // HTTPS RPC URL for Ethereum Mainnet
    ),
    [sepolia.id]: http(
      "https://sepolia.infura.io/v3/236520d8970845bdb7e36fcab2e7d255" // HTTPS RPC URL for Sepolia Testnet
    ),
  },
});

/*

Provider (RPC Provider): This generally refers to the actual network service (like Alchemy, Infura, or a self-hosted node) that stores blockchain data and executes JSON-RPC requests.
------------------------
Transport: This is the intermediary layer within your application code that is responsible for sending the JSON-RPC requests to the RPC provider. Wagmi uses built-in transports like http, webSocket, or fallback to handle the mechanics of communication.
------------------------
In essence, the transport is the mechanism used by your application to reach the RPC provider (the service).

*/
