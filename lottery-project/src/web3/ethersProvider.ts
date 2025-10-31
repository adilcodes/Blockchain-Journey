import { useState, useEffect } from "react";
import { JsonRpcProvider, Contract } from "ethers";

// Data Types of the data coming from the contract:
type Player = {
  name: string;
  playerAddress: string;
};

// Creating Provider to query/read the Ethereum network.
const provider: any = new JsonRpcProvider(
  `https://sepolia.infura.io/v3/236520d8970845bdb7e36fcab2e7d255`
);

// Deployed Contract Address and ABI
export const contractAddress: string =
  "0x8ed85a5c0c2034291c596247e1045b5ea9fff0b4";
export const contractABI: any = [
  {
    inputs: [],
    stateMutability: "nonpayable",
    type: "constructor",
  },
  {
    inputs: [],
    name: "getBalance",
    outputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "getPlayers",
    outputs: [
      {
        components: [
          {
            internalType: "string",
            name: "name",
            type: "string",
          },
          {
            internalType: "address payable",
            name: "playerAddress",
            type: "address",
          },
        ],
        internalType: "struct Lottery.Player[]",
        name: "",
        type: "tuple[]",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "manager",
    outputs: [
      {
        internalType: "address",
        name: "",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
    ],
    name: "participate",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [],
    name: "pickWinner",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      {
        internalType: "uint256",
        name: "",
        type: "uint256",
      },
    ],
    name: "players",
    outputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
      {
        internalType: "address payable",
        name: "playerAddress",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "resetLottery",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [],
    name: "winner",
    outputs: [
      {
        internalType: "string",
        name: "name",
        type: "string",
      },
      {
        internalType: "address payable",
        name: "playerAddress",
        type: "address",
      },
    ],
    stateMutability: "view",
    type: "function",
  },
];

// Creating Contract Object
const contract = new Contract(contractAddress, contractABI, provider);

export default function EthersProvider() {
  // States to hold Contract Data:
  const [players, setPlayers] = useState<Player[] | null>(null);
  const [winner, setWinner] = useState<Player | null>(null);
  const [manager, setManager] = useState<string | null>(null);

  // Loading State:
  const [loading, setLoading] = useState<boolean>(true);

  // Reading Players/Participants Data:
  const ReadingLotteryPlayers = async () => {
    try {
      const _players = await contract.getPlayers();
      setPlayers(_players);
    } catch (error) {
      console.error("Error reading players data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Reading Winner:
  const ReadingLotteryWinner = async () => {
    const winner = await contract.winner();
    setWinner(winner);
  };

  // Reading Manager:
  const ReadingLotteryManager = async () => {
    const manager = await contract.manager();
    setManager(manager);
  };

  useEffect(() => {
    ReadingLotteryPlayers();
    ReadingLotteryManager();
    ReadingLotteryWinner();
  }, []);

  return {
    players,
    winner,
    manager,
    ReadingLotteryWinner,
    ReadingLotteryPlayers,
    loading,
  };
}
