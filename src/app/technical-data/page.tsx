import { FileText, Download, Eye, Search, Filter, Info } from 'lucide-react';
import Link from 'next/link';

// Initial mock data structure for the TDS database
const technicalDocuments = [
  {
    id: "tds-tp-5w30",
    productName: "TITANIUM PRO 5W-30",
    category: "PASSENGER CARS",
    version: "V2.1",
    lastUpdated: "JAN 2026",
    fileSize: "1.2 MB"
  },
  {
    id: "tds-ed-15w40",
    productName: "EXTREME DUTY 15W-40",
    category: "HEAVY-DUTY",
    version: "V1.8",
    lastUpdated: "DEC 2025",
    fileSize: "1.5 MB"
  },
  {
    id: "tds-hm-46",
    productName: "HYDRA-MAX ISO 46",
    category: "INDUSTRIAL",
    version: "V3.0",
    lastUpdated: "FEB 2026",
    fileSize: "0.9 MB"
  },
  {
    id: "tds-af-10w30",
    productName: "AGRI-FLUID 10W-30",
    category: "AGRICULTURE",
    version: "V1.2",
    lastUpdated: "OCT 2025",
    fileSize: "1.1 MB"
  },
  {
    id: "tds-gt-75w90",
    productName: "GEAR-TECH 75W-90",
    category: "TRANSMISSION",
    version: "V2.4",
    lastUpdated: "JAN 2026",
    fileSize: "1.3 MB"
  }
];

export default function TechnicalDataPage() {
  return (
    <main className="bg-[#F5F5F7] min-h-screen pt-[105px]">
      
      {/* 1. Header Section */}
      <section className="bg-[#002e5b] py-20 px-6 relative overflow-hidden">
        <div className="max-w-[1300px] mx-auto relative z-10">
          <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-[#2B99D6] mb-4">TECHNICAL CENTER</h2>
          <h1 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white mb-6">
            TECHNICAL DATA <span className="text-[#E31E24]">SHEETS (TDS)</span>
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed font-medium text-blue-100/80">
            Access the latest technical specifications, performance standards, and chemical properties for the entire NEWLUBE product range.
          </p>
        </div>
      </section>

      {/* 2. Search & Filter Bar */}
      <section className="bg-white border-b border-gray-200 sticky top-[105px] z-20 shadow-sm">
        <div className="max-w-[1300px] mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="SEARCH BY PRODUCT NAME OR GRADE..." 
              className="w-full bg-[#F5F5F7] border border-gray-100 rounded-sm py-3 px-5 pl-12 text-[10px] font-black uppercase tracking-widest focus:outline-none focus:border-[#2B99D6] transition-colors"
            />
            <Search size={16} className="absolute left-4 top-3.5 text-gray-400" />
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <select className="flex-1 md:w-48 bg-[#F5F5F7] border border-gray-100 p-3 text-[10px] font-black uppercase tracking-widest text-gray-600 outline-none">
              <option>ALL CATEGORIES</option>
              <option>PASSENGER CARS</option>
              <option>HEAVY-DUTY</option>
              <option>INDUSTRIAL</option>
            </select>
            <button className="w-12 h-12 bg-[#F5F5F7] border border-gray-100 flex items-center justify-center text-gray-500 hover:text-[#E31E24] transition-colors">
              <Filter size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Document Table */}
      <section className="py-16 px-6">
        <div className="max-w-[1300px] mx-auto bg-white shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0b131e] text-white">
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest">Document Name</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest hidden md:table-cell">Category</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest hidden lg:table-cell">Version</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest hidden lg:table-cell">Last Updated</th>
                  <th className="p-6 text-[10px] font-black uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {technicalDocuments.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-[#F5F5F7] rounded-sm flex items-center justify-center text-[#E31E24] group-hover:bg-[#E31E24] group-hover:text-white transition-colors">
                          <FileText size={20} />
                        </div>
                        <div>
                          <span className="block font-black italic text-[#0D243F] uppercase tracking-tight">{doc.productName}</span>
                          <span className="block text-[8px] font-bold text-gray-400 uppercase tracking-widest mt-1">TDS Document ({doc.fileSize})</span>
                        </div>
                      </div>
                    </td>
                    <td className="p-6 hidden md:table-cell">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{doc.category}</span>
                    </td>
                    <td className="p-6 hidden lg:table-cell">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{doc.version}</span>
                    </td>
                    <td className="p-6 hidden lg:table-cell">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{doc.lastUpdated}</span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center justify-end gap-3">
                        <button title="View Online" className="w-9 h-9 flex items-center justify-center border border-gray-200 text-gray-400 hover:text-[#2B99D6] hover:border-[#2B99D6] transition-colors">
                          <Eye size={16} />
                        </button>
                        <button title="Download PDF" className="w-9 h-9 flex items-center justify-center bg-[#0D243F] text-white hover:bg-[#E31E24] transition-colors">
                          <Download size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 4. Support Call to Action */}
      <section className="py-20 px-6">
        <div className="max-w-[1300px] mx-auto bg-[#0D243F] p-8 md:p-16 relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center text-[#E31E24] shrink-0 border border-white/10">
                <Info size={28} />
              </div>
              <div>
                <h3 className="text-2xl font-black italic text-white uppercase tracking-tighter mb-4">CAN'T FIND A SPECIFIC SHEET?</h3>
                <p className="text-blue-100/60 text-sm max-w-xl leading-relaxed font-medium">
                  If you require an older revision, a specific Safety Data Sheet (SDS) in another language, or custom OEM certification documents, please contact our Ajman laboratory directly.
                </p>
              </div>
            </div>
            <Link href="/contact" className="bg-[#E31E24] text-white px-10 py-4 font-black uppercase text-[10px] tracking-widest hover:bg-white hover:text-[#0D243F] transition-all duration-300 shrink-0">
              REQUEST DOCUMENTS
            </Link>
          </div>
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-64 h-full bg-[#E31E24]/5 -skew-x-12 transform translate-x-32"></div>
        </div>
      </section>

    </main>
  );
}