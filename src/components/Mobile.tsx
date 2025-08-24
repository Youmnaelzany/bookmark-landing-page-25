import Image from "next/image";
import Link from "next/link";

import { SquareMenu } from "lucide-react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { navLinks } from "./Header";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

const Mobile = () => {
  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger>
          <SquareMenu className="size-7 text-[#242A45]" />
        </SheetTrigger>
        <SheetContent className="bg-[#242A45]/80 px-6 py-9 sm:px-8 md:px-10">
          <div className="pb-2">
            <Image
              src="/logo-bookmark-white.svg"
              alt="Logo"
              width={148}
              height={25}
            />
          </div>
          <Separator className="opacity-80" />
          <nav className="flex flex-col items-center justify-between gap-10 pt-16">
            {navLinks.map(items => (
              <Link
                key={items.label}
                href={items.link}
                className="cursor-pointer text-xl leading-[17px] font-normal tracking-[2.31px] text-white transition-colors duration-300 ease-in-out hover:text-[#FA5959]"
              >
                {items.label}
              </Link>
            ))}

            <Button
              type="button"
              className="h-12 w-full cursor-pointer border border-white bg-transparent text-xl leading-[17px] font-normal tracking-[2.31px] text-white transition-colors duration-300 ease-in-out hover:border-none hover:bg-white hover:font-bold hover:text-[#FA5959]"
            >
              Login
            </Button>
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
};
export default Mobile;
