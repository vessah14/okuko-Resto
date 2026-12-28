"use client";
import { useSearchParams } from "next/navigation";
import MenuList, { type Filter } from "./MenuList";
import { CATEGORIES } from "@/lib/site-data";

export default function MenuBrowser() {
  const requested = useSearchParams().get("categorie");
  const filter: Filter = CATEGORIES.find((c) => c.id === requested)?.id ?? "all";

  // replaceState est suivi par useSearchParams : filtrage instantané, sans requête.
  const setFilter = (id: Filter) => window.history.replaceState(null, "", id === "all" ? "/menu" : `/menu?categorie=${id}`);

  return <MenuList filter={filter} onFilter={setFilter} />;
}
