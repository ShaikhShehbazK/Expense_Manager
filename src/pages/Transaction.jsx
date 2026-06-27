import React, { useState, useMemo, useEffect } from "react";
import {
  getTransactions,
  deleteTransaction,
  updateTransaction,
} from "../utils/localStorage";
import TransactionCard from "../Components/TransactionCard";
import SwipeToDelete from "../Components/SwipeToDelete";
import PageHeader from "../Components/PageHeader";
import toast from "react-hot-toast";


const ALL_EXPENSE_CATS = ["Food", "Travel", "Shopping", "Bills", "Entertainment", "Health", "Transport", "Other"];

const ALL_INCOME_CATS  = ["Salary", "Freelancing", "Business", "Investment", "Bonus", "Gift", "Other"];



const Transaction = () => {

  const [transactions, setTransactions] = useState(getTransactions());

  const [activeTab, setActiveTab]       = useState("Expense");

  const [search, setSearch]             = useState("");

  const [activeCategory, setActiveCategory] = useState("All");



  const [editingTx, setEditingTx]   = useState(null);
  const [editAmount, setEditAmount] = useState("");
  const [openSwipeId, setOpenSwipeId] = useState(null);

  const refresh = () => setTransactions(getTransactions());

  useEffect(() => {
    setOpenSwipeId(null);
  }, [activeTab, activeCategory, search]);


  const handleDelete = (id) => {
    deleteTransaction(id);
    setOpenSwipeId(null);
    refresh();
    toast.success("Transaction Deleted");
  };



  const handleEdit = (transaction) => {

    setEditingTx(transaction);

    setEditAmount(String(transaction.amount));

  };



  const handleEditSave = () => {

    if (!editAmount || Number(editAmount) <= 0) {

      toast.error("Enter a valid amount.");

      return;

    }

    updateTransaction({ ...editingTx, amount: Number(editAmount) });

    refresh();

    toast.success("Transaction Updated");

    setEditingTx(null);

  };



  const categoryChips = ["All", ...(activeTab === "Expense" ? ALL_EXPENSE_CATS : ALL_INCOME_CATS)];



  const filtered = useMemo(() => {

    return transactions.filter((t) => {

      if (t.type !== activeTab) return false;

      if (activeCategory !== "All" && t.category !== activeCategory) return false;

      if (search && !(t.note || "").toLowerCase().includes(search.toLowerCase()) &&

          !t.category.toLowerCase().includes(search.toLowerCase())) return false;

      return true;

    });

  }, [transactions, activeTab, activeCategory, search]);



  return (

    <div className="space-y-4">

      <PageHeader

        title="Transactions"

        subtitle="View and manage your activity"

      />



      <div className="tab-group">

        {["Expense", "Income"].map((tab) => (

          <button

            key={tab}

            onClick={() => { setActiveTab(tab); setActiveCategory("All"); }}

            className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-widest rounded-xl transition-all duration-200 ${

              activeTab === tab

                ? "bg-blue-600 text-white shadow-sm"

                : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"

            }`}

          >

            {tab}s

          </button>

        ))}

      </div>



      <div className="relative">

        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>

        <input

          type="text"

          placeholder="Search by note..."

          value={search}

          onChange={(e) => setSearch(e.target.value)}

          className="input-base pl-10"

        />

      </div>



      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">

        {categoryChips.map((cat) => (

          <button

            key={cat}

            onClick={() => setActiveCategory(cat)}

            className={`chip ${

              activeCategory === cat ? "chip-active" : "chip-inactive"

            }`}

          >

            {cat === "All" ? "All Categories" : cat}

          </button>

        ))}

      </div>



      <div className="card !p-4">

        <p className="label-caps pb-2">Recent Activity</p>



        {filtered.length === 0 ? (

          <div className="text-center py-12 text-muted">

            <p className="text-4xl mb-2">💳</p>

            <p className="text-sm font-medium text-heading">No transactions found</p>

            <p className="text-xs mt-1 text-muted">

              {search ? "Try a different search term" : "Add your first transaction!"}

            </p>

          </div>

        ) : (

          <div>
            {filtered.map((transaction) => (
              <SwipeToDelete
                key={transaction.id}
                isOpen={openSwipeId === transaction.id}
                onOpen={() => setOpenSwipeId(transaction.id)}
                onClose={() => setOpenSwipeId(null)}
                onDelete={() => handleDelete(transaction.id)}
              >
                <TransactionCard
                  transaction={transaction}
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                />
              </SwipeToDelete>
            ))}
          </div>

        )}

      </div>



      {editingTx && (

        <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-4">

          <div className="card w-full max-w-sm p-5">
            <h2 className="text-base font-bold text-heading mb-1">Edit Transaction</h2>
            <p className="text-xs text-muted mb-5">

              {editingTx.note || editingTx.category} · {editingTx.date}

            </p>



            <label className="label-caps">Amount</label>

            <div className="flex items-center gap-2 border-b-2 border-gray-100 dark:border-gray-600 pb-2 mt-1 mb-6 focus-within:border-blue-500 transition-colors">

              <span className="text-2xl font-bold text-blue-600">₹</span>

              <input

                type="number"

                inputMode="decimal"

                value={editAmount}

                onChange={(e) => setEditAmount(e.target.value)}

                className="text-2xl font-bold text-heading bg-transparent outline-none flex-1 w-full"

                autoFocus

              />

            </div>



            <div className="flex gap-3">

              <button

                onClick={() => setEditingTx(null)}

                className="flex-1 py-3 rounded-2xl border border-gray-100 dark:border-gray-600 text-sm font-semibold text-muted hover:bg-gray-50 dark:hover:bg-gray-700 transition"

              >

                Cancel

              </button>

              <button

                onClick={handleEditSave}

                className="flex-1 py-3 rounded-2xl bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 active:scale-95 transition shadow-sm"

              >

                Save Changes

              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

};



export default Transaction;

