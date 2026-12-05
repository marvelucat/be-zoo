import { useId, useState, type FormEvent } from 'react';
import { ArrowDown, ArrowRight, Binoculars, Bird, Check, Fish, Layers3, PawPrint, Search, Target, Turtle } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router';
import { allGroups, animals, getConditions, groups, matchesAnimal, purposes, type Group } from '../catalog';

const icons = { mammals: PawPrint, birds: Bird, reptiles: Turtle, aquatic: Fish };

function Explorer() {
  const [params] = useSearchParams();
  const initial = getConditions(params);
  const [group, setGroup] = useState<Group | undefined>(initial.group);
  const [purpose, setPurpose] = useState(initial.purpose);
  const [query, setQuery] = useState(initial.query);
  const navigate = useNavigate();
  const searchId = useId();
  const shortlist = query.trim()
    ? animals.filter(animal => matchesAnimal(query.trim(), animal.id) && (!group || animal.groups.includes(group))).slice(0, 5)
    : (group ? animals.filter(animal => animal.groups.includes(group)) : animals).slice(0, 4);

  function submit(event: FormEvent) {
    event.preventDefault();
    const next = new URLSearchParams();
    if (group) next.set('group', group);
    if (purpose) next.set('purpose', purpose);
    if (query.trim()) next.set('q', query.trim());
    navigate(`/results${next.size ? `?${next}` : ''}`);
  }

  return <section id="explore" tabIndex={-1} className="shell home-explore" aria-labelledby="explore-heading">
    <div className="section-intro"><div><h2 id="explore-heading">나만의 관람 찾기</h2><p>동물과 관람 목적 중 하나만 골라도 시작할 수 있어요.</p></div><span className="explore-note">두 조건을 함께 고를 수도 있어요</span></div>
    <form onSubmit={submit}>
      <div className="explore-grid">
        <fieldset className="explore-panel" aria-labelledby="animal-heading">
          <h3 id="animal-heading"><span className="panel-icon"><PawPrint size={20} aria-hidden="true" /></span>어떤 동물을 보고 싶나요?</h3>
          <label className="sr-only" htmlFor={searchId}>동물 이름 검색</label>
          <div className="search-field"><Search size={19} aria-hidden="true" /><input type="search" id={searchId} name="animal" autoComplete="off" value={query} maxLength={40} onChange={event => setQuery(event.target.value)} placeholder="동물 이름 검색 (예: 펭귄)…" /></div>
          <div className="group-options">{allGroups.map(key => {
            const Icon = icons[key];
            return <button type="button" key={key} className="choice-chip" aria-pressed={group === key} onClick={() => setGroup(group === key ? undefined : key)}><Icon size={16} aria-hidden="true" />{groups[key]}</button>;
          })}</div>
          <div className="animal-options" aria-label="동물 빠른 선택"><span>{query.trim() ? '이름 찾기' : group ? '등록된 동물' : '바로 선택'}</span>{shortlist.length ? shortlist.map(animal => <button type="button" key={animal.id} aria-pressed={query === animal.name} onClick={() => setQuery(query === animal.name ? '' : animal.name)}>{animal.name}</button>) : <span>입력한 이름과 일치하는 동물이 없어요.</span>}</div>
          {group === 'aquatic' && <p className="group-hint">수서동물은 생활환경 기준이라 펭귄처럼 다른 유형과 겹칠 수 있어요.</p>}
        </fieldset>
        <fieldset className="explore-panel" aria-labelledby="purpose-heading">
          <h3 id="purpose-heading"><span className="panel-icon water"><Binoculars size={20} aria-hidden="true" /></span>어떤 관람을 원하나요?</h3>
          <div className="purpose-options">{(['variety', 'focus'] as const).map(key => {
            const Icon = key === 'variety' ? Layers3 : Target;
            return <button key={key} type="button" aria-pressed={purpose === key} onClick={() => setPurpose(purpose === key ? undefined : key)}><Icon size={19} aria-hidden="true" /><span><strong>{purposes[key]}</strong><small>{key === 'variety' ? '여러 전시 구역과 생물을 두루 살펴봐요.' : '한 동물의 전용·중점 전시를 찾아봐요.'}</small></span>{purpose === key && <Check className="purpose-check" size={17} aria-hidden="true" />}</button>;
          })}</div>
        </fieldset>
      </div>
      <div className="explore-actions"><span>지역과 시설 유형은 추천 결과에서 좁힐 수 있어요.</span><button className="primary-button" type="submit">{query.trim() || group || purpose ? '추천 시설 보기' : '전체 시설 보기'} <ArrowRight size={19} aria-hidden="true" /></button></div>
    </form>
  </section>;
}

export default function Home() {
  const [params] = useSearchParams();
  return <main id="main" tabIndex={-1}>
    <section className="hero hero-shell">
      <img className="hero-image" src="/images/red-panda.webp" alt="이끼가 낀 나무 위의 레서판다를 담은 생성 이미지" width="1536" height="672" fetchPriority="high" />
      <div className="hero-copy">
        <p className="hero-kicker">국내외 동물원 · 수족관 탐색</p>
        <h1>보고 싶은 동물,<br />만나러 가는 길.</h1>
        <p className="hero-description">좋아하는 동물과 원하는 관람 방식으로 나에게 맞는 동물원과 수족관을 찾아보세요.</p>
        <a href="#explore" className="hero-button">탐색 시작 <ArrowDown size={17} aria-hidden="true" /></a>
      </div>
      <span className="hero-caption"><span /> 레서판다 <span aria-hidden="true">/</span> 생성 이미지</span>
    </section>
    <Explorer key={params.toString()} />
    <aside className="shell route-ideas" aria-labelledby="route-heading">
      <h2 id="route-heading">이렇게 찾아보세요</h2>
      <div><Link to="/results?group=birds&q=펭귄&purpose=focus&region=해외"><Bird size={22} aria-hidden="true" /><span><strong>펭귄을 만나는 해외 여행</strong><small>조류(새) · 펭귄 · 중점 전시</small></span><ArrowRight size={18} aria-hidden="true" /></Link><Link to="/results?group=aquatic&purpose=variety&region=국내"><Fish size={22} aria-hidden="true" /><span><strong>국내 수족관에서 여러 생물 보기</strong><small>수서동물 · 다양한 생물종 · 국내</small></span><ArrowRight size={18} aria-hidden="true" /></Link></div>
    </aside>
  </main>;
}
