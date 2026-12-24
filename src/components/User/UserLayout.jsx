import { useState, useRef, useEffect } from "react";
import { Link, useLocation, Outlet, useNavigate } from "react-router-dom";
import {
  ListOrdered,
  Heart,
  MapPin,
  UserRound,
  LockKeyhole,
  ShieldCheck,
  X,
  ChevronDown,
  Menu,
  Search,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getLoggedUser, logoutUser } from "@/Redux/Actions/authAction";
import toast from "react-hot-toast";

const menuSections = [
  {
    items: [
      {
        label: "الطلبات",
        path: "/account/orders",
        icon: ListOrdered,
      },
      {
        label: "المفضلة",
        path: "/account/wishlist",
        icon: Heart,
      },
      {
        label: "العناوين الشخصية",
        path: "/account/addresses",
        icon: MapPin,
      },
      {
        label: "الملف الشخصي",
        icon: UserRound,
        id: "profile",
        subMenu: [
          {
            label: "عرض الملف الشخصي",
            path: "/account/profile",
            icon: UserRound,
          },
          {
            label: "تغيير كلمة المرور",
            path: "/account/change-password",
            icon: LockKeyhole,
          },
        ],
      },
    ],
  },
];

const UserLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [openSubMenus, setOpenSubMenus] = useState({ categories: true });
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const profileDropdownRef = useRef(null);

  const userData = useSelector((state) => state.auth?.user);

  useEffect(() => {
    dispatch(getLoggedUser());
  }, [dispatch]);

  // إغلاق قائمة البروفايل عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileDropdownRef.current &&
        !profileDropdownRef.current.contains(event.target)
      ) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleSubMenu = (id) => {
    setOpenSubMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };
  const handleLogout = async () => {
    setIsProfileOpen(false);
    await dispatch(logoutUser());
    toast.success("تم تسجيل الخروج بنجاح");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;
  const isSubActive = (subMenu) =>
    subMenu.some((item) => location.pathname === item.path);

  return (
    <div className="min-h-screen bg-slate-100/70 flex dir-rtl text-right font-sans antialiased">
      {/* Overlay for mobile sidebar */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Component */}
      <aside
        className={`
        fixed lg:static inset-y-0 right-0 z-50 w-64 bg-primary text-white flex flex-col transition-all duration-300 ease-in-out shrink-0 border-l border-slate-800/80 shadow-2xl
        ${isMobileSidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0"}
      `}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-slate-400/80 flex items-center justify-between bg-primary">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center p-1.5 shadow-sm">
              <img
                src="/E-Shop-icon.png"
                alt="E-Shop Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.nextSibling.style.display = "block";
                }}
                loading="lazy"
              />
              <ShieldCheck className="w-5 h-5 text-emerald-500 hidden" />
            </div>
            <div>
              <h1 className="font-black text-md text-white tracking-tight">
                <span class="text-orange-500">E</span>-Shop
              </h1>
              <p className="text-[10px] text-slate-400 font-bold">
                إدارة الحساب
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsMobileSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-3.5 py-6 space-y-7 custom-scrollbar">
          {menuSections.map((section, idx) => (
            <div key={idx} className="space-y-1.5">
              <h2 className="px-3 text-[10px] font-extrabold text-slate-100 tracking-wider uppercase">
                {section.title}
              </h2>
              <div className="space-y-1">
                {section.items.map((item, itemIdx) => {
                  const ItemIcon = item.icon;

                  if (item.subMenu) {
                    const isOpen = !!openSubMenus[item.id];
                    const hasActiveChild = isSubActive(item.subMenu);

                    return (
                      <div key={itemIdx} className="space-y-1">
                        <button
                          onClick={() => toggleSubMenu(item.id)}
                          className={`
                            w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer group
                            ${
                              hasActiveChild
                                ? "text-white bg-slate-950 border border-slate-800"
                                : "text-slate-400 hover:bg-slate-900 hover:text-slate-100"
                            }
                          `}
                        >
                          <div className="flex text-white items-center gap-3">
                            <ItemIcon
                              className={`w-4 h-4 transition-colors ${
                                hasActiveChild
                                  ? "text-white-400"
                                  : "text-slate-500 group-hover:text-slate-300"
                              }`}
                            />
                            <span>{item.label}</span>
                          </div>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 text-slate-500 ${
                              isOpen ? "rotate-180 text-white" : ""
                            }`}
                          />
                        </button>

                        {/* Dropdown Menu */}
                        {isOpen && (
                          <div className="mr-4 pr-3 border-r border-slate-800 space-y-1 pt-1">
                            {item.subMenu.map((sub, subIdx) => (
                              <Link
                                key={subIdx}
                                to={sub.path}
                                onClick={() => setIsMobileSidebarOpen(false)}
                                className={`
                                  flex items-center gap-2.5 text-white px-3 py-2 rounded-lg text-xs font-bold transition-all block
                                  ${
                                    isActive(sub.path)
                                      ? "bg-slate-950/60  border border-emerald-500/20"
                                      : "hover:text-slate-200 hover:bg-slate-900/60"
                                  }
                                `}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                                    isActive(sub.path)
                                      ? "bg-emerald-400 ring-4 ring-emerald-500/20"
                                      : "bg-slate-700"
                                  }`}
                                />
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={itemIdx}
                      to={item.path}
                      onClick={() => setIsMobileSidebarOpen(false)}
                      className={`
                        flex items-center gap-3 text-white px-3 py-2.5 rounded-xl text-xs font-bold transition-all group
                        ${
                          isActive(item.path)
                            ? "bg-slate-950 shadow-md shadow-emerald-950/50 font-black"
                            : " hover:bg-slate-900 hover:text-slate-100"
                        }
                      `}
                    >
                      <ItemIcon
                        className={`w-4 h-4 transition-colors ${
                          isActive(item.path)
                            ? "text-white"
                            : "text-slate-500 group-hover:text-slate-300"
                        }`}
                      />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div class="text-center p-3 text-[13px] font-bold">
          <Link to="/" onClick={() => setIsMobileSidebarOpen(false)}>
            <button class="bg-orange-700 w-full rounded-xl py-2 cursor-pointer">
              الصفحة الرئيسية
            </button>
          </Link>
        </div>

        {/* System Version Footer */}
        <div className="p-4 border-t border-slate-400/80 bg-primary flex items-center justify-between text-[11px] font-bold text-slate-500">
          <span>نسخة النظام</span>
          <span className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 text-emerald-400 text-[10px]">
            v1.0.0 ERP
          </span>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200/90 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Search Input */}
            <div className="relative hidden sm:block w-72">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="بحث في النظام، الطلبات، المنتجات..."
                className="w-full text-xs pr-9 pl-4 py-2 rounded-xl bg-slate-50 border border-slate-200/80 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all font-semibold text-slate-800 placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Top Actions */}
          <div className="flex items-center gap-3">
            {/* Profile Dropdown */}
            <div className="relative" ref={profileDropdownRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2.5 p-1.5 pl-3 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all cursor-pointer"
              >
                <div className="w-8 h-8 rounded-full bg-emerald-700 text-white font-black text-xs flex items-center justify-center shadow-xs border border-white">
                  {userData?.name?.trim()?.slice(0, 1)?.toUpperCase() || "م"}
                </div>
                <div className="hidden md:flex flex-col text-right">
                  <span className="text-xs font-black text-slate-800 leading-tight">
                    {userData?.name}
                  </span>
                </div>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
                    isProfileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Dropdown Menu Body */}
              {isProfileOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="p-3 bg-slate-50 rounded-xl mb-1 text-right">
                    <p className="text-xs font-black text-slate-900">
                      {userData?.name}
                    </p>
                    <p className="text-[11px] font-medium text-slate-500 truncate">
                      {userData?.email}
                    </p>
                  </div>

                  <div className="space-y-0.5">
                    <Link
                      to="/account/profile"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <User className="w-4 h-4 text-slate-500" />
                      إدارة الحساب والبروفايل
                    </Link>

                    <Link
                      to="/account/change-password"
                      onClick={() => setIsProfileOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                    >
                      <Settings className="w-4 h-4 text-slate-500" />
                      تغيير كلمة المرور
                    </Link>
                  </div>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-red-500" />
                    تسجيل الخروج
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default UserLayout;
