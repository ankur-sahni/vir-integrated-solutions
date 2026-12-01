import { renderOg } from "@/lib/og";
import { solutionBySlug, solutions } from "@/data/solutions";

export const alt = "VIR Integrated Solutions solution";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const solution = solutionBySlug((await params).slug);
  return renderOg({ eyebrow: solution?.name ?? "Solutions", title: solution?.headline ?? "Everything your IT runs on." });
}
