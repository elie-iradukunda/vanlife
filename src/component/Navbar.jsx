import { Link } from "react-router-dom";    


function Navbar() {
    return (
        <nav className="h-[110px] flex items-center px-6 md:px-12 bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
            <Link className="text-black no-underline font-black text-3xl tracking-tighter mr-auto leading-none hover:scale-105 transition-transform" to="/">#VANLIFE</Link>
            <div className="flex gap-6 md:gap-10 items-center">
                <Link to="/about" className="no-underline text-gray-500 font-bold hover:text-black transition-colors">About</Link>
                <Link to="/vans" className="no-underline text-gray-500 font-bold hover:text-black transition-colors">Vans</Link>
                <Link to="/dashboard" className="bg-orange-500 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:shadow-orange-500/20 active:scale-95 transition-all">Explore</Link>
            </div>
        </nav>
    );
}
export default Navbar;