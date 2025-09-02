import { ArrowRight } from "lucide-react";

const FeatureSectionThree = () => {
  return (
    <section className="py-32  ">
      <div className="container max-w-7xl mx-auto flex flex-col gap-16 lg:px-16">
        <div className="lg:max-w-2xl">
          <h2 className="mb-3 text-7xl  tracking-tighter text-foreground  md:mb-4 md:text-6xl lg:mb-6">
            Generate{" "}
            <span className="bg-gradient-to-br from-blue-50 to-white text-transparent bg-clip-text">
              beautiful
            </span>{" "}
            slides instantly with AI.
          </h2>
          <p className="mb-8 text-foreground lg:text-lg">
            DeckMeld lets you create stunning presentations in seconds. Just
            describe your topic and let our AI design professional slides for
            you—no design skills required.
          </p>
          <a
            href="#"
            className="group flex items-center text-xs font-medium md:text-base lg:text-lg"
          >
            Try DeckMeld now{" "}
            <ArrowRight className="ml-2 size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <div className="grid gap-6  md:grid-cols-2 lg:gap-8">
          <div className="flex flex-col overflow-clip rounded-xl border border-border md:col-span-2 md:grid bg-background shadow md:grid-cols-2 md:gap-6 lg:gap-8">
            <div className="md:min-h-[24rem] lg:min-h-[28rem] xl:min-h-[32rem]">
              <video
                src="https://static.gamma.app/videos/home/Share_9b5ad53c.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="aspect-16/9 shadow-lg rounded-2xl h-full w-full object-cover object-center"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
              <h3 className="mb-3 text-lg font-medium md:mb-4 md:text-2xl lg:mb-6">
                AI-powered slide creation
              </h3>
              <p className="text-muted-foreground lg:text-lg">
                Instantly turn your ideas into polished slides. DeckMeld uses
                advanced AI to generate layouts, visuals, and text for any
                topic.
              </p>
            </div>
          </div>
          <div className="flex flex-col-reverse overflow-clip rounded-xl border border-border md:col-span-2 bg-white shadow md:grid md:grid-cols-2 md:gap-6 lg:gap-8">
            <div className="flex  flex-col justify-center px-6 py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
              <h3 className="mb-3 text-lg font-medium md:mb-4 md:text-2xl lg:mb-6">
                Effortless customization
              </h3>
              <p className="text-muted-foreground lg:text-lg">
                Easily edit and personalize your slides. Tweak colors, images,
                and content to match your style and message.
              </p>
            </div>
            <div className="md:min-h-[24rem] lg:min-h-[28rem] xl:min-h-[32rem]">
              <video
                src="https://static.gamma.app/videos/home/Edit_06043ae1.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="aspect-16/9 shadow-lg rounded-2xl h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { FeatureSectionThree };
