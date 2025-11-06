import { wagmiContractConfig } from "../config/contract";
import { useWriteContract } from "wagmi";

function WriteContract() {
  const { data: hash, isPending, writeContract } = useWriteContract();
  const sendHandler: any = async () => {
    writeContract({
      ...wagmiContractConfig,
      functionName: "SendEthToContract",
      value: 10n, // 10 Weis
    });
  };

  return (
    <div className="flex justify-center items-center flex-col min-h-[350px]">
      <p className="text-center font-bold text-[20px] mb-3">
        --- Write Contract ---
      </p>
      <button
        className="rounded-sm h-[38px] w-[230px] bg-[#0385d6] hover:bg-[#006eb2] duration-200 text-[#ffffff] text-[15.5px] font-medium cursor-pointer"
        onClick={sendHandler}
      >
        {isPending ? "Sending..." : "Send 10 Weis to Contract"}
      </button>

      {/* Transaction Hash */}
      {hash && (
        <p className="text-center mt-4">
          <span className="font-semibold">Transaction Hash: </span>
          <span className="font-medium">{hash}</span>
        </p>
      )}
    </div>
  );
}

export default WriteContract;
