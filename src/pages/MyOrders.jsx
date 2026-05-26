import StoreTopbar from "../components/StoreTopbar"
import StoreSidebar from "../components/StoreSidebar"
import StoreBottomNav from "../components/StoreBottomNav"

const orderHistory = [
  { id: "#FS-881204", date: "Oct 24, 2023", status: "Delivered", statusClass: "bg-green-100 text-green-700", total: "$124.90" },
  { id: "#FS-879942", date: "Oct 18, 2023", status: "Delivered", statusClass: "bg-green-100 text-green-700", total: "$56.20" },
  { id: "#FS-875510", date: "Oct 12, 2023", status: "Cancelled", statusClass: "bg-error-container text-error", total: "$89.00" },
]

function MyOrders() {
  return (
    <div className="min-h-screen bg-background pb-[80px]">
      <StoreTopbar />
      <div className="max-w-container-max mx-auto flex min-h-[calc(100vh-72px)]">
        <StoreSidebar />
        <main className="flex-1 lg:ml-[280px] p-md md:p-xl pb-[100px] lg:pb-xl">
          <div className="max-w-4xl mx-auto">
            <header className="mb-xl">
              <h1 className="text-[30px] font-bold text-on-surface mb-xs" style={{ fontFamily: "Geist", fontWeight: 600, letterSpacing: "-0.01em" }}>Track Your Order</h1>
              <p className="text-secondary text-[16px]">Stay updated on your premium culinary ingredients.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg mb-xxl">
              <div className="md:col-span-2 bg-white rounded-xl border border-outline-variant p-lg shadow-sm">
                <div className="flex justify-between items-center mb-xl">
                  <div>
                    <span className="text-[12px] text-primary uppercase tracking-wider" style={{ fontFamily: "Geist", fontWeight: 500 }}>Active Order</span>
                    <h2 className="text-[24px] mt-1" style={{ fontFamily: "Geist", fontWeight: 600 }}>#FS-882190</h2>
                  </div>
                  <div className="text-right">
                    <span className="bg-primary/10 text-primary px-md py-1 rounded-full text-[12px]" style={{ fontFamily: "Geist", fontWeight: 500 }}>In Transit</span>
                    <p className="text-secondary text-xs mt-1">Est. Delivery: Today, 6:00 PM</p>
                  </div>
                </div>

                <div className="relative flex justify-between mb-xl">
                  <div className="absolute top-5 left-0 w-full h-[2px] bg-surface-container-highest z-0"></div>
                  <div className="absolute top-5 left-0 w-3/4 h-[2px] bg-primary z-0"></div>
                  {[
                    { icon: "check_circle", label: "Pending", filled: true },
                    { icon: "restaurant", label: "Preparing", filled: true },
                    { icon: "local_shipping", label: "Shipped", active: true },
                    { icon: "home", label: "Delivered", filled: false },
                  ].map((step, i) => (
                    <div key={i} className="relative z-10 flex flex-col items-center gap-sm">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.active ? "bg-primary text-white border-4 border-white shadow-md" : step.filled ? "bg-primary text-white" : "bg-surface-container-highest text-secondary-fixed-dim"}`}>
                        <span className="material-symbols-outlined text-sm" style={step.filled ? { fontVariationSettings: "'FILL' 1" } : {}}>{step.icon}</span>
                      </div>
                      <span className={`text-[12px] ${step.active ? "text-primary font-bold" : "text-on-surface"}`} style={{ fontFamily: "Geist", fontWeight: 500 }}>{step.label}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl overflow-hidden h-[200px] relative bg-slate-100">
                  <img className="w-full h-full object-cover grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ6qUTwhDCqJYoiNslsdFdf8gMDgNh82CHZDN_U3wbi5eCh89fJ9P12wopaFzIu6oSXDvaTU6CuDU11ozPVm9yh83Kdoze5bcnynjY9fk2WuwH2V3cvTxT3P7blsxha18w-h1nNhWI-i_DWdSHtSLW0bpXlb0QRzbTLrF__NOqtmpZKPd9EJhC86-y4K0-lHvWS-F52v-cXA89Bq-8Epmmc2T_A-f-9i2hyOILWmqiw3g6tLdO5nxilN5wjMqwyqnI3jy9QFLFzFU" alt="Map" />
                  <div className="absolute top-1/2 left-1/3 transform -translate-x-1/2 -translate-y-1/2 bg-primary text-white p-2 rounded-full shadow-lg border-2 border-white">
                    <span className="material-symbols-outlined">delivery_dining</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-outline-variant p-lg shadow-sm flex flex-col">
                <h3 className="text-[24px] mb-md" style={{ fontFamily: "Geist", fontWeight: 600 }}>Summary</h3>
                <div className="space-y-md flex-1">
                  {[
                    { name: "Artisan Salad Mix", qty: "Qty: 2 — $24.00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTjEgPrkQuU1GoA0oe-9dPkMEbvJU_1oTTtzqJ6-tEjorl5_h7O8cnk2IS1BlH61hG37CK437sZj6RFN_Nc7L93fm85EMwF6AuPV6maPLKwpVPUZcIzbzVZA2NfOWxCJYXU2BiUtLxhF3qDJIzZ-KEnno-xm3714uNMFBjKKpuo-UHUeCNZ3PAnpJ4UajOLNc-KlC2PEH8BDpSyG7gPRwjXRiFd2E_scttAwPlWVqxTFPwM58L1Cgg2mYr3Q96txGSYrtb5TMtKhE" },
                    { name: "Quinoa Bowl", qty: "Qty: 1 — $18.50", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4TaKRtdHFSF9ml_eGSBs0-rDITZY2mznksBdihRWz-yVQCRpoI48Hikb9jDmYdpSttH4QOxRmAcBZL0J1c5kRHMENSB-ZN6mZY9fx1p7DDcPQLcCJIS0uHlJIAOv7rJzrMhZcGkvDb_mp-B2hJeeP5EfLwXdQj41NDSPiXoDp5T4HgY1-PU6k_wWABZEaZdqNm8_kIyCQfpU1l7ytXeEy-j4oEYKWmoI_QT3dPVeL96Ll5QcL0kc2RoAxRWN2gBQCt2yzqkJOfJk" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-md">
                      <div className="w-12 h-12 rounded-lg bg-surface-container overflow-hidden shrink-0">
                        <img className="w-full h-full object-cover" src={item.img} alt={item.name} />
                      </div>
                      <div className="flex-1">
                        <p className="text-[12px] text-on-surface" style={{ fontFamily: "Geist", fontWeight: 500 }}>{item.name}</p>
                        <p className="text-xs text-secondary">{item.qty}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="pt-md border-t border-outline-variant mt-md space-y-1">
                  <div className="flex justify-between text-[14px]" style={{ fontFamily: "Geist" }}>
                    <span className="text-secondary">Subtotal</span>
                    <span className="text-on-surface">$42.50</span>
                  </div>
                  <div className="flex justify-between text-[14px]" style={{ fontFamily: "Geist" }}>
                    <span className="text-secondary">Delivery</span>
                    <span className="text-on-surface">$5.00</span>
                  </div>
                  <div className="flex justify-between font-bold text-on-surface">
                    <span>Total</span>
                    <span>$47.50</span>
                  </div>
                </div>
              </div>
            </div>

            <section>
              <div className="flex justify-between items-end mb-lg">
                <h3 className="text-[24px]" style={{ fontFamily: "Geist", fontWeight: 600 }}>Order History</h3>
                <button className="text-primary text-[12px] hover:underline" style={{ fontFamily: "Geist", fontWeight: 500 }}>View All</button>
              </div>
              <div className="bg-white rounded-xl border border-outline-variant overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-surface-bright border-b border-outline-variant">
                      {["Order ID", "Date", "Status", "Total", ""].map((h, i) => (
                        <th key={i} className="p-md text-[12px] text-secondary uppercase" style={{ fontFamily: "Geist", fontWeight: 500 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant">
                    {orderHistory.map((order, i) => (
                      <tr key={i} className="hover:bg-surface-container-low transition-colors cursor-pointer group">
                        <td className="p-md text-[13px] text-on-surface" style={{ fontFamily: "JetBrains Mono, monospace" }}>{order.id}</td>
                        <td className="p-md text-[14px] text-secondary">{order.date}</td>
                        <td className="p-md">
                          <span className={`inline-flex items-center gap-1 px-md py-0.5 rounded-full text-[12px] ${order.statusClass}`} style={{ fontFamily: "Geist", fontWeight: 500 }}>
                            <span className="material-symbols-outlined text-[14px]">{order.status === "Delivered" ? "check_circle" : "cancel"}</span> {order.status}
                          </span>
                        </td>
                        <td className="p-md text-[14px] font-bold text-on-surface">{order.total}</td>
                        <td className="p-md text-right">
                          <span className="material-symbols-outlined text-secondary group-hover:text-primary">chevron_right</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </main>
      </div>
      <StoreBottomNav />
    </div>
  )
}

export default MyOrders
