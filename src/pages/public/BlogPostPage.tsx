import { Link, useParams } from "react-router-dom";
import { Img, PageLoader } from "@/components/common";
import PageHero from "@/components/content/PageHero";
import { useAsync, useDocumentTitle } from "@/hooks";
import { publicService } from "@/services/public";
import { date } from "@/utils/format";
import NotFoundPage from "./NotFoundPage";

const inline = (t: string) => t.split(/(\*\*[^*]+\*\*)/g).map((s, i) => (s.startsWith("**") ? <strong key={i}>{s.slice(2, -2)}</strong> : s));

export default function BlogPostPage() {
  const { slug = "" } = useParams();
  const { data: p, loading } = useAsync(() => publicService.post(slug), [slug]);
  useDocumentTitle(p?.title);
  if (loading) return <PageLoader />;
  if (!p) return <NotFoundPage />;
  return (<>
    <PageHero title={p.title} eyebrow={p.category} subtitle={`${p.author ?? "Southern Rose Team"} · ${date(p.published_at)}`} />
    <article className="container section-sm"><div className="mx-auto" style={{ maxWidth: 760 }}>
      {p.cover_image_url && <Img src={p.cover_image_url} alt="" className="rounded-xl w-100 mb-4" />}
      {p.body.split(/\n{2,}/).map((blk, i) => {
        if (blk.startsWith("## ")) return <h2 key={i} className="h3 mt-5 mb-3">{inline(blk.slice(3))}</h2>;
        if (blk.startsWith("### ")) return <h3 key={i} className="h5 mt-4 mb-2">{inline(blk.slice(4))}</h3>;
        if (blk.trim().startsWith("- ")) return <ul key={i} className="fs-5" style={{ lineHeight: 1.8 }}>{blk.split("\n").map((l, j) => <li key={j}>{inline(l.replace(/^\s*-\s*/, ""))}</li>)}</ul>;
        return <p key={i} className="fs-5" style={{ lineHeight: 1.8 }}>{inline(blk)}</p>;
      })}
      <div className="d-flex gap-2 mt-4"><Link to="/blog" className="btn btn-outline-primary btn-pill px-4">← All posts</Link><Link to="/shop" className="btn btn-primary btn-pill px-4">Shop Ginger Plus</Link></div>
    </div></article></>);
}
