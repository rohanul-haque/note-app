import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/" className="text-base font-semibold">
            Notes
          </Link>
          <nav className="flex flex-wrap items-center gap-3 text-sm">
            <Link to="/posts" className="text-muted-foreground hover:text-foreground">
              Posts
            </Link>
            {user && (
              <Link to="/notes" className="text-muted-foreground hover:text-foreground">
                My Notes
              </Link>
            )}
            {user?.role === "admin" && (
              <>
                <Link to="/admin/users" className="text-muted-foreground hover:text-foreground">
                  Users
                </Link>
                <Link to="/admin/notes" className="text-muted-foreground hover:text-foreground">
                  All Notes
                </Link>
                <Link to="/admin/interests" className="text-muted-foreground hover:text-foreground">
                  Interests
                </Link>
              </>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <span className="text-sm text-muted-foreground">{user.name}</span>
              <Badge variant="secondary">{user.role}</Badge>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Register</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
