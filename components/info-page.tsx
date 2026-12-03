import type {ReactNode} from "react";
import Link from "next/link";
import {pageMetadata} from "@/lib/metadata";

export function infoMetadata(title: string, description: string, slug: string, index = true) {
  return pageMetadata(title, description, `/${slug}`, index);
}

export function InfoPage({title, intro, children}: {title: string; intro?: string; children: ReactNode}) {
  return <div className="info wrap">
    <header className="info-header"><Link className="text-link" href="/">Cart Menu home</Link><h1>{title}</h1>{intro && <p>{intro}</p>}</header>
    <div className="info-body">{children}</div>
  </div>;
}
