import MainLayout from "../layouts/MainLayout";

type Winner = {
  name: string;
  address: string;
};

function PickWinner() {
  // Static winner data for minimal static design
  const winner: Winner = { name: "Alice", address: "0x123...abc" };

  return (
    <MainLayout>
      {/* Heading */}
      <h2 className="text-xl font-semibold mb-8">Pick Winner</h2>

      {/* Pick Winner Button */}
      <button
        className="w-full mb-8 bg-green-600 text-white py-2 rounded font-semibold hover:bg-green-700 transition cursor-not-allowed"
        disabled
      >
        Pick Winner
      </button>

      {/* Winner Details Box */}
      {winner && (
        <div className="border border-gray-200 rounded p-6 bg-gray-50 text-center">
          <div className="text-green-700 font-semibold mb-2 uppercase tracking-wide text-sm">
            Winner
          </div>
          <div className="text-lg font-bold">{winner.name}</div>
          <div className="text-gray-600 mt-2">{winner.address}</div>
        </div>
      )}
    </MainLayout>
  );
}

export default PickWinner;
