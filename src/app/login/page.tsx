import Link from "next/link";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const errorMessages: Record<string, string> = {
    invalid: "Invalid email or password",
    server: "Server error. Please try again.",
  };

  return (
    <div className="container py-10">
      <form 
        className="card mx-auto max-w-md space-y-3 p-5" 
        action="/api/auth/login" 
        method="post"
        noValidate
      >
        <h1 className="text-2xl font-black tracking-tight">Login</h1>
        <p className="text-sm text-gray-600">Sign in to your account</p>
        {params.error && (
          <div className="rounded-lg border border-red-300 bg-red-50 p-3">
            <p className="text-sm text-red-700">{errorMessages[params.error] || "An error occurred"}</p>
          </div>
        )}
        <div>
          <label htmlFor="email" className="text-sm font-semibold">Email</label>
          <input 
            id="email"
            className="mt-1 w-full rounded-lg border border-[#e9ddc9] bg-white p-2 text-sm" 
            name="email" 
            type="email" 
            placeholder="you@example.com"
            required 
            autoComplete="email"
          />
        </div>
        <div>
          <label htmlFor="password" className="text-sm font-semibold">Password</label>
          <input
            id="password"
            className="mt-1 w-full rounded-lg border border-[#e9ddc9] bg-white p-2 text-sm"
            name="password"
            type="password"
            placeholder="••••••••"
            required
            minLength={6}
            autoComplete="current-password"
          />
        </div>
        <button className="btn btn-primary w-full" type="submit">
          Sign in
        </button>
        <p className="text-sm text-gray-600">
          Don&apos;t have an account? <Link href="/register" className="font-semibold text-[#d95f2a] hover:underline">Create one</Link>
        </p>
      </form>
    </div>
  );
}
