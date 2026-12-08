import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Rahul Ghosh portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 65, background: "#fff", color: "#171717", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}><span>[ rahul ghosh ]</span><span>Calgary · Edmonton · Toronto</span></div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 72, letterSpacing: -3, lineHeight: 1.1 }}><span>Hi my name is Rahul.</span><span style={{ color: "#1c44f5" }}>I like to build things i find cool.</span></div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 20 }}><span>Yuunme / BTR / Function</span><span>@withhrah</span></div>
    </div>,
    size
  );
}
