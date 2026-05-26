import { NavLink } from "react-router-dom"

function StoreTopbar() {
  return (
    <header className="bg-surface border-b border-outline-variant sticky top-0 z-40">
      <div className="flex justify-between items-center px-lg py-md w-full max-w-container-max mx-auto">
        <div className="flex items-center gap-xl">
          <span className="text-[24px] font-bold text-primary" style={{ fontFamily: "Geist", fontWeight: 600 }}>
            FoodStore
          </span>
          <nav className="hidden md:flex items-center gap-lg">
            <NavLink to="/" end className={({ isActive }) => `text-[12px] transition-colors ${isActive ? "text-primary font-bold" : "text-secondary hover:text-primary"}`} style={{ fontFamily: "Geist", fontWeight: 500 }}>
              Shop
            </NavLink>
            <NavLink to="/catalog" className={({ isActive }) => `text-[12px] transition-colors ${isActive ? "text-primary font-bold" : "text-secondary hover:text-primary"}`} style={{ fontFamily: "Geist", fontWeight: 500 }}>
              Categories
            </NavLink>
            <NavLink to="/orders" className={({ isActive }) => `text-[12px] transition-colors ${isActive ? "text-primary font-bold" : "text-secondary hover:text-primary"}`} style={{ fontFamily: "Geist", fontWeight: 500 }}>
              Tracking
            </NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-md">
          <NavLink to="/cart" className="p-sm text-secondary hover:text-primary transition-colors flex items-center relative">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">3</span>
          </NavLink>
          <NavLink to="/login" className="p-sm text-secondary hover:text-primary transition-colors flex items-center">
            <span className="material-symbols-outlined">person</span>
          </NavLink>
          <button className="hidden md:block bg-primary text-white px-lg py-sm rounded-lg text-[12px] hover:opacity-90 active:scale-95 transition-all" style={{ fontFamily: "Geist", fontWeight: 500 }}>
            Checkout
          </button>
        </div>
      </div>
    </header>
  )
}

export default StoreTopbar
