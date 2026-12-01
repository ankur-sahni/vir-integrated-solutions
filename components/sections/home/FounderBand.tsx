import Image from "next/image";
import Link from "next/link";
import { image } from "@/config/images";
import { founderMessage } from "@/data/process";
import { site } from "@/config/site";
import { ArrowRightIcon } from "@/components/ui/icons";

export function FounderBand() {
  const photo = image("founder");
  return (
    <section aria-labelledby="founder-title" className="relative isolate overflow-clip bg-navy py-16 text-white md:py-24 lg:py-32">
      <div
        className="absolute top-1/2 left-[18%] -z-10 size-[640px] -translate-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--blue)_28%,transparent),transparent_65%)]"
        aria-hidden
      />
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="flex justify-center lg:col-span-4 lg:justify-start" data-reveal>
          <div className="rounded-full p-2 ring-1 ring-blue-on-dark/60">
            {photo.src && (
              <Image
                src={photo.src}
                alt={photo.alt}
                width={280}
                height={280}
                sizes="(min-width: 1024px) 280px, 200px"
                className="size-[200px] rounded-full object-cover lg:size-[280px]"
              />
            )}
          </div>
        </div>

        <div className="lg:col-span-8">
          <h2 id="founder-title" className="eyebrow font-sans text-blue-on-dark" data-reveal>
            From the founder
          </h2>
          <blockquote className="mt-6" data-reveal style={{ "--i": 1 } as React.CSSProperties}>
            <p className="max-w-[30ch] font-display text-[clamp(1.25rem,0.95rem+1.4vw,2.5rem)] leading-[1.25] font-medium tracking-[-0.02em] text-white">
              &ldquo;{founderMessage.excerpt}&rdquo;
            </p>
          </blockquote>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4" data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            <p>
              <span className="block font-medium text-white">{site.founder.name}</span>
              <span className="text-small text-white/65">Founder · {site.founder.experience} in IT</span>
            </p>
            <Link href="/about" className="group inline-flex min-h-11 items-center gap-2 font-medium text-white">
              Read more
              <ArrowRightIcon size={18} className="text-blue-on-dark transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
