import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";

const CtaSection = () => {
  return (
    <section className="py-32">
      <div className="container mx-auto  overflow-hidden">
        <div className="relative bg-blue-200 mx-auto flex max-w-7xl flex-col justify-between gap-6 overflow-hidden rounded-xl border bg- md:flex-row">
          <div className="max-w-xl self-center p-6 md:p-12">
            <h2 className="mb-3 text-7xl  tracking-tighter text-foreground  md:mb-4 md:text-6xl lg:mb-6">
              Create Stunning Slides Instantly
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              DeckMeld uses AI to help you generate beautiful, professional
              slides in seconds. Try our interactive demo or watch a quick
              walkthrough to see how easy it is to elevate your presentations.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button>Try DeckMeld Demo</Button>
              <Button variant="outline">
                Watch DeckMeld Video
                <Play className="ml-2" />
              </Button>
            </div>
          </div>
          <div className="relative ml-6 max-h-96 md:mt-8 md:ml-0">
            <img
              src="https://gamma.app/_next/static/media/websites.45fd7540.png"
              alt="placeholder"
              className="absolute -bottom-12 left-4 h-48 -translate-x-1/2 -rotate-[120deg]"
            />
            <video
              src="https://static.gamma.app/videos/home/Generate_aad63333.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="z-10 aspect-video h-full w-full rounded-tl-xl border-t border-l object-cover pt-3.5 pl-3.5 backdrop-blur-sm"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export { CtaSection };
