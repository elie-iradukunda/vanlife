import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
    return (
        <div className="bg-[#FFF7ED]">
            <img 
                src="https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=1470&ixlib=rb-4.0.3" 
                className="w-full h-64 object-cover" 
                alt="Man sitting on a camper van under the stars"
            />
            <div className="p-8">
                <h1 className="text-3xl font-bold leading-tight mb-6">Don't squeeze in a sedan when you could relax in a van.</h1>
                <p className="font-medium mb-4 leading-relaxed">
                  Our mission is to enliven your road trip with the perfect travel van rental. 
                  Our vans are recertified before each trip to ensure your travel plans can go off without a hitch.
                  (Hitch costs extra 😉)
                </p>
                <p className="font-medium mb-8 leading-relaxed">
                  Our team is full of vanlife enthusiasts who know firsthand the magic of touring the world on 4 wheels.
                </p>
                
                <div className="bg-[#FFCC8D] p-8 rounded">
                    <h2 className="text-2xl font-bold mb-6">Your destination is waiting.<br />Your van is ready.</h2>
                    <Link className="inline-block bg-[#161616] text-white no-underline px-6 py-3 rounded-xl font-bold transition hover:translate-y-[-2px]" to="/vans">Explore our vans</Link>
                </div>
            </div>
        </div>
    );
}
