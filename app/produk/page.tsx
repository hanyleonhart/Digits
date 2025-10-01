import React from 'react'

export default function page() {
    return (
    <div className="min-h-screen bg-slate-900 flex items-start justify-start p-6 text-white">
      <div className="w-full max-w-lg">
        <h1 className="text-3xl mb-2">Kalkulator ۶ৎ</h1>
        <br />
        <div className="bg-slate-800 text-right text-4xl px-4 py-6 rounded-t-2xl shadow-lg">
          0
        </div>

        <div className="grid grid-cols-7 gap-3 bg-slate-800 p-4 rounded-b-2xl shadow-lg">
          <h1 className="col-span-2 flex bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-full overflow-hidden">
            <span className="flex-1 text-center py-3">Rad</span>
            <span className="w-px bg-slate-500"></span>
            <span className="flex-1 text-center py-3">Deg</span>
          </h1>

          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">x!</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">(</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">)</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">%</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">AC</h1>

          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">Inv</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">sin</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">ln</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">7</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">8</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">9</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">÷</h1>

          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">π</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">cos</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">log</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">4</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">5</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">6</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">×</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">e</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">tan</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">√</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">1</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">2</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">3</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">−</h1>

          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">Ans</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">EXP</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">xʸ</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">0</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">.</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">=</h1>
          <h1 className="bg-slate-700 hover:bg-slate-600 active:bg-slate-500 rounded-xl py-3 text-center">+</h1>
        </div>
      </div>
    </div>
  )
}
