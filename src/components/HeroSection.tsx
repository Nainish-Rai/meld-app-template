import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto">
      <div className="lg:container">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="container flex flex-col items-center py-32 text-center lg:mx-auto lg:items-start lg:px-0 lg:text-left">
            <p className="font-semibold text-primary">Introducing DeckMeld</p>
            <h1 className="my-6 text-4xl bg-gradient-to-br from-blue-500 to-sky-400 text-transparent bg-clip-text font-medium text-pretty lg:text-6xl">
              Effortlessly Create Stunning Slides with AI
            </h1>
            <p className="mb-8 max-w-xl text-muted-foreground lg:text-lg">
              DeckMeld empowers you to generate beautiful, professional
              presentations in seconds. Harness the power of AI to design,
              organize, and present your ideas with ease.
            </p>
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row lg:justify-start">
              <Button className=" w-40 rounded-4xl cursor-pointer h-12 ">
                <ArrowRight className="mr-2 size-4" />
                Get Started
              </Button>
              <Button
                variant="outline"
                className="w-40 rounded-4xl cursor-pointer h-12"
              >
                Learn More
              </Button>
            </div>
          </div>
          <div className="grid aspect-3/4 grid-cols-[1fr_10fr_1fr] grid-rows-[2fr_10fr_2fr] relative bg-[url('https://cdn.cosmos.so/b7ee1626-f551-410e-86c5-6e9b11005e2d?format=jpeg')] bg-cover bg-center bg-no-repeat">
            <div className="border-r border-b border-border"></div>
            <div className="border-b border-border"></div>
            <div className="relative border-b border-l border-border">
              <div className="absolute -bottom-[6px] -left-[6px] size-[12px] rounded-full border-[3px] border-[hsl(var(--color-accent-foreground))] bg-accent-foreground ring-[8px] ring-accent"></div>
            </div>
            <div className="border-r"></div>
            <div className="relative">
              <div className="absolute top-[8%] left-[12%] flex aspect-3/4 w-[60%] justify-center rounded-lg border border-border bg-background">
                <img
                  src="https://cdn.cosmos.so/22fc1591-aaad-4a30-a2d5-5bc0486ebd84?format=jpeg"
                  alt="Description"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="absolute top-[20%] right-[10%] flex aspect-square w-[30%] justify-center rounded-lg border border-border bg-background">
                {" "}
                <img
                  src="https://cdn.cosmos.so/418fce5a-b470-47a4-bfcf-b106e48b5560?format=jpeg"
                  alt="Description"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
              <div className="absolute bottom-[8%] left-[36%] flex aspect-4/3 w-[50%] justify-center rounded-lg border border-border bg-background">
                {" "}
                <img
                  src="https://cdn.cosmos.so/e7033db5-d0c0-464e-8a3d-e962f4ee4276?format=jpeg"
                  alt="Description"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
            <div className="border-l"></div>
            <div className="relative border-t border-r border-border">
              <div className="absolute -top-[6px] -right-[6px] size-[12px] rounded-full border-[3px] border-[hsl(var(--color-accent-foreground))] bg-accent-foreground ring-[8px] ring-accent"></div>
            </div>
            <div className="border-t border-border"></div>
            <div className="border-t border-l border-border"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { Hero };
