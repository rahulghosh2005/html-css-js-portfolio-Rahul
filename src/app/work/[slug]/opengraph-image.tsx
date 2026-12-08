import { ImageResponse } from "next/og";
import { getCaseStudy } from "@/data/case-studies";

export const dynamic = "force-static";
export { generateStaticParams } from "./page";
export const alt = "Selected work by Rahul Ghosh";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function WorkImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getCaseStudy((await params).slug);
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 65, background: "white", color: "#171717", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}><span>[ rahul ghosh ]</span><span>(selected work)</span></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}><span style={{ fontSize: 82, letterSpacing: -4 }}>{project?.title ?? "Selected work"}</span><span style={{ fontSize: 28, color: "#555", maxWidth: 950 }}>{project?.description ?? "Software & creative direction."}</span></div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20 }}><span>{project?.discipline ?? "Independent practice"}</span><span style={{ color: "#1c44f5" }}>{project?.status ?? "Ongoing"} ↗</span></div>
    </div>, size,
  );
}
