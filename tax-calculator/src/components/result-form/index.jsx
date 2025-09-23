import { useState } from "react";

const TAX_TABLE = [
    {start: 0, end: 18200, base: 0, rate: 0},
    {start: 18200, end: 45000, base: 0, rate: 0.19},
    {start: 45000, end: 120000, base: 5092, rate: 0.325},
    {start: 120000, end: 180000, base: 29467, rate: 0.37},
    {start: 180000, end: Infinity, base: 51667, rate: 0.45 }
];

function findBracket(income, table) {
    return table.find(({start, end})=> income > start && income <= end);
}
function calculateByBracket(income, {base, start, rate} ) {
    return base + rate * (income - start)
}
function calculateByTaxRate(income, table) {
    if (!income || income <= 0) return 0;
    const row = findBracket(income, table);
    return calculateByBracket(income, row)
}
function findNextDollarTax(income, table) {
    const row = findBracket(income, table);
    if (!row) return null;
    if (income < row.end) {
        return row.rate * 100
    }
}

export default props => {
    const [income, setIncome] = useState(0)
    const totalTax = calculateByTaxRate(income, TAX_TABLE);
    const netIncome = income - totalTax;
    const effectiveRate = income > 0 ? (totalTax / income) * 100 :0 ;
    const marginalRate = findNextDollarTax(income, TAX_TABLE);
    return (
        <>
            <div className = "bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 mt-4">
                <div className = "flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dollar-sign w-5 h-5 text-white" data-magicpath-id="3" data-magicpath-path="TaxCalculationForm.tsx">
                        <line x1="12" x2="12" y1="2" y2="22"></line>
                        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                    </svg>
                </div>
                <h2 className = "text-2xl font-bold text-slate-900">Tax Calculator</h2>
                </div>
                <div className="mb-8 mt-6">
                    <label htmlFor="income" className="block text-slate-700 mb-3 text-sm font-semibold">
                        <span>Annual Taxable Income (AUD)</span>
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 pl-4 flex items-center pointer-events-none">
                            <span className="text-slate-500 text-lg font-medium">$</span>
                        </div>
                        <input 
                            type="number"
                            id='income'
                            value={income}
                            onChange={(e)=>setIncome(e.target.value)}
                            placeholder="0"
                            className = "w-full pl-8 pr-4 py-4 text-2xl font-bold text-slate-900 bg-gradient-to-r from-slate-50 to-white border-2 border-slate-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 outline-none"
                        />
                    </div>
                    <p className="mt-2 text-sm text-slate-600">Enter your gross annual income before tax deductions</p>
                </div>
            <div className = "flex justify-between items-center p-6 rounded-2xl bg-gradient-to-r from-red-50 to-pink-50 border border-red-200/50 hover:shadow-lg transition-all duration-300 mb-8">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calculator w-5 h-5 text-white" data-magicpath-uuid="b3a7d87c-2125-41c5-9078-49dfdc83940f" data-magicpath-id="20" data-magicpath-path="TaxCalculationForm.tsx"><rect width="16" height="20" x="4" y="2" rx="2"></rect>
                            <line x1="8" x2="16" y1="6" y2="6"></line><line x1="16" x2="16" y1="14" y2="18"></line>
                            <path d="M16 10h.01"></path><path d="M12 10h.01"></path><path d="M8 10h.01"></path>
                            <path d="M12 14h.01"></path><path d="M8 14h.01"></path><path d="M12 18h.01"></path>
                            <path d="M8 18h.01"></path>
                        </svg>
                    </div>
                    <h3 className="font-semibold text-slate-700">Total Tax</h3>
                </div>
                <div className="text-2xl font-bold text-slate-900">
                    ${totalTax.toLocaleString('en-AU')}
                </div>
            </div>

              <div className = "flex justify-between items-center p-6 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200/50 hover:shadow-lg transition-all duration-300 mb-8 ">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down w-5 h-5 text-white" data-magicpath-uuid="d453d8ae-e188-471d-b29d-f3c8f6656925" data-magicpath-id="20" data-magicpath-path="TaxCalculationForm.tsx"><polyline points="22 17 13.5 8.5 8.5 13.5 2 7"></polyline><polyline points="16 17 22 17 22 11"></polyline></svg>
                    </div>
                    <h3 className="font-semibold text-slate-700">Net Income</h3>
                </div>
                <div  className="text-2xl font-bold text-slate-900">
                    ${netIncome.toLocaleString('en-AU')}
                </div>
            </div>

            <div className = "flex justify-between items-center p-6 rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200/50 hover:shadow-lg transition-all duration-300 mb-8 ">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-percent w-5 h-5 text-white" data-magicpath-uuid="ee3d9bd8-2490-4228-b5f7-aefa69819b8f" data-magicpath-id="20" data-magicpath-path="TaxCalculationForm.tsx"><line x1="19" x2="5" y1="5" y2="19"></line><circle cx="6.5" cy="6.5" r="2.5"></circle><circle cx="17.5" cy="17.5" r="2.5"></circle></svg>
                    </div>
                    <h3 className="font-semibold text-slate-700">Effective Rate</h3>
                </div>
                <div className="text-2xl font-bold text-slate-900">
                    {effectiveRate.toFixed(1).toLocaleString('en-AU')}%
                </div>
            </div>

            <div className = "mt-6 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-indigo-200/50">
                <h3 className="mb-2 text0slate-900 font-bold">Your Marginal Tax Rate</h3>
                <p className="text-slate-700">
                    <span>Your next dollar of income will be taxed at </span>
                    <strong className="text-indigo-700">{marginalRate}%</strong>
                </p>
            </div>
        </div>
        </>
      
    )
}

 