import EthersProvider, { contractAddress, contractABI } from "./ethersProvider";
import { BrowserProvider, Contract } from "ethers";

// Creating Provider but this time for Signer (to sign transactions).
const provider = new BrowserProvider((window as any).ethereum);

// Getting Signer from the Provider
const signer = await provider.getSigner();

// Creating Contract Object
const contract = new Contract(contractAddress, contractABI, signer);

// Writing Data to the Contract (Example: participate function).
// Participate In Lottery Function:
export const participateInLottery = async (name: string) => {
  await contract.participate(name, { value: 10 });
};

// Pick Winner Function:
export const pickWinner = async () => {
  const { ReadingLotteryWinner } = EthersProvider();
  await contract.pickWinner();
  await ReadingLotteryWinner();
};

// Reset Lottery Function:
export const resetLottery = async () => {
  await contract.resetLottery();
};
