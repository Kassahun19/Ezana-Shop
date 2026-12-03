import React, { useEffect, useMemo, useRef, useState } from 'react';
import bookCoverImg from './assets/images/book_cover_updated_1796326397796.jpg';

const BASE_BUY_URL =
  'https://ye-buna.com/kassahunmulatu?ref=product_detail&product=6af9e5352ee4a_kassahunmulatu';

type PathKey = 'free' | 'remote' | 'digital' | 'content' | 'biz';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

const cssVars = (vars: Record<string, string>) => vars as React.CSSProperties;

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function App() {
  const [activePath, setActivePath] = useState<PathKey>('free');
  const [showSticky, setShowSticky] = useState(false);
  const grid30Ref = useRef<HTMLDivElement | null>(null);
  const roadRef = useRef<HTMLDivElement | null>(null);

  const buyHref = useMemo(() => {
    if (typeof window === 'undefined') return BASE_BUY_URL;
    const extra = (window.location.search || '')
      .replace(/^\?/, '')
      .split('&')
      .filter((p) => /^(utm_[a-z]+|fbclid)=/i.test(p))
      .join('&');
    if (!extra) return BASE_BUY_URL;
    return `${BASE_BUY_URL}${BASE_BUY_URL.includes('?') ? '&' : '?'}${extra}`;
  }, []);

  const handleBuyClick = () => {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', { value: 999, currency: 'ETB' });
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
      window.fbq('track', 'ViewContent', {
        content_name: 'AI 30-Day Online Income eBook',
        value: 999,
        currency: 'ETB',
      });
    }

    const reduce =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const count = (el: Element) => {
      const to = Number(el.getAttribute('data-count') || '0');
      const suf = el.getAttribute('data-suf') || '';
      if (reduce) {
        el.textContent = `${to}${suf}`;
        return;
      }
      let t0: number | null = null;
      const dur = 1100;
      const step = (t: number) => {
        if (t0 === null) t0 = t;
        const p = Math.min(1, (t - t0) / dur);
        const v = Math.round(to * (1 - Math.pow(1 - p, 3)));
        el.textContent = `${v}${suf}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    let dayInterval: number | undefined;
    const light = () => {
      const gridEl = grid30Ref.current;
      const roadEl = roadRef.current;
      if (!gridEl) return;
      const cells = gridEl.querySelectorAll('i');
      if (reduce) {
        cells.forEach((c) => c.classList.add('on'));
        roadEl?.classList.add('on');
        return;
      }
      let k = 0;
      dayInterval = window.setInterval(() => {
        if (k >= cells.length) {
          if (dayInterval !== undefined) window.clearInterval(dayInterval);
          roadEl?.classList.add('on');
          return;
        }
        cells[k++]?.classList.add('on');
      }, 70);
    };

    let pending: Array<[Element, () => void]> = [];

    document.querySelectorAll('[data-r]').forEach((n) => {
      const parent = n.parentNode;
      if (parent) {
        const idx = Array.prototype.indexOf.call(parent.children, n) % 6;
        (n as HTMLElement).style.setProperty('--i', String(idx));
      }
      pending.push([n, () => n.classList.add('in')]);
    });

    document.querySelectorAll('[data-count]').forEach((n) => {
      pending.push([n, () => count(n)]);
    });

    if (grid30Ref.current) {
      pending.push([grid30Ref.current, light]);
    }

    if (!reduce) {
      document.documentElement.classList.add('anim');
    }

    let ticking = false;
    const check = () => {
      ticking = false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      pending = pending.filter(([el, fn]) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.9) {
          fn();
          return false;
        }
        return true;
      });
    };

    const queue = () => {
      if (!ticking) {
        ticking = true;
        (window.requestAnimationFrame || window.setTimeout)(check);
      }
    };

    const onScroll = () => {
      const y = window.pageYOffset || document.documentElement.scrollTop;
      setShowSticky(y > 160);
    };

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    window.addEventListener('load', queue);
    window.addEventListener('scroll', onScroll, { passive: true });
    check();
    onScroll();

    return () => {
      if (dayInterval !== undefined) window.clearInterval(dayInterval);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      window.removeEventListener('load', queue);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div className="sky" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="top">
        <div className="wrap">
          <a className="brand" href="#top">
            EZANA SHOP
          </a>
          <a className="mini buy" href={buyHref} onClick={handleBuyClick}>
            ይግዙ · 999 ብር
          </a>
        </div>
      </div>

      <header className="hero" id="top">
        <div className="wrap">
          <div className="copy">
            <span className="pill">
              <b>eBook</b>AI ለጀማሪዎች መማሪያ መጽሐፍ · በአማርኛ
            </span>
            <h1>
              AIን በመጠቀም <span className="g">በ30 ቀናት</span> ውስጥ የ
              <span className="n">Online ገቢህን</span> እንዴት መጀመር ትችላለህ?
            </h1>
            <p className="lead">
              በChatGPT፣ Claude፣ Gemini፣ Canva AI እና ሌሎች ዘመናዊ AI መሳሪያዎች{' '}
              <b>ችሎታዎን ያሳድጉ፣ Freelancing ይጀምሩ፣ Digital Products ይፍጠሩ፣ Content ይሥሩ</b>{' '}
              እና ዘላቂ የOnline Business ይገንቡ።
            </p>
            <div className="cta">
              <a className="btn buy" href={buyHref} onClick={handleBuyClick}>
                አሁን ይግዙ <small>999 ብር</small>
                <ArrowIcon />
              </a>
              <p className="under">
                <span>አንድ ጊዜ ክፍያ</span>
                <span>ክፍያ በYeBuna</span>
                <span>ወዲያውኑ ያወርዳሉ</span>
              </p>
            </div>
          </div>

          <div className="bookwrap">
            <img
              src={bookCoverImg}
              width={1000}
              height={1000}
              alt="AIን በ30 ቀናት — የመጽሐፉ ሽፋን"
              fetchPriority="high"
            />
            <span className="tag t1">
              <b>300+</b>AI Prompts
            </span>
            <span className="tag t2">
              <b>30</b>ቀን Challenge
            </span>
            <span className="tag t3">
              <b>100</b>Income Ideas
            </span>
          </div>
        </div>
      </header>

      <div
        className="mq"
        aria-label="ChatGPT፣ Claude፣ Gemini፣ Copilot፣ Canva AI፣ Perplexity እና NotebookLM"
      >
        <ul aria-hidden="true">
          <li style={cssVars({ '--c': '#2ee59d' })}>ChatGPT</li>
          <li style={cssVars({ '--c': '#ff9a5a' })}>Claude</li>
          <li style={cssVars({ '--c': '#6aa8ff' })}>Gemini</li>
          <li style={cssVars({ '--c': '#c084fc' })}>Copilot</li>
          <li style={cssVars({ '--c': '#27d7f0' })}>Canva AI</li>
          <li style={cssVars({ '--c': '#5eead4' })}>Perplexity</li>
          <li style={cssVars({ '--c': '#ffcb45' })}>NotebookLM</li>
          <li style={cssVars({ '--c': '#2ee59d' })}>ChatGPT</li>
          <li style={cssVars({ '--c': '#ff9a5a' })}>Claude</li>
          <li style={cssVars({ '--c': '#6aa8ff' })}>Gemini</li>
          <li style={cssVars({ '--c': '#c084fc' })}>Copilot</li>
          <li style={cssVars({ '--c': '#27d7f0' })}>Canva AI</li>
          <li style={cssVars({ '--c': '#5eead4' })}>Perplexity</li>
          <li style={cssVars({ '--c': '#ffcb45' })}>NotebookLM</li>
        </ul>
      </div>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">Inside the book</p>
          <h2>
            በአንድ መጽሐፍ ውስጥ <span className="g">ሁሉም ነገር</span>
          </h2>
          <p className="sub">
            ከAI መሳሪያዎች አጠቃቀም እስከ ገቢ መከታተያ ድረስ፤ ለመማር፣ ለመለማመድ እና ወደ ተግባር ለመግባት
            የሚያስፈልግዎት በአንድ ቦታ።
          </p>

          <div className="stats">
            <div
              className="card stat"
              data-r=""
              style={cssVars({ '--a': '#3b9dff', '--b': '#8f5bff' })}
            >
              <b data-count="300" data-suf="+">
                300+
              </b>
              <span>AI Prompts</span>
            </div>
            <div
              className="card stat"
              data-r=""
              style={cssVars({ '--a': '#8f5bff', '--b': '#ff4fd0' })}
            >
              <b data-count="100" data-suf="">
                100
              </b>
              <span>AI Business Ideas</span>
            </div>
            <div
              className="card stat"
              data-r=""
              style={cssVars({ '--a': '#ffcb45', '--b': '#ff9a00' })}
            >
              <b data-count="100" data-suf="">
                100
              </b>
              <span>Online Income Ideas</span>
            </div>
            <div
              className="card stat"
              data-r=""
              style={cssVars({ '--a': '#27d7f0', '--b': '#3b9dff' })}
            >
              <b data-count="30" data-suf="">
                30
              </b>
              <span>ቀን · 30-Day AI Challenge</span>
            </div>
            <div
              className="card stat"
              data-r=""
              style={cssVars({ '--a': '#2ee59d', '--b': '#27d7f0' })}
            >
              <b data-count="90" data-suf="">
                90
              </b>
              <span>ቀን · 90-Day Success Roadmap</span>
            </div>
            <div
              className="card stat"
              data-r=""
              style={cssVars({ '--a': '#ff4fd0', '--b': '#ff9a00' })}
            >
              <b data-count="7" data-suf="+">
                7+
              </b>
              <span>AI መሳሪያዎች</span>
            </div>
          </div>

          <div className="card honest" data-r="">
            <h3>
              ይህ መጽሐፍ የ<span className="g">“ፈጣን ሀብት”</span> ቃል አይገባም።
            </h3>
            <p>
              በእውነተኛ ልምድ፣ በተፈተኑ ዘዴዎች እና በተግባራዊ ምሳሌዎች ላይ የተመሠረተ የAI እና Online Income
              የስኬት መንገድ ነው።
            </p>
            <ol className="path">
              <li>
                <i>1</i>
                <div>
                  AIን ወደ ችሎታ<span>በመማር</span>
                </div>
              </li>
              <li>
                <i>2</i>
                <div>
                  ችሎታን ወደ ዕድል<span>በመለማመድ</span>
                </div>
              </li>
              <li>
                <i>3</i>
                <div>
                  ዕድልን ወደ ዘላቂ የOnline ገቢ<span>በተግባር</span>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">What you get</p>
          <h2>
            በዚህ መጽሐፍ <span className="n">የሚያገኙት</span>
          </h2>
          <ul className="gets">
            <li data-r="">
              <i style={cssVars({ '--a': '#3b9dff', '--b': '#8f5bff' })}>
                <svg viewBox="0 0 24 24">
                  <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
                </svg>
              </i>
              <span>
                <b>ChatGPT፣ Claude፣ Gemini፣ Copilot፣ Canva AI፣ Perplexity እና NotebookLM</b>ን
                በባለሙያ ደረጃ መጠቀም
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#8f5bff', '--b': '#ff4fd0' })}>
                <svg viewBox="0 0 24 24">
                  <path d="M4 5h16v11H9l-5 4z" />
                  <path d="M8 9h8M8 12.5h5" />
                </svg>
              </i>
              <span>
                የPrompt Engineering ቴክኒኮች እና <b>300+ AI Prompts</b>
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#27d7f0', '--b': '#3b9dff' })}>
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" />
                </svg>
              </i>
              <span>
                AIን በመጠቀም <b>Freelancing</b> (Upwork &amp; Fiverr) ለመጀመር
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#2ee59d', '--b': '#27d7f0' })}>
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18" />
                </svg>
              </i>
              <span>
                የ<b>Remote Job</b> እድሎችን ማግኘት
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#ffcb45', '--b': '#ff9a00' })}>
                <svg viewBox="0 0 24 24">
                  <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
                  <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
                </svg>
              </i>
              <span>
                <b>eBooks፣ Templates፣ Prompt Packs</b> እና Digital Products መፍጠርና መሸጥ
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#ff4fd0', '--b': '#ff9a00' })}>
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="M10 9.5v5l4.5-2.5z" />
                </svg>
              </i>
              <span>
                <b>YouTube፣ Facebook፣ TikTok እና Blogging</b> በAI ማሳደግ
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#3b9dff', '--b': '#27d7f0' })}>
                <svg viewBox="0 0 24 24">
                  <path d="M13 2L4.5 13.5H11L10 22l9-12h-6.5z" />
                </svg>
              </i>
              <span>
                <b>AI Automation</b> እና Productivity Systems
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#ffcb45', '--b': '#ff4fd0' })}>
                <svg viewBox="0 0 24 24">
                  <path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0012 3z" />
                </svg>
              </i>
              <span>
                <b>100 AI Business Ideas</b> እና <b>100 Online Income Ideas</b>
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#2ee59d', '--b': '#3b9dff' })}>
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4M8 15l2.5 2.5L16 13" />
                </svg>
              </i>
              <span>
                <b>30-Day AI Challenge</b> እና <b>90-Day Success Roadmap</b>
              </span>
            </li>
            <li data-r="">
              <i style={cssVars({ '--a': '#8f5bff', '--b': '#3b9dff' })}>
                <svg viewBox="0 0 24 24">
                  <rect x="5" y="4" width="14" height="17" rx="2" />
                  <path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3" />
                </svg>
              </i>
              <span>
                <b>Daily Planner፣ Weekly Planner፣ Income Tracker</b> እና <b>Goal Tracker</b>
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">Choose your path</p>
          <h2>
            የትኛው መንገድ <span className="g">ለእርስዎ</span> ይሆናል?
          </h2>
          <p className="sub">መጽሐፉ አምስት የOnline ገቢ መንገዶችን ይሸፍናል። አንዱን ይጫኑ።</p>

          <div className="tabs" role="tablist">
            <button
              className="tab"
              type="button"
              role="tab"
              aria-selected={activePath === 'free'}
              onClick={() => setActivePath('free')}
            >
              Freelancing
            </button>
            <button
              className="tab"
              type="button"
              role="tab"
              aria-selected={activePath === 'remote'}
              onClick={() => setActivePath('remote')}
            >
              Remote Job
            </button>
            <button
              className="tab"
              type="button"
              role="tab"
              aria-selected={activePath === 'digital'}
              onClick={() => setActivePath('digital')}
            >
              Digital Products
            </button>
            <button
              className="tab"
              type="button"
              role="tab"
              aria-selected={activePath === 'content'}
              onClick={() => setActivePath('content')}
            >
              Content Creation
            </button>
            <button
              className="tab"
              type="button"
              role="tab"
              aria-selected={activePath === 'biz'}
              onClick={() => setActivePath('biz')}
            >
              Online Business
            </button>
          </div>

          <div className="card panel" hidden={activePath !== 'free'}>
            <h3>AIን በመጠቀም Freelancing ይጀምሩ</h3>
            <p>Upwork እና Fiverr ላይ በAI እገዛ Freelancing ለመጀመር የሚያስፈልግዎትን መጽሐፉ ይሸፍናል።</p>
            <ul className="chips">
              <li>Upwork</li>
              <li>Fiverr</li>
              <li>300+ AI Prompts</li>
            </ul>
          </div>

          <div className="card panel" hidden={activePath !== 'remote'}>
            <h3>የRemote Job እድሎችን ያግኙ</h3>
            <p>በAI ችሎታዎ የRemote ሥራ እድሎችን ማግኘት የመጽሐፉ አንድ ክፍል ነው።</p>
            <ul className="chips">
              <li>Remote Jobs</li>
              <li>AI ችሎታ</li>
              <li>Goal Tracker</li>
            </ul>
          </div>

          <div className="card panel" hidden={activePath !== 'digital'}>
            <h3>Digital Products ይፍጠሩ፣ ይሽጡ</h3>
            <p>eBooks፣ Templates፣ Prompt Packs እና ሌሎች Digital Products መፍጠርና መሸጥ።</p>
            <ul className="chips">
              <li>eBooks</li>
              <li>Templates</li>
              <li>Prompt Packs</li>
            </ul>
          </div>

          <div className="card panel" hidden={activePath !== 'content'}>
            <h3>Contentዎን በAI ያሳድጉ</h3>
            <p>YouTube፣ Facebook፣ TikTok እና Blogging በAI ማሳደግ።</p>
            <ul className="chips">
              <li>YouTube</li>
              <li>Facebook</li>
              <li>TikTok</li>
              <li>Blogging</li>
            </ul>
          </div>

          <div className="card panel" hidden={activePath !== 'biz'}>
            <h3>ዘላቂ የOnline Business ይገንቡ</h3>
            <p>
              AI Automation እና Productivity Systems፣ ከ100 AI Business Ideas እና 100 Online
              Income Ideas ጋር።
            </p>
            <ul className="chips">
              <li>AI Automation</li>
              <li>100 Business Ideas</li>
              <li>100 Income Ideas</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <p className="eyebrow">30 → 90 days</p>
            <h2>
              በ<span className="g">30 ቀን</span> ይጀምሩ፣ በ<span className="n">90 ቀን</span>{' '}
              ያጠናክሩ
            </h2>
            <p className="sub">
              መጽሐፉ የ30-Day AI Challenge እና የ90-Day Success Roadmap ይዟል፤ የት እንደሚጀምሩ እና
              ወዴት እንደሚሄዱ ያውቃሉ።
            </p>
          </div>

          <div className="card days" data-r="">
            <h3>
              30-Day AI Challenge <em>ቀን 1 → 30</em>
            </h3>
            <div className="grid30" id="grid30" ref={grid30Ref} aria-hidden="true">
              {Array.from({ length: 30 }, (_, idx) => (
                <i key={idx + 1}>{idx + 1}</i>
              ))}
            </div>
            <div className="road" id="road" ref={roadRef}>
              <p>
                <span>90-Day Success Roadmap</span>
              </p>
              <div>
                <span />
                <span />
                <span />
              </div>
              <ul>
                <li>ቀን 30</li>
                <li>ቀን 60</li>
                <li>ቀን 90</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">Planners &amp; trackers</p>
          <h2>
            እቅድዎን እና ገቢዎን <span className="g">ይከታተሉ</span>
          </h2>
          <p className="sub">መጽሐፉ ከአራት የእቅድና የክትትል መሳሪያዎች ጋር ይመጣል።</p>
          <div className="four">
            <div className="card" data-r="">
              <i style={cssVars({ '--a': '#3b9dff', '--b': '#8f5bff' })}>
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
                </svg>
              </i>
              <b>Daily Planner</b>
            </div>
            <div className="card" data-r="">
              <i style={cssVars({ '--a': '#8f5bff', '--b': '#ff4fd0' })}>
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 10h18M8 3v4M16 3v4M8 14h2M14 14h2M8 17.5h2" />
                </svg>
              </i>
              <b>Weekly Planner</b>
            </div>
            <div className="card" data-r="">
              <i style={cssVars({ '--a': '#ffcb45', '--b': '#ff9a00' })}>
                <svg viewBox="0 0 24 24">
                  <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                </svg>
              </i>
              <b>Income Tracker</b>
            </div>
            <div className="card" data-r="">
              <i style={cssVars({ '--a': '#2ee59d', '--b': '#27d7f0' })}>
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.3" />
                </svg>
              </i>
              <b>Goal Tracker</b>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">Who it&apos;s for</p>
          <h2>
            ይህ መጽሐፍ <span className="n">ለማን ነው?</span>
          </h2>
          <ul className="who">
            <li data-r="">ከዜሮ AI መማር ለሚፈልጉ</li>
            <li data-r="">የዩኒቨርሲቲ ተማሪዎች</li>
            <li data-r="">ሥራ ፈላጊዎች</li>
            <li data-r="">Freelancers</li>
            <li data-r="">Content Creators</li>
            <li data-r="">የትንሽ ቢዝነስ ባለቤቶች</li>
            <li data-r="">በAI ችሎታቸውን እና ገቢያቸውን ማሳደግ ለሚፈልጉ</li>
          </ul>
        </div>
      </section>

      <section className="sec" id="price">
        <div className="wrap">
          <div className="card price" data-r="">
            <img
              src={bookCoverImg}
              width={1000}
              height={1000}
              alt="AIን በ30 ቀናት — የመጽሐፉ ሽፋን"
              loading="lazy"
            />
            <h3>AIን በመጠቀም በ30 ቀናት ውስጥ የOnline ገቢህን እንዴት መጀመር ትችላለህ?</h3>
            <p className="amt g">
              999<small>ብር</small>
            </p>
            <p className="once">አንድ ጊዜ ክፍያ · ዲጂታል መጽሐፍ (eBook)</p>
            <ul>
              <li>የPrompt Engineering ቴክኒኮች እና 300+ AI Prompts</li>
              <li>100 AI Business Ideas እና 100 Online Income Ideas</li>
              <li>30-Day AI Challenge እና 90-Day Success Roadmap</li>
              <li>Daily Planner፣ Weekly Planner፣ Income Tracker እና Goal Tracker</li>
            </ul>
            <a className="btn buy" href={buyHref} onClick={handleBuyClick}>
              አሁን ይግዙ <small>999 ብር</small>
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">How to buy</p>
          <h2>
            በሦስት እርምጃ <span className="g">ያግኙት</span>
          </h2>
          <ol className="steps">
            <li data-r="">
              <b>«አሁን ይግዙ» ይጫኑ</b>
              <span>ወደ YeBuna የመጽሐፉ ገጽ ይወስድዎታል።</span>
            </li>
            <li data-r="">
              <b>ክፍያውን ይፈጽሙ</b>
              <span>ክፍያው YeBuna ላይ ይፈጸማል።</span>
            </li>
            <li data-r="">
              <b>ያውርዱ እና ይጀምሩ</b>
              <span>ክፍያው እንደተጠናቀቀ መጽሐፉን ከዚያው ያወርዳሉ።</span>
            </li>
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="eyebrow">FAQ</p>
          <h2>ጥያቄዎች</h2>
          <div className="faq">
            <details>
              <summary>ስለ AI ምንም የማላውቅ ከሆነ ይሆነኛል?</summary>
              <p>አዎ። መጽሐፉ ከዜሮ AI መማር ለሚፈልጉ ጭምር የተዘጋጀ ነው።</p>
            </details>
            <details>
              <summary>በ30 ቀን ገቢ እንደማገኝ ዋስትና ይሰጣል?</summary>
              <p>
                አይሰጥም። ይህ መጽሐፍ የ“ፈጣን ሀብት” ቃል አይገባም። የ30-Day AI Challenge እና የ90-Day
                Success Roadmap ይሰጥዎታል፤ ውጤቱ ግን በመማር፣ በመለማመድ እና በተግባር ላይ ይወሰናል።
              </p>
            </details>
            <details>
              <summary>የትኞቹን AI መሳሪያዎች ይሸፍናል?</summary>
              <p>ChatGPT፣ Claude፣ Gemini፣ Copilot፣ Canva AI፣ Perplexity እና NotebookLM።</p>
            </details>
            <details>
              <summary>በየትኞቹ መንገዶች ገቢ መጀመር እንደሚቻል ያሳያል?</summary>
              <p>
                Freelancing (Upwork እና Fiverr)፣ Remote Job፣ Digital Products (eBooks፣
                Templates፣ Prompt Packs)፣ Content Creation (YouTube፣ Facebook፣ TikTok፣
                Blogging) እና AI Automation።
              </p>
            </details>
            <details>
              <summary>ከከፈልኩ በኋላ መጽሐፉን እንዴት አገኛለሁ?</summary>
              <p>ክፍያው YeBuna ላይ ይፈጸማል። ክፍያው እንደተጠናቀቀ መጽሐፉን ከዚያው ያወርዳሉ።</p>
            </details>
            <details>
              <summary>ጥያቄ ቢኖረኝስ?</summary>
              <p>
                በ<a href="tel:+251993009400">0993009400</a> Ezana Shopን ያግኙ።
              </p>
            </details>
          </div>

          <div className="final" data-r="">
            <h2>
              እውነተኛ የOnline ስኬት{' '}
              <span className="g">በመማር፣ በመለማመድ እና በተግባር</span> ይጀምራል።
            </h2>
            <p>
              ይህ መጽሐፍ AIን ወደ ችሎታ፣ ችሎታን ወደ ዕድል፣ ዕድልንም ወደ ዘላቂ የOnline ገቢ ለመቀየር
              የሚመራዎት ፕሪሚየም መመሪያ ነው።
            </p>
            <a className="btn buy" href={buyHref} onClick={handleBuyClick}>
              አሁን ይግዙ <small>999 ብር</small>
              <ArrowIcon />
            </a>
          </div>

          <footer>
            <p>
              <b>EZANA SHOP</b> &nbsp;Smart Solutions. Real Growth. ·{' '}
              <a href="tel:+251993009400">0993009400</a>
            </p>
            <p className="footer-disclaimer">
              ይህ ገጽ የገቢ ዋስትና አይሰጥም፤ ውጤት በእያንዳንዱ ሰው ጥረትና ተግባር ላይ ይወሰናል። ChatGPT፣
              Claude፣ Gemini፣ Copilot፣ Canva፣ Perplexity፣ NotebookLM፣ Upwork፣ Fiverr፣
              YouTube፣ Facebook እና TikTok የየባለቤቶቻቸው የንግድ ምልክቶች ናቸው፤ ይህ መጽሐፍ ከእነዚህ
              ኩባንያዎች ጋር ግንኙነት የለውም።
            </p>
          </footer>
        </div>
      </section>

      <div className={`sticky${showSticky ? ' show' : ''}`} id="sticky">
        <div>
          <b>999 ብር</b>አንድ ጊዜ ክፍያ
        </div>
        <a className="btn buy" href={buyHref} onClick={handleBuyClick}>
          አሁን ይግዙ
          <ArrowIcon />
        </a>
      </div>
    </>
  );
}
