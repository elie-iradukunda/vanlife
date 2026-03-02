import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Navbar from './component/Navbar';
import Gitrepo from './pages/Gitrepo';
import Vans from './pages/Vans';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF7ED]">
      <Navbar />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vans" element={<Vans />} />
          <Route path='/dashboard' element={<Gitrepo />}/>
        </Routes>
      </main>

      <footer className="bg-[#252525] text-[#AAAAAA] h-18 py-6 flex items-center justify-center font-medium shrink-0 mt-auto">
        &#169; 2022 #VANLIFE
      </footer>
    </div>
  );
}

export default App;
