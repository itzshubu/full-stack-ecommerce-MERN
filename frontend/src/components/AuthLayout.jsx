import ScrollToTop from "./ScrollToTop";

/** Shared page frame for login and signup */
const AuthLayout = ({ tagline, title, subtitle, children, footer }) => (
  <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gray-50 px-4 py-10 text-gray-900 dark:bg-gray-950 dark:text-white">
    <ScrollToTop />
    <div className="mainColor pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rotate-45 rounded-3xl opacity-20" />
    <div className="pointer-events-none absolute -bottom-32 -left-24 h-[360px] w-[360px] rotate-12 rounded-3xl bg-blue-300 opacity-20 dark:bg-blue-900" />

    <main className="relative w-full max-w-md">
      <div className="mb-8 text-center">
        <p className="mb-3 inline-flex items-center gap-3 text-3xl font-bold">
          <img src="/vite.svg" alt="" className="h-12 w-12 rounded-full bg-white p-2 shadow-md" />
          <span>
            Shop<span className="textmainColor">Flick</span>
          </span>
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-400">{tagline}</p>
      </div>

      <div className="auth-card">
        <h1 className="text-center text-2xl font-bold">{title}</h1>
        <p className="mb-6 mt-1 text-center text-sm text-gray-600 dark:text-gray-400">{subtitle}</p>
        {children}
      </div>

      <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">{footer}</p>
    </main>
  </div>
);

export default AuthLayout;
