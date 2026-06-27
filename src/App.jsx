import { Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout";

import Dashboard from "./pages/Dashboard";
import Transaction from "./pages/Transaction";
import AddTransaction from "./pages/AddTransaction";
import Budget from "./pages/Budget";
import Setting from "./pages/Setting";

function App() {
  return (
    <Routes>

      <Route element={<Layout />}>

        <Route path="/" element={<Dashboard />} />

        <Route path="/transaction" element={<Transaction />} />

        <Route
          path="/add-transaction"
          element={<AddTransaction />}
        />

        <Route path="/budget" element={<Budget />} />

        <Route path="/setting" element={<Setting />} />

      </Route>

    </Routes>
  );
}

export default App;