import { Link, useLocation } from "react-router-dom";

type Props = {
  children: React.ReactNode;
};

function MainLayout({ children }: Props) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Menu Bar Start */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-gray-800">
            Lottery DApp
          </Link>
          <div className="flex space-x-6">
            <Link
              to="/"
              className={`text-gray-700 hover:text-blue-600 transition ${
                location.pathname === "/"
                  ? "font-semibold border-b-2 border-blue-600"
                  : ""
              }`}
            >
              Home
            </Link>
            <Link
              to="/pick-winner"
              className={`text-gray-700 hover:text-blue-600 transition ${
                location.pathname === "/pick-winner"
                  ? "font-semibold border-b-2 border-blue-600"
                  : ""
              }`}
            >
              Pick Winner
            </Link>
          </div>
        </div>
      </nav>
      {/* Menu Bar End */}

      <main className="max-w-4xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}

export default MainLayout;
