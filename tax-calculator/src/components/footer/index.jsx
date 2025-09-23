export default props => {
    return (
        <footer className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl mx-auto mt-8 p-8 border border-white/20" >
            <div className="flex justify-start items-center gap-3 mb-6">
                <span>ℹ️</span>
                <h2 className = "text-2xl font-bold text-slate-900">Important Information</h2>
            </div>
            <div className = "grid md:grid-cols-2 gap-6 text-slate-700">
                <div>
                    <h3 className="font-semibold mb-2 text-slate-900">Tax Year 2024-25</h3>
                    <p classNamed="text-sm text-gray-500 leading-relaxed mb-4">This calculator uses the current Australian individual income tax rates for residents. Rates are subject to change and this tool is for estimation purposes only.</p>
                </div>
                <div>
                    <h3 className="font-semibold mb-2 text-slate-900">Medicare Levy</h3>
                    <p classNamed="text-sm text-gray-500 leading-relaxed mb-4">This calculator does not include the Medicare Levy (2%) or Medicare Levy Surcharge. Additional taxes and offsets may apply to your specific situation.</p>
                </div>
            </div>
        </footer>
    )
}