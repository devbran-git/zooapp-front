import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Home, Squirrel, Heart, Menu, X } from "lucide-react";

import { cn } from "@/utils/cn";

const menuItems = [
  { path: "/", label: "Dashboard", icon: Home },
  { path: "/animals", label: "Animais", icon: Squirrel },
  { path: "/cares", label: "Cuidados", icon: Heart },
];

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const currentYear = new Date().getFullYear();

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary-600 text-white rounded-lg shadow-lg"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && <div className="lg:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setIsOpen(false)} />}

      <aside
        className={cn(
          "fixed top-0 left-0 h-screen w-64 bg-linear-to-b from-primary-800 to-primary-900 text-white shadow-xl z-40 transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <img src="/zooapp_logo.png" alt="ZooApp logo" className="h-auto min-w-24" />
            </div>
            <div>
              <h1 className="text-xl font-bold">ZooApp</h1>
              <p className="text-xs text-primary-200">Gestão de Zoológico</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                      isActive ? "bg-white text-primary-900 shadow-md" : "text-primary-100 hover:bg-primary-700"
                    )
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-primary-700">
          <p className="text-xs text-primary-300 text-center">© {currentYear} ZooApp. Todos os direitos reservados.</p>
        </div>
      </aside>
    </>
  );
};
