"use client";

import { useState } from "react";

import { CircleX } from "lucide-react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";

const ContactForm = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    if (!email.trim()) {
      setError("Whoops, make sure it's an email");
      return;
    }

    if (!validateEmail(email)) {
      setError("Whoops, make sure it's an email");
      return;
    }

    setError("");
    console.log("Valid email submitted:", email);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (isSubmitted && error) {
      setError("");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2">
      <div className="flex max-w-[311px] flex-col items-center justify-center gap-4 md:max-w-[442px] md:flex-row md:items-start md:justify-between">
        <div className="relative flex flex-col gap-2">
          <Input
            type="text"
            value={email}
            onChange={handleEmailChange}
            placeholder="example@email.com"
            className={`h-12 w-[300px] bg-white text-[0.938rem] leading-[165%] font-normal tracking-[0px] text-black placeholder:text-black/25 ${
              error ? "border-red-500" : ""
            }`}
          />
          {error && (
            <div className="flex items-center gap-2 rounded-md bg-[#FA5959] px-4 py-2 md:absolute md:top-14">
              <CircleX />
              <span className="text-sm font-medium text-white">{error}</span>
            </div>
          )}
        </div>
        <Button
          type="submit"
          className="h-12 w-full cursor-pointer bg-[#FA5959] text-[0.938rem] leading-[200%] font-medium tracking-[0px] text-white transition-colors duration-300 ease-in-out hover:border-2 hover:border-[#FA5959] hover:bg-white hover:text-[#FA5959] md:w-auto"
        >
          Contact Us
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
