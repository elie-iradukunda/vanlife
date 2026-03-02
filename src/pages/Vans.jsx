import React, { useState, useEffect } from "react"
import { Link,Navigate } from "react-router-dom"

export default function Vans() {
    const [vans, setVans] = useState([])
    const [loading, setLoading] = useState(false)

   
    const fetchVans = async () => {
        setLoading(true)
        try {
            const response = await fetch(
                "https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/all-vehicles-model/records?limit=20"
            )
            const data = await response.json()
            console.log("Vehicle Data fetched:", data.results)
           
            setVans(data.results || [])
        } catch (error) {
            console.error("Error fetching vans:", error)
        } finally {
            setLoading(false)
        }
    }

  
    useEffect(() => {
        fetchVans()
    }, [])

    return (
        <div className="p-8 bg-blue-50 min-h-full">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-4xl font-black text-blue-900 uppercase tracking-tighter">Explore Our Vans</h1>
                <button 
                    onClick={fetchVans} 
                    className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-blue-700 transition-all active:scale-95"
                >
                    Refresh List
                </button>
            </div>
            
            {loading ? (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mb-4"></div>
                    <p className="text-blue-600 font-bold text-lg">Loading Vans waiting for you...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {vans.map((van, index) => (
                        <div key={index} className="bg-yellow-400">
                            <div className="h-48 bg-blue-600 flex items-center justify-center relative overflow-hidden">
                                <span className="text-7xl text-7xl group-hover:scale-125 transition-transform">🚐▶️</span>
                                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-4 py-1 rounded-full text-white text-xs font-bold font-mono">
                                    {van.fueltype1}
                                </div>
                                <div className="text-blue-800 font-bold">
                                    {van.year}
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h2 className="text-2xl font-black text-blue-900 leading-tight">{van.make}</h2>
                                        <p className="text-blue-500 font-bold text-sm">{van.model}</p>
                                    </div>
                                    <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-2 py-1 rounded uppercase tracking-widest">
                                        {van.fueltype1}
                                    </span>
                                </div>
                                
                                <div className="space-y-2 mb-6">
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-400 font-bold uppercase">Class</span>
                                        <span className="text-blue-800 font-black">{van.vclass?.split(' ')[0]}</span>
                                    </div>
                                    <div className="flex justify-between text-xs">
                                        <span className="text-gray-400 font-bold uppercase">Drive</span>
                                        <span className="text-blue-800 font-black">{van.drive}</span>
                                    </div>
                                </div>

                                

                                <button className="w-full bg-blue-900 text-white font-black py-4 rounded-2xl hover:bg-blue-800 transition-colors shadow-xl shadow-blue-200 uppercase tracking-widest text-sm">
                                    Rent Now
                                </button>
                                
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {!loading && vans.length === 0 && (
                <div className="text-center py-20 bg-white rounded-3xl shadow-inner border-4 border-dashed border-blue-200">
                    <p className="text-2xl font-black text-blue-300 uppercase">No vans found in this region</p>
                </div>
            )}
        </div>
    )
}
