import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { config } from "./config/config";
import Practice from "./pages/Practice";

const queryClient = new QueryClient();

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <Practice />
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
