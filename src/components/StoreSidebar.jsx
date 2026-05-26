import { NavLink } from "react-router-dom"

function StoreSidebar() {
  return (
    <aside className="hidden lg:flex flex-col h-full w-[280px] p-md gap-base bg-inverse-surface text-secondary-fixed-dim/70 shadow-xl fixed">
      <div className="mb-xl px-md">
        <div className="text-[24px] font-bold text-white" style={{ fontFamily: "Geist", fontWeight: 600 }}>FoodStore</div>
        <div className="text-xs opacity-60">Premium Ingredients</div>
      </div>
      <nav className="flex flex-col gap-sm flex-1">
        {[
          { to: "/", icon: "home", label: "Home" },
          { to: "/catalog", icon: "grid_view", label: "Catalog" },
          { to: "/orders", icon: "local_shipping", label: "Orders" },
          { to: "/profile", icon: "person", label: "Account" },
        ].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-md p-md rounded-lg text-[12px] transition-all ${
                isActive
                  ? "text-primary-fixed border-l-4 border-primary-container bg-on-secondary-fixed-variant/20"
                  : "hover:bg-on-secondary-fixed-variant/10 hover:text-white"
              }`
            }
            style={{ fontFamily: "Geist", fontWeight: 500 }}
          >
            <span className="material-symbols-outlined">{item.icon}</span> {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto border-t border-white/10 pt-md space-y-1">
        {[
          { to: "/settings", icon: "settings", label: "Settings" },
          { to: "/support", icon: "help", label: "Support" },
        ].map((item) => (
          <NavLink key={item.to} to={item.to} className="flex items-center gap-md p-md rounded-lg hover:bg-on-secondary-fixed-variant/10 hover:text-white transition-all text-[12px]" style={{ fontFamily: "Geist", fontWeight: 500 }}>
            <span className="material-symbols-outlined">{item.icon}</span> {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  )
}

export default StoreSidebar
