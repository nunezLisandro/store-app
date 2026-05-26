function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-container-low relative overflow-hidden">
      <main className="relative z-10 w-full max-w-[440px] px-md">
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 shadow-sm p-xl flex flex-col gap-xl">
          <div className="flex flex-col items-center gap-sm">
            <div className="w-12 h-12 bg-primary-container rounded-lg flex items-center justify-center text-on-primary">
              <span className="material-symbols-outlined text-[32px]">restaurant_menu</span>
            </div>
            <h1 className="text-[24px] font-bold text-primary" style={{ fontFamily: "Geist", fontWeight: 600 }}>FoodStore</h1>
          </div>
          <div className="space-y-xs text-center">
            <h2 className="text-[24px] text-on-surface" style={{ fontFamily: "Geist", fontWeight: 600 }}>Bienvenido de nuevo</h2>
            <p className="text-[16px] text-on-surface-variant">Ingresa tus credenciales para continuar</p>
          </div>
          <form className="flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <label className="text-[12px] text-on-surface-variant font-semibold" style={{ fontFamily: "Geist", fontWeight: 500, letterSpacing: "0.02em" }} htmlFor="email">Correo Electrónico</label>
              <input className="w-full px-md py-md bg-surface-container-lowest border border-outline-variant rounded-lg text-[16px] focus:ring-2 focus:ring-primary-container/20 focus:border-primary outline-none transition-all" id="email" placeholder="ejemplo@foodstore.com" type="email" />
            </div>
            <div className="flex flex-col gap-xs">
              <label className="text-[12px] text-on-surface-variant font-semibold" style={{ fontFamily: "Geist", fontWeight: 500, letterSpacing: "0.02em" }} htmlFor="password">Contraseña</label>
              <div className="relative">
                <input className="w-full pl-md pr-[48px] py-md bg-surface-container-lowest border border-outline-variant rounded-lg text-[16px] focus:ring-2 focus:ring-primary-container/20 focus:border-primary outline-none transition-all" id="password" placeholder="••••••••" type="password" />
                <button className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors" type="button">
                  <span className="material-symbols-outlined">visibility</span>
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-sm cursor-pointer">
                <input className="h-5 w-5 rounded border border-outline-variant checked:bg-primary checked:border-primary transition-all" type="checkbox" />
                <span className="text-[12px] text-on-surface-variant" style={{ fontFamily: "Geist", fontWeight: 500 }}>Recordarme</span>
              </label>
              <a className="text-[12px] text-primary font-semibold hover:underline" href="#">¿Olvidaste tu contraseña?</a>
            </div>
            <button className="w-full bg-[#ff5f40] text-on-primary py-md rounded-lg text-[16px] font-bold shadow-md hover:brightness-110 active:scale-[0.98] transition-all" type="submit">Iniciar Sesión</button>
          </form>
          <div className="pt-md border-t border-outline-variant/30 text-center">
            <p className="text-[14px] text-on-surface-variant">¿No tienes una cuenta? <a className="text-primary font-bold hover:underline" href="#">Regístrate ahora</a></p>
          </div>
        </div>
        <footer className="mt-xl text-center">
          <p className="text-[12px] text-on-surface-variant/80" style={{ fontFamily: "Geist", fontWeight: 500 }}>© 2024 FoodStore Management Ecosystem.</p>
        </footer>
      </main>
    </div>
  )
}

export default Login
