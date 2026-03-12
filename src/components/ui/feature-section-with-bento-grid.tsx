import { Lightbulb, PenTool, Code2, Rocket } from "lucide-react";
import { Badge } from "@/components/ui/badge";

function Feature() {
  return (
    <div className="w-full py-12" id="process">
      <div className="w-full">
        <div className="flex flex-col gap-10">
          <div className="flex gap-4 flex-col items-center text-center">
            <div>
              <Badge variant="outline" className="border-yellow-500 text-yellow-500 bg-yellow-500/10">Process</Badge>
            </div>
            <div className="flex gap-2 flex-col items-center">
              <h2 className="text-3xl md:text-5xl tracking-tighter max-w-xl font-extrabold">
                My Process
              </h2>
              <div className="h-1.5 w-20 bg-yellow-500 mx-auto rounded-full mt-2 mb-4" />
              <p className="text-lg max-w-xl lg:max-w-2xl leading-relaxed tracking-tight text-muted-foreground">
                I don't just write code. I focus on solving the real problem behind the project through a structured approach.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-muted/30 border border-border hover:border-yellow-500/50 transition-colors rounded-2xl h-full lg:col-span-2 p-8 aspect-square lg:aspect-auto flex justify-between flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl group-hover:bg-yellow-500/20 transition-colors"></div>
              <div className="text-6xl font-black text-yellow-500/10 absolute top-6 right-8">01</div>
              <Lightbulb className="w-10 h-10 text-yellow-500 mb-6" />
              <div className="flex flex-col relative z-10">
                <h3 className="text-2xl font-bold tracking-tight mb-2">Discovery</h3>
                <p className="text-muted-foreground max-w-md text-base">
                  Understanding the business problem, defining clear objectives, and researching the target audience to ensure we build the right solution.
                </p>
              </div>
            </div>
            
            <div className="bg-muted/30 border border-border hover:border-yellow-500/50 transition-colors rounded-2xl aspect-square p-8 flex justify-between flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl group-hover:bg-yellow-500/20 transition-colors"></div>
              <div className="text-5xl font-black text-yellow-500/10 absolute top-6 right-6">02</div>
              <PenTool className="w-10 h-10 text-yellow-500 mb-6" />
              <div className="flex flex-col relative z-10">
                <h3 className="text-xl font-bold tracking-tight mb-2">Design</h3>
                <p className="text-muted-foreground text-base">
                  Architecting the right technical solution and crafting an intuitive user experience.
                </p>
              </div>
            </div>

            <div className="bg-muted/30 border border-border hover:border-yellow-500/50 transition-colors rounded-2xl aspect-square p-8 flex justify-between flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-yellow-500/10 rounded-full blur-2xl group-hover:bg-yellow-500/20 transition-colors"></div>
              <div className="text-5xl font-black text-yellow-500/10 absolute top-6 right-6">03</div>
              <Code2 className="w-10 h-10 text-yellow-500 mb-6" />
              <div className="flex flex-col relative z-10">
                <h3 className="text-xl font-bold tracking-tight mb-2">Development</h3>
                <p className="text-muted-foreground text-base">
                  Building a clean, scalable, and performant product using modern technologies.
                </p>
              </div>
            </div>
            
            <div className="bg-muted/30 border border-border hover:border-yellow-500/50 transition-colors rounded-2xl h-full lg:col-span-2 p-8 aspect-square lg:aspect-auto flex justify-between flex-col relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl group-hover:bg-yellow-500/20 transition-colors"></div>
              <div className="text-6xl font-black text-yellow-500/10 absolute top-6 right-8">04</div>
              <Rocket className="w-10 h-10 text-yellow-500 mb-6" />
              <div className="flex flex-col relative z-10">
                <h3 className="text-2xl font-bold tracking-tight mb-2">Delivery</h3>
                <p className="text-muted-foreground max-w-md text-base">
                  Rigorous testing, smooth deployment, and ongoing support to ensure the product delivers real value from day one.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { Feature };
