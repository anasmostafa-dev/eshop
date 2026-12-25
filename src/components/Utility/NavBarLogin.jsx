import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  User,
  Heart,
  ShoppingCart,
  Package,
  Menu,
  LogOut,
  LayoutDashboard,
  UserCircle,
  ChevronDown,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import NavbarSearchHook from "../Custom-Hook/search/NavbarSearchHook";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "@/Redux/Actions/authAction";
import toast from "react-hot-toast";
import { getLoggedUserCart } from "@/Redux/Actions/cartAction";

export default function NavBarLogin() {
  const [
    searchWord,
    setSearchWord,
    onChange,
    filteredProducts,
    isDropdownOpen,
    setIsDropdownOpen,
    submitSearch,
  ] = NavbarSearchHook();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const userRes = useSelector((state) => state.auth?.user);
  const isCheckedAuth = useSelector((state) => state.auth.isAuthChecked);
  const totalQuantity = useSelector((state) => state.cart?.totalQuantity ?? 0);

  // console.log("user data: ", userRes);
  const isAdmin = userRes?.role === "admin";
  const profileLink = isAdmin ? "/admin" : "/account";
  const profileLabel = isAdmin ? "لوحة التحكم" : "الصفحة الشخصية";
  // إغلاق دروب داون المستخدم عند الضغط خارجه
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  useEffect(() => {
    if (userRes) {
      dispatch(getLoggedUserCart());
    }
  }, [userRes, dispatch]);

  const handleLogout = async () => {
    setIsUserMenuOpen(false);
    await dispatch(logoutUser());
    toast.success("تم تسجيل الخروج بنجاح");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-primary px-3 sm:px-6 py-2.5 font-sans select-none shadow-xs">
      {/* الصف العلوي: اللوجو + البحث (للديسك توب) + الأزرار */}
      <div className="flex items-center justify-between gap-3 sm:gap-6">
        {/* 1. اللوجو */}
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/" className="flex items-center">
            <img
              src="/E-Shop-icon.png"
              alt="Logo"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
              loading="lazy"
            />
          </Link>
        </div>

        {/* 2. حقل البحث للشاشات المتوسطة والكبيرة (Desktop) */}
        <div className="hidden md:block flex-1 max-w-2xl relative">
          <form className="relative" onSubmit={submitSearch}>
            <input
              type="text"
              value={searchWord}
              onChange={onChange}
              onFocus={() => {
                if (searchWord.trim() !== "") setIsDropdownOpen(true);
              }}
              placeholder="ما الذي تبحث عنه؟"
              className="w-full bg-white text-slate-900 text-xs sm:text-sm py-2 px-4 pr-10 rounded-md focus:outline-none shadow-xs transition-all"
            />
            <button
              type="submit"
              aria-label="بحث"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </form>

          {/* Dropdown Suggestions */}
          {isDropdownOpen && filteredProducts.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-md shadow-lg border border-slate-200 overflow-hidden z-50">
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setSearchWord(""); // مسح الكلمة
                    navigate(`/products/${product._id}`); // التوجيه لصفحة المنتج مباشرة عند الضغط
                  }}
                  onMouseDown={(e) => e.preventDefault()}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-100 cursor-pointer transition-colors border-b border-slate-100 last:border-b-0"
                >
                  <img
                    src={product.coverImage}
                    alt={product.title}
                    className="w-12 h-10 object-contain rounded-md border border-slate-200 bg-slate-50 shrink-0"
                  />
                  <div className="flex flex-col flex-1 truncate">
                    <span className="text-xs font-semibold text-slate-800 truncate">
                      {product.title}
                    </span>
                    <span className="text-[10px] text-primary font-bold">
                      {product.price} جنيه
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 3. عناصر التحكم للشاشات الكبيرة (Desktop) */}
        <div className="hidden md:flex items-center gap-2 sm:gap-3 text-xs font-bold text-primary-foreground shrink-0">
          {userRes ? (
            <div className="relative" ref={userMenuRef}>
              <button
                type="button"
                onClick={() => setIsUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-1.5 hover:bg-white/10 py-1.5 px-2.5 rounded-md transition-colors cursor-pointer"
              >
                <User className="w-4.5 h-4.5" />
                <span className="max-w-[120px] truncate">
                  {userRes?.name || "حسابي"}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isUserMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isUserMenuOpen && (
                <div className="absolute left-0 mt-2 w-48 bg-white text-slate-800 rounded-lg shadow-lg border border-slate-200 py-1.5 z-50">
                  <Link
                    to={profileLink}
                    onClick={() => setIsUserMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-bold hover:bg-slate-100 transition-colors"
                  >
                    {isAdmin ? (
                      <LayoutDashboard className="w-4 h-4 text-primary" />
                    ) : (
                      <UserCircle className="w-4 h-4 text-primary" />
                    )}
                    <span>{profileLabel}</span>
                  </Link>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>تسجيل الخروج</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className={`flex items-center gap-1.5 hover:bg-white/10 py-1.5 px-2.5 rounded-md transition-colors ${
                !isCheckedAuth ? "opacity-75" : ""
              }`}
            >
              <User className="w-4.5 h-4.5" />
              <span>تسجيل الدخول</span>
            </Link>
          )}

          <div className="h-4 w-px bg-white/20"></div>

          <Link
            to="/account/orders"
            className="flex items-center gap-1.5 hover:bg-white/10 py-1.5 px-2.5 rounded-md transition-colors"
          >
            <Package className="w-4.5 h-4.5" />
            <span>الطلبات</span>
          </Link>

          <Link
            to="/account/wishlist"
            className="flex items-center gap-1.5 hover:bg-white/10 py-1.5 px-2.5 rounded-md transition-colors"
          >
            <Heart className="w-4.5 h-4.5" />
            <span>المفضلة</span>
          </Link>

          <Link
            to="/cart"
            className="flex items-center gap-1.5 hover:bg-white/10 py-1.5 px-2.5 rounded-md transition-colors"
          >
            <div className="relative">
              <ShoppingCart className="w-4.5 h-4.5" />
              {totalQuantity > 0 && (
                <span className="absolute -top-1.5 -left-2 bg-amber-500 text-slate-950 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black shadow-xs">
                  {totalQuantity}
                </span>
              )}
            </div>
            <span>عربة التسوق</span>
          </Link>
        </div>

        {/* 4. عناصر الموبايل: أيكونة السلة + قائمة البرجر الجانبية (Sheet) */}
        <div className="flex items-center gap-1 md:hidden text-primary-foreground">
          <Link
            to="/cart"
            className="p-2 hover:bg-white/10 rounded-md transition-colors relative"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalQuantity > 0 && (
              <span className="absolute top-0.5 left-0.5 bg-amber-500 text-slate-950 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black">
                {totalQuantity}
              </span>
            )}
          </Link>

          <Sheet>
            <SheetTrigger
              render={
                <button
                  type="button"
                  className="p-2 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
                  aria-label="فتح القائمة الرئيسية"
                />
              }
            >
              <Menu className="w-6 h-6" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-[280px] sm:w-[320px] font-sans p-0"
            >
              <SheetHeader className="p-4 border-b border-slate-100 text-right bg-slate-50">
                <SheetTitle className="text-base mt-5 font-black text-slate-900">
                  {userRes ? `أهلاً، ${userRes.name}` : "القائمة الرئيسية"}
                </SheetTitle>
              </SheetHeader>

              <div className="p-3 space-y-1.5 text-xs font-bold text-slate-800">
                {userRes ? (
                  <>
                    <Link
                      to={profileLink}
                      className="flex items-center gap-3 p-3 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                      {isAdmin ? (
                        <LayoutDashboard className="w-4.5 h-4.5 text-primary" />
                      ) : (
                        <UserCircle className="w-4.5 h-4.5 text-primary" />
                      )}
                      <span>{profileLabel}</span>
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4.5 h-4.5" />
                      <span>تسجيل الخروج</span>
                    </button>

                    <div className="my-2 border-t border-slate-100" />
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center gap-3 p-3 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <User className="w-4.5 h-4.5 text-slate-600" />
                    <span>تسجيل الدخول</span>
                  </Link>
                )}

                <Link
                  to="/account/orders"
                  className="flex items-center gap-3 p-3 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <Package className="w-4.5 h-4.5 text-slate-600" />
                  <span>الطلبات</span>
                </Link>

                <Link
                  to="/account/wishlist"
                  className="flex items-center gap-3 p-3 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <Heart className="w-4.5 h-4.5 text-slate-600" />
                  <span>المفضلة</span>
                </Link>

                <Link
                  to="/cart"
                  className="flex items-center gap-3 p-3 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <div className="relative">
                    <ShoppingCart className="w-4.5 h-4.5 text-slate-600" />
                    {totalQuantity > 0 && (
                      <span className="absolute -top-1.5 -left-2 bg-amber-500 text-slate-950 text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-black shadow-xs">
                        {totalQuantity}
                      </span>
                    )}
                  </div>
                  <span>عربة التسوق</span>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* 5. حقل البحث للشاشات الصغيرة (الموبايل) */}
      <div className="mt-2.5 md:hidden relative">
        <form onSubmit={submitSearch}>
          <input
            type="search"
            enterKeyHint="search"
            value={searchWord}
            onChange={onChange}
            onFocus={() => {
              if (searchWord.trim() !== "") setIsDropdownOpen(true);
            }}
            placeholder="ما الذي تبحث عنه؟"
            className="w-full bg-white text-slate-900 text-xs py-2 px-4 pr-9 rounded-md focus:outline-none shadow-xs"
          />
          <button
            type="submit"
            aria-label="بحث"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>

        {isDropdownOpen && filteredProducts.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-md shadow-lg border border-slate-200 overflow-hidden z-50">
            {filteredProducts.map((product) => (
              <button
                type="button"
                key={product._id}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setIsDropdownOpen(false);
                  setSearchWord("");
                  navigate(`/products/${product._id}`);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 text-right hover:bg-slate-100 transition-colors border-b border-slate-100 last:border-b-0"
              >
                <img
                  src={product.coverImage}
                  alt={product.title}
                  className="w-11 h-10 object-contain rounded-md border border-slate-200 bg-slate-50 shrink-0"
                />
                <span className="flex-1 min-w-0">
                  <span className="block text-xs font-semibold text-slate-800 truncate">
                    {product.title}
                  </span>
                  <span className="block text-[10px] text-primary font-bold mt-0.5">
                    {product.price} جنيه
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
