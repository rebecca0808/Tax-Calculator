const incomeInput = document.getElementById("income");
const totalTaxEl = document.getElementById("totalTax");
const netIncomeEl = document.getElementById("netIncome");
const effectiveRateEl = document.getElementById("effectiveRate");
const marginalRateEL = document.getElementById("marginal-rate")

const TAX_TABLE = [
    {start: 0, end: 18200, base: 0, rate: 0},
    {start: 18200, end: 45000, base: 0, rate: 0.19},
    {start: 45000, end: 120000, base: 5092, rate: 0.325},
    {start: 120000, end: 180000, base: 29467, rate: 0.37},
    {start: 180000, end: Infinity, base: 51667, rate: 0.45 }
]
function findBracket(income, table) {
    return table.find(({start, end})=> income > start && income <= end);
}
function calculateByBracket(income, {base, start, rate} ) {
    return base + rate * (income - start)
}
function calculateByTaxRate(income, table) {
    const row = findBracket(income, table);
    return calculateByBracket(income, row)
}
function findNextDollarTax(income, table) {
    const row = findBracket(income, table);
    if (income < row.end) {
        return row.rate * 100
    }

}

incomeInput.addEventListener("input", ()=> {
    const income = parseFloat(incomeInput.value);
    const totalTax = calculateByTaxRate(income, TAX_TABLE);
    const netIncome = income - totalTax;
    const effectiveRate = income > 0 ? (totalTax / income) * 100 :0 ;
    const marginalRate = findNextDollarTax(income, TAX_TABLE);

    totalTaxEl.textContent = `$${totalTax.toLocaleString()}`;
    netIncomeEl.textContent = `$${netIncome.toLocaleString()}`;
    effectiveRateEl.textContent = `${effectiveRate.toFixed(1)}%`;
    marginalRateEL.textContent = `${marginalRate}%`;

})