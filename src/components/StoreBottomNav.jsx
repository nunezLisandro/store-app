import { NavLink } from "react-router-dom"

function StoreBottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-md pb-safe pt-2 lg:hidden bg-surface border-t border-outline-variant z-[60] shadow-lg">
      <NavLink to="/" end className={({ isActive }) => `flex flex-col items-center justify-center px-4 py-1 ${isActive ? "bg-primary-container text-on-primary-container rounded-full" : "text-on-surface-variant"}`}>
        <span className="material-symbols-outlined">home</span>
        <span className="text-[10px]" style={{ fontFamily: "Geist", fontWeight: 500 }}>Home</span>
      </NavLink>
      <NavLink to="/catalog" className={({ isActive }) => `flex flex-col items-center justify-center px-4 py-1 ${isActive ? "bg-primary-container text-on-primary-container rounded-full" : "text-on-surface-variant"}`}>
        <span className="material-symbols-outlined">storefront</span>
        <span className="text-[10px]" style={{ fontFamily: "Geist", fontWeight: 500 }}>Shop</span>
      </NavLink>
      <NavLink to="/cart" className={({ isActive }) => `flex flex-col items-center justify-center px-4 py-1 ${isActive ? "bg-primary-container text-on-primary-container rounded-full" : "text-on-surface-variant"}`}>
        <span className="material-symbols-outlined">shopping_basket</span>
        <span className="text-[10px]" style={{ fontFamily: "Geist", fontWeight: 500 }}>Cart</span>
      </NavLink>
      <NavLink to="/orders" className={({ isActive }) => `flex flex-col items-center justify-center px-4 py-1 ${isActive ? "bg-primary-container text-on-primary-container rounded-full" : "text-on-surface-variant"}`}>
        <span className="material-symbols-outlined">track_changes</span>
        <span className="text-[10px]" style={{ fontFamily: "Geist", fontWeight: 500 }}>Track</span>
      </NavLink>
    </nav>
  )
}

export default StoreBottomNav
