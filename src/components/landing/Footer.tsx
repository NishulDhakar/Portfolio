import React from "react";
import Container from "@/components/common/Container";
import Image from "next/image";

export default function Footer() {
  const banner = "/assets/1.jpeg";

  return (
    <Container className="mx-auto max-w-3xl p-3">
      <div className="relative mt-4 overflow-hidden rounded-2xl min-h-32 sm:h-40 flex items-center justify-center">

        {/* Background Image */}
        <Image
          src={banner}
          alt="banner"
          fill
          className="object-cover"
        />

        {/* Optional overlay for readability */}
<div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />


        {/* Text Content */}
        <div className="relative z-10 text-center text-white">
          <div className="flex gap-2 mt-20 items-center justify-center">
            <span className="text-xs sm:text-sm">
              Designed and Developed by
            </span>
            <p className="underline">Nishul Dhakar</p>
          </div>

          <div>
            <span>
              &copy; {new Date().getFullYear()} All Rights Reserved
            </span>
          </div>
        </div>

      </div>
    </Container>
  );
}
