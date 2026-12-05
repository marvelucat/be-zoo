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
  { id: 'giant-panda', name: '자이언트판다', groups: ['mammals'], aliases: ['giant panda'] },
  { id: 'whale-shark', name: '고래상어', groups: ['aquatic'], aliases: ['whale shark', 'ジンベエザメ'] },
  { id: 'jellyfish', name: '해파리', groups: ['aquatic'], aliases: ['jellyfish', 'クラゲ'] },
  { id: 'elephant', name: '아시아코끼리', groups: ['mammals'], aliases: ['elephant'] },
  { id: 'meerkat', name: '미어캣', groups: ['mammals'], aliases: ['meerkat'] },
  { id: 'ring-tailed-lemur', name: '알락꼬리여우원숭이', groups: ['mammals'], aliases: ['ring-tailed lemur', 'lemur', '링테일 레무르'] },
  { id: 'chameleon', name: '카멜레온', groups: ['reptiles'], aliases: ['chameleon'] },
];

type Evidence = { title: string; url: string };
export type Exhibit = { name: string; animal: string; note: string; source: Evidence; focus?: true };
export type Facility = {
  id: string; name: string; region: '국내' | '해외'; country: string; city: string; type: '동물원' | '수족관';
  date: string; intro: string; variety: Partial<Record<Group | 'all', string>>;
  varietySources: Evidence[]; exhibits: Exhibit[]; visit: Evidence; visitTip: string;
};
const verified = '2026-12-03';
const seoulVisit = { title: '서울대공원 동물원 관람안내', url: 'https://grandpark.seoul.go.kr/conts/contsView/ko/S001001002005.do' };
const lotteZones = { title: '롯데월드 아쿠아리움 테마존 소개', url: 'https://aquarium.lotteworld.com/contents/introduce' };
const lotteSpecies = { title: '롯데월드 아쿠아리움 전시·생물 목록', url: 'https://aquarium.lotteworld.com/enjoy/display-creature/list' };
const georgia = { title: '조지아 아쿠아리움 Cold Water Quest', url: 'https://www.georgiaaquarium.org/gallery/cold-water-quest/' };
const monterey = { title: '몬터레이 베이 아쿠아리움 Ocean in Motion', url: 'https://www.montereybayaquarium.org/visit/exhibits/ocean-in-motion' };
const smithsonian = { title: '스미스소니언 국립동물원 Asia Trail', url: 'https://nationalzoo.si.edu/animals/exhibits/asia-trail' };
const childrenPark = { title: '서울어린이대공원 동물원 관람안내', url: 'https://www.sisul.or.kr/open_content/childrenpark/guidance/animal/guide.jsp' };
const jejuFirst = { title: '아쿠아플라넷 제주 1층 전시 안내', url: 'https://m.aquaplanet.co.kr/contents/jeju/introduce/gallery/first-floor/aquarium.do' };
const jejuSecond = { title: '아쿠아플라넷 제주 2층 전시 안내', url: 'https://m.aquaplanet.co.kr/contents/jeju/introduce/gallery/second-floor/aquarium.do' };
const jejuBasement = { title: '아쿠아플라넷 제주 지하 1층 전시 안내', url: 'https://m.aquaplanet.co.kr/contents/jeju/introduce/gallery/basement/aquarium.do' };
const tama = { title: '다마동물공원 아시아원 전시 목록 (일본어)', url: 'https://www.tokyo-zoo.net/tama/exhibits/asian-zone/index.html' };
const kaiyukan = { title: '가이유칸 테마별 수조와 전시 소개 (일본어)', url: 'https://www.kaiyukan.com/about/exhibition/' };
const naturePark = { title: '네이처파크 실내·야외동물원 시설안내', url: 'https://www.spavalley.co.kr/naturepark/intro/facilities-guide.asp' };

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
