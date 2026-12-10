"use client";

import { testimonials } from "@/constants";
import TitleHeader from "@/components/TitleHeader";
import GlowCard from "@/components/GlowCard";

const avatarBgColors = [
  "bg-blue-500",
  "bg-green-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-orange-500",
  "bg-indigo-500",
] as const;

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      aria-label="Client testimonials and reviews"
      className="flex-center section-padding"
    >
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="What People Say About Me?"
          sub="03 / testimonials"
        />

        <div className="lg:columns-3 md:columns-2 columns-1 mt-16">
          {testimonials.map((testimonial, index) => {
            const bgColor = avatarBgColors[index % avatarBgColors.length];
            const initial = testimonial.name.charAt(0).toUpperCase();
            return (
              <GlowCard card={testimonial} key={index} index={index}>
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full text-white font-bold text-sm ${bgColor}`}
                    aria-label={testimonial.name}
                  >
                    {initial}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-muted">{testimonial.mentions}</p>
                  </div>
                </div>
              </GlowCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;