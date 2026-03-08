import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Bell, LogOut } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Feed", path: "/feed" },
  { label: "Gallery", path: "/gallery" },
  { label: "Timeline", path: "/timeline" },
  { label: "Chat", path: "/chat" },
  { label: "Groups", path: "/groups" },
  { label: "Events", path: "/events" },
  { label: "Yearbook", path: "/yearbook" },
  { label: "Awards", path: "/awards" },
  { label: "Vault", path: "/vault" },
  { label: "Map", path: "/map" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, signOut } = useAuth();

  const initials = user?.user_metadata?.full_name
    ? user.user_metadata.full_name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)
    : "AS";

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-bold gradient-text shrink-0">Alpha Squad</Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-xs px-3 py-1.5 rounded-lg font-body transition-colors ${
                location.pathname === item.path ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {user ? (
            <>
              <Link to="/notifications" className="relative text-muted-foreground hover:text-foreground">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">3</span>
              </Link>
              <Link to="/profile">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-primary-foreground font-display font-bold text-xs cursor-pointer">
                  {initials}
                </div>
              </Link>
              <button onClick={handleSignOut} className="text-muted-foreground hover:text-foreground">
                <LogOut className="w-5 h-5" />
              </button>
            </>
          ) : (
            <Link to="/login">
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-display">
                Login
              </Button>
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden glass-card border-t border-border px-4 pb-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2 py-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className={`text-sm font-body py-2 px-3 rounded-lg transition-colors ${
                  location.pathname === item.path ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="flex gap-2 pt-2 border-t border-border">
            {user ? (
              <>
                <Link to="/notifications" onClick={() => setOpen(false)} className="flex-1">
                  <Button size="sm" variant="outline" className="w-full border-border text-foreground hover:bg-secondary font-body">
                    <Bell className="w-4 h-4 mr-1" /> Notifications
                  </Button>
                </Link>
                <Button size="sm" variant="outline" onClick={() => { handleSignOut(); setOpen(false); }} className="flex-1 border-border text-foreground hover:bg-secondary font-body">
                  <LogOut className="w-4 h-4 mr-1" /> Logout
                </Button>
              </>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="flex-1">
                <Button size="sm" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display">
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
