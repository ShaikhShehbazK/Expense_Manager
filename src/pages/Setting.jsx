import { useState } from "react";
import toast from "react-hot-toast";
import { getTheme, saveTheme, getTransactions, saveTransactions } from "../utils/localStorage";
import { applyTheme } from "../utils/theme";
import PageHeader from "../Components/PageHeader";

const Setting = () => {
  const [theme, setTheme] = useState(getTheme() || "light");
  const isDark = theme === "dark";

  const toggleTheme = () => {
    const newTheme = isDark ? "light" : "dark";
    setTheme(newTheme);
    saveTheme(newTheme);
    applyTheme(newTheme);
    toast.success(`${newTheme === "dark" ? "Dark" : "Light"} mode enabled`);
  };

  const exportJSON = () => {
    const transactions = getTransactions();
    const blob = new Blob([JSON.stringify(transactions, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.json";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Transactions Exported");
  };

  const importJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);
        saveTransactions(data);
        toast.success("Transactions Imported");
        window.location.reload();
      } catch {
        toast.error("Invalid JSON File");
      }
    };
    reader.readAsText(file);
  };

  const Row = ({ icon, label, subtitle, right, onClick, isLabel = false, htmlFor }) => {
    const inner = (
      <div
        onClick={onClick}
        className={`flex items-center gap-3 py-3.5 px-1 ${onClick || isLabel ? "cursor-pointer" : ""}`}
      >
        <div className="w-9 h-9 rounded-2xl bg-blue-50 dark:bg-gray-700 flex items-center justify-center text-lg shrink-0">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-heading">{label}</p>
          {subtitle && <p className="text-xs text-muted mt-0.5">{subtitle}</p>}
        </div>
        {right}
      </div>
    );

    if (isLabel) {
      return <label htmlFor={htmlFor} className="block">{inner}</label>;
    }
    return inner;
  };

  const Toggle = ({ on, onToggle }) => (
    <button
      onClick={onToggle}
      aria-pressed={on}
      className={`relative w-11 h-6 rounded-full transition-colors duration-300 shrink-0 ${
        on ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-600"
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${
          on ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-4">
      <PageHeader
        title="Settings"
        subtitle="Manage your preferences"
      />

      <div className="card-compact flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
          <span className="text-sm font-semibold text-green-600">Synced locally</span>
        </div>
        <span className="text-xs text-muted">Updated just now</span>
      </div>

      <div>
        <p className="label-caps mb-2 px-1">Preferences</p>
        <div className="card !py-0 !px-4">
          <Row
            icon="🌙"
            label="Dark Mode"
            onClick={toggleTheme}
            right={<Toggle on={isDark} onToggle={toggleTheme} />}
          />
        </div>
      </div>

      <div>
        <p className="label-caps mb-2 px-1">Data Management</p>
        <div className="card !py-0 !px-4 divide-y divide-gray-100 dark:divide-gray-700">
          <Row
            icon="📥"
            label="Export JSON"
            subtitle="Backup your transactions"
            onClick={exportJSON}
            right={<span className="text-gray-400 text-sm">›</span>}
          />
          <Row
            icon="📤"
            label="Import JSON"
            subtitle="Restore from backup"
            isLabel
            htmlFor="import-file"
            right={<span className="text-gray-400 text-sm">›</span>}
          />
          <input
            id="import-file"
            type="file"
            accept=".json"
            onChange={importJSON}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default Setting;
