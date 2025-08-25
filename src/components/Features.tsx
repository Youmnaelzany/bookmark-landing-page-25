"use client";

import Image from "next/image";
import { useState } from "react";

import { Button } from "./ui/button";
import { Separator } from "./ui/separator";
import Wrapper from "./Wrapper";

const prosTabs = [
  {
    title: "Simple Bookmarking",
    label: "Bookmark in one click",
    paragraph:
      "Organize your bookmarks however you like. Our simple drag-and-drop interface gives you complete control over how you manage your favorite sites.",
    imageDesktop: "/bookmark-desktop.png",
    imageTablet: "/bookmark-tablet.png",
    imageMobile: "/bookmark-mobile.png",
  },
  {
    title: "Speedy Searching",
    label: "Intelligent search",
    paragraph:
      "Our powerful search feature will help you find saved sites in no time at all. No need to trawl through all of your bookmarks.",
    imageDesktop: "/intelligent-desktop.png",
    imageTablet: "/intelligent-tablet.png",
    imageMobile: "/intelligent-mobile.png",
  },
  {
    title: "Easy Sharing",
    label: "Share your bookmarks",
    paragraph:
      "Easily share your bookmarks and collections with others. Create a shareable link that you can send at the click of a button.",
    imageDesktop: "/sharing-desktop.png",
    imageTablet: "/sharing-tablet.png",
    imageMobile: "/sharing-mobile.png",
  },
];
const Features = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeTab = prosTabs[activeIndex];

  return (
    <section className="min-h-screen py-12">
      <Wrapper className="flex flex-col items-center justify-center gap-y-8">
        {/* Main Center Text */}
        <div className="flex max-w-[311px] flex-col items-center justify-center gap-y-4 text-center md:max-w-[540px]">
          <h1 className="text-3xl leading-[135%] font-medium tracking-[0px] text-[#242A45] md:text-[2rem] md:leading-[125%] md:tracking-[-0.1px]">
            Features
          </h1>
          <p className="text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] md:text-lg md:leading-[155%]">
            Our aim is to make it quick and easy for you to access your favorite
            websites. Your bookmarks sync between your devices so you can access
            them on the go.
          </p>
        </div>
        {/* Tabs */}
        <div className="flex flex-col items-center justify-center gap-4">
          <div
            className="flex flex-col items-center justify-center gap-2 md:grid md:w-full md:grid-cols-3 md:gap-10"
            role="tablist"
            aria-label="Features tabs"
          >
            {prosTabs.map((tab, index) => {
              const isActive = index === activeIndex;
              return (
                <>
                  <button
                    key={tab.title}
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`feature-panel-${index}`}
                    id={`feature-tab-${index}`}
                    onClick={() => setActiveIndex(index)}
                    className={
                      `w-full border-b-2 py-3 text-center text-[0.938rem] leading-[165%] font-normal tracking-[0px] md:border-b-0 md:text-base md:leading-[110%] md:tracking-[0.5px] ` +
                      (isActive
                        ? "border-[#FA5959] text-[#242A45]"
                        : "border-transparent text-[#242A45]/75 hover:text-[#FA5959]/75")
                    }
                  >
                    {tab.title}
                  </button>
                </>
              );
            })}
          </div>
          <div className="relative hidden w-full md:block">
            <Separator />
            <span
              aria-hidden="true"
              className="absolute top-0 h-[3px] bg-[#FA5959] transition-all duration-300"
              style={{ left: `${activeIndex * 33.3333}%`, width: "33.3333%" }}
            />
          </div>
        </div>
      </Wrapper>
      {/* Card */}
      <Wrapper>
        <div
          id={`feature-panel-${activeIndex}`}
          role="tabpanel"
          aria-labelledby={`feature-tab-${activeIndex}`}
          className="flex flex-col items-center justify-center gap-y-8 pt-8 md:gap-y-16 md:pt-10 lg:flex-row lg:justify-between lg:pt-12"
        >
          <div className="relative -left-6 md:-left-10 lg:-left-36">
            {/* Mobile Image */}
            <Image
              src={activeTab.imageMobile}
              alt="illustration"
              width={375}
              height={282}
              className="block md:hidden"
            />
            {/* Tablet Image */}
            <Image
              src={activeTab.imageTablet}
              alt="illustration"
              width={768}
              height={479}
              className="hidden md:block lg:hidden"
            />
            {/* Desktop Image */}
            <Image
              src={activeTab.imageDesktop}
              alt="illustration"
              width={707}
              height={507}
              className="hidden lg:block"
            />
          </div>
          <div className="flex max-w-[311px] flex-col items-center justify-center gap-y-6 text-center md:max-w-[450px] lg:items-start lg:text-left">
            <h3 className="text-3xl leading-[135%] font-medium tracking-[0px] text-[#242A45] md:text-[2rem] md:leading-[125%] md:tracking-[-0.1px]">
              {activeTab.label}
            </h3>
            <p className="text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] md:text-lg md:leading-[155%]">
              {activeTab.paragraph}
            </p>
            <Button
              type="button"
              className="bg-[#5267DF] text-sm leading-[200%] font-medium tracking-[0.25px] text-white"
            >
              More Info
            </Button>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};
export default Features;
