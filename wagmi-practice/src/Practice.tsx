import { useAccount, useConnect, useBalance } from "wagmi";

function Practice() {
  const { address, chain, status } = useAccount();
  return (
    <div className="flex justify-center items-center flex-col h-[500px]">
      {/* Wallet Address and Balance */}
      {address && (
        <>
          <p className="text-center">
            <span className="font-semibold">Wallet Address: </span>
            <span className="font-medium">{address}</span>
          </p>
          <p className="text-center">
            <span className="font-semibold">Wallet Balance: </span>
            <span className="font-medium">0 {chain?.nativeCurrency.name}</span>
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
        <button className="rounded-lg w-[140px] h-[45px] bg-[#0385d6] text-[#ffffff] text-[15.5px] font-medium justify-center mt-3 cursor-pointer">
          Connect Wallet
        </button>
      ) : (
        <button className="rounded-lg w-[150px] h-[45px] bg-red-500 text-[#ffffff] text-[15.5px] font-medium justify-center mt-3 cursor-pointer">
          Disconnect Wallet
        </button>
      )}
    </div>
  );
}

export default Practice;
// Done: [Getting Started, createConfig, Chains, Connectors(MetaMask)]
