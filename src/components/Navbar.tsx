import { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        // mobile and desktop nav bar
        <>
        <header className="flex justify-between items-center m-3 rounded-full border border-[#1ea3f6] p-2">
            <Link to='/' className="text-2xl font-bold">MockX</Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-2 items-center">
                <ul className="flex gap-4">
                    <a href='#features' className="hover:text-[#1ea3f6] cursor-pointer">Features</a>
                    <a href='#how' className="hover:text-[#1ea3f6] cursor-pointer">How it works</a>
                </ul>
                <Link to="/generate" className="bg-[#1ea3f6] text-white px-4 py-2 rounded-full hover:bg-[#1890e0] transition-colors">Get started</Link>
            </nav>
            
            {/* Mobile Menu Button */}
            <button 
                className="md:hidden flex flex-col justify-center items-center"
                onClick={toggleMenu}
                aria-label="Toggle menu"
            >
                <span className={`block w-6 h-0.5 bg-black mb-1.5 transition-transform ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-black mb-1.5 transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`block w-6 h-0.5 bg-black transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
        </header>

        {/* Mobile Menu */}
        <div className={`md:hidden ${isMenuOpen ? 'block' : 'hidden'} bg-white shadow-lg rounded-lg mx-3 p-4 absolute z-10 left-0 right-0`}>
            <ul className="flex flex-col gap-4 mb-4">
                <li className="hover:text-[#1ea3f6] cursor-pointer">Features</li>
                <li className="hover:text-[#1ea3f6] cursor-pointer">How it works</li>
            </ul>
            <Link to="/generate" className="block text-center bg-[#1ea3f6] text-white px-4 py-2 rounded-full hover:bg-[#1890e0] transition-colors">Get started</Link>
        </div>
        </>
    )
}

export default Navbar