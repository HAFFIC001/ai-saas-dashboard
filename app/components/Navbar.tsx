export default function Navbar() {
    return (
      <nav className="w-full h-24 bg-white border-b border-gray-200 flex items-center justify-between px-8">
  
        <h1 className="text-4xl font-bold text-gray-800">
          AI Dashboard
        </h1>
  
        <div className="flex items-center gap-5">
  
          <input
            type="text"
            placeholder="Search..."
            className="bg-gray-100 border border-gray-300 rounded-2xl px-5 py-3 text-gray-800 placeholder-gray-500 outline-none"
          />
  
          <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center text-white text-xl font-bold">
            A
          </div>
  
        </div>
  
      </nav>
    );
  }