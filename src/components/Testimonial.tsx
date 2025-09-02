"use client";

import AutoScroll from "embla-carousel-auto-scroll";
import { ChevronRight, Heart, Star, Zap } from "lucide-react";
import { useRef } from "react";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Alice Johnson",
    role: "CEO & Founder",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-1.webp",
    content:
      "DeckMeld has transformed how we create presentations. The AI-powered slide generation is a game changer.",
  },
  {
    name: "David Lee",
    role: "CTO",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-2.webp",
    content:
      "The seamless integration and smart design suggestions from DeckMeld have made our team more productive than ever.",
  },
  {
    name: "Mark Thompson",
    role: "COO",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-3.webp",
    content:
      "DeckMeld's intuitive interface lets us build stunning slides in minutes. It's an essential tool for our daily operations.",
  },
  {
    name: "Emily Carter",
    role: "Tech Lead",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-4.webp",
    content:
      "Our team collaboration has improved thanks to DeckMeld. The AI suggestions help us deliver impactful presentations faster.",
  },
  {
    name: "Sophia Turner",
    role: "Designer",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-5.webp",
    content:
      "DeckMeld makes design effortless. The creative layouts and easy customization are perfect for every project.",
  },
  {
    name: "James Wilson",
    role: "Developer",
    avatar:
      "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/avatar-6.webp",
    content:
      "As a developer, I love how DeckMeld streamlines slide creation and lets me focus on content, not formatting.",
  },
];

const Testimonial = () => {
  const plugin = useRef(
    AutoScroll({
      startDelay: 500,
      speed: 0.7,
    })
  );

  return (
    <section className="py-32  w-full  mx-auto">
      <div className="w-full mx-auto flex flex-col items-center gap-4">
        <div className="flex items-center gap-1 text-sm font-medium">
          <Heart className="h-4 fill-accent w-auto " />
          Loved by thousands of teams
        </div>
        <h2 className="mb-3 text-7xl  tracking-tighter text-foreground  md:mb-4 md:text-6xl lg:mb-6">
          See how DeckMeld{" "}
          <span className="bg-gradient-to-br from-blue-500 to-indigo-400 text-transparent bg-clip-text">
            empowers
          </span>{" "}
          teams
        </h2>
        <p className="text-center text-muted-foreground lg:text-lg">
          Join creators, professionals, and teams using AI to build beautiful
          slides instantly.
        </p>
      </div>
      <div className=" mx-auto w-full">
        <div className="mt-16 space-y-4">
          <Carousel
            opts={{
              loop: true,
            }}
            plugins={[plugin.current]}
            onMouseLeave={() => plugin.current.play()}
            className="relative before:absolute before:top-0 before:bottom-0 before:left-0 before:z-10 before:w-36 before:bg-linear-to-r before:from-background before:to-transparent after:absolute after:top-0 after:right-0 after:bottom-0 after:z-10 after:w-36 after:bg-linear-to-l after:from-background after:to-transparent"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="basis-auto">
                  <Card className="max-w-96 p-6 rounded-4xl border-none shadow-lg select-none">
                    <div className="flex justify-between">
                      <div className="mb-4 flex gap-4">
                        <Avatar className="size-14 rounded-full ring-1 ring-input">
                          <AvatarImage
                            src={testimonial.avatar}
                            alt={testimonial.name}
                          />
                        </Avatar>
                        <div>
                          <p className="font-medium">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                    <q className="leading-7 text-muted-foreground">
                      {testimonial.content}
                    </q>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export { Testimonial };
