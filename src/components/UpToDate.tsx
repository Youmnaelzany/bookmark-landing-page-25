"use client";

import ContactForm from "./ContactForm";
import Wrapper from "./Wrapper";

const UpToDate = () => {
  return (
    <section className="w-full bg-[#5267DF] pt-12">
      <Wrapper className="flex flex-col items-center justify-center gap-y-8 pb-12">
        <div className="flex max-w-[311px] flex-col items-center justify-center text-center md:max-w-[442px] md:gap-y-6">
          <h2 className="text-xs leading-[300%] font-medium tracking-[5px] text-white md:text-sm md:font-semibold">
            35,000+ ALREADY JOINED
          </h2>
          <p className="text-3xl leading-[135%] font-medium tracking-[0px] text-white md:text-[2rem] md:leading-[125%] md:tracking-[-0.1px]">
            Stay up-to-date with what we&apos;re doing
          </p>
        </div>
        <ContactForm />
      </Wrapper>
    </section>
  );
};
export default UpToDate;
