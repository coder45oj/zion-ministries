"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ChevronDown } from "lucide-react";
import Brand from "../common/brand";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

interface SubMenuItem {
  title: string;
  slug: string;
}

interface MenuItem {
  title: string;
  slug?: string;
  subMenu?: SubMenuItem[];
  order?: number;
}

interface NavbarProps {
  menuItems?: MenuItem[];
}

const Navbar = ({ menuItems = [] }: NavbarProps) => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const pathname = usePathname();

  const onClose = () => setOpen(false);

  return (
    <nav className="w-full bg-white">
      <div className="mx-auto flex h-25 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Brand />

        {/* Desktop Links */}
        <div className="items-center gap-8 lg:flex">
          <div className="hidden items-center gap-8 text-base font-medium lg:flex">
            {menuItems.map((item, idx) =>
              item.subMenu ? (
                <DropdownMenu
                  key={idx}
                  open={dropdownOpen === item.title}
                  onOpenChange={(open) => !open && setDropdownOpen(null)}
                >
                  <DropdownMenuTrigger asChild className="ring-0!">
                    <Button
                      variant="ghost"
                      className="h-auto p-0! text-base hover:bg-transparent"
                      onClick={() =>
                        setDropdownOpen(
                          dropdownOpen === item.title ? null : item.title,
                        )
                      }
                    >
                      {item.title}
                      <ChevronDown />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    // align="start"
                    className="mt-2 space-y-2 rounded-none border-none py-4 shadow-none"
                  >
                    {item.subMenu.map((subItem, idx) => (
                      <DropdownMenuItem
                        key={idx}
                        className="bg-transparent! font-medium"
                      >
                        <Link
                          href={subItem.slug}
                          className="hover:text-[#302E8F]"
                          onClick={() => setDropdownOpen(null)}
                        >
                          {subItem.title}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : item.slug ? (
                <Link
                  href={item.slug}
                  key={idx}
                  className={`${
                    pathname === item.slug
                      ? "text-[#302E8F]"
                      : "hover:text-[#302E8F]"
                  }`}
                >
                  {item.title}
                </Link>
              ) : null,
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="lg"
              asChild
              className="rounded-4xl bg-[#302E8F]! text-sm transition hover:opacity-90 sm:text-base"
            >
              <Link href="#">Watch Live</Link>
            </Button>

            {/* Mobile */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ring-0! lg:hidden"
                >
                  <Menu className="size-8" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>

              <SheetContent
                side="left"
                showCloseButton={false}
                className="w-60 px-5 py-10 sm:w-75 md:hidden"
              >
                <SheetTitle className="sr-only" />
                <SheetDescription className="sr-only" />
                <nav className="flex flex-col space-y-4">
                  <MenuItemComponent menuItems={menuItems} onClose={onClose} />
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

const MenuItemComponent = ({
  menuItems = [],
  onClose,
}: {
  menuItems?: MenuItem[];
  onClose?: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="flex flex-col items-start gap-6 text-base font-medium">
      {menuItems.map((item, idx) =>
        item.subMenu ? (
          <div key={idx} className="w-full">
            <Button
              variant="ghost"
              className="h-auto bg-transparent! p-0! text-base! ring-0!"
              onClick={() => setIsOpen(!isOpen)}
            >
              {item.title}
              <ChevronDown />
            </Button>
            {isOpen && (
              <div className="flex flex-col items-start gap-3 pt-2 pl-4">
                {item.subMenu.map((subItem: SubMenuItem, subIdx: number) => (
                  <Link
                    href={subItem.slug}
                    key={subIdx}
                    className={`${
                      pathname === subItem.slug
                        ? "text-[#302E8F]"
                        : "hover:text-[#302E8F]"
                    }`}
                    onClick={onClose}
                  >
                    {subItem.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : item.slug ? (
          <Link
            href={item.slug}
            key={idx}
            className={`${
              pathname === item.slug ? "text-[#302E8F]" : "hover:text-[#302E8F]"
            }`}
            onClick={onClose}
          >
            {item.title}
          </Link>
        ) : null,
      )}

      {/* <Button
        size="lg"
        asChild
        className="w-full rounded-none bg-[#302E8F]! text-base"
        onClick={onClose}
      >
        <Link href="#">Watch Live</Link>
      </Button> */}
    </div>
  );
};

export default Navbar;
