import { Link } from "react-router-dom";
import { CATEGORIES } from "../config/tools.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <h3>CreatorToolbox</h3>
          <p>Free Tools. Smarter Creation. Free online tools for creators, developers, designers, students and marketers. Most tools run in your browser — no upload, no sign-up.</p>
        </div>
        <div>
          <h3>Categories</h3>
          <p>{CATEGORIES.map((c) => (<span key={c.slug}><Link to={c.path}>{c.name}</Link><br /></span>))}</p>
        </div>
        <div>
          <h3>Explore</h3>
          <p><Link to="/tools">All Tools</Link><br /><Link to="/blog">Blog</Link><br /><Link to="/about">About</Link><br /><Link to="/contact">Contact</Link></p>
        </div>
        <div>
          <h3>Legal</h3>
          <p><Link to="/privacy-policy">Privacy Policy</Link><br /><Link to="/terms">Terms</Link><br /><Link to="/disclaimer">Disclaimer</Link><br /><Link to="/cookie-policy">Cookie Policy</Link></p>
        </div>
      </div>
      <div className="container"><p style={{ marginTop: 24 }}>© 2026 CreatorToolbox. Free tools — calculators give estimates, template generators use templates, not AI.</p>
      {/* IndieWeb microformats2 h-card (patch 071): the same visible
          identity line, machine-readable — p-name/u-url/u-uid point at
          the portfolio, matching the founder Person @id in seo.js. */}
      <p className="h-card" style={{ marginTop: 8 }}>Built by <a className="p-name u-url u-uid" href="https://zainmushtaq9.github.io/" rel="me noopener" target="_blank">Muhammad Zain Mushtaq</a> <span className="p-note">(BS in Information Technology, Bahauddin Zakariya University (BZU), Multan, through Legend College)</span> · <a href="https://github.com/ZainMushtaq9/creator-toolbox" rel="me noopener" target="_blank">GitHub</a> · <a href="https://www.linkedin.com/in/muhammad-zain-mushtaq-ab54871b2" rel="me noopener" target="_blank">LinkedIn</a></p></div>
    </footer>
  );
}
