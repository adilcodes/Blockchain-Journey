import EthersProvider, { contractAddress, contractABI } from "./ethersProvider";
import { BrowserProvider, Contract } from "ethers";

// Creating Provider but this time for Signer (to sign transactions).
const provider = new BrowserProvider((window as any).ethereum);

// Getting Signer from the Provider
const signer = await provider.getSigner();

// Creating Contract Object
const contract = new Contract(contractAddress, contractABI, signer);

export default function EthersSigner() {
  const { ReadingLotteryPlayers, ReadingLotteryWinner } = EthersProvider();

  // Participate In Lottery Function:
  const participateInLottery = async (name: string) => {
    const tx = await contract.participate(name, { value: 10 }); // Send tx
    await tx.wait(); // Wait for mining
    await ReadingLotteryPlayers(); // Read updated players
  };

  // Pick Winner Function:
  const pickWinner = async () => {
    const tx = await contract.pickWinner(); // Send tx
    await tx.wait(); // Wait for mining
    await ReadingLotteryWinner(); // Read winner
  };

  // Reset Lottery Function:
  const resetLottery = async () => {
    let is_confirmed = confirm("Are you sure you want to reset the lottery?");
    if (!is_confirmed) return;
    const tx = await contract.resetLottery(); // Send tx
    await tx.wait(); // Wait for mining
    await ReadingLotteryWinner(); // Read Empty winner
    await ReadingLotteryPlayers(); // Read Empty players
  };

  return { participateInLottery, pickWinner, resetLottery };
}
