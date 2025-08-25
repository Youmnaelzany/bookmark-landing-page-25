import Image from "next/image";

import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

const extensionBox = [
  {
    image: "/logo-chrome.svg",
    title: "Add to Chrome",
    version: "Minimum version 62",
    width: 102,
    hight: 100,
  },
  {
    image: "/logo-firefox.svg",
    title: "Add to Firefox",
    version: "Minimum version 55",
    width: 105,
    hight: 100,
  },
  {
    image: "/logo-opera.svg",
    title: "Add to Opera",
    version: "Minimum version 46",
    width: 95,
    hight: 100,
  },
];

const Download = () => {
  return (
    <section className="min-h-screen py-12">
      <Wrapper className="flex flex-col items-center justify-center gap-12 md:gap-16 lg:gap-12">
        <div className="flex max-w-[311px] flex-col items-center justify-center gap-y-4 text-center md:max-w-[540px]">
          <h1 className="text-3xl leading-[135%] font-medium tracking-[0px] text-[#242A45] md:text-[2rem] md:leading-[125%] md:tracking-[-0.1px]">
            Download the extension
          </h1>
          <p className="text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] md:text-lg md:leading-[155%]">
            We&apos;ve got more browsers in the pipeline. Please do let us know
            if you&apos;ve got a favorite you&apos;d like us to prioritize.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-y-8 md:flex-row md:justify-between md:gap-x-2 lg:gap-x-8">
          {extensionBox.map(box => (
            <div
              className="flex max-h-[371px] max-w-[280px] flex-col items-center justify-center gap-y-6 rounded-sm p-6 shadow-xl md:max-h-[264px] md:max-w-[220px] lg:max-h-[371px] lg:max-w-[280px]"
              key={box.title}
            >
              <Image
                src={box.image}
                alt={box.title}
                width={box.width}
                height={box.hight}
              />
              <div className="flex flex-col items-center justify-center text-center">
                <h3 className="md:text-text-xl text-[0.938rem] leading-[200%] font-medium tracking-[0px] md:leading-[120%] md:tracking-[0.25px]">
                  {box.title}
                </h3>
                <p className="text-[0.938rem] leading-[165%] font-normal tracking-[0px] md:text-sm md:leading-[200%] md:tracking-[0.25px]">
                  {box.version}
                </p>
              </div>
              <div className="">
                <Button
                  type="button"
                  className="bg-[#5267DF] text-sm leading-[200%] font-medium tracking-[0.25px] text-white md:text-sm md:leading-[200%]"
                >
                  Add & Install Extension
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Wrapper>
    </section>
  );
};
export default Download;
