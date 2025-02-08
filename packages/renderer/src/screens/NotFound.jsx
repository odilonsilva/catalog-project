import { NavLink } from "react-router";

export default function NotFound() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center justify-center text-center font-bold">
      <h1>404</h1>
      <p>Page not found</p>
      <NavLink to="/">Go back to home</NavLink>
    </div>
  );
}
