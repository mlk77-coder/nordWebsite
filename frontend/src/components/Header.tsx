import { useState, useEffect } from "react";
import { Menu, X, Globe, ChevronDown, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import nordSafeLogo from "@/assets/nordsafe-logo.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "sonner";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle scrolling to section after navigation
  useEffect(() => {
    const hash = location.hash;
    if (hash && location.pathname === "/") {
      const element = document.querySelector(hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  }, [location]);

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (error) {
      toast.error("Failed to sign out");
    } else {
      toast.success("Successfully signed out");
    }
  };

  const handleSectionNavigation = (href: string) => {
    if (href.startsWith("#")) {
      if (location.pathname !== "/") {
        navigate("/" + href);
      } else {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  const publicMenuItems = [
    { name: t("home"), href: "#home" },
    { name: t("services"), href: "#services" },
    { name: t("about"), href: "#about" },
    { name: t("ourValues"), href: "#values" },
    { name: t("blogs"), href: "/blogs" },
    { name: t("documents"), href: "/documents" },
    { name: t("privacyPolicyNav"), href: "/privacy-policy" },
  ];

  const adminMenuItems =
    user?.role === "admin"
      ? [
          { name: "Blog Management", href: "/blog-management" },
          { name: "Advertise Management", href: "/advertise-management" },
          { name: "Settings", href: "/settings" },
        ]
      : [];

  // Add tickets menu item for ticket users
  const ticketMenuItems =
    user?.role === "ticket"
      ? [{ name: "Tickets", href: "/settings/tickets" }]
      : [];

  const menuItems = user
    ? [...publicMenuItems, ...adminMenuItems, ...ticketMenuItems]
    : publicMenuItems;

  const languages = [
    { code: "en", name: t("english") },
    { code: "da", name: t("danish") },
    { code: "sv", name: t("swedish") },
    { code: "fi", name: t("finnish") },
    { code: "no", name: t("norwegian") },
    { code: "de", name: t("german") },
    { code: "fr", name: t("frensh") },
  ];

  const getCurrentLanguage = () =>
    languages.find((l) => l.code === language) || languages[0];

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50 border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        >
          <img
            src={nordSafeLogo}
            alt="NordSafe EHS Logo"
            className="h-10 w-10"
          />
          <span className="text-xl font-bold text-primary">NordSafe EHS</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {/* Public items */}
          {publicMenuItems.map((item) => (
            <Link
              key={item.name}
              to={item.href.startsWith("#") ? "/" + item.href : item.href}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              onClick={(e) => {
                if (item.href.startsWith("#")) {
                  e.preventDefault();
                  handleSectionNavigation(item.href);
                }
              }}
            >
              {item.name}
            </Link>
          ))}

          {/* Tickets link for ticket users */}
          {user?.role === "ticket" && (
            <Link
              to="/settings/tickets"
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              Tickets
            </Link>
          )}

          {/* Admin Dropdown */}
          {user?.role === "admin" && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-sm font-medium text-foreground hover:text-accent"
                >
                  Admin Panel
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {adminMenuItems.map((admin) => (
                  <DropdownMenuItem
                    key={admin.name}
                    onClick={() => navigate(admin.href)}
                  >
                    {admin.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {/* Language dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="ml-4">
                <Globe className="h-4 w-4 mr-2" />
                {getCurrentLanguage().name}
                <ChevronDown className="h-4 w-4 ml-2" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                >
                  {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Auth Button */}
          {user && (
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="flex flex-col space-y-4 p-4">
            {/* Public menu items */}
            {publicMenuItems.map((item) => (
              <Link
                key={item.name}
                to={item.href.startsWith("#") ? "/" + item.href : item.href}
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
                onClick={(e) => {
                  setIsMenuOpen(false);
                  if (item.href.startsWith("#")) {
                    e.preventDefault();
                    handleSectionNavigation(item.href);
                  }
                }}
              >
                {item.name}
              </Link>
            ))}

            {/* Tickets link for ticket users (mobile) */}
            {user?.role === "ticket" && (
              <Link
                to="/settings/tickets"
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Tickets
              </Link>
            )}

            {/* Admin dropdown for mobile */}
            {user?.role === "admin" && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="self-start">
                    Admin Panel
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {adminMenuItems.map((admin) => (
                    <DropdownMenuItem
                      key={admin.name}
                      onClick={() => {
                        navigate(admin.href);
                        setIsMenuOpen(false);
                      }}
                    >
                      {admin.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="self-start">
                  <Globe className="h-4 w-4 mr-2" />
                  {getCurrentLanguage().name}
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                  >
                    {lang.name}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Auth Button for Mobile */}
            {user && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleSignOut}
                className="self-start"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
