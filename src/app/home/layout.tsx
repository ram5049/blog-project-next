import Image from "next/image";
import Link from "next/link";
import UserAvatarComponent from "../(components)/UserAvatarComponent";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <div className="navbar-container flex justify-between items-center px-8 py-4 bg-white border-b border-gray-200 shadow-sm">
        <Link href="/home" className="logo cursor-pointer">
          <h1 className="text-2xl font-bold text-gray-900">Blog</h1>
        </Link>
        <div className="search-bar relative">
          <input
            type="text"
            className="bg-gray-50 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-300 text-sm rounded-lg px-4 py-2 min-w-80 pr-10 border border-gray-200"
            placeholder="Search Blog..."
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-gray-400">
            <Image
              src="/magnifying-glass.png"
              alt="search"
              width="15"
              height="10"
            ></Image>
          </div>
        </div>
        <UserAvatarComponent />
      </div>
      {children}
    </div>
  );
}
