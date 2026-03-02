import React, { useState } from "react";

export default function Gitrepo() {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleFetchRepos = async () => {
        setLoading(true);
        try {
            const response = await fetch('https://api.github.com/users/ophub/repos');
            const data = await response.json();
            console.log(data)
            if (Array.isArray(data)) {
                setRepos(data);
            }
        } catch (error) {
            console.error("Fetch error:", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="p-8 bg-blue-300 min-h-[calc(100vh-184px)]">
            <h1 className="text-4xl font-bold mb-8 text-[#161616]">GitHub Explorer</h1>
            
            <button 
                onClick={handleFetchRepos}
                disabled={loading}
                className="bg-blue-500 text-black font-bold rounded-2xl px-4 py-2 hover:bg-blue-600 hover:text-red-600 transition-all hover:translate-y-[-2px] disabled:opacity-50 disabled:cursor-not-allowed mb-10 "
            >
                {loading ? "Fetching Repos..." : "Get Started"}
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {repos.map((item) => (
                    <div key={item.id} className="bg-white p-6 rounded-2xl shadow-md border border-[#FFEAD0] flex flex-col hover:shadow-xl transition-shadow">
                        <h2 className="text-xl font-black text-[#161616] mb-2 leading-tight uppercase tracking-tight">
                            {item.name}
                        </h2>
                        <p className="text-[#4D4D4D] text-sm mb-6 flex-grow">
                            {item.description || "Explore this amazing repository directly on GitHub."}
                        </p>
                        <div className="flex items-center gap-4 mt-auto">
                           <span className="text-xs font-bold bg-[#FFF7ED] px-3 py-1 rounded text-[#161616]">
                               ★ {item.stargazers_count}
                           </span>
                           <a 
                             href={item.html_url} 
                             target="_blank" 
                             rel="noopener noreferrer" 
                             className="ml-auto text-sm font-bold underline text-[#161616]"
                           >
                             View Code
                           </a>
                        </div>
                    </div>
                ))}
            </div>

            {!loading && repos.length === 0 && (
                <div className="text-center py-20 opacity-50">
                    <p className="text-xl italic font-medium">No repositories loaded yet. Press the button to begin.</p>
                </div>
            )}
        </div>
    );
}
