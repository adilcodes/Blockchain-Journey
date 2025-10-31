import EthersProvider, { contractAddress, contractABI } from "./ethersProvider";
import { BrowserProvider, Contract } from "ethers";

// Creating Provider but this time for Signer (to sign transactions).
const provider = new BrowserProvider((window as any).ethereum);

// Getting Signer from the Provider
const signer = await provider.getSigner();

// Creating Contract Object
const contract = new Contract(contractAddress, contractABI, signer);

export default function EthersSigner() {
  // const { ReadingLotteryPlayers, ReadingLotteryWinner } = EthersProvider();

  // Participate In Lottery Function:
  const participateInLottery = async (name: string) => {
    await contract.participate(name, { value: 10 });
  };

  // Pick Winner Function:
  const pickWinner = async () => {
    await contract.pickWinner();
  };

  // Reset Lottery Function:
  const resetLottery = async () => {
    await contract.resetLottery();
  };

  return { participateInLottery, pickWinner, resetLottery };
}
