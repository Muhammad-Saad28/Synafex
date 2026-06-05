import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { supabase, isSupabaseConfigured } from "../lib/supabase";

export default function AuthPage({ initialMode = "login" }: { initialMode?: "login" | "register" | "forgot" | "reset" }) {
  const [isLogin, setIsLogin] = useState(initialMode === "login" || initialMode === "forgot" || initialMode === "reset");
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === "light" ? "dark" : "light");

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setMessage("");
  };

  const handleOAuth = async (provider: "google" | "github" | "linkedin_oidc") => {
    if (!isSupabaseConfigured) {
      setMessage("Supabase not configured.");
      return;
    }
    const { error } = await supabase!.auth.signInWithOAuth({ provider, options: { redirectTo: `${window.location.origin}/app` } });
    if (error) setMessage(error.message);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured) {
      setMessage("Supabase not configured.");
      return;
    }

    if (isLogin) {
      const { error } = await supabase!.auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message);
      else navigate("/app");
    } else {
      const { error } = await supabase!.auth.signUp({
        email,
        password,
        options: { data: { full_name: name }, emailRedirectTo: `${window.location.origin}/app` }
      });
      if (error) setMessage(error.message);
      else setMessage("Account created! Check your email.");
    }
  };

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-4 transition-colors duration-300 ${theme === 'dark' ? 'bg-[#0f172a]' : 'bg-gray-100'}`}>
      <button onClick={toggleTheme} className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors">
        {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5 text-gray-800" />}
      </button>

      <div className={`relative w-full max-w-[850px] min-h-[500px] rounded-[30px] shadow-2xl overflow-hidden transition-colors duration-300 ${theme === 'dark' ? 'bg-[#1a1f36] text-white' : 'bg-white text-gray-800'}`}>
        {/* Sign In Panel */}
        <div className={`absolute top-0 left-0 w-1/2 h-full flex flex-col items-center justify-center p-10 transition-transform duration-700 ease-in-out ${!isLogin ? 'translate-x-full opacity-0 z-0' : 'translate-x-0 opacity-100 z-10'}`}>
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-primary bg-clip-text text-transparent">Sign in</h2>
          <div className="flex gap-4 mb-6">
            <button onClick={() => handleOAuth('facebook' as any)} className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-700/50 transition-colors">f</button>
            <button onClick={() => handleOAuth('google')} className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-700/50 transition-colors">G</button>
            <button onClick={() => handleOAuth('linkedin_oidc')} className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-700/50 transition-colors">in</button>
          </div>
          <p className="text-sm text-gray-400 mb-6">or use your account</p>
          <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-[#f0f4f8] text-gray-800 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary" />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-transparent border border-gray-600 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary" />
            <Link to="/forgot-password" className="text-sm text-center text-gray-400 hover:text-primary mt-2">Forgot your password?</Link>
            {message && <p className="text-red-400 text-sm text-center">{message}</p>}
            <button type="submit" className="mt-2 w-1/2 mx-auto bg-gradient-to-r from-blue-600 to-primary hover:opacity-90 py-3 rounded-lg font-bold shadow-lg transition-opacity">SIGN IN</button>
          </form>
        </div>

        {/* Sign Up Panel */}
        <div className={`absolute top-0 right-0 w-1/2 h-full flex flex-col items-center justify-center p-10 transition-transform duration-700 ease-in-out ${isLogin ? '-translate-x-full opacity-0 z-0' : 'translate-x-0 opacity-100 z-10'}`}>
          <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-blue-500 to-primary bg-clip-text text-transparent">Create Account</h2>
          <div className="flex gap-4 mb-6">
            <button onClick={() => handleOAuth('facebook' as any)} className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-700/50 transition-colors">f</button>
            <button onClick={() => handleOAuth('google')} className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-700/50 transition-colors">G</button>
            <button onClick={() => handleOAuth('linkedin_oidc')} className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center hover:bg-gray-700/50 transition-colors">in</button>
          </div>
          <p className="text-sm text-gray-400 mb-6">or use your email for registration</p>
          <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
            <input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required={!isLogin} className="w-full bg-transparent border border-gray-600 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary" />
            <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-transparent border border-gray-600 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary" />
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-transparent border border-gray-600 px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary" />
            {message && <p className="text-red-400 text-sm text-center">{message}</p>}
            <button type="submit" className="mt-4 w-1/2 mx-auto bg-gradient-to-r from-blue-600 to-primary hover:opacity-90 py-3 rounded-lg font-bold shadow-lg transition-opacity">SIGN UP</button>
          </form>
        </div>

        {/* Overlay Container (Purple Panel) */}
        <div className={`absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-blue-500 to-primary text-white transition-transform duration-700 ease-in-out z-20 flex flex-col items-center justify-center p-10 text-center ${!isLogin ? 'translate-x-0' : 'translate-x-full'}`}>
          {isLogin ? (
            <>
              <h2 className="text-4xl font-bold mb-4">Hello, Friend!</h2>
              <p className="mb-8 text-lg opacity-90 leading-relaxed max-w-[250px]">Enter your personal details and start journey with us</p>
              <button onClick={toggleMode} className="border-2 border-white rounded-lg px-12 py-3 font-bold hover:bg-white hover:text-primary transition-colors">SIGN UP</button>
            </>
          ) : (
            <>
              <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
              <p className="mb-8 text-lg opacity-90 leading-relaxed max-w-[250px]">To keep connected with us please login with your personal info</p>
              <button onClick={toggleMode} className="border-2 border-white rounded-lg px-12 py-3 font-bold hover:bg-white hover:text-primary transition-colors">SIGN IN</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
