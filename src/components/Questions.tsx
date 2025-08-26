import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

const Questions = () => {
  return (
    <section className="pb-12">
      <Wrapper className="flex flex-col items-center justify-center gap-y-14">
        {/* Main Center Text */}
        <div className="flex max-w-[311px] flex-col items-center justify-center gap-y-4 text-center md:max-w-[540px]">
          <h1 className="text-3xl leading-[135%] font-medium tracking-[0px] text-[#242A45] md:text-[2rem] md:leading-[125%] md:tracking-[-0.1px]">
            Frequently Asked Questions
          </h1>
          <p className="text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] md:text-lg md:leading-[155%]">
            Our aim is to make it quick and easy for you to access your favorite
            websites. Your bookmarks sync between your devices so you can access
            them on the go.
          </p>
        </div>
        <div className="">
          <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger className="cursor-pointer text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] transition-colors duration-300 ease-in-out hover:text-[#FA5959] md:text-lg md:leading-[155%]">
                What is Bookmark?
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p className="max-w-[311px] text-[0.938rem] leading-[200%] font-light tracking-[0px] md:max-w-[540px] md:text-base md:leading-[225%] md:tracking-[0.5px]">
                  Bookmark is a powerful browser extension that helps you
                  organize and access your favorite websites quickly and
                  efficiently. It syncs your bookmarks across all your devices,
                  provides intelligent search capabilities, and allows you to
                  share collections with others. With our simple drag-and-drop
                  interface, you have complete control over how you manage your
                  digital bookmarks.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="cursor-pointer text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] transition-colors duration-300 ease-in-out hover:text-[#FA5959] md:text-lg md:leading-[155%]">
                How can I request a new browser?
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p className="max-w-[311px] text-[0.938rem] leading-[200%] font-light tracking-[0px] md:max-w-[540px] md:text-base md:leading-[225%] md:tracking-[0.5px]">
                  We're always working to expand our browser support! Currently,
                  we support Chrome, Firefox, and Opera. If you'd like to see
                  Bookmark available on a different browser, please contact our
                  support team with your request. We regularly review user
                  feedback and prioritize the most requested browsers for future
                  development. Your input helps us decide which browsers to
                  support next.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="cursor-pointer text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] transition-colors duration-300 ease-in-out hover:text-[#FA5959] md:text-lg md:leading-[155%]">
                What about other Chromium browsers?
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p className="w-full max-w-[311px] text-[0.938rem] leading-[200%] font-light tracking-[0px] md:max-w-[540px] md:text-base md:leading-[225%] md:tracking-[0.5px]">
                  Yes! Bookmark works seamlessly with all Chromium-based
                  browsers including Microsoft Edge, Brave, and Vivaldi. Since
                  these browsers use the same underlying engine as Chrome, our
                  extension is fully compatible and provides the same powerful
                  features. You can install Bookmark from the Chrome Web Store
                  or directly from our website, and it will work perfectly
                  across all Chromium browsers.
                </p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="cursor-pointer text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-[#242A45] transition-colors duration-300 ease-in-out hover:text-[#FA5959] md:text-lg md:leading-[155%]">
                Is there a mobile app?
              </AccordionTrigger>
              <AccordionContent className="flex flex-col gap-4 text-balance">
                <p className="max-w-[311px] text-[0.938rem] leading-[200%] font-light tracking-[0px] md:max-w-[540px] md:text-base md:leading-[225%] md:tracking-[0.5px]">
                  Currently, Bookmark is available as a browser extension for
                  desktop and mobile browsers. We're actively developing a
                  standalone mobile app that will provide enhanced features and
                  offline access to your bookmarks. The mobile app will be
                  available for both iOS and Android devices, allowing you to
                  manage your bookmarks even when you're not browsing. Stay
                  tuned for updates!
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        <Button
          type="button"
          className="bg-[#5267DF] text-sm leading-[200%] font-medium tracking-[0.25px] text-white"
        >
          More Info
        </Button>
      </Wrapper>
    </section>
  );
};
export default Questions;
