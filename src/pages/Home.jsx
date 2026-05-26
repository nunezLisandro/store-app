import StoreTopbar from "../components/StoreTopbar"
import StoreBottomNav from "../components/StoreBottomNav"

const categories = [
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC9gt_d59pUiFeDtKW7I6o0sNvRHG0up4gBUFRnvfrUhfycGpHjxreScSTBdKl2EQeIuB2HSFCHWk5S1mJgILakbajoQmvzYRj2vK4NsEguLls74MiscsbpF2rtK1U1OuTRaQOWLqHFcpKFkhepVggJMgeavlFn7A7B6LmmdpZI25grKW74WfHDGH15uigxbKE_8A0kZRoAFX_fBoYh7LJTqvQPyI40pyWmdq46PBSlDxAuunfdFHRFobKhTceF10jLMYNH8ZggKGA", name: "Burgers", items: "42 premium options", large: true },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoYolyZV2zPzMU4ryb9UFcPj-w2i4Y8amnbkNojVgJK4v75gqnULhn2xBdV3VN8GjAKbN8jytPcjC-eci-ZlNdjotGQdjnU5PY7RX2Z1_6Jdf-nIphneheXjJrMC0h6N8x8ViaHnfGYWIIS3zvRbbElfQeCAQCKYTe73u5Wihkoa2IeWFS8h6PKhsGlL6dhgyM3X2rL0vgsEDzHOQe1gxV7UK6ngE3eph2jnAm-ca7_g9WeHi4RKGDtnZWE-g57AA6JE9_JVkoaEc", name: "Drinks", items: "Artisan infusions" },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCK_667nu2F7N5PxSl1wmhcAvIj759c3Yx-VfP6vvoLIhIIU9M0D2lHuJUePxgXHdU7svTNFuCCQN3d2kirU3pUkO_fWQsWMhQUI5PIjyHwy2iyDSWz9e9nYn1buNpIPqCKn2T0EDbl_HwWMC0RsHulj4TKIhvGbK3m9zT0lPn6pBOLUmR-O2KvtVb5y9oJxmE-ASC4F9x7QVbZRb4Wyyii452j8Rk1xcjG6QZmt14BBdtNBKos7bZDA42ZOK8RCZf_yJA5WSQYK9k", name: "Salads", items: "Farm-to-table fresh" },
]

const products = [
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB1IzUZDMxheOL1NRXoALUPJUEBR6bpzINddQieEsBEwL7QIdJpnVlpYcbxo-PjFhu24gmBSbG54eyM63j_2vfoATjPQaMxnOOGZra6HoyD7VCH21SY5NvlM7KC4LOJAdBXXuaPspm-RIn-7siOXrW7dpESZ_YZG1M0uALquprXH8g8HBOudpbJKKzzJ12W2KSPiQ1sKytrHe7NJ8LecDHicXjK6WjVLBRugzQ5ffKSb7YHMX6ALaMCb6Ig_ROaA2hTH21I0glWORU", name: "Salmon Quinoa Bowl", price: "$24.99", desc: "Fresh Atlantic salmon with organic quinoa, avocado, and ginger glaze.", rating: "4.9" },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDmf4Qh4CQDTVtyi2d7Rsde6lH51-rR12twAaHxmneHwa_o8HopkT2_CvPO2Po1RGI0axH9JyGWW3ntL1mQdsb5ctFCsn4zbL4BkTb2IGpW0WM07uZJRN5to1ih2mLU7QQZ-yAhK_KvSjMag4vYBAkIgbhG9gFWdY1Rb1vC06cIHMhXUmAAxJJl2b9WdOavzx1Tdng1r_DSzfqnk1gSGl36NkalubC2fqbFPkK7MvwzrmF16s3k2MWWBn3uSOGbgHVZ5soOC4kBvCA", name: "Margherita Pizza", price: "$18.50", desc: "Traditional sourdough crust with buffalo mozzarella and fresh basil.", rating: "4.8" },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBys9HR6neOZjRK2jKktSdm8zBKDLrNkhEarVw7ZGczTnVDg8oYBQwHiFZbb5lsOka26A376C3KJ1zTC5xTGuajcre632EkmUoER4kn-fxN8a55I-w8l2XMaBFUXSEZ0wOIylSSXFgesmVO6b_ninkkUYgVliVaihxZHVXiCOUHhlnOWCfQNap0uhX1ti4vmPZUsHkUJccz6QVWfLN2Qr7NX3pHvDgNggvLfi2M8Tuj2WvbBLI2ixn3OjEpdKU9N4kC-cjEG3-AsoQ", name: "Truffle Tagliatelle", price: "$32.00", desc: "Handmade pasta with creamy black truffle sauce and parmesan shavings.", rating: "5.0" },
  { img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoRwhV_75daWHPGkOLGy00vKHOPGp96hgrXohOU2hOgFz-oinnGfFbQeLr172vbD9sY5PdJMZusIUpmlfx3XUMfFf0keaIgYxARSP1izvTNVpelfi9cVKheWD8JVWR9-kVGp85PBqas2mDvk3PNqVkdi_KfFfx4DKwOUz9Xigfd-J75aFbtfgQwuekkuo3uAL1FItgoME8H3pWUMYNZEcwP82paIIOIeBaEDdGrPLDZChM1kMp7wVO3nc3Lk1Xoj3xe3XmPjea9Jk", name: "BBQ Glazed Ribs", price: "$28.99", desc: "Slow-cooked pork ribs with house-made honey hickory glaze.", rating: "4.7" },
]

function Home() {
  return (
    <div className="min-h-screen bg-background pb-[80px]">
      <StoreTopbar />
      <main className="min-h-screen">
        <section className="relative w-full overflow-hidden bg-on-tertiary-fixed h-[600px] flex items-center">
          <div className="absolute inset-0 opacity-60">
            <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC28hC9by7qNFvm7dcjcRCqbdwGPZY7mQ301Lstho5usJz5VQdE4SONQtOkzhX8K4UF451llyU6Lh7KdpMdMYlFWCpwNjO1s_tnkOOSjgEpuUimdQiLP4MMsZOq4EFGEc7srssNFxUNUheGU9myYJxECcjGAhz34nixEWLftKZ2MW2WdC59AP38_pWlMxrOn_rV3ggBq32z4hVE8SxYAy4ozkjPQCZ_iCaQoTPoSwQxXhC_ktqqbOMVdbYU9yW7b8rTcoFIfI7vlwc" alt="Hero" />
          </div>
          <div className="relative z-10 w-full max-w-container-max mx-auto px-xl">
            <div className="max-w-[600px]">
              <span className="bg-primary/20 text-primary px-sm py-xs rounded text-[12px] mb-md inline-block" style={{ fontFamily: "Geist", fontWeight: 500 }}>Premium Ingredients</span>
              <h1 className="text-white text-[48px] font-bold mb-lg leading-tight" style={{ fontFamily: "Geist", fontWeight: 700, letterSpacing: "-0.02em" }}>
                Gourmet Dining,<br />Delivered to Your Door.
              </h1>
              <p className="text-secondary-fixed-dim text-[18px] mb-xl opacity-90">Experience the finest culinary craftsmanship with fresh ingredients sourced from local farms and master chefs.</p>
              <div className="flex items-center gap-md">
                <button className="bg-primary text-white px-xxl py-md rounded-lg text-[24px] font-bold hover:opacity-90 active:scale-95 transition-all" style={{ fontFamily: "Geist", fontWeight: 600 }}>Order Now</button>
                <button className="border border-white/30 text-white px-lg py-md rounded-lg text-[24px] font-bold hover:bg-white/10 backdrop-blur-sm transition-all" style={{ fontFamily: "Geist", fontWeight: 600 }}>View Menu</button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-xxl w-full max-w-container-max mx-auto px-xl">
          <div className="flex items-end justify-between mb-xl">
            <div>
              <h2 className="text-[30px] font-bold text-on-surface" style={{ fontFamily: "Geist", fontWeight: 600, letterSpacing: "-0.01em" }}>Featured Categories</h2>
              <p className="text-[16px] text-secondary mt-base">Explore our curated selection of fresh favorites</p>
            </div>
            <button className="text-primary text-[12px] flex items-center gap-xs hover:gap-sm transition-all" style={{ fontFamily: "Geist", fontWeight: 500 }}>
              View All <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg h-auto md:h-[400px]">
            {categories.map((cat, i) => (
              <div key={i} className={`group relative overflow-hidden rounded-xl bg-surface-container border border-outline-variant cursor-pointer ${cat.large ? "md:row-span-2" : ""}`}>
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={cat.img} alt={cat.name} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-xl">
                  <h3 className="text-white text-[24px] font-bold" style={{ fontFamily: "Geist", fontWeight: 600 }}>{cat.name}</h3>
                  <p className="text-white/70 text-[14px]">{cat.items}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-xxl bg-surface-container-low border-y border-outline-variant/30">
          <div className="w-full max-w-container-max mx-auto px-xl">
            <div className="flex items-center justify-between mb-xl">
              <h2 className="text-[30px] font-bold text-on-surface" style={{ fontFamily: "Geist", fontWeight: 600, letterSpacing: "-0.01em" }}>Popular Products</h2>
              <div className="flex gap-sm">
                <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
              {products.map((p, i) => (
                <div key={i} className="bg-surface rounded-xl border border-outline-variant overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className="relative h-64 overflow-hidden">
                    <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={p.img} alt={p.name} />
                    <button className="absolute top-md right-md bg-surface/80 backdrop-blur-md p-xs rounded-full shadow-sm hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[20px]">favorite</span>
                    </button>
                  </div>
                  <div className="p-md">
                    <div className="flex justify-between items-start mb-base">
                      <h4 className="text-[18px] font-semibold text-on-surface">{p.name}</h4>
                      <span className="text-primary font-bold">{p.price}</span>
                    </div>
                    <p className="text-secondary text-[14px] line-clamp-2 mb-md">{p.desc}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-xs">
                        <span className="material-symbols-outlined text-primary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span className="text-[12px] text-on-surface" style={{ fontFamily: "Geist", fontWeight: 500 }}>{p.rating}</span>
                      </div>
                      <button className="bg-on-secondary-fixed-variant text-white p-sm rounded-lg hover:bg-primary transition-colors flex items-center">
                        <span className="material-symbols-outlined">add_shopping_cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-on-tertiary-fixed text-white py-xxl">
        <div className="w-full max-w-container-max mx-auto px-xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-xl mb-xxl">
            <div>
              <span className="text-[24px] font-bold text-white mb-md block" style={{ fontFamily: "Geist", fontWeight: 600 }}>FoodStore</span>
              <p className="text-secondary-fixed-dim text-[14px] opacity-80 leading-relaxed">Crafting exceptional dining experiences through premium ingredients and artisanal preparation.</p>
            </div>
            {[
              { title: "Quick Links", links: ["Shop All", "Featured Items", "Seasonal Menu", "Gift Cards"] },
              { title: "Support", links: ["Help Center", "Track Order", "Returns", "Contact Us"] },
            ].map((col, i) => (
              <div key={i}>
                <h5 className="text-[12px] font-bold text-white mb-lg uppercase tracking-wider" style={{ fontFamily: "Geist", fontWeight: 500 }}>{col.title}</h5>
                <ul className="flex flex-col gap-sm">
                  {col.links.map((link, j) => (
                    <li key={j}><a className="text-secondary-fixed-dim hover:text-primary-fixed transition-colors text-[14px]" href="#">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h5 className="text-[12px] font-bold text-white mb-lg uppercase tracking-wider" style={{ fontFamily: "Geist", fontWeight: 500 }}>Newsletter</h5>
              <p className="text-secondary-fixed-dim text-[14px] mb-md">Join for exclusive recipes and offers.</p>
              <div className="flex gap-base">
                <input className="bg-white/10 border border-white/20 rounded-lg px-md py-sm text-[14px] w-full focus:ring-1 focus:ring-primary focus:border-primary outline-none" placeholder="Email address" type="email" />
                <button className="bg-primary px-md py-sm rounded-lg hover:opacity-90 transition-all">
                  <span className="material-symbols-outlined">send</span>
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-xl flex flex-col md:flex-row justify-between items-center gap-md">
            <p className="text-secondary-fixed-dim text-[14px] opacity-60">© 2024 FoodStore. All rights reserved.</p>
            <div className="flex gap-lg">
              <span className="material-symbols-outlined text-secondary-fixed-dim hover:text-white transition-colors">public</span>
              <span className="material-symbols-outlined text-secondary-fixed-dim hover:text-white transition-colors">share</span>
              <span className="material-symbols-outlined text-secondary-fixed-dim hover:text-white transition-colors">alternate_email</span>
            </div>
          </div>
        </div>
      </footer>
      <StoreBottomNav />
    </div>
  )
}

export default Home
