import React from 'react'
import Navbar from '../Navbar/page';

export default function page() {
  return (
    <div>
        <Navbar/>
  <div className="bg-[#EF88AD] h-1000 w-full"> 
  <div className='p-8 '>
      <h2 className="font-bold text-white text-2xl mt-0.5">Dashboard Monitoring Jaringan</h2>
      <p className="font-light text-sm text-white">Status Koneksi internet dan perangkat lokal secara real-time</p>
  </div>

  
      <div className="p-1 ml-5">
        <div className="bg-[#A53860] h-20 w-323 rounded-md flex items-center shadow">
        <h1 className="text-white font-bold ml-4 ">Rentang IP Lokal (CDIR):</h1>
        <div className="bg-[#B03052] h-13 w-50 rounded-md ml-4 flex items-center justify-center ">
            <h2 className="font-bold text-white">56756</h2>
        </div>

        <div className="bg-[#670D2F] h-13 w-50 rounded-md ml-3 flex items-center justify-center ">
            <h2 className="font-bold text-white">🔍︎   Mulai Scan Lokal</h2>
        </div>
        </div>
      </div>

       {/* STATUS INTERNET */}
      <div className='flex'>
        <div className="p-1 ml-5">
            <div className="bg-[#1C352D] h-32 w-76 rounded-md flex items-center ">
                <div className="bg-gray-800 h-18 w-18 rounded-full mt-0.5 ml-5 shadow flex justify center items-center">
                    <h1 className="text-4xl ml-3 mt-1 ">🌐</h1>
                </div>
                <div>
                <p className="text-[#A2AF9B] pl-2">Status Internet</p>
                <h2 className="text-[#08CB00] text-3xl font-bold ml-2 ">Online</h2>
            </div>

                </div>
        </div>

        {/* Latensi Internet */}
        <div className="p-1 ml-5">
           <div className="bg-[#A53860] h-32 w-75 rounded-md flex items-center ">
                <div className="bg-gray-800 h-18 w-18 rounded-full mt-0.5 ml-5 shadow flex justify center items-center">
                    <h1 className="text-4xl ml-5 top-0.5 text-white">ᯤ</h1>
                </div>
                <div>
                <p className="text-[#A2AF9B] pl-2">Latensi Internet</p>
                <h2 className="text-white text-3xl font-bold ml-2 ">48 ms</h2>
            </div>
                </div>
        </div>

        {/* PACKET LOSS */}
         <div className="p-1 ml-5">
            <div className="bg-[#A53860] h-32 w-75 rounded-md flex items-center ">
                {/*  */}
                <div className="bg-gray-800 h-18 w-18 rounded-full mt-0.5 ml-5 shadow flex justify center items-center">
                    <h1 className="text-4xl ml-3 top-3 text-white">⚠️</h1>
                </div>
                <div>
                <p className="text-[#A2AF9B] pl-2">Packet Loss</p>
                <h2 className="text-white text-3xl font-bold ml-2 ">48 ms</h2>
            </div>
                </div>
        </div>

        {/* Perangkat Lokal Aktif */}
         <div className="p-1 ml-5">
            <div className="bg-[#A53860] h-32 w-76 rounded-md flex items-center ">
                <div className="bg-gray-800 h-18 w-18 rounded-full mt-0.5 ml-5 shadow flex justify center items-center">
                    <h1 className="text-4xl ml-3 top-2 text-white">🛰️</h1>
                </div>
                <div>
                <p className="text-[#A2AF9B] pl-2">Perangkat Lokal Aktif</p>
                <h2 className="text-white text-3xl font-bold ml-2 ">48 ms</h2>
            </div>
                </div>
        </div>
      </div>
      <div>

        <div className='flex'>
            {/* KOTAK BESAR */}
    <div className="ml-1 p-6">
        <div className="bg-[#A53860] h-140 w-215 rounded-md">
            <h1 className="text-white text-2xl font-semibold ml-2 p-3">Member Marie Aristocats Imut ⚞ • ⚟</h1>
            <img src="/Asset/Aristocats.png" className="ml-5 mt-1 rounded-md"></img>
        </div>
    </div>

    {/* KOTAK KECIL */}
    <div className=" p-6">
        <div className="bg-[#A53860] h-140 w-95 rounded-md">
            <h1 className="text-white text-2xl font-bold ml-2 p-3">Aristocat's Member</h1>
            <p className="text-white 2xl ml-2 p-3">ִ🐇  Marie Aristocats</p>
        </div>
    </div>

        </div>
        <div>
            <div className="ml-4 p-3">
            <div className="bg-[#A53860] h-25 w-323 rounded-md">

            </div>
            </div>
        </div>
      </div>
  </div>

    </div>
  )
}

