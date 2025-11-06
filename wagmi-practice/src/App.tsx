import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WagmiProvider } from "wagmi";
import { config } from "./config/config";
import Practice from "./pages/Practice";
import ReadContract from "./pages/ReadContract";
import WriteContract from "./pages/WriteContract";

const queryClient = new QueryClient();

function App() {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <Practice />
        <ReadContract />
        <WriteContract />
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export default App;
