import { Link } from "react-router-dom";
import InvoiceTable from "../components/InvoiceTable";

export default function InvoiceList() {
    return (
        <div
            className="relative min-h-screen bg-cover bg-center bg-zoom   min-h-screen
    bg-cover bg-center bg-fixed
    relative
    overflow-hidden"
            style={{ backgroundImage: "url('/museum-bg.jpg')",
                 animation: "bgZoom 30s ease-in-out infinite alternate"
             }}
        >
            {/* Dark overlay – image clear पण text readable */}
            <div className="absolute inset-0 bg-black/45"></div>

            {/* Content */}
            <div className="relative z-10 p-4 sm:p-8    absolute inset-0
    bg-gradient-to-br
    from-[#0f172a]/20
    via-[#020617]/20
    to-[#020617]/20
    ">

                {/* Company Name */}
                <div className="max-w-6xl mx-auto mb-8 text-center">
                    <h1 className="
 text-4xl md:text-5xl
  font-extrabold
  text-white
  tracking-wide
  drop-shadow-[0_6px_18px_rgba(0,0,0,0.95)]
 
">
                        Spider Engineering Works
                    </h1>

                    <div className="mt-4 flex justify-center items-center gap-3">
                        <span className="h-[2px] w-16 bg-[#d4af37]"></span>
                        <span className="h-[6px] w-[6px] rounded-full bg-[#d4af37]"></span>
                        <span className="h-[2px] w-16 bg-[#d4af37]"></span>
                    </div>



                </div>

                {/* Saved Invoices */}
                <div className="max-w-6xl mx-auto mb-6 text-center">
                    <span className="inline-block  inline-block
  mt-4
  px-5 py-2
  rounded-full
  text-sm font-medium
  text-slate-100
  bg-slate-700/80
  backdrop-blur-md
  border border-slate-500/40
  shadow-md
  ">
                        Saved Invoices
                    </span>
                </div>

                {/* Table – glass card */}
                <div
                    className="
             max-w-6xl mx-auto
  bg-[#f8fafc]/95
  backdrop-blur-lg
  rounded-2xl
  shadow-[0_30px_70px_rgba(15,23,42,0.55)]
  border border-white/40
          "
                >
                    <InvoiceTable />
                </div>

                {/* Button */}
                <div className="max-w-6xl mx-auto mt-10 flex justify-center">
                    <Link
                        to="/add"
                        className="
                px-8 py-3
 
 
            "
                    >
                        Add New Invoice
                    </Link>
                </div>

                {/* Footer */}
                <div className="max-w-6xl mx-auto mt-10 text-center text-sm text-white/80">
                    © Spider Engineering Works
                </div>

            </div>
        </div>
    );
}


