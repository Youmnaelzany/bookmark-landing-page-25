import Image from "next/image";

import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

const BookmarkManger = () => {
  return (
    <section className="relative py-8 md:py-12">
      <Image
        src="/large-rectangle.png"
        alt="large-rectangle"
        width={312}
        height={100}
        className="absolute top-11 right-0 z-10 md:top-32 md:h-[352px] md:w-[512px] lg:top-28"
      />
      <Wrapper className="relative z-50 flex flex-col items-center justify-center lg:flex-row-reverse lg:justify-between">
        {/* Image Wrapper */}
        <div className="flex flex-col items-center justify-center">
          <Image
            src="/illustration-hero.svg"
            alt="illustration-hero"
            width={657}
            height={466}
          />
        </div>
        {/* Text Wrapper */}
        <div className="flex max-w-[19.563rem] flex-col items-center justify-center gap-y-6 md:max-w-[33.75rem] lg:items-start">
          {/* Title Wrapper */}
          <div className="flex flex-col items-center justify-center gap-y-6 text-center lg:items-start lg:text-left">
            <h1 className="text-3xl leading-[135%] font-medium tracking-[0px] text-[#242A45] md:text-5xl md:leading-[110%]">
              A Simple Bookmark Manager
            </h1>
            <p className="text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] md:text-lg md:leading-[155%]">
              A clean and simple interface to organize your favorite websites.
              Open a new browser tab and see your sites load instantly. Try it
              for free.
            </p>
          </div>
          {/* Buttons Wrapper */}
          <div className="flex items-center justify-between gap-x-4">
            <Button
              type="button"
              className="cursor-pointer bg-[#5267DF] text-[0.938rem] leading-[200%] font-medium tracking-[0px] text-white transition-colors duration-300 ease-in-out hover:border hover:border-[#5267DF] hover:bg-transparent hover:text-[#5267DF]"
            >
              Get it on Chrome
            </Button>
            <Button
              type="button"
              className="cursor-pointer bg-[#F7F7F7] text-[0.938rem] leading-[200%] font-medium tracking-[0px] text-[#242A45] transition-colors duration-300 ease-in-out hover:border hover:border-[#5B6074] hover:bg-transparent hover:text-[#5B6074]"
            >
              Get it on Firefox
            </Button>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};
export default BookmarkManger;
