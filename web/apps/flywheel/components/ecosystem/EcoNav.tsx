import { SubNav } from "@/components/research/SubNav";
import { ECO_PAGES } from "@/lib/ecosystem";

/** Sibling links across the ecosystem pages; scrolls inside itself on small screens. */
export function EcoNav({ active }: { active: string }) {
  return <SubNav label="Ecosystem pages" active={active} items={ECO_PAGES.map((p) => ({ href: p.href, label: p.label }))} />;
}

/** Breadcrumb trail for an ecosystem sub-page. */
export function ecoCrumbs(label: string) {
  return [{ label: "Home", href: "/" }, { label: "Ecosystem", href: "/ecosystem" }, { label }];
}
