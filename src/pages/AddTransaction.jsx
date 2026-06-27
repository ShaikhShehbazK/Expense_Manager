import { useState } from "react";
import { getTransactions, saveTransactions } from "../utils/localStorage";
import { useNavigate } from "react-router-dom";
import PageHeader from "../Components/PageHeader";
import toast from "react-hot-toast";

const categoryMeta = {
  Food:          { icon: "🍽️" },
  Travel:        { icon: "✈️" },
  Shopping:      { icon: "🛍️" },
  Bills:         { icon: "🧾" },
  Entertainment: { icon: "🎬" },
  Health:        { icon: "💊" },
  Salary:        { icon: "💼" },
  Freelancing:   { icon: "💻" },
  Business:      { icon: "🏢" },
  Investment:    { icon: "📈" },
  Bonus:         { icon: "🎁" },
  Gift:          { icon: "🎀" },
  Other:         { icon: "📌" },
};

const expenseCategories = ["Food", "Travel", "Shopping", "Bills", "Entertainment", "Health", "Other"];
const incomeCategories  = ["Salary", "Freelancing", "Business", "Investment", "Bonus", "Gift", "Other"];

const AddTransaction = () => {
  const [amount, setAmount]     = useState("");
  const [type, setType]         = useState("Expense");
  const [category, setCategory] = useState("Food");
  const [note, setNote]         = useState("");
  const [date, setDate]         = useState(new Date().toISOString().split("T")[0]);
  const navigate = useNavigate();

  const categories = type === "Income" ? incomeCategories : expenseCategories;

  const handleTypeSwitch = (t) => {
    setType(t);
    setCategory(t === "Income" ? "Salary" : "Food");
  };

  const handleSave = () => {
    if (!amount || Number(amount) <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }
    const transaction = {
      id: Date.now(),
      amount: Number(amount),
      type,
      category,
      note,
      date,
    };
    const transactions = getTransactions();
    transactions.push(transaction);
    saveTransactions(transactions);
    toast.success("Transaction Added Successfully");
    setAmount("");
    setType("Expense");
    setCategory("Food");
    setNote("");
    setDate(new Date().toISOString().split("T")[0]);
    setTimeout(() => navigate("/transaction"), 1000);
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title="Add Transaction"
        subtitle="Track your finances with precision"
      />

      <div className="card space-y-5">
        <div className="text-center">
          <p className="label-caps mb-2">Amount</p>
          <div className="flex items-center justify-center gap-2 border-b-2 border-gray-100 dark:border-gray-600 pb-3 focus-within:border-blue-500 transition-colors">
            <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">₹</span>
            <input
              type="number"
              inputMode="decimal"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="text-3xl font-bold text-heading bg-transparent border-none outline-none w-full max-w-[9rem] text-center placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>
        </div>

        <div>
          <p className="label-caps mb-2">Type</p>
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-2xl p-1">
            {["Expense", "Income"].map((t) => (
              <button
                key={t}
                onClick={() => handleTypeSwitch(t)}
                className={`flex-1 py-2 text-sm font-semibold rounded-xl transition-all duration-200 ${
                  type === t
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="label-caps mb-2">Category</p>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-lg pointer-events-none">
              {categoryMeta[category]?.icon || "📌"}
            </span>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none text-xs">
              ▾
            </span>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-accent pl-10 pr-8 appearance-none cursor-pointer"
            >
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <p className="label-caps mb-2">Date</p>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base pointer-events-none">
              📅
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="input-accent pl-10 appearance-none cursor-pointer"
            />
          </div>
        </div>

        <div>
          <p className="label-caps mb-2">Note</p>
          <div className="relative">
            <span className="absolute left-3 top-3.5 text-base pointer-events-none">
              📝
            </span>
            <textarea
              rows={2}
              placeholder="What was this for?"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="input-accent pl-10 resize-none"
            />
          </div>
        </div>

        <button onClick={handleSave} className="btn-primary py-4 text-base">
          <span className="inline-flex items-center justify-center gap-2">
            <span className="text-lg">✅</span>
            Save Transaction
          </span>
        </button>
      </div>
    </div>
  );
};

export default AddTransaction;
