import { useEffect } from 'react';
import { articles } from '../data/articles';
import { photo } from '../lib/photos';
import { Link } from '../lib/router';
import { SafeImg } from '../components/ProductImage';
export default function Journal({slug}:{slug?:string}) {
 const article = articles.find(a=>a.slug===slug);
 useEffect(()=>{document.title=`${article?.title ?? 'Diário da Garagem'} | Roger's Miniaturas`;},[article]);
 return <main id="conteudo" tabIndex={-1} className="mx-auto min-h-[75svh] max-w-[1400px] px-4 pb-24 pt-40 md:px-8">
 <p className="kicker">Roger's editorial / Diário da garagem</p>
 {slug ? article ? <article className="mx-auto max-w-4xl"><Link to="/blog" className="mt-5 inline-block text-[#f02b24]">← Todos os artigos</Link><h1 className="h-section my-8">{article.title}</h1><SafeImg src={photo(article.image)} alt="Imagem ilustrativa de miniaturas" className="aspect-[16/9] w-full object-cover"/><p className="my-8 text-xl text-[#d8dade]">{article.intro}</p>{article.paragraphs.map(p=><p key={p} className="mb-6 text-base leading-relaxed text-[#b8bcc2]">{p}</p>)}<Link to="/catalogo" className="btn-red mt-6">Explorar catálogo →</Link></article> : <div className="py-12"><h1 className="h-section">Artigo não encontrado</h1><Link to="/blog" className="btn-red mt-6">Voltar ao diário</Link></div> : <><h1 className="h-section mt-5">Diário da <span className="text-[#f02b24]">garagem</span></h1><p className="my-6 max-w-2xl text-[#b8bcc2]">Histórias, dicas e inspiração para quem vive a paixão automotiva em pequenas escalas.</p><div className="grid gap-6 md:grid-cols-2">{articles.map(a=><Link key={a.slug} to={`/blog/${a.slug}`} className="group overflow-hidden border border-white/15 bg-[#151515] hover:border-[#f02b24]"><SafeImg src={photo(a.image)} alt="Imagem ilustrativa de coleção" className="aspect-video w-full object-cover"/><div className="p-6"><p className="kicker">{a.category}</p><h2 className="mt-3 font-display text-2xl uppercase">{a.title}</h2><p className="my-4 text-[#b8bcc2]">{a.intro}</p><span className="text-[#f02b24]">Ler artigo →</span></div></Link>)}</div></>}
 </main>;
}
