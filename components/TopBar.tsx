"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "./ui/sidebar";
import { Avatar, AvatarBadge, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import Link from "next/link";

const breadcrumbs: Record<string, string> = {
  "/": "/Dashboard",
  "/reports": "/Detail-reports",
  "/importdata": "/Import-data",
};

const TopBar = () => {
  const pathname = usePathname();

  return (
    <>
      <header className="flex flex-row lg:flex-row justify-between sticky top-0 z-50 gap-2 px-2 md:pl-6 py-3 lg:h-topbar lg:items-center lg:px-8 lg:py-0 bg-surface border-b border-line">
        <div className="text-label-field font-bold flex gap-3 items-center">
          <SidebarTrigger className="md:absolute md:left-0 md:top-10 md:z-20 md:-translate-x-1/2 md:rounded-full md:border md:bg-white md:shadow-sm" />
          {breadcrumbs[pathname] ?? pathname}
        </div>
        <div className="flex justify-between items-center gap-3">
          <div className="text-body-m text-action">User</div>
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Avatar>
                    <AvatarImage src="/User.jpg" alt="user" />
                    <AvatarFallback>CN</AvatarFallback>
                    <AvatarBadge className="bg-green-600 dark:bg-green-800" />
                  </Avatar>
                </Button>
              }
            />
            <DropdownMenuContent className="w-32">
              <DropdownMenuGroup>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem render={<a href="https://github.com/esajayantika/NEXT-InSpect" target="_blank" rel="nooper noreferrer" />}>Help</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem variant="destructive">Log out</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
    </>
  );
};

export default TopBar;
