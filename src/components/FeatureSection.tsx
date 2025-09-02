import { ArrowRight } from "lucide-react";

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const stats = [
  {
    number: "52%",
    text: "boost in user retention",
  },
  {
    number: "40%",
    text: "decrease in development time",
  },
  {
    number: "2.5x",
    text: "increase in feature adoption",
  },
];

const FeatureSection = () => {
  return (
    <section className="bg-white bg-[url('https://deifkwefumgah.cloudfront.net/shadcnblocks/block/patterns/dot-pattern-2.svg')]  bg-[length:3.125rem_3.125rem] bg-repeat py-24">
      <div className="container max-w-7xl mx-auto">
        {/* Main Content */}
        <div className="mb-16 text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-2">
            Elevate Your Presentations
          </Badge>
          <h2 className="my-6 text-4xl bg-gradient-to-br from-blue-500 to-sky-400 text-transparent bg-clip-text font-medium text-pretty lg:text-6xl">
            Create Beautiful Slides
            <span className="text-primary block">With AI-Powered Speed</span>
          </h2>
          <p className="text-muted-foreground mx-auto mb-8 max-w-3xl text-xl font-medium leading-relaxed">
            DeckMeld lets you generate stunning, professional presentations in
            seconds. Use AI to design, organize, and present your ideas
            effortlessly.
          </p>
          <Button
            size="lg"
            className="px-8 w-48 cursor-pointer active:scale-95 rounded-full py-6 text-lg"
          >
            Try DeckMeld
            <ArrowRight />
          </Button>
        </div>

        {/* Video Section */}
        <div className="mb-16">
          <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-3xl">
            <video
              src="https://cdn.cosmos.so/03095a77-3d2b-4da4-b1d9-78ce650e9754.mp4"
              className="block size-full object-cover object-center"
              loop
              autoPlay
              muted
              controls={false}
            />
          </AspectRatio>
        </div>

        {/* Stats */}
        <div className="bg-indigo-100 rounded-3xl p-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {stats.map((item, i) => (
              <div className="text-center" key={`stats-${i}`}>
                <div className="text-primary mb-2 text-4xl font-medium">
                  {item.number}
                </div>
                <div className="text-muted-foreground text-sm font-medium">
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export { FeatureSection };
