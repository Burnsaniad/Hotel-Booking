import Link from "next/link";
import Image from "next/image";
import { auth } from "@/auth";
import Logout from "./auth/Logout";

const Navbar = async ({ sideMenu }) => {
  const session = await auth();

  return (
    <>
      {sideMenu && (
        <nav className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur border-b">
          <div className="container flex items-center justify-between py-4 px-4">
            {/* Logo */}
            <Link href="/">
              <Image
                src="/stayswift.svg"
                alt="Stay Swift Logo"
                width={160}
                height={40}
                priority
              />
            </Link>

            {/* Desktop Links */}
            <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
              {["Recommended Places", "About Us", "Contact Us"].map((item) => (
                <li key={item}>
                  <Link href="#" className="relative group">
                    {item}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all group-hover:w-full" />
                  </Link>
                </li>
              ))}

              <li>
                <Link
                  href="/bookings"
                  className="px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 font-semibold"
                >
                  Bookings
                </Link>
              </li>
            </ul>

            {/* Auth */}
            {session?.user ? (
              <div className="flex items-center gap-4">
                {/* Avatar */}
                {/* Avatar */}
                <div className="w-9 h-9 rounded-full overflow-hidden bg-indigo-600 flex items-center justify-center text-white font-bold">
                  {session.user.image ? (
                    <Image
                      src={session.user.image}
                      width={36}
                      height={36}
                      alt={session.user.name || "User Avatar"}
                      className="object-cover"
                    />
                  ) : (
                    <span>{session.user.name?.[0]}</span>
                  )}
                </div>

                <span className="hidden sm:block font-medium">
                  {session.user.name}
                </span>

                <Logout />  
              </div>
            ) : (
              <Link
                href="/login"
                className="px-6 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90 transition"
              >
                Login
              </Link>
            )}
          </div>
        </nav>
      )}
    </>
  );
};

export default Navbar;
