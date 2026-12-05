import { ArrowLeft, ArrowRight, Compass, Fish, MapPin, PawPrint, SearchX, SlidersHorizontal, X } from 'lucide-react';
import { Link, useSearchParams } from 'react-router';
import { assess, facilities, getConditions, groups, purposes } from '../catalog';

const fields = { region: '지역', country: '국가', type: '시설 유형' } as const;
type Field = keyof typeof fields;
const keys = Object.keys(fields) as Field[];
const unique = (items: string[]) => [...new Set(items)];
const queryString = (params: URLSearchParams) => params.size ? `?${params}` : '';

export default function Results() {
  const [searchParams, setParams] = useSearchParams();
  const params = new URLSearchParams(searchParams);
  params.delete('city');
  const conditions = getConditions(params);
  const results = facilities.flatMap(facility => {
    const match = assess(facility, conditions);
    return match ? [{ facility, match }] : [];
  });
  const homeParams = new URLSearchParams(params);
  keys.forEach(key => homeParams.delete(key));
  const core = [conditions.group && groups[conditions.group], conditions.query, conditions.purpose && purposes[conditions.purpose]].filter(Boolean);
  const choices: Record<Field, string[]> = {
    region: ['국내', '해외'],
    country: unique(facilities.filter(f => !conditions.region || f.region === conditions.region).map(f => f.country)),
    type: ['동물원', '수족관'],
  };
  function withFilter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key === 'region') next.delete('country');
    return next;
  }
  const relax = [
    ['purpose', '관람 목적'], ['q', '동물 이름'], ['group', '동물 유형'],
    ['country', '국가'], ['region', '지역'], ['type', '시설 유형'],
  ].flatMap(([key, label]) => {
    if (!params.get(key)) return [];
    const next = withFilter(key, '');
    const nearby = facilities.filter(facility => assess(facility, getConditions(next))).length;
    return nearby ? [{ key, label: key === 'region' && conditions.country ? '지역·국가' : label, next, nearby }] : [];
  });

  return <main id="main" tabIndex={-1} className="shell inner-page">
    <Link className="back-link" to={`/${queryString(homeParams)}#explore`}><ArrowLeft size={17} aria-hidden="true" /> 탐색 조건 바꾸기</Link>
    <section className="results-banner" aria-labelledby="results-title"><div><p className="banner-kicker"><Compass size={17} aria-hidden="true" /> 비주류 관람 안내</p><h1 id="results-title">{core.length || keys.some(key => conditions[key]) ? '추천 시설' : '전체 시설'}</h1><p>{core.length ? core.join(' · ') : '공식 자료에서 일반 관람이 확인된 시설이에요.'}</p></div><Compass className="banner-decoration" size={200} strokeWidth={.45} aria-hidden="true" /></section>
    <section className="filters" aria-label="결과 좁히기">
      <div className="filter-heading"><SlidersHorizontal size={17} aria-hidden="true" /><strong>결과 좁히기</strong>{keys.some(key => conditions[key]) && <button type="button" onClick={() => setParams(homeParams, { preventScrollReset: true })}><X size={14} aria-hidden="true" /> 지역·시설 필터 초기화</button>}</div>
      <div className="filter-grid">{keys.map(key => <label key={key}><span>{fields[key]}</span><select name={key} value={conditions[key] ?? ''} onChange={event => setParams(withFilter(key, event.target.value), { preventScrollReset: true })}><option value="">{fields[key]} 전체</option>{choices[key].map(option => <option key={option}>{option}</option>)}</select></label>)}</div>
    </section>
    <div className="results-heading"><h2 aria-live="polite">시설 <strong>{results.length}곳</strong></h2><span>공식 전시 안내 기준 · 종 수 순위 아님</span></div>
    {results.length ? <ul className="result-grid">{results.map(({ facility, match }) => {
      const Icon = facility.type === '수족관' ? Fish : PawPrint;
      return <li key={facility.id} className="facility-card">
        <div className={`card-landmark ${facility.type === '수족관' ? 'water' : ''}`}><Icon size={23} aria-hidden="true" /><span>{facility.region} <i aria-hidden="true" /> {facility.type}</span></div>
        <p className="card-location"><MapPin size={14} aria-hidden="true" /> {facility.country}, {facility.city}</p>
        <h3><Link to={`/facilities/${facility.id}${queryString(params)}`}>{facility.name}<ArrowRight className="card-arrow" size={20} aria-hidden="true" /></Link></h3>
        <span className="match-label">{match.badge}</span><p className="card-reason">{match.reason}</p>
        <p className="checked-date">공식 안내 확인일 <time dateTime={facility.date}>{facility.date}</time></p>
      </li>;
    })}</ul> : <div className="empty-state"><SearchX size={30} aria-hidden="true" /><h3>모든 조건에 맞는 시설이 없어요</h3><p>확인된 시설만 보여드려요. 아래에서 조건을 완화하거나 처음부터 다시 골라보세요.</p><div>{relax.map(({ key, label, next, nearby }) => <button className="secondary-button" key={key} type="button" onClick={() => setParams(next, { preventScrollReset: true })}>{label} 조건 풀기 ({nearby}곳)</button>)}<Link className="secondary-button" to="/#explore">다시 탐색하기</Link></div></div>}
  </main>;
}
