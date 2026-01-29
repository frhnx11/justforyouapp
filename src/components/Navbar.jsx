export default function Navbar({ onMenuClick }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40">
      <div className="mx-4 mt-4 px-5 py-3 bg-white/70 backdrop-blur-xl rounded-2xl shadow-sm border border-white/80">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <img
            src="/logo1.png"
            alt="Just For You"
            className="h-8 w-8 object-contain"
          />

          {/* Hamburger Menu */}
          <button
            onClick={onMenuClick}
            className="p-2.5 -mr-1 rounded-xl hover:bg-slate-100/80 active:bg-slate-200/80 transition-colors"
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span className="w-full h-[2px] bg-slate-600 rounded-full"></span>
              <span className="w-4 h-[2px] bg-slate-600 rounded-full"></span>
              <span className="w-full h-[2px] bg-slate-600 rounded-full"></span>
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
}
