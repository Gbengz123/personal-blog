function Login() {
  return (
    <div className="bg-surface rounded-2xl p-8 w-full max-w-md text-2xl">
      {/* Email */}
      <label className="block text-text-secondary text-[11px] font-semibold tracking-widest uppercase mb-2">
        Email
      </label>
      <input
        type="email"
        placeholder="admin@folio.com"
        autoComplete="email"
        className="w-full bg-surface border border-border-default rounded-[10px] text-text-secondary placeholder-text-muted text-sm px-4 py-3 mb-5 outline-none focus:border-primary-hover transition-colors"
      />

      {/* Password */}
      <label className="block text-text-secondary text-[11px] font-semibold tracking-widest uppercase mb-2">
        Password
      </label>
      <input
        type="password"
        placeholder="••••••••"
        autoComplete="current-password"
        className="w-full bg-surface border border-border-default rounded-[10px] text-text-secondary placeholder-text-muted text-sm px-4 py-3 mb-6 outline-none focus:border-primary-hover transition-colors"
      />

      {/* Button */}
      <button className="w-full bg-primary hover:bg-primary-hover active:scale-[0.98] cursor-pointer text-white font-semibold text-base rounded-[10px] py-3.5 transition-all duration-150 disabled:opacity-70 disabled:cursor-not-allowed">
        Sign in{/* {loading ? 'Signing in…' : 'Sign in to Admin'} */}
      </button>

      {/* Error */}
      {/* {error && (
        <p className="text-[#e05a2a] text-sm text-center mt-3">{error}</p>
      )} */}
    </div>
  );
}

export default Login;
