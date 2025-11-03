import { useState, useContext } from "react";
import MainLayout from "../layouts/MainLayout";
import EthersSigner from "../web3/ethersSigner";
import { AppContext } from "../contexts/AppContext";

type participant = {
  name: string;
  playerAddress: string;
};

function Home() {
  const [name, setName] = useState<string>("");
  const { players: participants, loading } = useContext<any>(AppContext);
  const { participateInLottery } = EthersSigner();

  return (
    <MainLayout>
      <div className="mb-8">
        <label className="block mb-2 text-gray-700 font-medium">
          Enter your name
        </label>
        <input
          type="text"
          className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-200"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          className={`w-full mt-4 bg-blue-600 text-white py-2 rounded font-semibold hover:bg-blue-700 transition ${
            !name
              ? "cursor-not-allowed opacity-50"
              : "cursor-pointer opacity-100"
          }`}
          disabled={!name}
          onClick={() => {
            participateInLottery(name);
            setName("");
          }}
        >
          Participate in the Lottery
        </button>
      </div>

      <div>
        <div className="relative flex items-center mb-4">
          <h2 className="text-lg font-semibold">Participants</h2>
          {/* Circular spinner On Loading */}
          {!participants.length && loading && (
            <div className="absolute left-[102px] mt-px w-[13px] h-[13px] border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200 rounded">
            <thead>
              <tr className="bg-gray-100">
                <th className="py-2 px-4 text-left font-medium text-gray-700">
                  Name
                </th>
                <th className="py-2 px-4 text-left font-medium text-gray-700">
                  Address
                </th>
              </tr>
            </thead>
            {participants.length && !loading ? (
              <tbody>
                {participants?.map((p: participant, idx: number) => (
                  <tr key={idx} className="border-t">
                    <td className="py-2 px-4 min-w-[200px]">{p.name}</td>
                    <td className="py-2 px-4">{p.playerAddress}</td>
                  </tr>
                ))}
              </tbody>
            ) : (
              ""
            )}
          </table>
        </div>
      </div>
    </MainLayout>
  );
}

export default Home;
