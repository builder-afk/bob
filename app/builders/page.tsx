import Navbar from "@/components/landing/Navbar";
import ProfessionalsDirectory from "@/components/builders/ProfessionalsDirectory";

export default function BuildersDirectoryPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-28 pt-28 font-body sm:pt-32">
      <Navbar />
      <main className="section-container">
        <h1 className="max-w-3xl text-balance font-heading text-4xl italic leading-[1.05] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Find the people to build it.
        </h1>
        <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-gray-600 sm:text-lg">
          Builders, designers, engineers and suppliers. Select up to three to compare side by side.
        </p>
        <ProfessionalsDirectory />
      </main>
    </div>
  );
}
