import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const navItems = [
    { to: "/dashboard", label: "Overview" },
    { to: "/dashboard/notes", label: "My Notes" },
    { to: "/posts", label: "Public Posts" },
  ];

  const isActive = (path) =>
    path === "/dashboard"
      ? location.pathname === "/dashboard"
      : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex items-center justify-between border-b px-4 py-3 md:hidden">
        <Link to="/dashboard" className="font-semibold">
          SecureNotes
        </Link>
        <Button variant="outline" size="sm" onClick={() => setMobileOpen((o) => !o)}>
          {mobileOpen ? "Close" : "Menu"}
        </Button>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col md:flex-row">
        <aside
          className={`${
            mobileOpen ? "block" : "hidden"
          } w-full shrink-0 border-b bg-background p-4 md:block md:min-h-screen md:w-60 md:border-b-0 md:border-r`}
        >
          <div className="mb-6 hidden md:block">
            <Link to="/dashboard" className="text-lg font-semibold">
              SecureNotes
            </Link>
          </div>

          <div className="mb-6 rounded-md border p-3 text-sm">
            <p className="font-medium">{user?.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
            <div className="mt-2">
              <Badge variant="secondary">{user?.role}</Badge>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-md px-3 py-2 text-sm ${
                  isActive(item.to)
                    ? "bg-secondary font-medium text-foreground"
                    : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 pt-4 border-t">
            <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </aside>

        <main className="flex-1 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
