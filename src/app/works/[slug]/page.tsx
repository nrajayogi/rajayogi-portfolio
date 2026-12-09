import { permanentRedirect, notFound } from "next/navigation";

const LEGACY_MAP: Record<string, string> = {
  "lift-me-up": "/work/van-raam",
  "industrial-xr-thesis": "/work/van-raam",
  "homemade-app": "/work/homemade",
  "homemade-chefs": "/work/archive#homemade-chefs",
  "axal-power": "/work/axal-power",
  "nadi-pulse": "/work/nadi-pulse",
};

export default async function LegacyWorksSlugRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const target = LEGACY_MAP[slug];
  if (target) {
    permanentRedirect(target);
  }
  notFound();
}
