import { AexisLogo } from "./components/icons/AexisLogo";

export default function Home() {
  return (
    <main className="h-[calc(100vh-4rem)] w-[calc(100vw-4rem)]">
      <div className="overflow-y-auto w-full h-full relative grid grid-cols-4 [grid-auto-rows:96px] gap-x-4 gap-y-24 bg-background px-4 pb-6 pt-6 font-sans text-foreground border rounded-4xl md:grid-cols-8 md:[grid-auto-rows:112px] md:gap-x-6 md:gap-y-28 md:px-6 md:pb-8 md:pt-8 lg:grid-cols-10 lg:[grid-auto-rows:128px] lg:gap-x-8 lg:gap-y-32 lg:px-8 lg:pb-8 lg:pt-8">
        <div className="col-start-1 col-span-4 row-start-1 self-start flex flex-col gap-8 items-end text-right">
          <AexisLogo fill="currentColor" className="text-foreground" />
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
          <p className="mt-4 w-full text-pretty text-md">
            Research, design, and engineering for emergent ventures.
          </p>
        </div>
        <div className="col-start-8 col-end-11 theme-invert p-8 rounded-xl sticky top-0">
          lol hey!
        </div>
      </div>
    </main>
  );
}
