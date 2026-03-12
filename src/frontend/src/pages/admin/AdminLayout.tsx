import { Link, Outlet, useNavigate, useRouter } from "@tanstack/react-router";
import {
  Boxes,
  LayoutDashboard,
  LogOut,
  Package,
  ShoppingBag,
  Wheat,
} from "lucide-react";
import { useEffect } from "react";

const SESSION_KEY = "mill_admin_session";

export function AdminLayout() {
  const navigate = useNavigate();
  const router = useRouter();
  const path = router.state.location.pathname;

  useEffect(() => {
    if (!localStorage.getItem(SESSION_KEY)) {
      navigate({ to: "/admin/login" });
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    navigate({ to: "/admin/login" });
  };

  const navItems = [
    {
      to: "/admin/dashboard",
      icon: <LayoutDashboard className="w-4 h-4" />,
      label: "Dashboard",
    },
    {
      to: "/admin/products",
      icon: <Package className="w-4 h-4" />,
      label: "Products",
    },
    {
      to: "/admin/orders",
      icon: <ShoppingBag className="w-4 h-4" />,
      label: "Orders",
    },
    {
      to: "/admin/inventory",
      icon: <Boxes className="w-4 h-4" />,
      label: "Inventory",
    },
  ];

  return (
    <div className="min-h-screen flex bg-[oklch(0.96_0.02_78)]">
      {/* Sidebar */}
      <aside className="w-56 bg-[oklch(0.2_0.055_38)] text-white flex flex-col shrink-0">
        <div className="p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[oklch(0.62_0.2_50)] flex items-center justify-center">
              <Wheat className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-sm">Laxmi Mill</p>
              <p className="text-[10px] text-white/50 uppercase tracking-wide">
                Admin Panel
              </p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                path === item.to
                  ? "bg-[oklch(0.62_0.2_50)] text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
            >
              {item.icon}
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 w-full px-3 py-2.5 rounded-lg text-sm text-white/60 hover:bg-white/10 hover:text-white transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
}
