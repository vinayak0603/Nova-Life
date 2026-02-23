import useScrollAnimation from "@/hooks/useScrollAnimation";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Tag } from "lucide-react";

const posts = [
  {
    slug: "understanding-ivf-success-rates",
    title: "Understanding IVF Success Rates: What the Numbers Really Mean",
    excerpt: "A 72% success rate sounds impressive — but what does it actually measure? We break down clinical pregnancy rates, live birth rates, and what you should really ask your fertility doctor.",
    category: "IVF Education",
    readTime: "6 min read",
    date: "February 12, 2025",
    img: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80&fit=crop",
    author: "Dr. Meera Shah",
  },
  {
    slug: "common-causes-of-infertility",
    title: "Common Causes of Infertility in Men and Women",
    excerpt: "Infertility affects 1 in 6 couples globally. This guide explains the most common causes — hormonal imbalances, structural issues, male factor — and what modern medicine can do about each.",
    category: "Fertility Basics",
    readTime: "8 min read",
    date: "January 28, 2025",
    img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80&fit=crop",
    author: "Dr. Meera Shah",
  },
  {
    slug: "when-to-see-fertility-specialist",
    title: "When Should You See a Fertility Specialist?",
    excerpt: "Knowing when to stop waiting and start getting answers can change everything. We outline clear guidelines for when to book that first fertility consultation — based on age, history, and symptoms.",
    category: "Patient Guide",
    readTime: "5 min read",
    date: "January 15, 2025",
    img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=80&fit=crop",
    author: "Dr. Meera Shah",
  },
  {
    slug: "ivf-myths-vs-facts",
    title: "IVF Myths vs Facts: Separating Truth from Misinformation",
    excerpt: "\"IVF babies are weaker.\" \"It always leads to twins.\" \"IVF is the last resort.\" We address the 10 most common myths about IVF with evidence-based facts.",
    category: "IVF Education",
    readTime: "7 min read",
    date: "December 30, 2024",
    img: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?w=800&q=80&fit=crop",
    author: "Dr. Riya Patel",
  },
];

const categories = ["All", "IVF Education", "Fertility Basics", "Patient Guide", "Male Fertility", "PCOS"];

const Blog = () => {
  useScrollAnimation();

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-background px-6 text-center">
        <div className="max-w-3xl mx-auto reveal">
          <p className="font-sans text-sm tracking-[0.2em] text-teal uppercase mb-5">Knowledge & Guidance</p>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-6">
            The NovaLife Blog
          </h1>
          <p className="font-sans text-muted-foreground text-lg leading-relaxed">
            Expert-written, evidence-based articles to guide, educate, and support you through your fertility journey.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mt-10 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`font-sans text-sm px-5 py-2 rounded-full border transition-all ${
                cat === "All"
                  ? "bg-teal text-white border-teal shadow-teal"
                  : "bg-white text-foreground/60 border-border hover:border-teal hover:text-teal"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Post */}
      <section className="pb-12 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="reveal">
            <div className="grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-card border border-border">
              <div className="relative overflow-hidden h-80 lg:h-auto">
                <img
                  src={posts[0].img}
                  alt={posts[0].title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-5 left-5">
                  <span className="font-sans text-xs font-semibold bg-teal text-white px-3 py-1.5 rounded-full">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-10 lg:p-14 bg-white flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-sans text-xs font-medium text-teal bg-teal/10 px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Tag className="w-3 h-3" /> {posts[0].category}
                  </span>
                  <span className="font-sans text-xs text-muted-foreground flex items-center gap-1.5">
                    <Clock className="w-3 h-3" /> {posts[0].readTime}
                  </span>
                </div>
                <h2 className="font-serif text-3xl text-foreground font-light leading-snug mb-4">
                  {posts[0].title}
                </h2>
                <p className="font-sans text-muted-foreground leading-relaxed mb-6 text-sm">
                  {posts[0].excerpt}
                </p>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="font-sans text-xs text-muted-foreground">By <span className="font-semibold text-foreground">{posts[0].author}</span></p>
                    <p className="font-sans text-xs text-muted-foreground">{posts[0].date}</p>
                  </div>
                  <button className="inline-flex items-center gap-2 text-teal font-semibold font-sans text-sm hover:gap-3 transition-all">
                    Read Article <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Post Grid */}
      <section className="py-12 pb-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {posts.slice(1).map((post, i) => (
              <article
                key={post.slug}
                className={`reveal bg-background rounded-2xl overflow-hidden shadow-soft border border-border group hover:shadow-card transition-all hover:-translate-y-1`}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="relative overflow-hidden h-52">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="font-sans text-xs font-medium text-teal bg-white/90 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="font-sans text-xs text-muted-foreground flex items-center gap-1.5">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                    <span className="text-border">•</span>
                    <span className="font-sans text-xs text-muted-foreground">{post.date}</span>
                  </div>
                  <h2 className="font-serif text-xl text-foreground font-light leading-snug mb-3 group-hover:text-teal transition-colors">
                    {post.title}
                  </h2>
                  <p className="font-sans text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-sans text-xs text-muted-foreground">By <span className="font-semibold text-foreground">{post.author}</span></span>
                    <button className="inline-flex items-center gap-1 text-teal text-sm font-medium hover:gap-2 transition-all">
                      Read <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-teal/5 border-t border-border px-6">
        <div className="max-w-xl mx-auto text-center reveal">
          <h2 className="font-serif text-3xl text-foreground font-light mb-4">Stay Informed</h2>
          <p className="font-sans text-muted-foreground mb-8 text-sm">
            Subscribe to receive expert fertility guidance, IVF updates, and patient stories directly to your inbox. No spam — ever.
          </p>
          <div className="flex gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 border border-input rounded-xl px-4 py-3.5 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-teal/40 focus:border-teal transition-colors bg-white"
            />
            <button className="bg-teal text-white px-6 py-3.5 rounded-xl font-semibold font-sans text-sm hover:bg-teal/90 transition-colors shadow-teal whitespace-nowrap">
              Subscribe
            </button>
          </div>
          <p className="font-sans text-xs text-muted-foreground mt-3">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>
    </div>
  );
};

export default Blog;
