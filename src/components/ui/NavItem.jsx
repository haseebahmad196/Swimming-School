import { NavLink } from "react-router-dom";

export default function NavItem({ to, children, end = false }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `sb-nav__link ${isActive ? "active" : ""}`
      }
    >
      {children}
    </NavLink>
  );
}