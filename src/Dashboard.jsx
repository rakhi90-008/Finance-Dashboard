
import { useApp } from "./context";
import { LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie } from "recharts";

export default function Dashboard() {
  const { transactions, role, setRole, filter, setFilter, setTransactions } = useApp();

  const income = transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0);
  const balance = income - expense;

  const filtered = transactions.filter(t => t.category.toLowerCase().includes(filter.toLowerCase()));

  const addTx = () => {
    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split("T")[0],
      amount: 500,
      category: "Misc",
      type: "expense"
    };
    setTransactions([...transactions, newTx]);
  };

  return (
    <div className="p-6 space-y-6">
      <select value={role} onChange={(e)=>setRole(e.target.value)} className="border p-2 rounded">
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white p-4 shadow rounded">Balance ₹{balance}</div>
        <div className="bg-white p-4 shadow rounded">Income ₹{income}</div>
        <div className="bg-white p-4 shadow rounded">Expense ₹{expense}</div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <LineChart width={400} height={200} data={transactions}>
          <XAxis dataKey="date"/>
          <YAxis/>
          <Tooltip/>
          <Line dataKey="amount"/>
        </LineChart>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <PieChart width={300} height={300}>
          <Pie data={transactions} dataKey="amount" nameKey="category"/>
        </PieChart>
      </div>

      <input placeholder="Search category..." value={filter} onChange={(e)=>setFilter(e.target.value)} className="border p-2 w-full rounded"/>

      {role==="admin" && <button onClick={addTx} className="bg-blue-500 text-white px-4 py-2 rounded">Add Transaction</button>}

      <table className="w-full bg-white shadow rounded">
        <thead><tr><th>Date</th><th>Amount</th><th>Category</th><th>Type</th></tr></thead>
        <tbody>
          {filtered.map(t=>(
            <tr key={t.id} className="text-center border-t">
              <td>{t.date}</td>
              <td>₹{t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="bg-white p-4 shadow rounded">
        <h3 className="font-bold">Insights</h3>
        <p>Total Transactions: {transactions.length}</p>
      </div>
    </div>
  );
}
