"use client";

import Image from "next/image";
import Link from "next/link";
import SearchBar from "./SearchBar";
import { Bell, Home, ShoppingCart } from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";
import { Button } from "./ui/button";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ProfileButton } from "./ProfileButton";

const Navbar = () => {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  return (
    <nav className="w-full flex items-center justify-between border-b border-gray-200 pb-4">
      {/* LEFT */}
      <Link href="/" className="flex items-center">
        <Image
          src="/logo.png"
          alt="TrendLama"
          width={36}
          height={36}
          className="w-6 h-6 md:w-9 md:h-9"
        />
        <p className="hidden md:block text-md font-medium tracking-wider">
          TRENDLAMA.
        </p>
      </Link>
      {/* RIGHT */}
      <div className="flex items-center gap-6">
        <SearchBar />
        <Link href="/">
          <Home className="w-4 h-4 text-gray-600" />
        </Link>
        <Bell className="w-4 h-4 text-gray-600" />
        <ShoppingCartIcon />
        {user ? (
          // <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
          //   <Avatar className="h-8 w-8 rounded-lg">
          //     <AvatarImage
          //       src={user.image ?? undefined}
          //       alt={user.name ?? "User"}
          //     />
          //     <AvatarFallback className="rounded-lg">
          //       {user.name ? user.name.slice(0, 2).toUpperCase() : "U"}
          //     </AvatarFallback>
          //   </Avatar>
          //   <div className="grid flex-1 text-left text-sm leading-tight">
          //     <span className="truncate font-medium">{user.name}</span>
          //     <span className="truncate text-xs">{user.email}</span>
          //   </div>
          //   <ProfileButton/>
          // </div>
          <ProfileButton />
        ) : (
          <div className="space-x-2">
            <Link href="/sign-in">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link href="/sign-up">
              <Button variant="default">Sign Up</Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
