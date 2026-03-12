import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Wheat } from "lucide-react";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

const ADMIN_PASSWORD = "admin123";
const SESSION_KEY = "mill_admin_session";

export function AdminLogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPw, setShowPw] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      localStorage.setItem(SESSION_KEY, "true");
      navigate({ to: "/admin/dashboard" });
    } else {
      setError("Incorrect password. Try: admin123");
    }
  };

  return (
    <div className="min-h-screen bg-[oklch(0.15_0.04_38)] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-xl">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-full bg-[oklch(0.62_0.2_50)] flex items-center justify-center mx-auto mb-3">
            <Wheat className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[oklch(0.22_0.05_38)]">
            Admin Login
          </h1>
          <p className="text-[oklch(0.55_0.05_55)] text-sm mt-1">
            Shree Laxmi Mill Dashboard
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label
              htmlFor="admin-pw"
              className="text-sm font-medium text-[oklch(0.4_0.05_50)]"
            >
              Password
            </Label>
            <div className="relative mt-1">
              <Input
                id="admin-pw"
                data-ocid="admin.login_input"
                type={showPw ? "text" : "password"}
                placeholder="Enter admin password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                className={`pr-10 ${error ? "border-red-400" : ""}`}
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[oklch(0.6_0.05_55)]"
              >
                {showPw ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
          </div>
          <Button
            type="submit"
            data-ocid="admin.submit_button"
            className="w-full bg-[oklch(0.62_0.2_50)] hover:bg-[oklch(0.55_0.2_45)] text-white border-0"
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  );
}
