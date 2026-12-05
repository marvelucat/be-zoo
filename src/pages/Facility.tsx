import { ArrowLeft, ArrowUpRight, CalendarCheck, MapPin, NotebookPen } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router';
import { animalById, assess, facilities, getConditions, groups, type Facility as FacilityInfo } from '../catalog';

function OfficialLink({ source }: { source: FacilityInfo['visit'] }) {
  return <a className="official-link" href={source.url}>{source.title}<ArrowUpRight size={16} aria-hidden="true" /></a>;
}

export default function Facility() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const back = `/results${params.size ? `?${params}` : ''}`;
  const facility = facilities.find(item => item.id === id);
  if (!facility) return <main id="main" tabIndex={-1} className="shell inner-page"><h1>등록된 시설을 찾을 수 없어요</h1><Link className="back-link" to={back}>시설 목록 보기</Link></main>;
  const conditions = getConditions(params);
  const match = assess(facility, conditions);
  const exhibits = match?.exhibit ? [match.exhibit, ...facility.exhibits.filter(item => item !== match.exhibit)] : facility.exhibits;
  const varietyScope = conditions.purpose === 'variety' ? conditions.group ?? 'all' : 'all';
  return <main id="main" tabIndex={-1} className="shell inner-page detail-page">
    <Link className="back-link" to={back}><ArrowLeft size={17} aria-hidden="true" /> 시설 목록으로</Link>
    <section className="results-banner" aria-labelledby="facility-title"><div><p className="banner-kicker">{facility.region} · {facility.type}</p><h1 id="facility-title">{facility.name}</h1><p className="detail-location"><MapPin size={17} aria-hidden="true" /> {facility.country}, {facility.city}</p><p>{facility.intro}</p></div><NotebookPen className="banner-decoration" size={175} strokeWidth={.5} aria-hidden="true" /></section>
    <div className="detail-grid">
      <div className="detail-main">
        {facility.highlight && <section className="detail-section facility-highlight" aria-labelledby="highlight-heading">
          <h2 id="highlight-heading">{facility.highlight.title}</h2>
          <p>{facility.highlight.summary}</p>
        </section>}
        {match && params.size > 0 && <section className="selected-reason"><h2>이 시설을 추천하는 이유</h2><span className="match-label">{match.badge}</span><p>{match.reason}</p></section>}
        <section className="detail-section"><h2>확인한 동물과 전시</h2><ul className="exhibit-list">{exhibits.map(exhibit => <li key={exhibit.animal}>
          <p className="exhibit-label">{animalById(exhibit.animal)?.name} <span>{exhibit.focus ? '시설 내 중점 전시' : '해당 동물 관람'}</span></p><h3>{exhibit.name}</h3><p>{exhibit.note}</p><OfficialLink source={exhibit.source} />
        </li>)}</ul></section>
        {facility.variety[varietyScope] && <section className="detail-section"><h2>{varietyScope === 'all' ? '여러 생물종을 볼 수 있는 전시' : `${groups[varietyScope]} 다양성`}</h2><p>{facility.variety[varietyScope]}</p><p className="detail-note">공식 전시 안내에서 확인한 범위예요. 시설 전체 종 수를 뜻하지 않아요.</p><div className="source-links">{facility.varietySources.map(source => <OfficialLink key={source.url} source={source} />)}</div></section>}
      </div>
      <aside className="visit-panel" aria-labelledby="visit-heading"><h2 id="visit-heading">방문 전 확인</h2><p>{facility.visitTip}</p><OfficialLink source={facility.visit} /><p className="detail-note"><CalendarCheck size={16} aria-hidden="true" /> 공식 안내 확인일 <time dateTime={facility.date}>{facility.date}</time></p><p className="detail-note">전시 상황이나 동물 상태에 따라 당일 관람이 달라질 수 있어요.</p></aside>
    </div>
  </main>;
}
