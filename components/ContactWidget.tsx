import React from "react";

export function ContactWidget() {
  return (
    <aside className="contact-widget card" aria-label="Contact">
      <div className="contact-widget-title">联系我</div>
      <div className="contact-widget-grid">
        <div className="contact-widget-image">
          <img src="/api/contact?img=a" alt="联系二维码 1" />
        </div>
        <div className="contact-widget-image">
          <img src="/api/contact?img=b" alt="联系二维码 2" />
        </div>
        <div className="contact-widget-image">
          <img src="/api/contact?img=c" alt="联系二维码 3" />
        </div>
      </div>
      <div className="contact-widget-emails">
        <a href="mailto:404baihe@gmail.com">404baihe@gmail.com</a>
        <br />
        <a href="mailto:409816524@qq.com">409816524@qq.com</a>
      </div>
    </aside>
  );
}

