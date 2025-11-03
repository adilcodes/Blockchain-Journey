import { createContext, useState } from "react";

type AppContextType = {
  children: React.ReactNode;
};

// Data Type of the data coming from the contract:
type Player = {
  name: string;
  playerAddress: string;
};

export const AppContext: any = createContext(null);

export const AppProvider = ({ children }: AppContextType) => {
  // States to hold Contract Data:
  const [players, setPlayers] = useState<Player[]>([]);
  const [winner, setWinner] = useState<Player | null>(null);
  const [manager, setManager] = useState<string | null>(null);

  // Loading State:
  const [loading, setLoading] = useState<boolean>(true);

  return (
    <AppContext.Provider
      value={{
        players,
        winner,
        manager,
        loading,
        setPlayers,
        setWinner,
        setManager,
        setLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
