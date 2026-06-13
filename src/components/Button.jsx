import { Link } from "react-router-dom";

const styles = {
  primary: "bg-accent text-primary hover:bg-amber-400 shadow-lg shadow-amber-500/20",
  dark: "bg-primary text-white hover:bg-slate-800",
  outline: "border border-slate-300 bg-white text-primary hover:border-accent hover:text-amber-700",
};

export default function Button({ children, to, variant = "primary", className = "", ...props }) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition duration-200 ${styles[variant]} ${className}`;
  return to ? <Link className={classes} to={to} {...props}>{children}</Link> : <button className={classes} {...props}>{children}</button>;
}
