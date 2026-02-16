import React from "react";
import { useWallet } from "../../context/WalletContext";
import BalanceCard from "../../components/cards/BalanceCard";
import TransactionCard from "../../components/cards/TransactionCard";
import Card from "../../components/ui/Card";
import { ArrowDownLeft, ArrowUpRight, Copy } from "lucide-react";
import Toast from "../../components/ui/Toast";

const Wallet = () => {
  const { balance, transactions, publicKey } = useWallet();
  const [toast, setToast] = React.useState(null);

  const handleCopyAddress = () => {
    if (publicKey) {
      navigator.clipboard.writeText(publicKey);
      setToast({ type: "success", message: "Wallet address copied!" });
    } else {
      setToast({ type: "error", message: "No wallet address available" });
    }
  };

  return (
    <div className="fade-in space-y-6">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <div className="flex justify-between items-center mb-2">
        <h1 className="text-3xl font-bold text-white tracking-tight">
          Digital Wallet
        </h1>
        <button
          onClick={handleCopyAddress}
          className="flex items-center text-sm text-cyan-400 hover:text-cyan-300 bg-cyan-900/20 px-3 py-2 rounded-lg transition-colors border border-cyan-500/30"
        >
          <Copy size={16} className="mr-2" />
          Copy Address
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <BalanceCard balance={balance} />

          <Card title="Quick Actions" className="bg-gray-800/40">
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors group">
                <div className="p-3 rounded-full bg-green-500/20 text-green-400 mb-2 group-hover:scale-110 transition-transform">
                  <ArrowDownLeft size={24} />
                </div>
                <span className="text-sm font-medium text-gray-300">
                  Receive
                </span>
              </button>
              <button className="flex flex-col items-center justify-center p-4 bg-gray-800 rounded-xl hover:bg-gray-700 transition-colors group">
                <div className="p-3 rounded-full bg-red-500/20 text-red-400 mb-2 group-hover:scale-110 transition-transform">
                  <ArrowUpRight size={24} />
                </div>
                <span className="text-sm font-medium text-gray-300">Send</span>
              </button>
            </div>
          </Card>
        </div>

        <Card
          className="lg:col-span-2 bg-gray-900/60"
          title="Transaction History"
        >
          <div className="space-y-3 mt-4">
            {transactions.length > 0 ? (
              transactions.map((tx) => (
                <TransactionCard key={tx._id} transaction={tx} />
              ))
            ) : (
              <div className="text-center py-12">
                <span className="text-gray-500 block mb-2">
                  No transactions yet
                </span>
                <span className="text-xs text-gray-600">
                  Your recent activity will show up here
                </span>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Wallet;
