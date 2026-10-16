import type { Route } from "next";

export interface LegalSection {
  title: string;
  body: string;
}

export interface LegalRelatedDocument {
  title: string;
  description: string;
  href: Route;
}
