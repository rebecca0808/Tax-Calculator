const TAX_TABLE = [
    {start: 0, end: 18200, base: 0, rate: 0},
    {start: 18200, end: 45000, base: 0, rate: 0.19},
    {start: 45000, end: 120000, base: 5092, rate: 0.325},
    {start: 120000, end: 180000, base: 29467, rate: 0.37},
    {start: 180000, end: Infinity, base: 51667, rate: 0.45 }
];

const tableStyles = [
    {dotColor: "bg-green-500", bgColor: "bg-gradient-to-r from-green-500 to-green-600", hoverColor:"hover:border-b-green-500 "},
    {dotColor: "bg-blue-500", bgColor: "bg-gradient-to-r from-blue-500 to-blue-600", hoverColor:"hover:border-b-blue-500"},
    {dotColor: "bg-orange-500", bgColor: "bg-gradient-to-r from-orange-500 to-orange-600", hoverColor:"hover:border-b-orange-500"},
    {dotColor: "bg-pink-500", bgColor: "bg-gradient-to-r from-pink-500 to-pink-600", hoverColor:"hover:border-b-pink-500"},
    {dotColor: "bg-purple-500", bgColor: "bg-gradient-to-r from-purple-500 to-purple-600", hoverColor:"hover:border-b-purple-500"}
];

const formatRange = (start, end) => {
    if (start === 0) {
        return `$0 - $${end.toLocaleString('en-AU')}`
    } else if (end === Infinity) {
        return `$${(start+1).toLocaleString('en-AU')} + `
    } else {
        return `$${(start+1).toLocaleString('en-AU')} - $${end.toLocaleString('en-AU')} `
    }
};

const getBracketStyle = (index) => {
    return tableStyles[index];
};

const calculateMaxTax = (bracket, index) => {
    if (bracket.rate === 0) {
        return "No tax payable";
    } else if (bracket.end === Infinity) {
        return "Plus 45% on excess";
    } else {
        const maxTax = bracket.base + bracket.rate * (bracket.end - bracket.start);
        return `Max tax: $${Math.round(maxTax).toLocaleString('en-AU')}`;
    }
};

export default props => {
    return (
        <div className = "bg-white rounded-2xl shadow-lg mt-4">
            <div className = "flex items-center gap-3 ml-10">
                <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl mt-8">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trending-up w-5 h-5 text-white" data-magicpath-id="3" data-magicpath-path="TaxRateTable.tsx"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
                </div>
                <h2 className = "text-2xl font-bold text-slate-900 mt-8">Tax Rate Table 2024-25</h2>
            </div>
            
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-white/20 h-fit">
                {TAX_TABLE.map((bracket, index) => {
                    const styles = getBracketStyle(index);
                    const range = formatRange(bracket.start, bracket.end);
                    const desc = calculateMaxTax(bracket,index);
                    const ratePercentage = `${bracket.rate * 100}%`
                    return (
                        <div key = {index} className= {`${styles.hoverColor} flex justify-between bg-gray-50 p-6 mx-2 rounded-2xl shadow-sm mb-4 border border-b-8 border-b-transparent border-slate-200/50 hover:border-slate-300/50 hover:shadow-lg transition-all duration-300 group`}>
                            <div className = "flex items-start gap-2.5">
                                <div className={`w-2.5 h-2.5 rounded-full mt-1 ${styles.dotColor}`}></div>
                                <div className="flex flex-col gap-1">
                                    <div className="font-bold m-0 text-lg text-slate-900 ">{range}</div>
                                    <div className="text-sm text-gray-500 mt-0.5 m-0">{desc}</div>
                                </div>
                            </div>
                            <div className={`${styles.bgColor} text-white font-semibold text-sm rounded-2xl min-w-[50px] text-center py-5 px-4 group-hover:scale-110 transition-transform duration-300`}>
                                {bracket.rate * 100}%
                            </div>
                        </div>
                    )
                }
            )} 
                <div className="bg-gray-50 p-4 mx-2.5 rounded-[20px] shadow-sm flex flex-col gap-px">
                            <strong className="mb-3" >How Marginal Tax Works:</strong>
                            <p>You only pay the higher tax rate on income above each threshold.
                            For example, if you earn $50,000, you pay 0% on the first $18,200,
                            then 19% on the next $31,800.
                            </p>
                </div>
            </div>
        </div>
    )
}