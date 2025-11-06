import { useAccount, useConnect, useDisconnect, useBalance, useGasPrice, useConnectors } from "wagmi";
import { injected } from "wagmi/connectors"; // This connector is for browser wallets that inject themselves into the page (like MetaMask, Coinbase Wallet extension, etc.).

function Practice() {
  const { address, chain, status } = useAccount(); // Gives Wallet Account Information
  const { connect } = useConnect(); // To Connect Wallet
  const { data } = useBalance({
    address: address,
  }); // To Get Wallet Account Balance
  const { disconnect } = useDisconnect(); // To Disconnect Wallet
  const { data: gasPrice } = useGasPrice() // To Get Current Gas Price In Weis
  // console.log("Current Gas Price In Weis: ", gasPrice);
  const connectors = useConnectors(); // To Get configured connectors
  // console.log("Configured Connectors: ", connectors);

  return (
    <div className="flex justify-center items-center flex-col min-h-[500px]">
      {/* Wallet Address and Balance */}
      {address && (
        <>
          <p className="text-center">
            <span className="font-semibold">Wallet Address: </span>
            <span className="font-medium">{address}</span>
          </p>
          <p className="text-center">
            <span className="font-semibold">Wallet Balance: </span>
            <span className="font-medium">
              {data?.formatted || 0} {chain?.nativeCurrency.name}
            </span>
          </p>
        </>
      )}

      {/* Wallet Status */}
      <div className="text-center flex items-center gap-1">
        <span className="font-semibold">Wallet Status:</span>
        <span className="font-medium capitalize ml-0.5">{status}</span>
        {status === "disconnected" ? (
          <div className="w-2.5 h-2.5 rounded-full bg-red-600"></div>
        ) : status === "connected" ? (
          <div className="w-2.5 h-2.5 rounded-full bg-green-600"></div>
        ) : (
          <div className="w-2.5 h-2.5 rounded-full bg-[#0385d6]"></div>
        )}
      </div>

      {!address ? (
        <button
          onClick={() => connect({ connector: injected() })}
          className="rounded-lg w-[140px] h-[45px] bg-[#0385d6] hover:bg-[#006eb2] duration-200 text-[#ffffff] text-[15.5px] font-medium justify-center mt-3 cursor-pointer"
        >
          Connect Wallet
        </button>
      ) : (
        <button
          onClick={() => disconnect()}
          className="rounded-lg w-[150px] h-[45px] bg-red-500 hover:bg-red-600 duration-200 text-[#ffffff] text-[15.5px] font-medium justify-center mt-3 cursor-pointer"
        >
          Disconnect Wallet
        </button>
      )}
    </div>
  );
}

export default Practice;
// Done: [Getting Started, createConfig, Chains, Connectors(MetaMask), Read Contracts]
// Left: [ Write Contracts]