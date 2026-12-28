import { useEffect, useState } from 'react';
import heroImg from './assets/hero.jpg';
import { church, hero, services, pastor, vision, community, news, transit } from './data.js';

const NAV = [
  ['소개', '#pastor'],
  ['예배', '#worship'],
  ['말씀', '#word'],
  ['비전', '#vision'],
  ['공동체', '#community'],
  ['방문', '#visit'],
];

function useIsDesktop() {
  const query = '(min-width: 768px)';
  const [desktop, setDesktop] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = (e) => setDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return desktop;
}

function Mark({ size = 48 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="mark">
      <circle cx="50" cy="50" r="50" fill="#EDE8DC" />
      <g transform="translate(30.2 15.7) scale(0.17)" fill="#17221D">
        <rect x="0" y="108" width="103" height="26" />
        <rect x="77" y="108" width="26" height="136" />
        <circle cx="81" cy="67" r="16" />
        <rect x="127" y="0" width="26" height="134" />
        <rect x="127" y="108" width="105" height="26" />
        <rect x="127" y="166" width="26" height="237" />
      </g>
    </svg>
  );
}

const External = (props) => <a target="_blank" rel="noopener noreferrer" {...props} />;

function Header() {
  return (
    <header className="header">
      <div className="wrap header__inner">
        <span className="brand-name">
          <a href="#top" className="header__logo">
            <span className="brand-name__sub" aria-label="기독교대한감리회">
            {[...'기독교대한감리회'].map((c, i) => (
              <span key={i} aria-hidden="true">{c}</span>
            ))}
          </span>
            제 자 로 교 회
          </a>
        </span>
        <nav aria-label="주 메뉴" className="header__nav">
          {NAV.map(([label, href]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__frame">
        <img src={heroImg} alt="호평프라자 4층 제자로교회 건물 외관" className="hero__img" />
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__scrim hero__scrim--side" aria-hidden="true" />
        <h1 className="hero__title">{hero.title[0]}<br />{hero.title[1]}</h1>
        <p className="hero__text">
          {hero.lines[0]}
          <br className="only-desktop" />
          <span className="only-mobile"> </span>
          {hero.lines[1]}
        </p>
      </div>
    </section>
  );
}

function Worship() {
  return (
    <section className="wrap worship" id="worship" aria-label="예배 시간">
      <div className="worship__grid">
        {services.map((s) => (
          <div className="worship__cell" key={s.label}>
            <div className="worship__label">{s.label}</div>
            <div className={`worship__time${s.highlight ? ' is-accent' : ''}`}>{s.time}</div>
          </div>
        ))}
      </div>
      <p className="worship__note">모든 예배는 본당에서 드립니다.</p>
    </section>
  );
}

function Word() {
  return (
    <section className="wrap word" id="word">
      <div className="word__text">
        <div className="eyebrow">말씀</div>
        <h2 className="display">주일 말씀을<br />영상으로 만나보세요</h2>
        <p className="muted small">제자로교회 유튜브 채널 · {church.youtubeHandle}</p>
        <p className="body">주일예배 설교와 교회 소식을 유튜브 채널에 올리고 있습니다.<br className="only-desktop" /> 예배에 함께하지 못한 주에도 말씀 앞에 머물 수 있어요.</p>
        <div className="btn-row">
          <External href={church.youtube} className="btn btn--solid"><span className="only-desktop">유튜브&nbsp;</span>채널 바로가기</External>
          <External href={`${church.youtube}?sub_confirmation=1`} className="btn">구독하기</External>
        </div>
      </div>
      <External href={church.youtube} className="word__thumb" aria-label="제자로교회 유튜브 채널 열기">
        <span className="word__play" aria-hidden="true">
          <svg width="18" height="20" viewBox="0 0 18 20"><path d="M2 2l14 8-14 8z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        </span>
        <span className="word__handle">YouTube {church.youtubeHandle}</span>
      </External>
    </section>
  );
}

function Pastor({ desktop }) {
  const [open, setOpen] = useState(true);
  const showBio = desktop || open;
  return (
    <section className="pastor" id="pastor">
      <div className="wrap pastor__inner">
        <div className="pastor__photo">
          {pastor.photo ? <img src={pastor.photo} alt={`${pastor.name} ${pastor.title}`} /> : <Mark size={120} />}
        </div>
        <div className="pastor__text">
          <div className="eyebrow">담임목사</div>
          <h2 className="display pastor__name">{pastor.name} <span>{pastor.title}</span></h2>
          <p className="body pastor__message">
            {pastor.message.map((line, i) => (
              <span key={i}>{line}{i < pastor.message.length - 1 && (desktop ? <br /> : ' ')}</span>
            ))}
          </p>
          <div className="bio">
            {desktop ? (
              <div className="bio__label">약력</div>
            ) : (
              <button type="button" className="bio__toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
                <span>약력</span><span aria-hidden="true">{open ? '−' : '+'}</span>
              </button>
            )}
            {showBio && (
              <ul className="bio__list">
                {pastor.career.map((c) => <li key={c}>{c}</li>)}
                <li className="is-accent">{pastor.current}</li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Vision() {
  const [tab, setTab] = useState('life');
  const tabs = [['life', 'LIFE'], ['disciple', 'DISCIPLE'], ['faith', 'FAITH']];
  return (
    <section className="vision" id="vision">
      <div className="wrap vision__inner">
        <div className="eyebrow">교회 비전</div>
        <h2 className="display">우리가 걷는 길</h2>
        <div className="vision__tabs" role="tablist" aria-label="비전 선택">
          {tabs.map(([key, label]) => (
            <button key={key} type="button" role="tab" id={`tab-${key}`} aria-selected={tab === key}
              aria-controls={`panel-${key}`} className={`vision__tab${tab === key ? ' is-on' : ''}`} onClick={() => setTab(key)}>
              {label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="vision__panel">
          {tab === 'faith' && (
            <div className="faith">
              <p className="faith__lead">{vision.faith.lead}</p>
              {vision.faith.paragraphs.map((p, i) => (
                <p key={i} className="faith__para">
                  {p.map((line, j) => <span key={j}>{line}{j < p.length - 1 && <br className="only-desktop" />}<span className="only-mobile"> </span></span>)}
                </p>
              ))}
            </div>
          )}
          {tab === 'disciple' && (
            <div className="disciple">
              {vision.disciple.map((d) => (
                <div key={d.ko} className="disciple__card">
                  <h3>{d.ko} <span>{d.en}</span></h3>
                  {d.verses.map(([v, ref]) => (
                    <p key={ref} className="verse">{v} <span className="ref">· {ref}</span></p>
                  ))}
                  <p className="statement">{d.statement}</p>
                </div>
              ))}
            </div>
          )}
          {tab === 'life' && (
            <div className="life">
              <p className="life__intro">{vision.life.intro}</p>
              <p className="life__sub">{vision.life.subtitle}</p>
              <div className="life__grid">
                {vision.life.items.map((it, i) => (
                  <div key={it.en} className="life__item">
                    <div className="life__num">0{i + 1} · {it.en}</div>
                    <h3>{it.ko}</h3>
                    <p className="body">{it.body}</p>
                    <p className="verse small">“{it.verse}” <span className="nowrap">({it.ref})</span></p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Community({ desktop }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="community" id="community">
      <div className="wrap community__inner">
        <div className="community__head">
          <h2 className="display">함께 자라는<br />공동체</h2>
          <p>나이와 시기에 맞는 모임이 있습니다. 어디서 시작할지 모르겠다면 신앙상담 메일로 편하게 물어보세요.</p>
        </div>
        <div className="community__list">
          {community.map((c, i) => {
            const isOpen = desktop || open === i;
            return (
              <div key={c.name} className="community__row">
                {desktop ? (
                  <div className="community__title">{c.name}</div>
                ) : (
                  <button type="button" className="community__title" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span>{c.name}</span><span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                )}
                {isOpen && <p className="community__desc">{c.desc}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function News() {
  if (!news.length) return null;
  return (
    <section className="wrap news" id="news">
      <h2 className="display">교회 소식</h2>
      <ul className="news__list">
        {news.map((n) => (
          <li key={n.title}>
            <div className="news__date">{n.date}</div>
            <div className="news__title">{n.title}</div>
            {n.desc && <p className="news__desc">{n.desc}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Visit() {
  const q = encodeURIComponent(church.address);
  return (
    <section className="visit" id="visit">
      <div className="wrap visit__inner">
        <div className="visit__text">
          <h2 className="display">처음이시라면,<br />주일 11시에 뵙겠습니다.</h2>
          <div className="visit__info">
            <div>{church.address}</div>
            <div className="label">지하철</div>
            <ul>
              {transit.subway.map(([a, b]) => (
                <li key={a}>{a} <span className="muted" aria-hidden="true">›</span> {b}</li>
              ))}
            </ul>
            <div className="label">버스</div>
            <div>{transit.bus}</div>
            <div className="label">주차</div>
            <div>{transit.parking}</div>
          </div>
          <div className="btn-row btn-row--grid">
            <External href={`https://map.kakao.com/link/search/${q}`} className="btn btn--gold">카카오맵 길찾기</External>
            <External href={`https://map.naver.com/p/search/${q}`} className="btn">네이버지도</External>
          </div>
        </div>
        <div className="visit__map">
          <iframe
            title="제자로교회 위치 지도"
            src="./map.html"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const digits = church.bank.account.replace(/-/g, '');
    try {
      await navigator.clipboard.writeText(digits);
    } catch {
      const t = document.createElement('textarea');
      t.value = digits;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__main">
          <div className="lockup">
            <Mark size={52} />
            <span className="lockup__text">
              <span className="lockup__small">{church.denomination}</span>
              <span className="lockup__big">{church.name}</span>
            </span>
          </div>
          <div className="footer__copy">©{church.since} {church.englishName}.<span className="only-desktop"> All rights reserved.</span></div>
          <div>주소 : {church.address}</div>
          <div>신앙상담 : <a href={`mailto:${church.email}`} className="underline">{church.email}</a></div>
          <div>유튜브 : <External href={church.youtube} className="underline">{church.youtubeHandle}</External></div>
        </div>
        <div className="footer__offering">
          <div className="label">온라인헌금</div>
          <div className="footer__account">
            <span className="nowrap">{church.bank.name} {church.bank.account}</span>
            <button type="button" className="btn btn--small" onClick={copy} aria-live="polite">{copied ? '복사됨' : '계좌 복사'}</button>
          </div>
          <div>예금주 : {church.bank.holder}</div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const desktop = useIsDesktop();
  return (
    <>
      <a href="#main" className="skip">본문 바로가기</a>
      <Header />
      <main id="main">
        <Hero />
        <Worship />
        <Word />
        <Pastor desktop={desktop} />
        <Vision />
        <Community desktop={desktop} />
        {/* 교회 소식 영역: 다시 보이게 하려면 아래 줄의 주석 표시를 지우세요. */}
        {/* <News /> */}
        <Visit />
      </main>
      <Footer />
    </>
  );
}
