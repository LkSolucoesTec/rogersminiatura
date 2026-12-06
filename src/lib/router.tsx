import { useEffect, useState, type ComponentProps, type MouseEvent } from "react";

/** Roteador mínimo baseado em hash (funciona em qualquer hospedagem estática). */
function parse() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [path, search = ""] = raw.split("?");
  return { path: path || "/", search };
}

export function useRoute() {
  const [route, setRoute] = useState(parse);
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export function navigate(to: string) {
  window.location.hash = to;
}

export function replaceQuery(path: string, params: Record<string, string>) {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v && sp.set(k, v));
  const s = sp.toString();
  window.history.replaceState(null, "", `#${path}${s ? `?${s}` : ""}`);
}

export function Link({ to, onClick, children, ...rest }: { to: string } & ComponentProps<"a">) {
  return (
    <a
      href={`#${to}`}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        // Mesmo destino: força o rolar para o topo/atualização
        if (!e.defaultPrevented && window.location.hash === `#${to}`) window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Vai para uma seção da home (rola se já estiver na home). */
export function goSection(id: string) {
  if (parse().path === "/") {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    navigate(`/?s=${id}`);
  }
}

export function SectionLink({ id, children, onClick, ...rest }: { id: string } & ComponentProps<"a">) {
  return (
    <a
      href={`#/?s=${id}`}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        goSection(id);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
