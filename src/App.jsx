import { Routes, Route } from "react-router-dom";
import InvoiceList from "./pages/InvoiceList";
import AddInvoice from "./pages/AddInvoice";

export default function App() {
  return (
    <Routes>
      <Route path="/table" element={<InvoiceList />} />
      <Route path="/add" element={<AddInvoice />} />
    </Routes>
  );
}




