export const groups = { mammals: '포유류', birds: '조류(새)', reptiles: '파충·양서류', aquatic: '수서동물' } as const;
export type Group = keyof typeof groups;
export const purposes = { variety: '다양한 생물종 보기', focus: '특정 동물 중심으로 보기' } as const;

export const animals: { id: string; name: string; groups: Group[]; aliases?: string[] }[] = [
  { id: 'penguin', name: '펭귄', groups: ['birds', 'aquatic'], aliases: ['penguin'] },
  { id: 'red-panda', name: '레서판다', groups: ['mammals'], aliases: ['레드판다', '레서팬더', '레드팬더', 'lesser panda', 'red panda'] },
  { id: 'capybara', name: '카피바라', groups: ['mammals', 'aquatic'], aliases: ['capybara'] },
  { id: 'shark', name: '상어', groups: ['aquatic'], aliases: ['shark', '샌드타이거상어'] },
  { id: 'turtle', name: '바다거북', groups: ['reptiles', 'aquatic'], aliases: ['거북', 'turtle', 'sea turtle', '매부리바다거북'] },
  { id: 'otter', name: '수달', groups: ['mammals', 'aquatic'], aliases: ['otter', '작은발톱수달'] },
  { id: 'sea-otter', name: '해달', groups: ['mammals', 'aquatic'], aliases: ['sea otter', '남방해달'] },
  { id: 'flamingo', name: '홍학', groups: ['birds'], aliases: ['flamingo'] },
  { id: 'tiger', name: '호랑이', groups: ['mammals'], aliases: ['tiger'] },
  { id: 'beluga', name: '벨루가', groups: ['mammals', 'aquatic'], aliases: ['beluga', '흰고래'] },
  { id: 'ray', name: '가오리', groups: ['aquatic'], aliases: ['stingray', 'ray'] },
  { id: 'giant-panda', name: '자이언트판다', groups: ['mammals'], aliases: ['giant panda', '팬더'] },
  { id: 'whale-shark', name: '고래상어', groups: ['aquatic'], aliases: ['whale shark', 'ジンベエザメ'] },
  { id: 'jellyfish', name: '해파리', groups: ['aquatic'], aliases: ['jellyfish', 'クラゲ'] },
  { id: 'elephant', name: '아시아코끼리', groups: ['mammals'], aliases: ['elephant'] },
  { id: 'meerkat', name: '미어캣', groups: ['mammals'], aliases: ['meerkat'] },
  { id: 'ring-tailed-lemur', name: '알락꼬리여우원숭이', groups: ['mammals'], aliases: ['ring-tailed lemur', 'lemur', '링테일 레무르'] },
  { id: 'chameleon', name: '카멜레온', groups: ['reptiles'], aliases: ['chameleon'] },
  { id: 'walrus', name: '바다코끼리', groups: ['mammals', 'aquatic'], aliases: ['walrus'] },
  { id: 'dugong', name: '듀공', groups: ['mammals', 'aquatic'], aliases: ['dugong', 'ジュゴン'] },
  { id: 'polar-bear', name: '북극곰', groups: ['mammals'], aliases: ['백곰', 'polar bear'] },
  { id: 'korean-wolf', name: '한국늑대', groups: ['mammals'], aliases: ['Korean wolf'] },
];

type Evidence = { title: string; url: string };
export type Exhibit = { name: string; animal: string; note: string; source: Evidence; focus?: true };
export type Facility = {
  id: string; name: string; region: '국내' | '해외'; country: string; city: string; type: '동물원' | '수족관';
  date: string; intro: string; variety: Partial<Record<Group | 'all', string>>;
  varietySources: Evidence[]; exhibits: Exhibit[]; visit: Evidence; visitTip: string;
  highlight?: { title: string; summary: string };
};
const verified = '2026-12-03';
const seoulVisit = { title: '서울대공원 동물원 관람안내', url: 'https://grandpark.seoul.go.kr/conts/contsView/ko/S001001002005.do' };
const lotteZones = { title: '롯데월드 아쿠아리움 테마존 소개', url: 'https://aquarium.lotteworld.com/contents/introduce' };
const lotteSpecies = { title: '롯데월드 아쿠아리움 전시·생물 목록', url: 'https://aquarium.lotteworld.com/enjoy/display-creature/list' };
const georgia = { title: '조지아 아쿠아리움 Cold Water Quest', url: 'https://www.georgiaaquarium.org/gallery/cold-water-quest/' };
const monterey = { title: '몬터레이 베이 아쿠아리움 Ocean in Motion', url: 'https://www.montereybayaquarium.org/visit/exhibits/ocean-in-motion' };
const smithsonian = { title: '스미스소니언 국립동물원 Asia Trail', url: 'https://nationalzoo.si.edu/animals/exhibits/asia-trail' };
const sanDiegoPandas = { title: '샌디에이고 동물원 판다 리지 안내 (영어)', url: 'https://zoo.sandiegozoo.org/giant-pandas' };
const sanDiegoPolarBears = { title: '샌디에이고 동물원 북극곰 전시 안내 (영어)', url: 'https://zoo.sandiegozoo.org/animals/polar-bear' };
const sanDiegoBasecamp = { title: '샌디에이고 동물원 야생동물 탐험 구역 안내 (영어)', url: 'https://zoo.sandiegozoo.org/wildlife-explorers-basecamp' };
const childrenPark = { title: '서울어린이대공원 동물원 관람안내', url: 'https://www.sisul.or.kr/open_content/childrenpark/guidance/animal/guide.jsp' };
const jejuFirst = { title: '아쿠아플라넷 제주 1층 전시 안내', url: 'https://m.aquaplanet.co.kr/contents/jeju/introduce/gallery/first-floor/aquarium.do' };
const jejuSecond = { title: '아쿠아플라넷 제주 2층 전시 안내', url: 'https://m.aquaplanet.co.kr/contents/jeju/introduce/gallery/second-floor/aquarium.do' };
const jejuBasement = { title: '아쿠아플라넷 제주 지하 1층 전시 안내', url: 'https://m.aquaplanet.co.kr/contents/jeju/introduce/gallery/basement/aquarium.do' };
const tama = { title: '다마동물공원 아시아원 전시 목록 (일본어)', url: 'https://www.tokyo-zoo.net/tama/exhibits/asian-zone/index.html' };
const kaiyukan = { title: '가이유칸 테마별 수조와 전시 소개 (일본어)', url: 'https://www.kaiyukan.com/about/exhibition/' };
const naturePark = { title: '네이처파크 실내·야외동물원 시설안내', url: 'https://www.spavalley.co.kr/naturepark/intro/facilities-guide.asp' };
const japanVerified = '2026-12-05';
const churaumi = { title: '츄라우미 수족관 공식 전시 소개 (한국어)', url: 'https://churaumi.okinawa/kr/' };
const churaumiKuroshio = { title: '츄라우미 쿠로시오의 바다 수조 안내 (영어)', url: 'https://churaumi.okinawa/en/area/the-kuroshio/kuroshio/' };
const toba = { title: '토바 수족관 공식 전시 구역 안내 (일본어)', url: 'https://aquarium.co.jp/kannai/' };
const sumida = { title: '스미다 수족관 공식 층별 안내 (영어)', url: 'https://en.sumida-aquarium.com/about/floor/' };
const sumidaPenguins = { title: '스미다 수족관 펭귄 전시 안내 (영어)', url: 'https://en.sumida-aquarium.com/about/floor/penguin/' };
const sumidaJellyfish = { title: '스미다 수족관 해파리 전시 안내 (영어)', url: 'https://en.sumida-aquarium.com/about/floor/jellyfish/' };
const domesticVerified = '2026-12-05';
const everlandZoo = { title: '삼성물산 에버랜드 동물원 소개', url: 'https://rnc.samsungcnt.com/business/everland/zoo/index.html' };
const everlandPandas = { title: '에버랜드 공식 판다월드 관람 안내', url: 'https://reservation.everland.com/web/el.do?menu_id=01090200000000000001&method=getProduct' };
const oWorldZoo = { title: '대전 오월드 공식 시설 소개', url: 'https://www.oworld.kr/newkfsweb/cop/bbs/selectViewPage.do?bbsId=BBSMSTR_1470&mn=KFS_34_04_01' };
const oWorldTiger = { title: '대전 오월드 주랜드 호랑이사 안내', url: 'https://www.oworld.kr/newkfsweb/cop/bbs/selectBoardArticle2.do?bbsId=BBSMSTR_1492&mn=KFS_34_03_02_06&nttId=217' };
const ilsan = { title: '아쿠아플라넷 일산 공식 시설 소개', url: 'https://www.aquaplanet.co.kr/ilsan/aquaplanet/planet.do' };
const ilsanAnimals = { title: '아쿠아플라넷 일산 바다코끼리·펭귄 안내', url: 'https://m.aquaplanet.co.kr/ilsan/program/introduce.do?cateCode=04&day=3' };
const gwanggyo = { title: '아쿠아플라넷 광교 공식 지하 2층 전시 안내', url: 'https://m.aquaplanet.co.kr/contents/gwanggyo/introduce/gallery/basement2-floor/b2f.do' };
const gwanggyoPenguins = { title: '아쿠아플라넷 광교 펭귄 빌리지 안내', url: 'https://www.aquaplanet.co.kr/gwanggyo/program/experience.do' };
const coex = { title: '씨라이프 코엑스 공식 해양생물 소개', url: 'https://www.visitsealife.com/coex-seoul/whats-inside/our-creatures/' };
const coexSharks = { title: '씨라이프 코엑스 바다왕국 안내', url: 'https://www.visitsealife.com/coex-seoul/whats-inside/aquarium-zone/ocean-kingdom/' };
const coexPenguins = { title: '씨라이프 코엑스 펭귄 전시 안내', url: 'https://www.visitsealife.com/coex-seoul/whats-inside/aquarium-zone/penguins-playground/' };

export const facilities: Facility[] = [
  {
    id: 'seoul-grand-park', name: '서울대공원 동물원', region: '국내', country: '대한민국', city: '과천', type: '동물원', date: verified,
    intro: '레서판다사부터 아프리카관과 유인원관까지, 여러 동물사를 둘러볼 수 있어요.',
    variety: { all: '공식 관람 안내에 아프리카관, 유인원관, 맹금사 등 여러 동물사가 나와 있어요.', mammals: '야외방사장 안내에서 기린, 얼룩말, 사자와 레서판다 등 여러 포유류를 확인했어요.', birds: '야외방사장 안내에 홍학과 타조, 맹금사와 황새마을이 나와 있어요.' },
    varietySources: [seoulVisit],
    exhibits: [
      { animal: 'red-panda', name: '레서판다사', focus: true, note: '레서판다가 나무를 오를 수 있도록 꾸민 전용 동물사예요.', source: { title: '서울대공원 레서판다사 소개', url: 'https://grandpark.seoul.go.kr/conts/contsView.do?lang=en&menu_id=S002002002001026' } },
      { animal: 'flamingo', name: '제1아프리카관', note: '야외방사장 안내에 홍학 관람 시간이 나와 있어요.', source: seoulVisit },
      { animal: 'tiger', name: '맹수사', focus: true, note: '공식 관람 안내에서 맹수사 내 호랑이사를 별도로 안내해요.', source: seoulVisit },
    ],
    visit: seoulVisit, visitTip: '계절별 운영시간과 동물사별 관람 제한을 방문 전에 확인하세요.',
  },
  {
    id: 'lotte-world', name: '롯데월드 아쿠아리움', region: '국내', country: '대한민국', city: '서울', type: '수족관', date: verified,
    intro: '가오리가 헤엄치는 디 오션부터 산호초 가든과 바다거북 존까지 이어져요.',
    variety: { all: '공식 테마존과 생물 목록에 디 오션, 열대우림의 강, 극지방 존 등이 나와 있어요.', aquatic: '디 오션의 상어·가오리, 열대우림의 강의 피라냐, 바다거북 존과 극지방 존을 공식 안내에서 확인했어요.', mammals: '공식 생물 목록에 카피바라, 작은발톱수달, 항구물범과 캘리포니아바다사자가 나와 있어요.' },
    varietySources: [lotteZones, lotteSpecies],
    exhibits: [
      { animal: 'penguin', name: '극지방 존', focus: true, note: '공식 테마존 안내에서 훔볼트펭귄을 관찰하는 구역으로 소개해요.', source: lotteZones },
      { animal: 'capybara', name: '산호초 가든', note: '공식 전시 목록에서 카피바라를 확인했어요. 전용·중점 전시로 분류하지 않았어요.', source: lotteSpecies },
      { animal: 'turtle', name: '바다거북 존', focus: true, note: '바다거북을 관찰하는 전용 구역으로 안내돼요.', source: lotteZones },
      { animal: 'shark', name: '디 오션', note: '메인 수조 구역의 전시 생물로 샌드타이거상어를 소개해요.', source: lotteSpecies },
      { animal: 'ray', name: '디 오션', note: '메인 수조에서 카우노즈레이를 관찰할 수 있어요.', source: lotteZones },
      { animal: 'otter', name: '열대우림의 강', note: '공식 생물 목록에 작은발톱수달이 나와 있어요.', source: lotteSpecies },
    ],
    visit: { title: '롯데월드 아쿠아리움 공식 관람 안내', url: 'https://aquarium.lotteworld.com/' }, visitTip: '공식 홈페이지에서 방문일의 운영시간과 입장 안내를 확인하세요.',
  },
  {
    id: 'georgia', name: '조지아 아쿠아리움', region: '해외', country: '미국', city: '애틀랜타', type: '수족관', date: verified,
    intro: '차가운 바다를 재현한 Cold Water Quest에서 펭귄과 해달을 만나볼 수 있어요.',
    variety: { all: 'Cold Water Quest 공개 목록에서 펭귄, 벨루가, 해마, 불가사리 등을 확인했어요.', aquatic: 'Cold Water Quest의 공식 목록은 차가운 바다에 사는 어류, 해양 포유류, 무척추동물을 소개해요.', mammals: 'Cold Water Quest는 해달, 벨루가와 항구물범을 함께 소개해요.', birds: 'Cold Water Quest의 공개 생물 목록에 아프리카펭귄과 바다오리가 나와 있어요.' },
    varietySources: [georgia],
    exhibits: [
      { animal: 'penguin', name: 'Cold Water Quest 펭귄 전시', focus: true, note: '아프리카펭귄 전용 전시로, 바위 사이 둥지와 관찰 터널을 공식 안내에서 확인했어요.', source: georgia },
      { animal: 'sea-otter', name: 'Cold Water Quest 해달 전시', focus: true, note: '남방해달 전용 전시와 관찰 창이 있어요.', source: georgia },
      { animal: 'beluga', name: 'Cold Water Quest 벨루가 전시', focus: true, note: '공식 안내에 벨루가 전용 수조가 소개돼요.', source: georgia },
    ],
    visit: { title: '조지아 아쿠아리움 방문자 안내', url: 'https://www.georgiaaquarium.org/visitor-information/' }, visitTip: '운영시간과 입장 가능한 시간대를 방문일 기준으로 확인하세요.',
  },
  {
    id: 'monterey-bay', name: '몬터레이 베이 아쿠아리움', region: '해외', country: '미국', city: '몬터레이', type: '수족관', date: verified,
    intro: 'Ocean in Motion 전시에서 아프리카펭귄 무리와 살아 있는 산호초를 만나보세요.',
    variety: { all: 'Ocean in Motion의 공식 소개에 펭귄, 해마, 갑오징어, 흰동가리 등 여러 생물이 나와 있어요.', aquatic: 'Ocean in Motion의 산호초 수조와 전시 소개에서 가오리, 해마, 갑오징어, 흰동가리 등을 확인했어요.' },
    varietySources: [monterey],
    exhibits: [
      { animal: 'penguin', name: 'Ocean in Motion 펭귄 전시', focus: true, note: '아프리카펭귄 무리가 Ocean in Motion 전시의 중심에 있어요.', source: monterey },
      { animal: 'ray', name: 'Ocean in Motion 산호초 수조', note: '공식 안내가 산호초 수조의 가오리를 소개해요.', source: monterey },
    ],
    visit: { title: '몬터레이 베이 아쿠아리움 방문·입장 안내', url: 'https://www.montereybayaquarium.org/visit' }, visitTip: '공식 방문 안내에서 사전 입장권과 운영 일정을 확인하세요.',
  },
  {
    id: 'smithsonian', name: '스미스소니언 국립동물원', region: '해외', country: '미국', city: '워싱턴 D.C.', type: '동물원', date: verified,
    intro: 'Asia Trail에서 레서판다, 자이언트판다, 구름표범 등 아시아 동물을 만날 수 있어요.',
    variety: { all: '공식 방문 안내에 Asia Trail, Bird House, Elephant Trails 등 서로 다른 전시 구역이 나와 있어요.', mammals: 'Asia Trail의 공식 목록에 레서판다, 자이언트판다, 구름표범과 느림보곰 등이 나와 있어요.' },
    varietySources: [smithsonian, { title: '스미스소니언 국립동물원 공식 전시 목록', url: 'https://nationalzoo.si.edu/visit' }],
    exhibits: [
      { animal: 'red-panda', name: 'Asia Trail', note: '레서판다는 Asia Trail의 여러 관람 동물 중 하나로 안내돼요.', source: smithsonian },
      { animal: 'giant-panda', name: 'Asia Trail', note: '공식 Asia Trail 전시 목록에서 자이언트판다를 확인했어요.', source: smithsonian },
      { animal: 'otter', name: 'Asia Trail', note: '공식 전시 안내에 작은발톱수달의 관람 구역이 나와 있어요.', source: smithsonian },
    ],
    visit: { title: '스미스소니언 국립동물원 방문 안내', url: 'https://nationalzoo.si.edu/visit' }, visitTip: '무료 입장권이 필요해요. 공식 안내에서 예약과 변경된 관람 구역을 확인하세요.',
  },
  {
    id: 'san-diego-zoo', name: '샌디에이고 동물원', region: '해외', country: '미국', city: '샌디에이고', type: '동물원', date: '2026-12-05',
    intro: '자이언트판다 전시 구역과 북극곰 수중 관찰실이 있는 미국 샌디에이고의 동물원이에요.',
    variety: {
      all: '공식 안내에 판다 리지, 북극곰 전시 구역, 사막·습지·열대우림을 주제로 한 야생동물 탐험 구역이 나와 있어요.',
      mammals: '공식 전시 안내에서 자이언트판다와 북극곰, 사막여우와 다람쥐원숭이 등 여러 포유류를 확인했어요.',
      reptiles: '야생동물 탐험 구역의 공식 안내에 이구아나, 카이만, 거북, 우파루파 등 여러 파충류와 양서류가 나와 있어요.',
    },
    varietySources: [sanDiegoPandas, sanDiegoPolarBears, sanDiegoBasecamp],
    exhibits: [
      { animal: 'giant-panda', name: '판다 리지', focus: true, note: '자이언트판다의 자연 서식 환경에서 영감을 받아 꾸민 전용 관람 구역이에요.', source: sanDiegoPandas },
      { animal: 'polar-bear', name: '북극곰 전시 구역', focus: true, note: '수중 관찰실에서 북극곰이 물속을 헤엄치는 모습을 볼 수 있도록 꾸민 전용 구역이에요.', source: sanDiegoPolarBears },
    ],
    visit: { title: '샌디에이고 동물원 공식 방문 안내 (영어)', url: 'https://zoo.sandiegozoo.org/plan-your-visit' },
    visitTip: '방문일의 운영시간과 교통편을 확인하세요. 샌디에이고 동물원과 사파리 파크는 서로 다른 장소예요.',
  },
  {
    id: 'seoul-childrens-grand-park', name: '서울어린이대공원 동물원', region: '국내', country: '대한민국', city: '서울', type: '동물원', date: verified,
    intro: '꼬마동물마을, 원숭이마을, 초식동물마을 등 여러 동물사를 둘러볼 수 있어요.',
    variety: { all: '공식 관람 안내와 시설 지도에 꼬마동물마을, 맹수마을, 바다동물원 등 여러 구역이 나와 있어요.', mammals: '공식 동물사별 관람 안내에서 미어캣, 노랑뺨기번, 아시아코끼리와 붉은캥거루를 확인했어요.' },
    varietySources: [childrenPark],
    exhibits: [
      { animal: 'meerkat', name: '꼬마동물마을', note: '겨울철에는 외부 기온이 5℃ 이상일 때 미어캣을 관람할 수 있다고 안내해요.', source: childrenPark },
      { animal: 'otter', name: '꼬마동물마을', note: '작은발톱수달이 있는 구역이에요. 겨울철 관람에는 외부 기온 조건이 있어요.', source: childrenPark },
      { animal: 'elephant', name: '코끼리사', note: '동물원 관람 안내에 아시아코끼리가 나와 있어요. 겨울철에는 기온에 따라 관람이 제한될 수 있어요.', source: childrenPark },
    ],
    visit: childrenPark, visitTip: '날씨와 현장 상황에 따라 관람이 달라질 수 있어요. 특히 겨울에는 동물별 기온 기준을 확인하세요.',
  },
  {
    id: 'aquaplanet-jeju', name: '아쿠아플라넷 제주', region: '국내', country: '대한민국', city: '서귀포', type: '수족관', date: verified,
    intro: '펭귄플라넷부터 문섬 산호초와 제주의 바다 수조까지 둘러볼 수 있어요.',
    variety: { all: '공식 층별 안내에 문섬의 산호초·열대어, 펭귄플라넷, 아쿠아 사파리의 담수어 등이 나와 있어요.', aquatic: '공식 전시 안내에서 문섬의 산호와 열대어, 리빙오션의 해마와 곰치, 테라피 돔의 해파리를 확인했어요.' },
    varietySources: [jejuSecond, jejuFirst, jejuBasement],
    exhibits: [
      { animal: 'penguin', name: '펭귄플라넷', focus: true, note: '2층 펭귄플라넷은 아프리카펭귄을 만날 수 있는 전용 전시예요.', source: jejuSecond },
      { animal: 'shark', name: '1층 대형 상어 전시', focus: true, note: '공식 층별 안내에서 샌드타이거상어를 별도 전시로 소개해요.', source: jejuFirst },
      { animal: 'otter', name: '아쿠아 사파리', note: '수달과 여러 담수어를 함께 소개하는 구역이에요.', source: jejuFirst },
      { animal: 'jellyfish', name: '테라피 돔', focus: true, note: '지하 1층의 해파리 전시 공간으로 소개돼요.', source: jejuBasement },
    ],
    visit: { title: '아쿠아플라넷 제주 이용안내', url: 'https://www.aquaplanet.co.kr/jeju/information/use_price.do' }, visitTip: '매표 마감과 입장 마감이 달라요. 방문일의 운영시간과 입장 안내를 확인하세요.',
  },
  {
    id: 'tama-zoo', name: '다마동물공원', region: '해외', country: '일본', city: '히노(도쿄도)', type: '동물원', date: verified,
    intro: '아시아원에서 레서판다와 아무르호랑이 등 아시아의 여러 동물을 만날 수 있어요.',
    variety: { all: '아시아원 공식 전시 목록에서 레서판다, 아무르호랑이, 수달 등을 확인했어요.', mammals: '아시아원 공식 안내에 레서판다, 아무르호랑이, 아시아코끼리, 말레이맥 등 여러 포유류가 나와 있어요.' },
    varietySources: [tama],
    exhibits: [
      { animal: 'red-panda', name: '아시아원 레서판다사', focus: true, note: '공식 전시 목록에서 레서판다를 확인했고, 동물원 안내에서도 아시아원 내 레서판다사를 별도로 소개해요.', source: tama },
      { animal: 'tiger', name: '아시아원 아무르호랑이', note: '아시아원 공식 전시 목록에 아무르호랑이가 나와 있어요.', source: tama },
      { animal: 'otter', name: '아시아원 작은발톱수달', note: '아시아원 공식 전시 목록에 작은발톱수달이 나와 있어요.', source: tama },
      { animal: 'elephant', name: '아시아원 아시아코끼리', note: '아시아원 공식 전시 목록에 스리랑카코끼리가 나와 있어요.', source: tama },
    ],
    visit: { title: '다마동물공원 개원일·입장 안내 (일본어)', url: 'https://www.tokyo-zoo.net/tama/visitor-info/tickets/' }, visitTip: '수요일은 보통 쉬지만 예외가 있어요. 공식 개원일 달력과 전시 휴지 공지를 확인하세요.',
  },
  {
    id: 'osaka-kaiyukan', name: '오사카 가이유칸', region: '해외', country: '일본', city: '오사카', type: '수족관', date: verified,
    intro: '남극대륙의 펭귄과 태평양 수조의 고래상어를 만날 수 있어요.',
    variety: { all: '공식 전시 소개에 남극대륙, 태평양, 그레이트 배리어 리프 등 서로 다른 서식지를 재현한 수조가 나와 있어요.', aquatic: '공식 안내에서 태평양 수조의 고래상어와 가오리, 에콰도르 열대우림 수조의 피라루쿠, 해파리 전시를 확인했어요.' },
    varietySources: [kaiyukan],
    exhibits: [
      { animal: 'penguin', name: '남극대륙 수조', focus: true, note: '공식 전시 소개에 남극 환경을 재현한 펭귄 관람 구역으로 나와 있어요.', source: kaiyukan },
      { animal: 'whale-shark', name: '태평양 수조', note: '고래상어는 가오리와 여러 어종이 함께 사는 태평양 수조에서 소개돼요.', source: kaiyukan },
      { animal: 'ray', name: '태평양 수조', note: '공식 전시 소개에서 태평양 수조의 가오리를 확인했어요.', source: kaiyukan },
      { animal: 'jellyfish', name: '해월은하', focus: true, note: '해파리가 떠다니는 모습을 볼 수 있는 전용 전시예요.', source: kaiyukan },
    ],
    visit: { title: '가이유칸 공식 관람 안내 (한국어)', url: 'https://www.kaiyukan.com/language/korean/' }, visitTip: '공식 사이트에서 방문일의 운영시간과 입장권을 확인하세요. 일부 테마 전시는 공사로 닫힐 수 있어요.',
  },
  {
    id: 'nature-park', name: '네이처파크', region: '국내', country: '대한민국', city: '대구', type: '동물원', date: verified,
    intro: '대구 달성군에 있는 동물원이에요. 실내의 카피바라의 숲과 파충류관, 야외의 워킹사파리를 둘러볼 수 있어요.',
    highlight: {
      title: '백사자',
      summary: '대구 네이처파크에서는 백사자를 사육하고 있어요.',
    },
    variety: {
      all: '공식 시설 안내에서 카피바라의 숲, 파충류관, 원숭이의 숲, 워킹사파리 등 실내외 전시를 확인했어요.',
      mammals: '실내의 카피바라와 다람쥐원숭이, 야외의 사자와 벵골호랑이 등 여러 포유류가 공식 안내에 나와 있어요.',
      reptiles: '공식 파충류관 목록에서 카이만리자드, 이구아나, 카멜레온, 그물무늬비단뱀 등을 확인했어요.',
      birds: '공식 시설 안내에 원숭이의 숲의 가면올빼미와 야외 구역의 혹고니, 애니멀팜의 관상닭이 나와 있어요.',
    },
    varietySources: [naturePark],
    exhibits: [
      { animal: 'capybara', name: '카피바라의 숲', focus: true, note: '카피바라 이름을 딴 실내 전시로, 알락꼬리여우원숭이와 미어캣 등도 함께 소개해요.', source: naturePark },
      { animal: 'ring-tailed-lemur', name: '알락꼬리여우원숭이의 숲', focus: true, note: '공식 안내는 알락꼬리여우원숭이 이름을 딴 야외 전시에서 혹고니와 꽃사슴도 소개해요.', source: naturePark },
      { animal: 'chameleon', name: '랩타리움(파충류관)', note: '잭슨 카멜레온과 베일드 카멜레온이 파충류관의 여러 관람 동물 중 하나로 나와 있어요.', source: naturePark },
      { animal: 'tiger', name: '워킹사파리', note: '공식 안내에 벵골호랑이가 사자와 함께 야외 워킹사파리의 관람 동물로 나와 있어요.', source: naturePark },
      { animal: 'meerkat', name: '카피바라의 숲', note: '공식 안내에서 미어캣을 실내 카피바라의 숲과 야외동물사의 관람 동물로 확인했어요.', source: naturePark },
    ],
    visit: { title: '네이처파크 공식 이용요금·시간', url: 'https://www.spavalley.co.kr/naturepark/information/charge_timetable.asp' },
    visitTip: '날씨나 동물 상태에 따라 관람 시간이 달라질 수 있어요. 방문 전 입장 마감과 휴장 공지를 확인하세요.',
  },
  {
    id: 'everland-zoo', name: '에버랜드 동물원(주토피아)', region: '국내', country: '대한민국', city: '용인', type: '동물원', date: domesticVerified,
    intro: '용인 에버랜드의 동물 관람 구역이에요. 판다월드와 사파리월드 등 여러 동물 전시를 소개해요.',
    variety: {
      all: '공식 안내에 판다월드, 사파리월드, 원숭이 전시 구역인 프렌들리 몽키밸리가 나와 있어요.',
      mammals: '판다월드의 판다와 사파리월드의 사자·호랑이·불곰 등 여러 포유류를 공식 안내에서 확인했어요.',
    },
    varietySources: [everlandZoo, everlandPandas],
    exhibits: [
      { animal: 'giant-panda', name: '판다월드', focus: true, note: '공식 판다월드 관람 안내에 자이언트판다 관람 구역이 나와 있어요.', source: everlandPandas },
      { animal: 'red-panda', name: '판다월드', note: '공식 안내에 판다월드 관람 동물로 레서판다도 나와 있어요.', source: everlandPandas },
      { animal: 'tiger', name: '사파리월드', note: '삼성물산 공식 동물원 소개에 호랑이가 사자와 불곰 등과 함께 나와 있어요.', source: everlandZoo },
    ],
    visit: { title: '에버랜드 공식 운영 일정', url: 'https://www.everland.com/everland/information/dailypark' },
    visitTip: '주토피아 전시별 운영시간과 쉬는 시설을 방문일 기준으로 확인하세요.',
  },
  {
    id: 'daejeon-o-world', name: '대전 오월드 동물원(주랜드)', region: '국내', country: '대한민국', city: '대전', type: '동물원', date: domesticVerified,
    intro: '대전 오월드의 동물원 구역이에요. 동물사와 사파리 관람 구역을 둘러볼 수 있어요.',
    variety: {
      all: '공식 시설 소개에 여러 동물사와 아프리카 사파리, 마운틴 사파리, 한국늑대 사파리가 나와 있어요.',
      mammals: '공식 안내에 사자, 호랑이, 원숭이, 한국늑대 등 여러 포유류가 나와 있어요.',
    },
    varietySources: [oWorldZoo],
    exhibits: [
      { animal: 'tiger', name: '호랑이사', focus: true, note: '주랜드 공식 안내에 한국호랑이를 별도로 소개하는 호랑이사가 나와 있어요.', source: oWorldTiger },
      { animal: 'korean-wolf', name: '한국늑대 사파리', focus: true, note: '대전 오월드 공식 시설 소개에 한국늑대 사파리가 별도로 나와 있어요.', source: oWorldZoo },
    ],
    visit: { title: '대전 오월드 공식 운영시간·공지', url: 'https://www.oworld.kr/newkfsweb/kfs/dcco/dccoMainindex.do' },
    visitTip: '오월드 입장 시간과 사파리 운영시간을 각각 확인하세요.',
  },
  {
    id: 'aquaplanet-ilsan', name: '아쿠아플라넷 일산', region: '국내', country: '대한민국', city: '고양', type: '수족관', date: domesticVerified,
    intro: '고양 일산에 있는 수족관이에요. 대형 수조와 실내 동물 구역을 함께 둘러볼 수 있어요.',
    variety: {
      all: '공식 소개에서 딥 블루오션 대형 수조와 오션아레나, 육지 동물 관람 구역을 확인했어요.',
      mammals: '공식 소개에 바다코끼리와 알락꼬리여우원숭이가 나와 있어요.',
      birds: '공식 안내에서 펭귄과 히야신스매커우를 확인했어요.',
      aquatic: '딥 블루오션 대형 수조와 바다코끼리·펭귄을 소개하는 안내가 있어요.',
    },
    varietySources: [ilsan, ilsanAnimals],
    exhibits: [
      { animal: 'walrus', name: '오션아레나', note: '공식 안내에서 오션아레나의 바다코끼리 관람을 확인했어요.', source: ilsanAnimals },
      { animal: 'penguin', name: '더 아쿠아', note: '공식 안내에서 더 아쿠아 구역의 펭귄을 확인했어요.', source: ilsanAnimals },
      { animal: 'ring-tailed-lemur', name: '실내 동물 구역', note: '시설 공식 소개에 알락꼬리여우원숭이가 관람 동물로 나와 있어요.', source: ilsan },
    ],
    visit: { title: '아쿠아플라넷 일산 공식 이용안내', url: 'https://www.aquaplanet.co.kr/ilsan/information/use_price.do' },
    visitTip: '운영시간과 입장 마감, 층별 이용안내를 확인하세요.',
  },
  {
    id: 'aquaplanet-gwanggyo', name: '아쿠아플라넷 광교', region: '국내', country: '대한민국', city: '수원', type: '수족관', date: domesticVerified,
    intro: '수원 광교에 있는 수족관이에요. 펭귄 전시와 여러 물속 생물을 소개해요.',
    variety: {
      all: '공식 전시 안내에 훔볼트펭귄, 보름달물해파리, 가든일, 우파루파가 나와 있어요.',
      aquatic: '공식 지하 2층 안내에서 해파리, 가든일, 물총고기 등 여러 물속 생물을 확인했어요.',
    },
    varietySources: [gwanggyo, gwanggyoPenguins],
    exhibits: [
      { animal: 'penguin', name: '펭귄 빌리지', focus: true, note: '펭귄을 별도로 소개하는 구역이에요. 지하 2층 안내에 훔볼트펭귄이 나와 있어요.', source: gwanggyoPenguins },
      { animal: 'jellyfish', name: '지하 2층 전시', note: '공식 층별 안내에 보름달물해파리가 나와 있어요.', source: gwanggyo },
      { animal: 'shark', name: '지하 2층 전시', note: '층별 안내에 샌드타이거샤크가 나와 있어요. 수조 공사가 진행 중이므로 방문 전 관람 가능 여부를 확인하세요.', source: gwanggyo },
    ],
    visit: { title: '아쿠아플라넷 광교 공식 이용안내', url: 'https://www.aquaplanet.co.kr/gwanggyo/information/use_price.do' },
    visitTip: '수조 공사에 따른 관람 및 체험 운영 변경과 입장 마감을 확인하세요.',
  },
  {
    id: 'coex-aquarium', name: '씨라이프 코엑스 아쿠아리움', region: '국내', country: '대한민국', city: '서울', type: '수족관', date: domesticVerified,
    intro: '서울 코엑스몰에 있는 수족관이에요. 바다왕국, 펭귄 전시, 별빛바다 등 여러 구역이 있어요.',
    variety: {
      all: '공식 소개에 담수 물고기, 해마·해룡, 상어, 펭귄, 해파리 등 여러 전시 생물이 나와 있어요.',
      aquatic: '바다왕국의 상어·바다거북, 딥블루광장의 가오리, 별빛바다의 해파리를 공식 안내에서 확인했어요.',
    },
    varietySources: [coex],
    exhibits: [
      { animal: 'shark', name: '바다왕국', focus: true, note: '공식 안내가 샌드바샤크와 제브라샤크 등 여러 상어를 메인 수조의 대표 동물로 소개해요.', source: coexSharks },
      { animal: 'penguin', name: '펭귄들의 꿈동산', focus: true, note: '훔볼트펭귄을 별도로 소개하는 전시 구역이에요.', source: coexPenguins },
      { animal: 'turtle', name: '바다왕국', note: '공식 해양생물 소개에 바다거북이 나와 있어요.', source: coex },
      { animal: 'ray', name: '딥블루광장', note: '공식 해양생물 소개에 딥블루광장의 가오리가 나와 있어요.', source: coex },
      { animal: 'jellyfish', name: '별빛바다', note: '공식 해양생물 소개에서 별빛바다의 해파리 전시를 확인했어요.', source: coex },
    ],
    visit: { title: '씨라이프 코엑스 공식 운영시간', url: 'https://www.visitsealife.com/coex-seoul/plan-your-visit/before-you-visit/opening-hours/' },
    visitTip: '방문일의 운영시간과 마지막 입장 시간을 확인하세요.',
  },
  {
    id: 'okinawa-churaumi', name: '오키나와 츄라우미 수족관', region: '해외', country: '일본', city: '모토부(오키나와현)', type: '수족관', date: japanVerified,
    intro: '오키나와의 산호초부터 깊은 바다까지, 여러 해양 환경을 재현한 수족관이에요.',
    variety: {
      all: '공식 전시 소개에 산호 바다, 쿠로시오의 바다, 심층의 바다 등 서로 다른 환경을 재현한 수조가 나와 있어요.',
      aquatic: '산호, 고래상어, 쥐가오리 등 오키나와 바다의 여러 생물을 공식 전시 안내에서 확인했어요.',
    },
    varietySources: [churaumi, churaumiKuroshio],
    exhibits: [
      { animal: 'whale-shark', name: '쿠로시오의 바다', note: '고래상어를 쥐가오리와 여러 물고기가 함께 사는 대형 수조에서 소개해요.', source: churaumiKuroshio },
      { animal: 'ray', name: '쿠로시오의 바다', note: '공식 전시 안내에 쥐가오리가 고래상어와 함께 나와 있어요.', source: churaumiKuroshio },
    ],
    visit: { title: '츄라우미 수족관 공식 운영시간·휴관 안내 (한국어)', url: 'https://www.churaumi.okinawa/kr/guide/hour/' },
    visitTip: '방문일의 운영시간과 입장 마감, 기상에 따른 임시 휴관 여부를 확인하세요.',
  },
  {
    id: 'toba-aquarium', name: '토바 수족관', region: '해외', country: '일본', city: '토바(미에현)', type: '수족관', date: japanVerified,
    intro: '산호초, 극지의 바다, 일본의 강 등 여러 환경의 생물을 소개하는 수족관이에요.',
    variety: {
      all: '공식 안내에 산호초, 이세시마의 바다, 정글, 극지의 바다 등 여러 전시 구역이 나와 있어요.',
      aquatic: '공식 안내에서 듀공, 해달, 바다거북, 열대어 등 여러 수서동물을 확인했어요.',
      mammals: '공식 전시 안내에 듀공, 해달, 바다사자, 물범 등 여러 해양 포유류가 나와 있어요.',
    },
    varietySources: [toba],
    exhibits: [
      { animal: 'dugong', name: '인어의 바다', focus: true, note: '공식 전시 안내에서 듀공을 별도로 소개하는 구역이에요.', source: toba },
      { animal: 'sea-otter', name: '극지의 바다', note: '공식 전시 안내에 해달 관람과 먹이 주는 시간 안내가 나와 있어요.', source: toba },
      { animal: 'turtle', name: '산호초 다이빙', note: '공식 안내에 바다거북이 열대어와 함께 나와 있어요.', source: toba },
      { animal: 'penguin', name: '물의 회랑', note: '공식 안내에 펭귄이 펠리컨과 수달 등과 함께 나와 있어요.', source: toba },
    ],
    visit: { title: '토바 수족관 공식 이용안내 (영어)', url: 'https://aquarium.co.jp/en/info/' },
    visitTip: '계절에 따라 여는 시간과 닫는 시간이 달라질 수 있으니 방문일의 운영시간을 확인하세요.',
  },
  {
    id: 'sumida-aquarium', name: '스미다 수족관', region: '해외', country: '일본', city: '도쿄', type: '수족관', date: japanVerified,
    intro: '도쿄 스카이트리 타운에 있는 수족관이에요. 펭귄, 해파리, 오가사와라 바다를 주제로 한 전시를 볼 수 있어요.',
    variety: {
      all: '공식 층별 안내에 펭귄 수조, 해파리 전시, 오가사와라 대수조, 금붕어 전시가 나와 있어요.',
      aquatic: '마젤란펭귄, 여러 종류의 해파리, 산호초 수조의 가든일 등을 공식 안내에서 확인했어요.',
    },
    varietySources: [sumida],
    exhibits: [
      { animal: 'penguin', name: '펭귄 수조', focus: true, note: '마젤란펭귄 전용 수조를 5층과 6층에서 서로 다른 높이로 볼 수 있어요.', source: sumidaPenguins },
      { animal: 'jellyfish', name: '해파리 전시', focus: true, note: '해파리 전용 구역이에요. 수면이 열린 수조에서는 위에서 해파리를 내려다볼 수 있어요.', source: sumidaJellyfish },
    ],
    visit: { title: '스미다 수족관 공식 운영시간·오시는 길 (한국어)', url: 'https://ko.sumida-aquarium.com/about/access/' },
    visitTip: '방문일의 운영시간과 마지막 입장 시간을 확인하세요. 입구는 도쿄 스카이트리 타운 5층에 있어요.',
  },
];

const normalize = (value: string) => value.toLowerCase().replace(/\s+/g, '');
export const allGroups = Object.keys(groups) as Group[];
export const animalById = (id: string) => animals.find(animal => animal.id === id);
export const animalNames = (animal: (typeof animals)[number]) => [animal.name, ...animal.aliases ?? []].map(normalize);
export const matchesAnimal = (query: string, id: string) => {
  const animal = animalById(id);
  return !!animal && animalNames(animal).some(name => name.includes(normalize(query)));
};

export function getConditions(params: URLSearchParams) {
  const group = allGroups.find(key => key === params.get('group'));
  const purpose = (['variety', 'focus'] as const).find(key => key === params.get('purpose'));
  return { group, purpose, query: (params.get('q') ?? '').trim().slice(0, 40), region: params.get('region'), country: params.get('country'), type: params.get('type') };
}

export function assess(facility: Facility, conditions: ReturnType<typeof getConditions>) {
  const { query, group, purpose, region, country, type } = conditions;
  if ((region && region !== facility.region) || (country && country !== facility.country) || (type && type !== facility.type)) return null;
  const relevant = facility.exhibits.filter(({ animal }) => (!group || animalById(animal)?.groups.includes(group)) && (!query || matchesAnimal(query, animal)));
  if (query && !relevant.length) return null;
  if (purpose === 'variety') {
    const scope = facility.variety[group ?? 'all'];
    return scope ? { reason: scope, badge: group ? `${groups[group]} 다양성` : '다양한 생물종', exhibit: undefined } : null;
  }
  if (purpose === 'focus') {
    const exhibit = relevant.find(item => item.focus);
    return exhibit ? { reason: exhibit.note, badge: `${animalById(exhibit.animal)?.name} 중점 전시`, exhibit } : null;
  }
  if (group || query) {
    const exhibit = relevant.find(item => item.focus) ?? relevant[0];
    const scope = group && facility.variety[group];
    if (exhibit) return { reason: exhibit.note, badge: exhibit.focus ? `${animalById(exhibit.animal)?.name} 중점 전시` : `${animalById(exhibit.animal)?.name} 관람`, exhibit };
    return scope ? { reason: scope, badge: `${group ? groups[group] : ''} 관람`, exhibit: undefined } : null;
  }
  return { reason: facility.intro, badge: '공식 안내 확인', exhibit: undefined };
}
