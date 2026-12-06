"use client";
import { useEffect } from "react";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export default function Redirect() {
  useEffect(() => { const l = navigator.language.toLowerCase().startsWith("es") ? "es" : "en"; window.location.replace(`${base}/${l}/`); }, []);
  return (
    <main style={{ padding: "4rem 1.5rem", maxWidth: 560, margin: "0 auto" }}>
      <meta httpEquiv="refresh" content={`1;url=${base}/en/`} />
      <h1 style={{ fontFamily: "Georgia, serif" }}>OpenHumanity UI</h1>
      <p><a href={`${base}/en/`}>English</a> · <a href={`${base}/es/`}>Español</a></p>
    </main>
  );
}
