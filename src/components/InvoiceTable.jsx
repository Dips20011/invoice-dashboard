import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const InvoiceTable = () => {
  const [invoices, setInvoices] = useState([]);
  const navigate = useNavigate();

  // Load invoices from localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("invoices")) || [];
    setInvoices(data);
  }, []);

  // Delete invoice
  const deleteInvoice = (index) => {
    const updated = invoices.filter((_, i) => i !== index);
    setInvoices(updated);
    localStorage.setItem("invoices", JSON.stringify(updated));
  };

  // View / Print invoice

  const viewPrintInvoice = (invoice) => {
  const win = window.open("", "_blank");

  win.document.write(`
<!DOCTYPE html>
<html>
<head>
  <title>Invoice</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      font-size: 12px;
      margin: 20px;
      color: black;
    }
    .center { text-align: center; }
    .box {
      border: 2px solid black;
      padding: 10px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 6px;
    }
    th, td {
      border: 1px solid black;
      padding: 4px;
      text-align: center;
    }
    .left { text-align: left; }
    .right { text-align: right; }
    .no-border td { border: none; }
  </style>
</head>

<body>

<div class="center"><b>|| Shree ||</b></div>

<div class="box">

  <div class="center" style="font-size:22px; font-weight:bold;">
    Spider Engineering Work
  </div>

  <div class="center">
    All Types of Threading, Fabrication Work, U Bolts, Foundation Bolt, Spring & Truck Body Parts
  </div>

  <div class="center">
    G. No 344/2, A/p Kasurdi, Khe-Ba, Tal Bhor, Pune Bhor, Pune Kasurdi - 412205
  </div>

  <table class="no-border">
    <tr>
      <td class="left"><b>To:</b> ${invoice.companyName}</td>
      <td class="left"><b>Invoice No:</b> ${invoice.invoiceNumber}</td>
    </tr>
    <tr>
      <td></td>
      <td class="left"><b>Date:</b> ${invoice.date}</td>
    </tr>
    <tr>
      <td></td>
      <td class="left"><b>Place of Supply:</b> Maharashtra</td>
    </tr>
  </table>

  <table>
    <thead>
      <tr>
        <th>Sr. No.</th>
        <th>Particulars</th>
        <th>HSN/SAC</th>
        <th>Quantity</th>
        <th>Rate</th>
        <th>Amount</th>
      </tr>
    </thead>
    <tbody>
      ${invoice.items.map((item, i) => `
        <tr>
          <td>${i + 1}</td>
          <td class="left">${item.name}</td>
          <td>---</td>
          <td>${item.qty}</td>
          <td>${item.rate}</td>
          <td>${item.qty * item.rate}</td>
        </tr>
      `).join("")}

      ${Array.from({ length: 8 - invoice.items.length }).map(() => `
        <tr>
          <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td>
        </tr>
      `).join("")}
    </tbody>
  </table>

  <table class="no-border">
    <tr>
      <td class="center"><b>Taxable Value of Services:</b></td>
      <td class="right"><b>₹ ${invoice.grandTotal}.00</b></td>
    </tr>
  </table>

  <br/>

  <div class="right">
    <b>Bank Transfer Details:</b><br/>
    A/C Name: Spider Engineering Work<br/>
    Bank Name: THE KARAD URBAN CO-OP. BANK LTD., KARAD<br/>
    Account No.: 1039016008898
  </div>

  <br/><br/>
  <div><b>Receiver Signature:</b></div>

</div>

<script>
  window.print();
</script>

</body>
</html>
  `);

  win.document.close();
};


  return (
    <div className="p-6">
      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full text-center border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Company</th>
              <th className="p-3">Invoice No</th>
              <th className="p-3">Date</th>
              <th className="p-3">Items</th>
              <th className="p-3">Total</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {invoices.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-gray-500">
                  No invoices found
                </td>
              </tr>
            )}

            {invoices.map((inv, index) => (
              <tr key={index} className="border-t">
                <td className="p-3">{inv.companyName}</td>
                <td className="p-3">{inv.invoiceNumber}</td>
                <td className="p-3">{inv.date}</td>
                <td className="p-3">{inv.items.length}</td>
                <td className="p-3 text-blue-600">₹ {inv.grandTotal}</td>
                <td className="p-3 flex gap-2 justify-center">
                  <button
                    onClick={() => viewPrintInvoice(inv)}
                    className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                  >
                    View / Print
                  </button>

                  <button
                    onClick={() => deleteInvoice(index)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 text-center">
        <button
          onClick={() => navigate("/add")}
          className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          Add New Invoice
        </button>
      </div>
    </div>
  );
};

export default InvoiceTable;



