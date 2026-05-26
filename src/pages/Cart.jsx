import StoreTopbar from "../components/StoreTopbar"
import StoreSidebar from "../components/StoreSidebar"
import StoreBottomNav from "../components/StoreBottomNav"

const cartItems = [
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBa7C3vjgqUPYmIqn7sPnuVsjXa-5ucAvMk5F_Tm1Abi-GjlOWiwebeQSoIDel8v1rV-tZmVNuKB09XcZP2h7yYlVsVpqpnsjuUvoe03KTiQXsU6lhe8d_VG-utNfV3Gh_OQ0flnFk_LnIcjVYcQORfKg_WnPVTeGtY2MSr-MWKj4ailDFxpttz_tYag3B-WEFDoMYwH34DR6Wi0wZBIsXjhNnm-zVlBPRoW87aUDPlPB5Oqgpw5y_z4BiMEc7n34HuR2dvllz5l5o", name: "Artisanal Heirloom Salad", source: "Local Organic Farms", price: "$18.50" },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNVOJiJ0ksP0LfH1k5OPJY5TVToNw21hoF5AXr7z_sLFmHTGPuo4FjMUQwy2nmNGwt2sn2PpThAYaZGWmSzGDxonYtL6SV80mCrkxaJvUHAzR856uBvcV44uYE6jkyQ3Z5Z0cNFxlTmPzJXctdSP5pSLY3T9vbCu5ThnIIgBsTheSuAxdsghLn98KjIYsuPt9pMHi1y03dscji9RLMvD_KQOLUolueiHEy7C8F4Zeobx1WqAcM9FiAR9TH44KdAWgHVVHlDBw393o", name: "Signature Wagyu Burger", source: "Premium Grass-fed Beef", price: "$24.00" },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBbzvNpX_ebi2LPB1M1BA1SQ8JYmw4idbeRWnMuBLg2uA7jSxiCtha1Dju6fO7IQjyuoNddCVKovqz8r2mYLppMm-JuXOe0oNSRu4BLgXEERmCwl8vwUk_XdFVYH_CMgfLAyM7uv6UabKqxEPkc4ckJhNkVbAuLJVBguIBrq8-NjhysuaDvsVyBBOebs0BNOg7SwJoERR7zxNNgHqU5-efxIjVSQQ4jP-vNX4cmegTZrsRNqGXp-q4x7sUhdagvFl6APKUQ3SbKhI0", name: "Superfood Harvest Bowl", source: "Vegan & Gluten-Free", price: "$16.90" },
]

function Cart() {
  const subtotal = 59.40, delivery = 4.50, taxes = 3.20, total = 67.10
  return (
    <div className="min-h-screen bg-background pb-[100px]">
      <StoreTopbar />
      <div className="max-w-container-max mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-72px)]">
        <StoreSidebar />
        <main className="flex-1 lg:ml-[280px] pt-[80px] pb-[100px] lg:pr-xl px-md mx-auto w-full">
          <div className="flex flex-col lg:flex-row gap-xl mt-lg">
            <div className="flex-grow space-y-md">
              <div className="flex items-center justify-between mb-lg">
                <h2 className="text-[30px] font-bold text-on-surface" style={{ fontFamily: "Geist", fontWeight: 600, letterSpacing: "-0.01em" }}>Shopping Cart</h2>
                <span className="text-secondary text-[12px]" style={{ fontFamily: "Geist", fontWeight: 500 }}>{cartItems.length} Items</span>
              </div>
              {cartItems.map((item, i) => (
                <div key={i} className="bg-surface rounded-xl p-md border border-outline-variant flex flex-col sm:flex-row gap-md hover:shadow-sm transition-shadow">
                  <div className="w-full sm:w-32 h-32 rounded-lg overflow-hidden flex-shrink-0 bg-surface-container">
                    <img className="w-full h-full object-cover" src={item.img} alt={item.name} />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-[24px] text-on-surface" style={{ fontFamily: "Geist", fontWeight: 600 }}>{item.name}</h3>
                        <p className="text-secondary text-[14px] mt-xs">{item.source}</p>
                      </div>
                      <span className="text-[24px] text-primary" style={{ fontFamily: "Geist", fontWeight: 600 }}>{item.price}</span>
                    </div>
                    <div className="flex items-center justify-between mt-md sm:mt-0">
                      <div className="flex items-center bg-surface-container rounded-lg border border-outline-variant p-1">
                        <button className="w-8 h-8 flex items-center justify-center text-primary hover:bg-primary-container/20 rounded transition-colors">
                          <span className="material-symbols-outlined text-[18px]">remove</span>
                        </button>
                        <span className="px-md text-[13px] font-bold" style={{ fontFamily: "JetBrains Mono, monospace" }}>01</span>
                        <button className="w-8 h-8 flex items-center justify-center text-primary hover:bg-primary-container/20 rounded transition-colors">
                          <span className="material-symbols-outlined text-[18px]">add</span>
                        </button>
                      </div>
                      <button className="flex items-center gap-xs text-error text-[12px] hover:bg-error-container/10 px-md py-sm rounded-lg transition-all" style={{ fontFamily: "Geist", fontWeight: 500 }}>
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <aside className="w-full lg:w-[400px]">
              <div className="sticky top-[100px] bg-surface rounded-xl border border-outline-variant p-xl shadow-xl">
                <h3 className="text-[24px] text-on-surface mb-lg" style={{ fontFamily: "Geist", fontWeight: 600 }}>Order Summary</h3>
                <div className="space-y-md border-b border-outline-variant pb-lg mb-lg">
                  <div className="flex justify-between items-center text-secondary text-[16px]">
                    <span>Subtotal</span>
                    <span className="text-on-surface font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-secondary text-[16px]">
                    <span className="flex items-center gap-xs">Delivery Fee <span className="material-symbols-outlined text-[16px]">info</span></span>
                    <span className="text-on-surface font-medium">${delivery.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-secondary text-[16px]">
                    <span>Taxes</span>
                    <span className="text-on-surface font-medium">${taxes.toFixed(2)}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center mb-xl">
                  <span className="text-[24px] text-on-surface" style={{ fontFamily: "Geist", fontWeight: 600 }}>Total</span>
                  <span className="text-[48px] text-primary font-bold" style={{ fontFamily: "Geist", fontWeight: 700, letterSpacing: "-0.02em" }}>${total.toFixed(2)}</span>
                </div>
                <div className="space-y-md">
                  <div className="flex items-center gap-sm p-md bg-surface-container-low rounded-lg border border-outline-variant/50 mb-lg">
                    <span className="material-symbols-outlined text-tertiary">local_shipping</span>
                    <span className="text-[12px] text-on-surface-variant" style={{ fontFamily: "Geist", fontWeight: 500 }}>Arrives in 25-40 mins</span>
                  </div>
                  <button className="w-full py-md px-lg bg-primary text-white text-[24px] rounded-lg shadow-lg hover:opacity-90 active:scale-[0.98] transition-all flex items-center justify-center gap-md" style={{ fontFamily: "Geist", fontWeight: 600 }}>
                    Finalizar Compra
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                  <p className="text-center text-secondary text-[12px] mt-md" style={{ fontFamily: "Geist", fontWeight: 500 }}>
                    By placing your order, you agree to our <a className="underline hover:text-primary" href="#">Terms of Service</a>.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
      <StoreBottomNav />
    </div>
  )
}

export default Cart
