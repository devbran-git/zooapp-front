import { useLocation, Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const routeLabels: Record<string, string> = {
  "/": "Dashboard",
  "/animals": "Animais",
  "/animals/new": "Novo Animal",
  "/cares": "Cuidados",
  "/cares/new": "Novo Cuidado",
};

export const Header = () => {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  const breadcrumbs = [
    { label: "Home", path: "/" },
    ...pathSegments.map((segment, index) => {
      const path = "/" + pathSegments.slice(0, index + 1).join("/");
      const label = routeLabels[path] || segment;
      return { label, path };
    }),
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center gap-2 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <div key={crumb.path} className="flex items-center gap-2">
            {index === 0 && <Home className="w-4 h-4 text-gray-400" />}
            {index > 0 && <ChevronRight className="w-4 h-4 text-gray-400" />}
            {index === breadcrumbs.length - 1 ? (
              <span className="font-medium text-gray-900">{crumb.label}</span>
            ) : (
              <Link to={crumb.path} className="text-gray-600 hover:text-primary-600 transition-colors">
                {crumb.label}
              </Link>
            )}
          </div>
        ))}
      </div>
    </header>
  );
};
