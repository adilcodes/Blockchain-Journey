import { useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import EthersSigner from "../web3/ethersSigner";
import { AppContext } from "../contexts/AppContext";

// Get MetaMask accounts:
const accounts = await (window as any).ethereum.request({
  method: "eth_requestAccounts",
});

function PickWinner() {
  const { players, manager, winner } = useContext<any>(AppContext);
  const { pickWinner, resetLottery } = EthersSigner();

  // Getting Active MetaMask Account
  const activeAccount = accounts[0];
  const isOwner = manager?.toLowerCase() === activeAccount.toLowerCase();

  return (
    <MainLayout>
      {/* Heading */}
      <h2 className="text-xl font-semibold mb-8">Pick Winner</h2>

      {/* Pick Winner Button */}
      {isOwner && !winner?.name && (
        <>
          <button
            className={`w-full mb-3.5 bg-green-600 text-white py-2 rounded font-semibold transition ${
              players!.length < 3
                ? "opacity-50 cursor-not-allowed"
                : "opacity-100 cursor-pointer hover:bg-green-700"
            }`}
            onClick={pickWinner}
            disabled={players!.length < 3}
          >
            Pick Winner
          </button>
          {players!.length < 3 && (
            <div className="font-medium text-red-600 text-sm text-center mb-8">
              At least 3 players are required to pick a winner.
            </div>
          )}
        </>
      )}

      {/* Reset Lottery Button */}
      {isOwner && winner?.name && (
        <button
          className="w-full mb-8 bg-red-600 text-white py-2 rounded font-semibold hover:bg-red-700 transition cursor-pointer"
          onClick={resetLottery}
        >
          Reset Lottery
        </button>
      )}

      {/* Winner Details Box */}
      {winner?.name ? (
        <div className="border border-gray-200 rounded p-6 bg-gray-50 text-center">
          <div className="text-green-700 font-semibold mb-2 uppercase tracking-wide text-sm">
            Winner
          </div>
          <div className="text-lg font-bold">{winner.name}</div>
          <div className="text-gray-600 mt-2">{winner.playerAddress}</div>
        </div>
      ) : (
        <div className="text-gray-600 text-center">No winner picked yet.</div>
      )}
    </MainLayout>
  );
}

export default PickWinner;
