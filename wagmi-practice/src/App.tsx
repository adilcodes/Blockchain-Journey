import { WagmiProvider } from "wagmi";
import { config } from "./config/config";
import Practice from "./Practice";

function App() {
  return (
    <WagmiProvider config={config}>
      <Practice />
    </WagmiProvider>
  );
}

export default App;
