import { wagmiContractConfig } from "../config/contract";
import { useReadContract, useReadContracts } from "wagmi";

function ReadContract() {
  // ----- Reading Single Function From Contract: -----
  //   const { data } = useReadContract({
  //     ...wagmiContractConfig,
  //     functionName: "owner",
  //   });

  // ----- Reading Multiple Functions From Contract: -----
  const { data } = useReadContracts({
    contracts: [
      {
        ...wagmiContractConfig,
        functionName: "owner",
      },
      {
        ...wagmiContractConfig,
        functionName: "getBalance",
      },
    ],
  });

  //   Destructuring "data" to get the required values:
  const [owner, balance] = data || [];

  return (
    <div className="flex justify-center items-center flex-col min-h-[350px]">
      <p className="text-center font-bold text-[20px] mb-3">--- Read Contract ---</p>
      {/* Contract Owner */}
      <p className="text-center">
        <span className="font-semibold">Contract Owner: </span>
        <span className="font-medium">{owner?.result}</span>
      </p>
      {/* Contract Balance */}
      <p className="text-center">
        <span className="font-semibold">Contract Balance: </span>
        <span className="font-medium">{balance?.result} Weis</span>
      </p>
    </div>
  );
}

export default ReadContract;
