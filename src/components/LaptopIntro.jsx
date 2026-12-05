import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';

export default function LaptopIntro() {
  const stageRef = useRef(null);
  const stickyRef = useRef(null);

  useEffect(() => {
    const stage = stageRef.current;
    const sticky = stickyRef.current;
    if (!stage || !sticky) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      sticky.style.setProperty('--p', '1');
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      const rect = stage.getBoundingClientRect();
      const scrollable = stage.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        sticky.style.setProperty('--p', '1');
        return;
      }
      const raw = -rect.top / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      sticky.style.setProperty('--p', clamped.toFixed(4));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        updateProgress();
        rafId = 0;
      });
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const skipToHero = () => {
    const hero = document.getElementById('home');
    if (hero) {
      hero.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={stageRef}
      className="laptop-intro"
      aria-label="Interactive 3D laptop scroll introduction"
    >
      <div ref={stickyRef} className="laptop-intro__sticky" style={{ '--p': 0 }}>
        {/* 60px Architectural Grid with Diagonal Fade */}
        <div className="laptop-intro__grid" aria-hidden="true" />

        {/* Editorial Serif Heading */}
        <div className="laptop-intro__heading-wrap">
          <h2 className="laptop-intro__heading">
            <span className="laptop-intro__smallcaps">THIS IS</span>
            <br />
            Madesh&apos;s
            <br />
            portfolio
          </h2>
        </div>

        {/* 3D CSS Laptop */}
        <div className="laptop-scene" aria-hidden="true">
          <div className="laptop-3d">
            {/* Laptop Base / Keyboard Deck */}
            <div className="laptop-base">
              <div className="laptop-base__keyboard" />
              <div className="laptop-base__trackpad" />
              <div className="laptop-base__front" />
              <div className="laptop-base__side" />
            </div>

            {/* Laptop Lid (rotates open on scroll) */}
            <div className="laptop-lid">
              {/* Outer Lid Back + Sticker */}
              <div className="laptop-lid__back">
                <div className="laptop-sticker">madesh</div>
              </div>

              {/* Inner Screen / Terminal */}
              <div className="laptop-lid__screen">
                <div className="laptop-screen__bezel">
                  <div className="laptop-screen__camera" />
                  <div className="laptop-screen__terminal">
                    <div className="terminal-line terminal-line--muted">
                      // R. MADESH ACHARYA · DATA ANALYTICS
                    </div>
                    <div className="terminal-line">
                      <span className="terminal-prompt">&gt;</span> python3 explore_insights.py
                    </div>
                    <div className="terminal-line terminal-line--peach">
                      &gt; Loaded: pandas, numpy, mysql, seaborn
                    </div>
                    <div className="terminal-line">
                      &gt; Status: Ready to explore
                      <span className="terminal-cursor" />
                    </div>

                    {/* Minimalist ASCII/Bar Readout */}
                    <div className="terminal-bars">
                      <span style={{ height: '32%' }} />
                      <span style={{ height: '54%' }} />
                      <span style={{ height: '44%' }} />
                      <span style={{ height: '78%' }} />
                      <span style={{ height: '62%' }} />
                      <span style={{ height: '92%' }} />
                      <span style={{ height: '84%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls: Skip Intro & Scroll Mouse Indicator */}
        <button
          type="button"
          onClick={skipToHero}
          className="laptop-skip-btn"
          aria-label="Skip intro and jump to portfolio"
        >
          <span>Skip Intro</span>
          <ArrowDown size={13} />
        </button>

        <div className="laptop-scroll-hint" aria-hidden="true">
          <div className="laptop-mouse">
            <div className="laptop-mouse__wheel" />
          </div>
          <span>SCROLL</span>
        </div>
      </div>
    </section>
  );
}
