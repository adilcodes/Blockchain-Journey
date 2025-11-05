import { createConfig, http } from "wagmi";
import { mainnet, sepolia } from "wagmi/chains";

export const config = createConfig({
  chains: [mainnet, sepolia],
  transports: {
    [mainnet.id]: http(
      "https://mainnet.infura.io/v3/236520d8970845bdb7e36fcab2e7d255"
    ),
    [sepolia.id]: http(
      "https://sepolia.infura.io/v3/236520d8970845bdb7e36fcab2e7d255"
    ),
  },
});
