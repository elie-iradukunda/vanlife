import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Home = () => {
    const [repos, setRepos] = useState(null);

    const fetchRepos = async () => {
        try {
            const response = await axios.get(
                "https://api.github.com/search/repositories?q=vanlife"
            );
            setRepos(response.data.items.slice(0, 6)); // Taking top 6 for the home page
        } catch (error) {
            console.error("Error fetching repos:", error);
        }
    };

    useEffect(() => {
        fetchRepos();
    }, []);
    return (
        <div className="flex flex-col">
            {/* HERO SECTION */}
            <section className="relative h-[85vh] flex items-center justify-center text-center px-6 overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear scale-110 hover:scale-100"
                    style={{ 
                        backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=1600')" 
                    }}
                />
                
                <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                    <h1 className="text-5xl md:text-7xl font-black text-white leading-tight uppercase tracking-tighter drop-shadow-2xl animate-in fade-in slide-in-from-bottom-6 duration-1000">
                        You got the travel plans,<br />
                        <span className="text-orange-400">we got the travel vans.</span>
                    </h1>
                    <p className="text-xl md:text-2xl font-semibold text-gray-200 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 delay-300 duration-1000">
                        Add adventure to your life by joining the #vanlife movement. Rent the perfect van to make your perfect road trip.
                    </p>
                    <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-10 delay-500 duration-1000 items-center">
                        <Link 
                            to="/vans" 
                            className="bg-orange-500 text-white font-bold py-5 px-10 rounded-2xl text-xl shadow-2xl shadow-orange-500/30 hover:bg-orange-600 transition-all hover:scale-105 active:scale-95"
                        >
                            Find your van
                        </Link>
                        <Link 
                            to="/about" 
                            className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white font-bold py-5 px-10 rounded-2xl text-xl hover:bg-white/20 transition-all hover:scale-105 active:scale-95"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section className="py-24 bg-orange-50 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase">Modern Comfort on Wheels</h2>
                        <div className="w-24 h-2 bg-orange-500 mx-auto rounded-full" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 bg-blue-600">
                        {[
                            { title: "Fully Equipped", desc: "Our vans come with everything you need: beds, kitchenettes, and high-tech safety features.", icon: "🍳" },
                            { title: "Unlimited Freedom", desc: "Drive wherever the road takes you. No boundaries, no stress, just you and the open road.", icon: "🛣️" },
                            { title: "24/7 Support", desc: "We are with you every step of the way. Dedicated roadside assistance and customer care.", icon: "☎️" }
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-white p-10 rounded-[3rem] shadow-xl border-4 border-white hover:border-orange-200 transition-all group hover:scale-105">
                                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform">{feature.icon}</div>
                                <h3 className="text-2xl font-black text-gray-900 mb-4">{feature.title}</h3>
                                <p className="text-gray-600 font-medium leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* GITHUB REPO EXPLORER SECTION */}
            <section className="py-24 bg-white px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div className="space-y-4">
                            <h2 className="text-4xl md:text-5xl font-black text-gray-900 uppercase">Community Explorer</h2>
                            <p className="text-gray-500 font-bold max-w-xl">
                                Discover popular open-source projects built by our vanlife community members.
                            </p>
                        </div>
                        <Link to="/dashboard" className="text-orange-500 font-bold hover:underline flex items-center gap-2">
                            View All Projects →
                        </Link>
                    </div>

                    {!repos ? (
                        <div className="flex justify-center items-center py-20">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {repos.map((repo) => (
                                <div key={repo.id} className="bg-orange-50 p-8 rounded-[2.5rem] border-2 border-transparent hover:border-orange-200 transition-all group flex flex-col">
                                    <div className="flex items-center gap-4 mb-6">
                                        <img 
                                            src={repo.owner.avatar_url} 
                                            alt={repo.owner.login} 
                                            className="w-14 h-14 rounded-2xl shadow-lg border-2 border-white"
                                        />
                                        <div>
                                            <h3 className="text-xl font-black text-gray-900 line-clamp-1">{repo.name}</h3>
                                            <Link to={`/users/user/${repo.owner.login}`} className="text-orange-600 font-bold text-xs hover:underline">@{repo.owner.login}</Link>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm font-medium mb-8 flex-grow line-clamp-3">
                                        {repo.description || "An amazing project shared with the community."}
                                    </p>
                                    <div className="flex items-center justify-between mt-auto">
                                        <div className="flex items-center gap-4">
                                            <span className="text-xs font-bold text-gray-400 capitalize">★ {repo.stargazers_count}</span>
                                            <span className="text-xs font-bold text-gray-400">{repo.language || "Unknown"}</span>
                                        </div>
                                        <Link to={`/repo-detail/${repo.name}/${repo.owner.login}`}>
                                            <button className="bg-white text-orange-600 font-black py-2 px-6 rounded-full text-xs shadow-sm group-hover:bg-orange-600 group-hover:text-white transition-all transform group-hover:scale-105 active:scale-95">
                                                Explore
                                            </button>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CALL TO ACTION */}
            <section className="bg-gray-900 py-20 px-6">
                <div className="max-w-5xl mx-auto bg-orange-500 rounded-[3rem] p-12 md:p-20 text-center space-y-8 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-1000" />
                    <h2 className="text-4xl md:text-6xl font-black text-white uppercase leading-tight">Your Destination is Waiting.</h2>
                    <p className="text-xl md:text-2xl font-bold text-orange-100 max-w-lg mx-auto">
                        Don't let your dream trip wait any longer. Your van is ready and waiting.
                    </p>
                    <Link 
                        to="/vans" 
                        className="inline-block bg-gray-900 text-white font-black py-6 px-12 rounded-3xl text-xl hover:bg-black transition-all shadow-xl"
                    >
                        Rent Your Van Now
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
