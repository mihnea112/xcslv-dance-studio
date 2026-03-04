import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';

export default function Navbar() {
  const location = useLocation();
  const isAppPage = location.pathname === '/schedule' || location.pathname === '/admin';

  return (
    <header className="flex items-center justify-between border-b border-white/10 px-6 py-4 lg:px-20 sticky top-0 z-50 bg-background-dark/80 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-4 group">
          <div className="h-8 w-auto transition-transform group-hover:scale-105">
            <img 
              className="h-full object-contain" 
              alt="XCSLV minimalist gold logo" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLsKgL9lcvXAbE45uOh6t_SvHXCzNJfyPyBcBJGIsgvEgeIL3w2XbSQX02LalpDcjiy8XyHNZELgKolSzLaFk8lA5PjDRUl7hok077RKmo9RdGS5CTD_8RQgmk9tiU5mWLqX_4fI89UpjE_0q0R_VGOJyy7A5snbeGdYgOMlGP57yZD0KmMPPC-M_Pa-wjUlTjlGCNOBrI4ofV29YARHt2Xb9F-Olls3c4bAvnJhfopCfeYto35Zw8_MBDRQSvCW3F7evMl113UEY" 
            />
          </div>
          <h2 className="text-slate-100 text-xl font-extrabold tracking-wider group-hover:text-primary transition-colors">XCSLV</h2>
        </Link>
      </div>
      
      <nav className="hidden md:flex items-center gap-10">
        <Link to="/" className={clsx("text-sm font-medium transition-colors", location.pathname === '/' ? "text-primary" : "text-slate-300 hover:text-primary")}>
          Acasă
        </Link>
        <Link to="/schedule" className={clsx("text-sm font-medium transition-colors", location.pathname === '/schedule' ? "text-primary" : "text-slate-300 hover:text-primary")}>
          Rezervări
        </Link>
        <Link to="/admin" className={clsx("text-sm font-medium transition-colors", location.pathname === '/admin' ? "text-primary" : "text-slate-300 hover:text-primary")}>
          Admin
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        {isAppPage ? (
          <div className="flex items-center gap-4">
             <button className="p-2 hover:bg-white/5 rounded-full transition-colors text-slate-300 hover:text-primary">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="size-9 rounded-full border border-primary/30 overflow-hidden cursor-pointer hover:border-primary transition-colors">
              <img 
                alt="Avatar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWXZ5Zc7WR_IsDmeIz75dcLasG3GthdPoRdlXkW1Rud3khBaDISffE_vOzJ9qp5aVSUIMULNaIsAA7fPECQjN_ZLjuQDu9uYCYoWOAe-wRWjEFfssvbrIM4qqqaNl9YmXFAHGaJvdqVvAfSgP5TTePxh1Mcy99M7CduZweT-myKAvLIKYZCNADgY-iB40gFl2eUR5Dl799clJ-JLd4hy2GGT2wXQ6tv-Zs6rwwuZSUFg8rrfkVxXLfo-sKfm4P-buArLg4YnMIggA" 
              />
            </div>
          </div>
        ) : (
          <Link to="/schedule" className="flex min-w-[120px] cursor-pointer items-center justify-center rounded-lg h-10 px-5 bg-primary text-background-dark text-sm font-bold transition-transform active:scale-95 hover:brightness-110">
            Intră în cont
          </Link>
        )}
      </div>
    </header>
  );
}
