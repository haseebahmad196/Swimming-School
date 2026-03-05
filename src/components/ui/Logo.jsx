import { Link } from "react-router-dom";
import logo from "../../assets/logo.jpg";

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 group"
      style={{ fontFamily: "Sora, sans-serif" }}
    >
      {/* Logo image */}
      <img
        src={logo}
        alt="getWet logo"
        className="h-12 w-12 rounded-xl object-cover shadow-md transition group-hover:scale-105"
      />

      {/* Brand text */}
      <div className="flex flex-col leading-tight">
        <span className="text-[26px] font-extrabold tracking-[-0.02em] bg-gradient-to-r from-sky-600 via-blue-600 to-cyan-500 bg-clip-text text-transparent">
          GET WET
        </span>

        <span className="text-[12px] font-semibold tracking-wider text-sky-600">
          SWIMMING SCHOOL
        </span>
      </div>
    </Link>
  );
}