import { Compass } from 'lucide-react';
import { Link, Outlet } from 'react-router';
import './zoo.css';

function Brand() {
  return <Link to="/" className="brand" aria-label="비주류 (Be Zoo 流) 홈" translate="no">
    <img className="brand-mark" src="/zoo.svg" width={44} height={44} alt="" />
    <span className="brand-wordmark"><strong>비주류</strong>{' '}<span className="brand-sub">(<span lang="en">Be Zoo</span> 流)</span></span>
  </Link>;
}

export default function ZooLayout() {
  return <div className="zoo">
    <a className="skip-link" href="#main">본문으로 건너뛰기</a>
    <header className="site-masthead"><div className="site-header shell">
      <Brand />
      <nav aria-label="주 메뉴"><Link to="/results" className="nav-link"><Compass size={17} aria-hidden="true" /> 시설 둘러보기</Link></nav>
    </div></header>
    <Outlet />
    <footer className="site-footer"><div className="shell footer-inner"><Brand /><p>공식 전시 안내를 바탕으로 소개해요. 방문 전에는 시설 공지를 확인해 주세요.</p></div></footer>
  </div>;
}
