import {
  Home,
  Stethoscope,
  Hospital,
  CalendarDays,
  Pill,
  HeartPulse,
  Apple,
  Landmark,
  Siren,
  BookOpen,
  Sparkles,
  User,
  Settings,
} from "lucide-react";

const menuItems = [
  { label: "Home", icon: Home, path: "/dashboard" },
  { label: "AI Assistant", icon: Sparkles, path: "/ai-assistant" },
  { label: "Doctors", icon: Stethoscope, path: "/doctors" },
  { label: "Hospitals", icon: Hospital, path: "/hospitals" },
  { label: "Appointments", icon: CalendarDays, path: "/appointments" },
  { label: "Medicines", icon: Pill, path: "/medicines" },
  { label: "Health Tracker", icon: HeartPulse, path: "/health/vitals" },
  { label: "Diet & Nutrition", icon: Apple, path: "/nutrition" },
  { label: "Government Schemes", icon: Landmark, path: "/schemes" },
  { label: "Emergency SOS", icon: Siren, path: "/emergency" },
  { label: "Health Education", icon: BookOpen, path: "/education" },
  { label: "Profile", icon: User, path: "/profile" },
  { label: "Settings", icon: Settings, path: "/settings" },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 hidden h-screen w-64 overflow-y-auto border-r bg-white lg:block">
      <div className="flex h-16 items-center border-b px-6">
        <h1 className="text-2xl font-bold text-green-600">Medze</h1>
      </div>

      <nav className="p-4">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <a
              key={item.label}
              href={item.path}
              className="mb-1 flex items-center gap-3 rounded-xl px-4 py-3 text-gray-600 transition hover:bg-green-50 hover:text-green-600"
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
