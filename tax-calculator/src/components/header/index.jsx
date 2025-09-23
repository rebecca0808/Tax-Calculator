export default props => {
    return (
        <header className = "flex flex-col justify-center items-center " >
            <div className="flex flex-col justify-center">
                <div className="flex justify-center items-center gap-3 mb-4 ">
                    <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl shadow-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calculator w-8 h-8 text-white" data-magicpath-id="5" data-magicpath-path="AustralianTaxCalculatorPage.tsx">
                            <rect width="16" height="20" x="4" y="2" rx="2"></rect>
                            <line x1="8" x2="16" y1="6" y2="6"></line>
                            <line x1="16" x2="16" y1="14" y2="18"></line>
                            <path d="M16 10h.01"></path><path d="M12 10h.01"></path>
                            <path d="M8 10h.01"></path><path d="M12 14h.01"></path>
                            <path d="M8 14h.01"></path><path d="M12 18h.01"></path>
                            <path d="M8 18h.01"></path>
                        </svg>
                    </div>
                    <h1 className="text-center text-4xl md:text-5xl font-bold text-blue-800 mb-2">Australia Tax Calculator</h1>
                </div>
                
                <p className="max-w-2xl text-center text-gray-500 text-lg">Calculate your individual income tax for the 2024-25 financial year with our comprehensive Australian tax calculator</p>
            </div>
        </header>
    )
}