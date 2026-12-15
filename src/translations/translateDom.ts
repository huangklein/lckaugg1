import { Language, TranslationDictionary } from './types';
import { UI_PT } from './ui/pt';
import { UI_KO } from './ui/ko';
import { CHAPTER_TEXTS_PT } from './chapters/pt';
import { CHAPTER_TEXTS_KO } from './chapters/ko';
import { getInitialDataTranslations } from './initialData';

const originalTextMap = new WeakMap<Node, string>();
const translatedTextMap = new WeakMap<Node, string>();
const originalPlaceholderMap = new WeakMap<Element, string>();
const translatedPlaceholderMap = new WeakMap<Element, string>();
const originalAriaLabelMap = new WeakMap<Element, string>();
const translatedAriaLabelMap = new WeakMap<Element, string>();
const originalTitleMap = new WeakMap<Element, string>();
const translatedTitleMap = new WeakMap<Element, string>();

const MONTH_TO_KO: Record<string, string> = {
  jan: '1월',
  feb: '2월',
  mar: '3월',
  apr: '4월',
  may: '5월',
  jun: '6월',
  jul: '7월',
  aug: '8월',
  sep: '9월',
  oct: '10월',
  nov: '11월',
  dec: '12월',
};

const WEEKDAY_TO_KO: Record<string, string> = {
  monday: '월요일',
  tuesday: '화요일',
  wednesday: '수요일',
  thursday: '목요일',
  friday: '금요일',
  saturday: '토요일',
  sunday: '일요일',
  mon: '월',
  tue: '화',
  wed: '수',
  thu: '목',
  fri: '금',
  sat: '토',
  sun: '일',
};

const DICT_PT: TranslationDictionary = {
  ...UI_PT,
  ...CHAPTER_TEXTS_PT,
  ...getInitialDataTranslations('pt'),
};

const DICT_KO: TranslationDictionary = {
  ...UI_KO,
  ...CHAPTER_TEXTS_KO,
  ...getInitialDataTranslations('ko'),
};

const AUTO_TYPE_ENTRIES_PT: Array<[string, string]> = Object.entries({
  ...CHAPTER_TEXTS_PT,
  ...getInitialDataTranslations('pt'),
}).filter(([k, v]) => k.length >= 2 && Boolean(v));

const AUTO_TYPE_ENTRIES_KO: Array<[string, string]> = Object.entries({
  ...CHAPTER_TEXTS_KO,
  ...getInitialDataTranslations('ko'),
}).filter(([k, v]) => k.length >= 2 && Boolean(v));

const readOnlyTextareaState = new WeakMap<
  HTMLTextAreaElement,
  { lockedEn: string; lockedTrans: string; lastShown: string }
>();

const PT_PATTERNS: Array<[RegExp, string]> = [
  [/^Chapter\s+(\d+)$/i, 'Capítulo $1'],
  [/^Ch\.\s*(\d+)$/i, 'Cap. $1'],
  [/^Lee S\.\s*·\s*Ch\.\s*(\d+)$/i, 'Lee S. · Cap. $1'],
  [/^Minseok's Phone\s*·\s*Ch\.\s*(\d+)$/i, 'Celular de Minseok · Cap. $1'],
  [/^(\d+)\s+Items?$/i, '$1 Itens'],
  [/^(\d+)\s+messages?$/i, '$1 mensagens'],
  [/^(\d+)\s+unread$/i, '$1 não lidas'],
  [/^(\d+)\s+min\s+ago$/i, 'há $1 min'],
  [/^(\d+)\s+h\s+ago$/i, 'há $1 h'],
  [/^(\d+)\s+d\s+ago$/i, 'há $1 d'],
  [/^(\d+)\s+Likes?$/i, '$1 Curtidas'],
  [/^(\d+)\s+Comments?$/i, '$1 Comentários'],
  [/^(\d+)\s+Followers?$/i, '$1 Seguidores'],
  [/^(\d+)\s+Following$/i, '$1 Seguindo'],
  [/^(\d+)\s+Posts?$/i, '$1 Publicações'],
  [/^(\d+)\s+Residents?\s*&\s*Party Guest Profiles$/i, '$1 Perfis de Moradores e Convidados'],
  [/^(\d+)\s+Friend Profiles\s*·\s*Routines\s*&\s*Ties$/i, '$1 Perfis de Amigos · Rotinas e Vínculos'],
  [/^last seen today at (.+)$/i, 'visto por último hoje às $1'],
  [/^last seen yesterday at (.+)$/i, 'visto por último ontem às $1'],
  [/^last seen (.+)$/i, 'visto por último $1'],
  [/^Monday,\s*October\s*(\d+)$/i, 'Segunda-feira, $1 de Outubro'],
  [/^Tuesday,\s*October\s*(\d+)$/i, 'Terça-feira, $1 de Outubro'],
  [/^Wednesday,\s*October\s*(\d+)$/i, 'Quarta-feira, $1 de Outubro'],
  [/^Thursday,\s*October\s*(\d+)$/i, 'Quinta-feira, $1 de Outubro'],
  [/^Friday,\s*October\s*(\d+)$/i, 'Sexta-feira, $1 de Outubro'],
  [/^Saturday,\s*October\s*(\d+)$/i, 'Sábado, $1 de Outubro'],
  [/^Sunday,\s*October\s*(\d+)$/i, 'Domingo, $1 de Outubro'],
  [/^Sunday,\s*November\s*(\d+)$/i, 'Domingo, $1 de Novembro'],
  [/^Monday,\s*November\s*(\d+)$/i, 'Segunda-feira, $1 de Novembro'],
  [/^Tuesday,\s*November\s*(\d+)$/i, 'Terça-feira, $1 de Novembro'],
  [/^Wednesday,\s*November\s*(\d+)$/i, 'Quarta-feira, $1 de Novembro'],
  [/^Thursday,\s*November\s*(\d+)$/i, 'Quinta-feira, $1 de Novembro'],
  [/^Friday,\s*November\s*(\d+)$/i, 'Sexta-feira, $1 de Novembro'],
  [/^Saturday,\s*November\s*(\d+)$/i, 'Sábado, $1 de Novembro'],
  [/^Mon,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Seg, $1 Out · $2'],
  [/^Tue,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Ter, $1 Out · $2'],
  [/^Wed,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Qua, $1 Out · $2'],
  [/^Thu,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Qui, $1 Out · $2'],
  [/^Fri,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Sex, $1 Out · $2'],
  [/^Sat,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Sáb, $1 Out · $2'],
  [/^Sun,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, 'Dom, $1 Out · $2'],
  [/^Sun,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, 'Dom, $1 Nov · $2'],
  [/^Mon,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, 'Seg, $1 Nov · $2'],
  [/^Tue,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, 'Ter, $1 Nov · $2'],
];

const KO_PATTERNS: Array<[RegExp, string]> = [
  [/^Chapter\s+(\d+)$/i, '챕터 $1'],
  [/^Ch\.\s*(\d+)$/i, '제$1장'],
  [/^Lee S\.\s*·\s*Ch\.\s*(\d+)$/i, '이상혁 · 챕터 $1'],
  [/^Minseok's Phone\s*·\s*Ch\.\s*(\d+)$/i, '민석의 휴대폰 · 챕터 $1'],
  [/^(\d+)\s+Items?$/i, '$1개 항목'],
  [/^(\d+)\s+Files?$/i, '파일 $1개'],
  [/^(\d+)\s+Memos?$/i, '메모 $1개'],
  [/^(\d+)\s+scenes?$/i, '장면 $1개'],
  [/^(\d+)\s+messages?$/i, '메시지 $1개'],
  [/^(\d+)\s+unread$/i, '읽지 않음 $1개'],
  [/^(\d+)\s+updates?$/i, '업데이트 $1건'],
  [/^(\d+)\s+min\s+ago$/i, '$1분 전'],
  [/^(\d+)\s+h\s+ago$/i, '$1시간 전'],
  [/^(\d+)\s+d\s+ago$/i, '$1일 전'],
  [/^(\d+)\s+(?:MINUTES?|mins?)\s+AGO$/i, '$1분 전'],
  [/^(\d+)\s+(?:HOURS?|hrs?)\s+AGO$/i, '$1시간 전'],
  [/^(\d+)\s*d(?:ays?)?\s+AGO$/i, '$1일 전'],
  [/^(\d+)\s*m$/i, '$1분 전'],
  [/^(\d+)\s*h$/i, '$1시간 전'],
  [/^(\d+)\s*d$/i, '$1일 전'],
  [/^·\s*(\d+)\s*m$/i, '· $1분 전'],
  [/^·\s*(\d+)\s*h$/i, '· $1시간 전'],
  [/^·\s*(\d+)\s*d$/i, '· $1일 전'],
  [/^([\d,.]+K?)\s+Likes?$/i, '좋아요 $1개'],
  [/^([\d,.]+K?)\s+Comments?$/i, '댓글 $1개'],
  [/^(\d+)\s+Followers?$/i, '팔로워 $1'],
  [/^(\d+)\s+Following$/i, '팔로잉 $1'],
  [/^(\d+)\s+Posts?$/i, '게시물 $1'],
  [/^View\s+1\s+comment$/i, '댓글 1개 보기'],
  [/^View\s+all\s+(\d+)\s+comments$/i, '댓글 $1개 모두 보기'],
  [/^View\s+photo\s+(\d+)$/i, '사진 $1 보기'],
  [/^Add\s+a\s+comment\s+as\s+(.+?)\.\.\.$/i, '$1(으)로 댓글 달기...'],
  [/^shared\s+a\s+new\s+story\.$/i, '님이 새 스토리를 공유했습니다.'],
  [/^shared\s+a\s+new\s+story\s+tagging\s+(.+?)\.$/i, '님이 $1님을 태그하여 새 스토리를 공유했습니다.'],
  [/^Instagram\s+Direct\s*·\s*@(.+)$/i, 'Instagram 다이렉트 · @$1'],
  [/^Send\s+a\s+private\s+message\s+from\s+@(.+?)\.$/i, '@$1 계정으로 개인 메시지를 보내보세요.'],
  [/^(\d+)\s+Profiles?\s*·\s*Compiled\s+by\s+Minseok$/i, '민석이 정리한 프로필 $1개'],
  [/^(\d+)\s+Friend Profiles\s*·\s*Shared\s+via\s+WhatsApp$/i, '친구 프로필 $1개 · WhatsApp으로 공유됨'],
  [/^(\d+)\s+Residents?\s*&\s*Party Guest Profiles$/i, '거주민 및 파티 참석자 프로필 $1개'],
  [/^(\d+)\s+Friend Profiles\s*·\s*Routines\s*&\s*Ties$/i, '친구 프로필 $1개 · 일과 및 관계'],
  [/^(\d+)\s+Precinct\s+Case\s+Files\s*·\s*Gyeong-gwan\s+PD$/i, '경찰서 사건 파일 $1건 · 경관경찰서'],
  [/^Matching\s+Dossier\s+Files\s*\((\d+)\)$/i, '일치하는 사건 파일 ($1)'],
  [/^All\s*\((\d+)\)$/i, '전체 ($1)'],
  [/^Alive\s*\((\d+)\)$/i, '생존 ($1)'],
  [/^Deceased\s*\((\d+)\)$/i, '사망 ($1)'],
  [/^Flagged\s*\((\d+)\)$/i, '특이 ($1)'],
  [/^Age\s+(\d+)\s*·\s*(.+?)\s*·\s*Attended\s+Party$/i, '$1세 · $2 · 파티 참석'],
  [/^Age\s+(\d+)\s*·\s*(.+?)\s*·\s*Absent\s+from\s+Party$/i, '$1세 · $2 · 파티 불참'],
  [/^(.+?)\s*·\s*At\s+Party$/i, '$1 · 파티 참석'],
  [/^(.+?)\s*·\s*Did\s+Not\s+Attend$/i, '$1 · 파티 불참'],
  [/^·\s*(\d+)\s+updates?$/i, '· 업데이트 $1건'],
  [/^Logged\s+Chapter\s+(\d+)$/i, '기록 시점: 챕터 $1'],
  [/^Folder\s+No\.\s*08-(\d+)$/i, '폴더 번호 08-$1'],
  [/^(\d+)h\s+Live$/i, '$1시간 실시간'],
  [/^LIVE\s*·\s*(\d+)H$/i, '실시간 · $1시간'],
  [/^Live\s+location\s*·\s*(\d+)\s+hours?$/i, '실시간 위치 · $1시간'],
  [/^Sharing\s+live\s+location\s*·\s*(\d+)\s+hours?$/i, '실시간 위치 공유 중 · $1시간'],
  [/^📍\s*Live\s+location\s+shared\s*\((\d+)\s+hours?\)$/i, '📍 실시간 위치 공유됨 ($1시간)'],
  [/^Oct\s+(\d+)\s*·\s*(.+)$/i, '10월 $1일 · $2'],
  [/^Nov\s+(\d+)\s*·\s*(.+)$/i, '11월 $1일 · $2'],
  [/^Dec\s+(\d+)\s*·\s*(.+)$/i, '12월 $1일 · $2'],
  [/^last seen today at (.+)$/i, '오늘 $1 마지막 접속'],
  [/^last seen yesterday at (.+)$/i, '어제 $1 마지막 접속'],
  [/^last seen (.+)$/i, '$1 마지막 접속'],
  [/^Monday,\s*October\s*(\d+)$/i, '10월 $1일 월요일'],
  [/^Tuesday,\s*October\s*(\d+)$/i, '10월 $1일 화요일'],
  [/^Wednesday,\s*October\s*(\d+)$/i, '10월 $1일 수요일'],
  [/^Thursday,\s*October\s*(\d+)$/i, '10월 $1일 목요일'],
  [/^Friday,\s*October\s*(\d+)$/i, '10월 $1일 금요일'],
  [/^Saturday,\s*October\s*(\d+)$/i, '10월 $1일 토요일'],
  [/^Sunday,\s*October\s*(\d+)$/i, '10월 $1일 일요일'],
  [/^Sunday,\s*November\s*(\d+)$/i, '11월 $1일 일요일'],
  [/^Monday,\s*November\s*(\d+)$/i, '11월 $1일 월요일'],
  [/^Tuesday,\s*November\s*(\d+)$/i, '11월 $1일 화요일'],
  [/^Wednesday,\s*November\s*(\d+)$/i, '11월 $1일 수요일'],
  [/^Thursday,\s*November\s*(\d+)$/i, '11월 $1일 목요일'],
  [/^Friday,\s*November\s*(\d+)$/i, '11월 $1일 금요일'],
  [/^Saturday,\s*November\s*(\d+)$/i, '11월 $1일 토요일'],
  [/^Monday,\s*Dec(?:ember)?\s*(\d+)$/i, '12월 $1일 월요일'],
  [/^Tuesday,\s*Dec(?:ember)?\s*(\d+)$/i, '12월 $1일 화요일'],
  [/^Wednesday,\s*Dec(?:ember)?\s*(\d+)$/i, '12월 $1일 수요일'],
  [/^Thursday,\s*Dec(?:ember)?\s*(\d+)$/i, '12월 $1일 목요일'],
  [/^Friday,\s*Dec(?:ember)?\s*(\d+)$/i, '12월 $1일 금요일'],
  [/^Saturday,\s*Dec(?:ember)?\s*(\d+)$/i, '12월 $1일 토요일'],
  [/^Sunday,\s*Dec(?:ember)?\s*(\d+)$/i, '12월 $1일 일요일'],
  [/^Mon,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (월) · $2'],
  [/^Tue,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (화) · $2'],
  [/^Wed,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (수) · $2'],
  [/^Thu,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (목) · $2'],
  [/^Fri,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (금) · $2'],
  [/^Sat,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (토) · $2'],
  [/^Sun,\s*Oct\s*(\d+)\s*·\s*(.+)$/i, '10월 $1일 (일) · $2'],
  [/^Sun,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, '11월 $1일 (일) · $2'],
  [/^Mon,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, '11월 $1일 (월) · $2'],
  [/^Tue,\s*Nov\s*(\d+)\s*·\s*(.+)$/i, '11월 $1일 (화) · $2'],
  [/^Wed,\s*Dec\s*(\d+)\s*·\s*(.+)$/i, '12월 $1일 (수) · $2'],
  [/^Sat,\s*Dec\s*(\d+)\s*·\s*(.+)$/i, '12월 $1일 (토) · $2'],
  [/^Mon\s*·\s*(.+)$/i, '월 · $1'],
  [/^Tue\s*·\s*(.+)$/i, '화 · $1'],
  [/^Wed\s*·\s*(.+)$/i, '수 · $1'],
  [/^Thu\s*·\s*(.+)$/i, '목 · $1'],
  [/^Fri\s*·\s*(.+)$/i, '금 · $1'],
  [/^Sat\s*·\s*(.+)$/i, '토 · $1'],
  [/^Sun\s*·\s*(.+)$/i, '일 · $1'],
  [/^Monday,\s*Oct\s*(\d+)$/i, '10월 $1일 월요일'],
  [/^Tuesday,\s*Oct\s*(\d+)$/i, '10월 $1일 화요일'],
  [/^Wednesday,\s*Oct\s*(\d+)$/i, '10월 $1일 수요일'],
  [/^Thursday,\s*Oct\s*(\d+)$/i, '10월 $1일 목요일'],
  [/^Friday,\s*Oct\s*(\d+)$/i, '10월 $1일 금요일'],
  [/^Saturday,\s*Oct\s*(\d+)$/i, '10월 $1일 토요일'],
  [/^Sunday,\s*Oct\s*(\d+)$/i, '10월 $1일 일요일'],
  [/^Chapter\s+0?(\d+)\s+Complete$/i, '챕터 $1 완료'],
  [/^Advance to Chapter\s+(\d+)\?$/i, '챕터 $1로 이동할까요?'],
  [/^Chapter\s+0?(\d+)\s*·\s*Task\s+(\d+)\s+of\s+(\d+)$/i, '챕터 0$1 · 과제 $2 / $3'],
  [/^Control Center\s*·\s*Ch\.\s*(\d+)$/i, '제어 센터 · 제$1장'],
  [/^Chapter\s+(\d+)\s+Tasks$/i, '챕터 $1 목표'],
  [/^(\d+)\/(\d+)\s+completed$/i, '$1/$2 완료'],
  [/^Go to Ch\.\s*(\d+)$/i, '제$1장으로 이동'],
  [/^Continue to Chapter\s+(\d+)$/i, '챕터 $1 계속하기'],
  [/^Skip to Chapter\s+(\d+)$/i, '챕터 $1로 건너뛰기'],
  [/^Ch\.\s*0?(\d+)\s+Guide\s*·\s*(\d+)\/(\d+)$/i, '제$1장 가이드 · $2/$3'],
  [/^Tutorial step\s+(\d+)$/i, '튜토리얼 $1단계'],
  [/^All Entries\s*\((\d+)\)$/i, '모든 기록 ($1)'],
  [/^Voice message\s*\((.+)\)$/i, '음성 메시지 ($1)'],
  [
    /^No time to play (.+?)—Minseok will be back from the minimarket any second\. Check his messages and gallery\.$/i,
    '$1 플레이할 시간이 없어—민석이 곧 편의점에서 돌아올 거야. 메시지와 사진첩을 확인하자.',
  ],
];

function translateWeekdayTimeKo(input: string): string {
  const m = input
    .trim()
    .match(/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s*(.+)$/i);
  if (!m) return input;
  const dayKo = WEEKDAY_TO_KO[m[1].toLowerCase()];
  return dayKo ? `${dayKo} ${m[2]}` : input;
}

export function translateString(raw: string, language: Language): string {
  if (language === 'en') return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;

  const dict = language === 'pt' ? DICT_PT : DICT_KO;
  const exact = dict[trimmed];
  if (exact) {
    return raw.replace(trimmed, exact);
  }

  if (language === 'ko') {
    if (trimmed.startsWith('You: ')) {
      const inner = trimmed.slice(5);
      const translatedInner = translateString(inner, language);
      return raw.replace(trimmed, `나: ${translatedInner}`);
    }

    if (trimmed.endsWith(':') && trimmed.length > 1) {
      const stem = trimmed.slice(0, -1).trim();
      const stemTrans = dict[stem];
      if (stemTrans) {
        return raw.replace(trimmed, `${stemTrans}:`);
      }
    }

    const liveOwnerMatch = trimmed.match(/^(.+?)'s\s+live\s+location$/i);
    if (liveOwnerMatch) {
      const owner = translateString(liveOwnerMatch[1], language);
      return raw.replace(trimmed, `${owner}의 실시간 위치`);
    }

    const liveUntilMatch = trimmed.match(/^Live\s+until\s+(.+)$/i);
    if (liveUntilMatch) {
      const formatted = translateWeekdayTimeKo(liveUntilMatch[1]);
      return raw.replace(trimmed, `${formatted}까지 실시간 공유`);
    }

    const startedMatch = trimmed.match(/^(.+?)\s*·\s*Started\s+(.+)$/i);
    if (startedMatch) {
      const duration = translateString(startedMatch[1], language);
      const startedTime = translateWeekdayTimeKo(startedMatch[2]);
      return raw.replace(trimmed, `${duration} · ${startedTime} 시작`);
    }

    const weekdayTimeMatch = trimmed.match(
      /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),\s*(\d{1,2}:\d{2})$/i
    );
    if (weekdayTimeMatch) {
      const dayKo = WEEKDAY_TO_KO[weekdayTimeMatch[1].toLowerCase()];
      if (dayKo) {
        return raw.replace(trimmed, `${dayKo} ${weekdayTimeMatch[2]}`);
      }
    }

    const readOnlyMatch = trimmed.match(/^Read-only on\s+(.+?)'s\s+phone$/i);
    if (readOnlyMatch) {
      const owner = translateString(readOnlyMatch[1], language);
      return raw.replace(trimmed, `${owner}의 휴대폰에서는 읽기 전용입니다`);
    }

    const msgNameDotsMatch = trimmed.match(/^Message\s+(.+?)\.\.\.$/i);
    if (msgNameDotsMatch) {
      const target = translateString(msgNameDotsMatch[1], language);
      return raw.replace(trimmed, `${target}에게 메시지 보내기...`);
    }

    const sayHelloMatch = trimmed.match(/^Say hello to\s+(.+)$/i);
    if (sayHelloMatch) {
      const target = translateString(sayHelloMatch[1], language);
      return raw.replace(trimmed, `${target}님에게 인사를 건네보세요`);
    }

    const dmLabelMatch = trimmed.match(/^Direct message\s+(.+)$/i);
    if (dmLabelMatch) {
      const target = translateString(dmLabelMatch[1], language);
      return raw.replace(trimmed, `${target}에게 다이렉트 메시지`);
    }

    const openIgProfileMatch = trimmed.match(/^Open\s+(.+?)\s+Instagram profile$/i);
    if (openIgProfileMatch) {
      const target = translateString(openIgProfileMatch[1], language);
      return raw.replace(trimmed, `${target}의 Instagram 프로필 열기`);
    }

    const callNameMatch = trimmed.match(/^Call\s+(.+)$/i);
    if (callNameMatch) {
      const target = translateString(callNameMatch[1], language);
      return raw.replace(trimmed, `${target}에게 전화 걸기`);
    }

    const calendarDateMatch = trimmed.match(
      /^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2}),\s*(\d{4})(?:\s*·\s*(.+))?$/i
    );
    if (calendarDateMatch) {
      const monthKo = MONTH_TO_KO[calendarDateMatch[1].toLowerCase()];
      if (monthKo) {
        const base = `${calendarDateMatch[3]}년 ${monthKo} ${calendarDateMatch[2]}일`;
        const suffix = calendarDateMatch[4]
          ? ` · ${translateString(calendarDateMatch[4], language)}`
          : '';
        return raw.replace(trimmed, `${base}${suffix}`);
      }
    }

    const voicePrefixMatch = trimmed.match(/^([^:]+):\s*(Voice message\s*\((.+)\))$/i);
    if (voicePrefixMatch) {
      const sender = translateString(voicePrefixMatch[1], language);
      return raw.replace(trimmed, `${sender}: 음성 메시지 (${voicePrefixMatch[3]})`);
    }

    const emergencyMatch = trimmed.match(
      /^URGENT WARNING:\s*Another fatal murder confirmed in Gyeong-gwan(?:\s*\((.+?)\))?\.\s*A serial offender is active—lock all doors and avoid traveling alone\.$/i
    );
    if (emergencyMatch) {
      const detail = emergencyMatch[1]
        ? ` (${translateString(emergencyMatch[1], language)})`
        : '';
      return raw.replace(
        trimmed,
        `긴급 경보: 경관시에서 또 다른 살인 사건이 확인되었습니다${detail}. 연쇄 살인범이 활동 중이니 모든 문을 잠그고 혼자 이동하지 마십시오.`
      );
    }
  }

  const patterns = language === 'pt' ? PT_PATTERNS : KO_PATTERNS;
  for (const [regex, replacement] of patterns) {
    if (regex.test(trimmed)) {
      return raw.replace(trimmed, trimmed.replace(regex, replacement));
    }
  }

  if (language === 'ko' && trimmed.includes(' · ')) {
    const parts = trimmed.split(' · ');
    const translatedParts = parts.map((part) => translateString(part, language));
    if (translatedParts.some((p, i) => p !== parts[i])) {
      return raw.replace(trimmed, translatedParts.join(' · '));
    }
  }

  return raw;
}

function shouldSkipElement(el: Element | null): boolean {
  if (!el) return true;
  if (el.closest('[data-no-translate="true"]')) return true;
  const tag = el.tagName;
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return true;
  return false;
}

export function syncReadOnlyTextareas(root: HTMLElement, language: Language): boolean {
  const readOnlyTextareas = root.querySelectorAll('textarea[readonly]');
  if (readOnlyTextareas.length === 0) return false;
  if (language === 'en') return true;

  const entries = language === 'pt' ? AUTO_TYPE_ENTRIES_PT : AUTO_TYPE_ENTRIES_KO;

  readOnlyTextareas.forEach((node) => {
    const el = node as HTMLTextAreaElement;
    if (shouldSkipElement(el)) return;

    const cur = el.value;
    if (!cur) {
      readOnlyTextareaState.delete(el);
      return;
    }

    const prevState = readOnlyTextareaState.get(el);
    if (prevState && cur === prevState.lastShown) {
      return;
    }

    let matched: { lockedEn: string; lockedTrans: string } | null = null;
    if (prevState && prevState.lockedEn.startsWith(cur)) {
      matched = {
        lockedEn: prevState.lockedEn,
        lockedTrans: prevState.lockedTrans,
      };
    } else {
      for (const [enText, transText] of entries) {
        if (enText === cur) {
          matched = { lockedEn: enText, lockedTrans: transText };
          break;
        }
      }
      if (!matched) {
        for (const [enText, transText] of entries) {
          if (enText.startsWith(cur)) {
            matched = { lockedEn: enText, lockedTrans: transText };
            break;
          }
        }
      }
    }

    if (!matched) return;

    const { lockedEn, lockedTrans } = matched;
    const targetLen =
      cur.length >= lockedEn.length
        ? lockedTrans.length
        : Math.max(
            1,
            Math.min(
              lockedTrans.length,
              Math.round((cur.length / lockedEn.length) * lockedTrans.length)
            )
          );
    const nextValue = lockedTrans.slice(0, targetLen);
    if (el.value !== nextValue) {
      el.value = nextValue;
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
    }
    readOnlyTextareaState.set(el, {
      lockedEn,
      lockedTrans,
      lastShown: nextValue,
    });
  });

  return true;
}

export function applyDomTranslations(root: HTMLElement, language: Language): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();

  while (node) {
    const parent = node.parentElement;
    if (!shouldSkipElement(parent)) {
      const current = node.nodeValue ?? '';
      if (language === 'en') {
        const original = originalTextMap.get(node);
        if (original !== undefined) {
          const lastTranslated = translatedTextMap.get(node);
          if (current === lastTranslated && current !== original) {
            node.nodeValue = original;
          }
          translatedTextMap.delete(node);
        }
      } else {
        if (!originalTextMap.has(node)) {
          if (current.trim().length > 0) {
            originalTextMap.set(node, current);
          }
        } else {
          const prevOrig = originalTextMap.get(node)!;
          const prevTranslated = translatedTextMap.get(node);
          // If React updated the DOM text node to a new string, update the English source
          if (
            current.trim().length > 0 &&
            current !== prevOrig &&
            current !== prevTranslated
          ) {
            originalTextMap.set(node, current);
          }
        }

        const original = originalTextMap.get(node);
        if (original !== undefined) {
          const translated = translateString(original, language);
          if (translated !== original) {
            translatedTextMap.set(node, translated);
            if (current !== translated) {
              node.nodeValue = translated;
            }
          } else {
            translatedTextMap.delete(node);
          }
        }
      }
    }
    node = walker.nextNode();
  }

  // Translate common interactive attributes (placeholder, aria-label, title)
  const syncAttr = (
    el: Element,
    attrName: 'placeholder' | 'aria-label' | 'title',
    origMap: WeakMap<Element, string>,
    transMap: WeakMap<Element, string>
  ) => {
    const cur = el.getAttribute(attrName);
    if (cur === null) return;
    if (language === 'en') {
      const orig = origMap.get(el);
      if (orig !== undefined) {
        if (cur === transMap.get(el) && cur !== orig) {
          el.setAttribute(attrName, orig);
        }
        transMap.delete(el);
      }
      return;
    }

    if (!origMap.has(el)) {
      origMap.set(el, cur);
    } else {
      const prevOrig = origMap.get(el)!;
      const prevTrans = transMap.get(el);
      if (cur !== prevOrig && cur !== prevTrans) {
        origMap.set(el, cur);
      }
    }

    const orig = origMap.get(el)!;
    const next = translateString(orig, language);
    if (next !== orig) {
      transMap.set(el, next);
      if (cur !== next) el.setAttribute(attrName, next);
    } else {
      transMap.delete(el);
    }
  };

  const attrElements = root.querySelectorAll('[placeholder], [aria-label], [title]');
  attrElements.forEach((el) => {
    if (shouldSkipElement(el)) return;
    syncAttr(el, 'placeholder', originalPlaceholderMap, translatedPlaceholderMap);
    syncAttr(el, 'aria-label', originalAriaLabelMap, translatedAriaLabelMap);
    syncAttr(el, 'title', originalTitleMap, translatedTitleMap);
  });

  syncReadOnlyTextareas(root, language);
}
