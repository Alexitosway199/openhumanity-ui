"use client";
import { previews } from "./previews";
export function Preview({ name }: { name: string }) { const P = previews[name]; return P ? <P /> : null; }
