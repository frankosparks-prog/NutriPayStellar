import React, { createContext, useState, useEffect, useContext } from "react";
import api from "../services/api";
import { useAuth } from "./AuthContext";

const WalletContext = createContext();

export const useWallet = () => useContext(WalletContext);

export const WalletProvider = ({ children }) => {
  const { user } = useAuth();
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [publicKey, setPublicKey] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchWalletData = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const balanceRes = await api.get("/wallet/balance");
      const txRes = await api.get("/wallet/transactions");
      setBalance(balanceRes.data.balance);
      setPublicKey(balanceRes.data.publicKey || null);
      setTransactions(txRes.data);
    } catch (error) {
      console.error("Failed to fetch wallet data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWalletData();
  }, [user]);

  return (
    <WalletContext.Provider
      value={{
        balance,
        transactions,
        publicKey,
        refreshWallet: fetchWalletData,
        loading,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};
