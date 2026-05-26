import StoreTopbar from "../components/StoreTopbar"
import StoreSidebar from "../components/StoreSidebar"
import StoreBottomNav from "../components/StoreBottomNav"

const products = [
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDF9JShopD9FHJLlfZ_3A5bdEq2ZbB0-ZoA9wJf4sau_Bnai1DalRzqeh0-0ti4ydQGCRfohel3D_tAbQUDGWScGDxf_CtAPfb7jKHSVhnkzNsxRdKNSl02AOBOV1a2kKBoIDYnOVePoaFOSu7RxQfLuNo83EyIX-TeHuTdXZ0nrEBmcZCw49F4ttEG5YswFg_HMp4z6FWMI5a0BIiUUBQfGT19qMdKZii5EjPnib1aDmj0QwRtN8WTX_ZdwbsdOY5dHoJauu1-89c", name: "Gourmet Truffle Burger", price: "$24.00", desc: "Aged wagyu beef, black truffle aioli, and caramelized balsamic onions on a gold-leaf brioche." },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_fCvIba4i-WQXcoqYsqf_HSZDk8kOfXZAQU4-nm6ZH5OUt_7i1tERegLlPRilHO_4ed2P6GoxVEGpI_FdE7AhUxzlL4WS8QhMFxcann1rCkv3najlJQs6Aq2KKWDAchcNv8nCicirIO6mLdmX4aP08K8aSQ8h9esMA2VAJpy6gO7oHQKaftbWqNyM2MQAG99rlBxSMvEKy_EV-w_u9YaiAdgA99a5wP7_sl04sSL7Tiq1cOXRi7EXMqWqKU-bPzHlpeAbHvYY8fM", name: "Harvest Salad", price: "$18.50", desc: "Locally sourced organic kale, honey-roasted seeds, and imported feta with lemon tahini." },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTP_TGQMMc00Se-eTB4LHiFYfvGNK5v06BVory--IZMFYsns2fxZ9fvXQdCJ_G2mYHsV23ZnRNDR1YhMDQEtzQ1VnZRBpfmRA1wQDN11TqsCe1-_4y-_SmXsknP9P5a6lwCkILg5qV-EsCa_39QZP0JEq7Gu7QIUI50XQsgxr1XofFF3J4h9Bgk3M2x4Pc5y5GZ0Bcp1X5q7JY5FOTIQoGRnJouwk231b2eOwy_kocn5ILjux8Kn31mqDhHSBtLzqTV6Kb1AUtXUw", name: "Dark Tiramisu", price: "$12.00", desc: "Authentic Italian mascarpone with 70% dark cocoa and single-origin espresso." },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlTJ_WqZqZXTAICJpLy-J-5zEzYrwUreZ6dGTi8v0mZ3ItAvq5-74I49KFc_MsKI2yn3tpVkTe14l5Gm4ooBA103S0WXya2zo33EEDpDxHzyKmRG2GmuFvLKkxtpV5ntK0zyByk6C_roTQewo-7LKPJ8xeHzLMYsGxPgXTT6NcBqDD6TbxEmFLeDxcCiOEW2aAi6f1Vzo_ARnq87PfCbAMfzn4gG_W52KM-hChs0BHBNtlRwy61cjpGZ2MmoEay6fXeLa8l4SlRpw", name: "Cold Brew Tonic", price: "$7.50", desc: "18-hour cold brew infused with organic tonic and citrus zest." },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuApK0yE9QdwEiXKp8Xj07MlrtzjqdT_5slEeCjr7ae4vyuQLfuuUG-7wAP6XC-wdn27PA7Aq8mS6yZxBnfdmwz7-DXuhnO-tiIqUD9AIZyQTHPu7j2yXAQj5_4Ys3wNTZ1eoWWNqP3ClNAc4jpyU2h1q01FgzktIV7hUuyJcxiGQDKT6ihoXyllA0rG8324eso8jfiz7cRCR0rEX8tRDFCBlt1DC_2H4bFXnF0uiSokazP3SlKPj11itfSUY2Psn7rXREChwByMJBA", name: "Smoked Salmon", price: "$22.00", desc: "Hand-sliced Scottish salmon, pickled capers, and dill emulsion." },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA7971XmtkDVXvq-LMFDEduzIyICMWkUev9OVebeC9YenJX6R6D8eR3FbYlmmgJaV_mlVuuCW9pOtckRPeHG8XKoe41wphlRfo9eiTtoT-BTNDVyICutptgqO48TgP9DXsScnDaM65c84D_7aS83W7VmBfATfdxVfgbxMt-CLJwyiQ8FimzJ0mGCwQlCsNWF2_csXTPwxqhvpmkLiMlKhSUfSrRE8zsK8c321EZlc1mdiZgY8pXqNJ5mMp6RB-Xz9Eyxa2LcDj0kuQ", name: "Pastry Selection", price: "$14.00", desc: "Daily selection of sourdough donuts with seasonal botanical glazes." },
]

function Catalog() {
  return (
    <div className="min-h-screen bg-background pb-[80px]">
      <StoreTopbar />
      <div className="max-w-container-max mx-auto flex flex-col lg:flex-row min-h-[calc(100vh-72px)]">
        <StoreSidebar />
        <main className="flex-1 lg:ml-[280px] p-md lg:p-xl space-y-xl overflow-x-hidden">
          <section className="flex flex-col md:flex-row md:items-end justify-between gap-lg">
            <div className="space-y-base">
              <h2 className="text-[30px] font-bold text-on-surface" style={{ fontFamily: "Geist", fontWeight: 600, letterSpacing: "-0.01em" }}>Explore Catalog</h2>
              <p className="text-[16px] text-secondary">Discover premium ingredients curated for master chefs.</p>
            </div>
            <div className="flex flex-wrap gap-sm items-center">
              <div className="bg-surface-container rounded-full px-base py-base flex items-center gap-base">
                {["All", "Burgers", "Salads", "Drinks"].map((tab, i) => (
                  <button key={i} className={`${i === 0 ? "bg-primary text-on-primary" : "text-secondary hover:bg-surface-variant"} px-lg py-sm rounded-full text-[12px] transition-all`} style={{ fontFamily: "Geist", fontWeight: 500 }}>{tab}</button>
                ))}
              </div>
            </div>
          </section>

          <div className="flex flex-col sm:flex-row gap-lg py-md border-y border-outline-variant items-center justify-between">
            <div className="flex items-center gap-lg w-full sm:w-auto">
              <span className="text-[12px] text-secondary whitespace-nowrap" style={{ fontFamily: "Geist", fontWeight: 500 }}>Price Range</span>
              <input className="w-full sm:w-48 h-2 bg-secondary-container rounded-lg appearance-none cursor-pointer accent-primary" type="range" />
              <span className="text-[12px] text-on-surface font-bold" style={{ fontFamily: "Geist", fontWeight: 500 }}>$0 - $150</span>
            </div>
            <div className="flex items-center gap-md">
              <span className="text-[12px] text-secondary" style={{ fontFamily: "Geist", fontWeight: 500 }}>Sort by:</span>
              <select className="bg-surface-container border-none rounded-lg text-[12px] px-lg focus:ring-1 focus:ring-primary">
                <option>Most Popular</option>
                <option>Newest</option>
                <option>Price: Low to High</option>
              </select>
            </div>
          </div>

          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-lg">
            {products.map((p, i) => (
              <div key={i} className="group bg-white rounded-xl border border-outline-variant overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={p.img} alt={p.name} />
                  <div className="absolute top-md right-md bg-white/90 backdrop-blur-sm px-md py-xs rounded-full shadow-sm">
                    <span className="text-[12px] text-primary font-bold" style={{ fontFamily: "Geist", fontWeight: 500 }}>{p.price}</span>
                  </div>
                </div>
                <div className="p-md flex flex-col flex-1 space-y-sm">
                  <div className="flex justify-between items-start">
                    <h3 className="text-[24px] text-on-surface leading-tight" style={{ fontFamily: "Geist", fontWeight: 600 }}>{p.name}</h3>
                    <span className="material-symbols-outlined text-secondary-fixed-dim hover:text-primary cursor-pointer transition-colors">favorite</span>
                  </div>
                  <p className="text-[14px] text-secondary line-clamp-2">{p.desc}</p>
                  <div className="pt-md mt-auto">
                    <button className="w-full bg-primary text-on-primary py-md rounded-lg text-[12px] hover:bg-on-primary-fixed-variant transition-all active:scale-95 flex items-center justify-center gap-sm" style={{ fontFamily: "Geist", fontWeight: 500 }}>
                      <span className="material-symbols-outlined text-[18px]">shopping_basket</span>
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </section>

          <div className="flex flex-col items-center justify-center py-xl space-y-md">
            <p className="text-[14px] text-secondary">Showing 6 of 42 premium items</p>
            <div className="w-full max-w-xs h-1 bg-secondary-container rounded-full overflow-hidden">
              <div className="w-[15%] h-full bg-primary"></div>
            </div>
            <button className="px-xxl py-md border border-outline text-on-surface text-[12px] rounded-lg hover:bg-surface-variant transition-all" style={{ fontFamily: "Geist", fontWeight: 500 }}>Load More Ingredients</button>
          </div>
        </main>
      </div>
      <StoreBottomNav />
    </div>
  )
}

export default Catalog
