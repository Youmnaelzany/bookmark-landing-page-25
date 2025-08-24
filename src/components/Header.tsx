import Image from "next/image";
import Link from "next/link";

import Mobile from "./Mobile";
import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

export const navLinks = [
  { label: "Features", link: "/" },
  { label: "Pricing", link: "/" },
  { label: "Contact", link: "/" },
];

const Header = () => {
  return (
    <header className="py-8">
      <Wrapper className="flex items-center justify-between">
        <Image src="/logo-bookmark.svg" alt="Logo" width={148} height={25} />
        <nav className="hidden gap-6 lg:flex lg:items-center lg:justify-between">
          {navLinks.map(items => (
            <Link
              key={items.label}
              href={items.link}
              className="cursor-pointer text-sm leading-[200%] font-normal tracking-[0.25px] text-[#242A45] transition-colors duration-300 ease-in-out hover:text-[#FA5959]"
            >
              {items.label}
            </Link>
          ))}
          <Button
            type="button"
            size={"lg"}
            className="cursor-pointer bg-[#FA5959] text-sm leading-[200%] font-normal tracking-[0.25px] text-white transition-colors duration-300 ease-in-out hover:border hover:border-[#FA5959] hover:bg-transparent hover:text-[#FA5959]"
          >
            Login
          </Button>
        </nav>
        <Mobile />
      </Wrapper>
    </header>
  );
};
export default Header;
