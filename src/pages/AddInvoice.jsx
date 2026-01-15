import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function AddInvoice() {
  const navigate = useNavigate();

  const [companyName, setCompanyName] = useState("");
  const [invoiceNumber, setInvoiceNumber] = useState("");
  const [date, setDate] = useState("");
  const [items, setItems] = useState([{ name: "", qty: "", rate: "" }]);

  const addItem = () => {
    setItems([...items, { name: "", qty: "", rate: "" }]);
  };

  const updateItem = (i, field, value) => {
    const copy = [...items];
    copy[i][field] = value;
    setItems(copy);
  };

  const removeItem = (i) => {
    const copy = [...items];
    copy.splice(i, 1);
    setItems(copy);
  };

  const grandTotal = items.reduce(
    (sum, i) => sum + Number(i.qty || 0) * Number(i.rate || 0),
    0
  );

  const handleSave = () => {
    if (!companyName || !invoiceNumber || !date) {
      alert("All fields required");
      return;
    }

    if (items.some(i => !i.name || !i.qty || !i.rate)) {
      alert("Fill all item fields");
      return;
    }

    const invoice = {
      id: Date.now(),
      companyName,
      invoiceNumber,
      date,
      items,
      grandTotal
    };

    const data = JSON.parse(localStorage.getItem("invoices")) || [];
    data.push(invoice);
    localStorage.setItem("invoices", JSON.stringify(data));

    alert("Invoice saved!");
    navigate("/add");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">
      <div className="w-full max-w-3xl bg-white p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-4 text-center">Invoice Form</h2>

        <input className="input" placeholder="Company Name"
          value={companyName}
          onChange={e => setCompanyName(e.target.value)} />

        <input className="input" placeholder="Invoice Number"
          value={invoiceNumber}
          onChange={e => setInvoiceNumber(e.target.value)} />

        <input type="date" className="input"
          value={date}
          onChange={e => setDate(e.target.value)} />

        <h3 className="mt-4 font-semibold">Items</h3>

        {items.map((item, i) => (
          <div key={i} className="grid grid-cols-4 gap-2 mt-2">
            <input className="input" placeholder="Item"
              value={item.name}
              onChange={e => updateItem(i, "name", e.target.value)} />

            <input className="input" placeholder="Qty"
              value={item.qty}
              onChange={e => updateItem(i, "qty", e.target.value)} />

            <input className="input" placeholder="Rate"
              value={item.rate}
              onChange={e => updateItem(i, "rate", e.target.value)} />

            <button
              onClick={() => removeItem(i)}
              className="bg-red-500 text-white rounded">
              Remove
            </button>
          </div>
        ))}

        <button onClick={addItem}
          className="mt-3 bg-gray-300 px-4 py-2 rounded">
          Add Item
        </button>

        <p className="mt-4 font-bold">Grand Total: ₹ {grandTotal}</p>

        <button onClick={handleSave}
          className="w-full mt-4 bg-blue-600 text-white py-2 rounded"
          >
          Save Invoice
        </button>

        <Link to="/table" className="block text-center mt-3 text-blue-600">
          View Saved Invoices
        </Link>
      </div>
    </div>
  );
}
