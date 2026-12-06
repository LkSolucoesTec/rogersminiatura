import { useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Journal from "./pages/Journal";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import ProductPage from "./pages/Product";
import { NoticeHost } from "./lib/commerce";
import { Link, useRoute } from "./lib/router";
import { gsap, prefersReduced, ScrollTrigger } from "./lib/motion";

function safeDecode(value: string) { try { return decodeURIComponent(value); } catch { return value; } }

export default function App() {
  const route = useRoute();
  const sweep = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  // transição entre páginas: varredura vermelha + retorno ao topo
  useEffect(() => {
    const hasSection = new URLSearchParams(route.search).has("s") && route.path === "/";
    if (first.current) {
      first.current = false;
    } else {
      if (!hasSection) window.scrollTo({ top: 0, behavior: "auto" });
      if (!prefersReduced() && sweep.current) {
        gsap.fromTo(sweep.current, { xPercent: -101, opacity: 1 }, { xPercent: 101, duration: 0.75, ease: "power3.inOut" });
      }
    }
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => window.clearTimeout(t);
  }, [route.path]);

  let page;
  if (route.path.startsWith("/produto/")) page = <ProductPage key={route.path} slug={safeDecode(route.path.replace("/produto/", ""))} />;
  else if (route.path === "/blog" || route.path.startsWith("/blog/")) page = <Journal slug={route.path === "/blog" ? undefined : safeDecode(route.path.slice(6))} />;
  else if (route.path === "/catalogo") page = <Catalog route={route} />;
  else if (route.path === "/") page = <Home search={route.search} />;
  else
    page = (
      <main className="grid min-h-[80svh] place-items-center px-6 pt-32 text-center" id="conteudo" tabIndex={-1}>
        <div>
          <p className="kicker">Erro 404</p>
          <h1 className="mt-3 font-display text-4xl uppercase">Página não encontrada</h1>
          <Link to="/" className="btn-red mt-8">Voltar à garagem</Link>
        </div>
      </main>
    );

  return (
    <>
      <a href="#conteudo" onClick={(e) => { e.preventDefault(); document.getElementById("conteudo")?.focus(); document.getElementById("conteudo")?.scrollIntoView(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:bg-[#f02b24] focus:px-4 focus:py-3 focus:font-tech">
        Pular para o conteúdo
      </a>
      <Navbar solid={route.path !== "/"} />
      {page}
      <Footer />
      <NoticeHost />
      <div ref={sweep} className="pointer-events-none fixed inset-x-0 top-0 z-[120] h-[3px] -translate-x-full bg-gradient-to-r from-transparent via-[#f02b24] to-transparent shadow-[0_0_20px_#f02b24]" aria-hidden="true" />
    </>
  );
}
