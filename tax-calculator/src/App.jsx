import { useState } from 'react'
import './index.css'
import Header from "./components/header";
import Footer from "./components/footer";
import Main from "./components/main-content";

function App() {
  return (
    <div className = "container mx-auto px-4 py-8 max-w-7xl bg-gradient-to-br from-slate-50 via-blue-50 to-indogo-50">
        <Header />
        <Main />
        <Footer />
    </div>
  )
}

export default App
