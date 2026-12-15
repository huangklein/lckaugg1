import { InitialDataTranslationMap } from '../types';

const translations: InitialDataTranslationMap = {
  // === Living Room Voice Recording (fallback) ===
  'Dorm 304 — Living Room': '기숙사 304호 — 거실',
  'I’ve already told my mom. I’m dropping out of college and getting out of here.':
    '엄마한테도 이미 말했어. 학교 자퇴하고 여기서 나갈 거야.',
  "But... you won't be able to leave town while you're under investigation.":
    '하지만... 수사받는 중에는 시내 밖으로 못 나가잖아.',
  "I'm going to talk to them at the police station. I have nothing to do with this... (saddened) And I have nothing to do with these deaths. They can't force me to stay here.":
    '경찰서에 가서 직접 말할 거야. 난 이 일과 아무 상관 없어... (침울하게) 이 죽음들과도 아무 상관 없다고. 억지로 날 여기 붙잡아 둘 순 없어.',
  'You said you were afraid of (...), but to me, he seems so normal...':
    '(...)가 무섭다고 했잖아, 근데 내 눈엔 그냥 너무 평범해 보이는데...',
  'Has it ever crossed your mind that it could be him?':
    '혹시 그 사람일 수도 있다는 생각은 한 번도 안 해봤어?',
  "I don't think he would do something like that.":
    '그럴 사람 같진 않은데.',
  'Before we went to the party, he stalked (...) all the way down the street.':
    '우리 파티 가기 전에 그 사람이 길 건너편까지 (...)를 계속 뒤쫓아 갔잖아.',
  "But he wouldn't kill someone over that, right?":
    '그렇다고 그것 때문에 사람을 죽이진 않겠지, 설마?',
  "Huh? What's going on? Why are you defending him?":
    '어? 무슨 일이야? 왜 갑자기 그 사람 편을 들어?',
  "I'm not...": '그런 게 아니라...',
  "I'm going to sleep...": '나 먼저 잘게...',
  'Riverside Bistro — Corner Booth': '리버사이드 비스트로 — 구석 부스',

  // === Calendar Events ===
  'Dorm 304 Check-In (Cover)': '기숙사 304호 입실 (위장)',
  'Seongnam-ro 304': '성남로 304',
  'Dorm Gate Locks': '기숙사 정문 시정 점검',
  'Dorm 304 · Main Gate': '기숙사 304호 · 정문',
  'Observe morning dorm routines': '기숙사 아침 일과 관찰',
  'Dorm 304 Common Kitchen': '기숙사 304호 공용 주방',

  // === Fallback Journal Entries (Ch 1–12) ===
  'Day 01 — 04:00 AM Check': '1일 차 — 새벽 04:00 점검',
  'Arrived in Gyeong-gwan and settled into Dorm 304 alongside Hyunjoon, Moon, and Lee Minhyung. Weeks after the September 20 AllStar murders and the missing 2008 rabbit costume, the whole city is still shaken by Kim K.’s reporting. Moon is already watching me too closely, and Hyunjoon looks ready to bolt.':
    '경관시에 도착해 현준, 문, 이민형과 함께 기숙사 304호에 자리를 잡았다. 9월 20일 AllStar 살인 사건과 2008년 토끼 탈 분실 사건 몇 주 뒤, 도시는 여전히 김 K 기자의 보도로 뒤숭숭하다. 문은 이미 나를 지나치게 경계하며 지켜보고 있고, 현준은 당장이라도 도망칠 기세다.',
  'Day 02 — Morning Market Run': '2일 차 — 아침 마트 심부름',
  'Walked down Main Street to Downtown Gyeong-gwan after last night’s vehicle arson. Hyunjoon asked me to keep the dorm gate bolted from the inside and stick to the main road. Precinct archive files and Dohyeon’s connections point closer to how the 2008 rabbit disguise vanished.':
    '어젯밤 차량 방화 사건 이후 큰길을 따라 경관시 시내로 내려왔다. 현준은 기숙사 문을 안에서 잠그고 큰길로만 다니라고 당부했다. 경찰서 기록 보관소 파일과 도현의 인맥을 추적해 보면 2008년 토끼 복장이 어떻게 사라졌는지 윤곽이 드러날 것이다.',
  'Day 03 — Behind Locked Doors': '3일 차 — 잠긴 문 뒤에서',
  'Police patrols are sweeping Gyeong-gwan after another attack. Moon is openly watching every move I make in the hallway, and Hyunjoon keeps his duffel bag packed by the door. Holding my cover steady until Chief Lieutenant clears the next step.':
    '또 한 번의 습격 이후 경찰 순찰대가 경관시 전역을 수색하고 있다. 문은 복도에서 내 일거수일투족을 노골적으로 감시하고, 현준은 문 앞에 더플백을 싸 둔 채다. 수사과장이 다음 지시를 내릴 때까지 위장을 유지하며 버텨야 한다.',
  'Day 04 — Blackout at Dawn': '4일 차 — 새벽의 정전',
  'The Chief Lieutenant and his wife were assassinated in their home before dawn, and every electronic device—including Minhyung’s still-locked phone recovered at the crime scene and the camera he left inside the house that Dohyeon handed over alongside other recordings and a possible passcode—was smashed to pieces before anyone ever had access to the videos on his phone. My precinct lifeline is gone. Hyunjoon is ready to flee Dorm 304, but his testimony leaves clear leads: Siwoo followed Minhyung all night at the party, and classmate Ryu Minseok was always seen with him.':
    '새벽 동트기 전 수사과장과 아내가 자택에서 암살당했고, 현장에서 회수된 아직 잠긴 민형의 휴대전화와 도현이 다른 녹화본 및 추정 비밀번호와 함께 넘겼던 카메라를 포함해 집 안의 모든 전자기기가 영상을 확인하기도 전에 산산조각 났다. 경찰서와의 연결선이 끊겼다. 현준은 기숙사 304호를 떠날 채비를 마쳤지만 그의 증언은 뚜렷한 단서를 남겼다. 파티 날 밤 내내 시우가 민형을 따라다녔고, 학과 동기 류민석이 항상 그와 붙어 다녔다는 것이다.',
  'Day 05 — Weighing the Offer': '5일 차 — 제안을 저울질하며',
  "The Chief Lieutenant is gone and every local channel at the station has gone dark. Whoever messaged me from that blocked number already knows Inspector Kang Minhyeok by name. I'm thinking about accepting this unknown number's proposal—only if we meet somewhere public and safe. If they truly answer to the inspector, they might be my only real ally left in Gyeong-gwan.":
    '수사과장은 세상을 떠났고 지역 경찰서와의 모든 연락망은 끊겼다. 발신번호 제한으로 메시지를 보낸 인물은 이미 강민혁 경감의 이름까지 알고 있다. 공개적이고 안전한 장소에서 만난다는 조건으로 이 알 수 없는 번호의 제안을 수락할지 고민 중이다. 정말 경감 밑에 있는 사람이라면 경관시에 남은 내 유일한 진짜 조력자일지 모른다.',
  'Day 06 — Precinct Breach': '6일 차 — 경찰서 침입 소동',
  "Inspector Kang called from the station at 08:15 while Park Dohyeon was losing control in his office. Dohyeon has been using his father's police badge and credentials to probe local patrol routes on his own, and claimed another victim died last night before a woman interrupted demanding a restraining order against Han Wangho—right before the call dropped. Hyunjoon also warned me that Moon has been skipping university classes while police travel restrictions keep everyone inside Gyeong-gwan.":
    '08시 15분, 박도현이 사무실에서 난동을 부리는 가운데 강 경감이 경찰서에서 전화를 걸어왔다. 도현은 아버지의 경찰 배지와 신분증을 이용해 독단적으로 지역 순찰 경로를 캐고 있었으며, 간밤에 또 다른 피해자가 죽었다고 주장하던 찰나 한 여성이 들이닥쳐 한왕호에 대한 접근금지 명령을 요구하면서 통화가 끊겼다. 현준 역시 경찰의 이동 제한 조치로 모두가 경관시에 묶여 있는 사이 문이 대학 수업을 계속 빠지고 있다고 경고했다.',
  "Day 07 — The Survivor's Voice": '7일 차 — 생존자의 목소리',
  "At 10:00 AM during class, Inspector Kang emailed asking if I was in class, then sent over Ryu Minseok's recorded precinct testimony. Minseok returned alive on foot early this morning after wandering lost in the woods since Sunday night. According to his statement, a violent fight erupted Sunday evening when Kyu came home and found Kwanghee with Jaehyuk—both Kyu and Jaehyuk fought with Kwanghee, Kyu kicked him out, Jihoon followed Jaehyuk outside, and Kyu never slept at home. Around 10 p.m., the masked Bunny Killer abducted Minseok from the house and dragged him to an abandoned building on the outskirts of town. Kwanghee showed up looking for him (likely lured by the Bunny Killer), only for the Bunny Killer—speaking with a raspy, possibly voice-changed voice—to taunt him about the burn scars caused by Kwanghee's family, saying Kwanghee would soon meet his father in hell and that Minseok would watch it all. Minseok freed one wrist, knocked the revolver loose, and threw it to Kwanghee, but Kwanghee yelled for him to run instead of shooting right away. As Minseok fled, three shots echoed behind him and only the Bunny Killer's silhouette remained standing. At the end of the tape, an investigative agent questioned Minseok suspiciously—pressing him on whether Kwanghee is truly dead, demanding the house's address (which Minseok only knew lies at the very edge of town past the road to the next city), and asking for physical details; Minseok said the bulky costume hid too much to be sure, though the killer is definitely taller than him and he thinks it's a guy—before the recording cut off abruptly.":
    '오전 10시 수업 중 강 경감이 강의 중인지 묻는 메일을 보낸 뒤 류민석의 경찰서 녹음 진술을 전송해 왔다. 민석은 일요일 밤부터 숲속을 헤맨 끝에 오늘 이른 아침 걸어서 살아서 돌아왔다. 진술에 따르면 일요일 저녁 귀가한 규가 광희와 재혁이 함께 있는 것을 목격하면서 격렬한 몸싸움이 벌어졌고, 규와 재혁 모두 광희와 다툰 뒤 규는 광희를 내쫓았으며 지훈은 재혁을 따라 밖으로 나갔고 규는 집에서 자지 않았다. 밤 10시경 가면 쓴 토끼 살인범이 집에서 민석을 납치해 시 외곽의 폐건물로 끌고 갔다. 민석을 찾아온 광희(아마 토끼 살인범에게 유인된 듯하다)에게 변조된 듯 거친 목소리의 토끼 살인범은 광희 가족 때문에 생긴 화상 흉터를 들먹이며 곧 지옥에서 아버지를 만날 것이고 민석이 그 모든 걸 지켜보게 될 거라고 조롱했다. 민석이 한쪽 손목을 풀어 권총을 쳐내고 광희에게 던졌지만 광희는 바로 쏘지 않고 민석에게 도망치라고 소리쳤다. 민석이 달아나는 뒤로 세 발의 총성이 울렸고 토끼 살인범의 실루엣만 서 있었다. 녹음 끝부분에서 한 수사관이 광희가 정말 죽었는지 추궁하고 폐건물의 정확한 주소(민석은 다음 도시로 가는 도로 지나 시 끝자락이라는 것만 알았다)와 신체 특징을 캐물었으며, 민석은 두꺼운 복장 때문에 확신할 순 없지만 자신보다 키가 크고 남자 같다고 답한 직후 녹음이 갑자기 끊겼다.',
  'Day 08 — Overnight CCTV Log': '8일 차 — 심야 CCTV 기록',
  'Day 09 — Dormitory Watch': '9일 차 — 기숙사 경계',
  "Inspector Kang replied to my email this morning after checking the property log from Lee Minhyung's crime scene. The only item found on Minhyung's body was his cell phone, tucked deep inside an inner pocket of his coat—almost as if he knew he was going to be attacked. There was no mention of his Dorm 304 keys or any other belongings on the reports. Kang agreed my concern is valid and confirmed the police are already aware of Moon Hyeonjun's report from yesterday.":
    '오늘 아침 강 경감이 이민형 사건 현장의 유류품 목록을 확인하고 답장을 보내왔다. 민형의 시신에서 발견된 유일한 물건은 코트 안주머니 깊숙이 숨겨져 있던 휴대전화뿐—마치 공격당할 것을 미리 알고 있었던 것처럼 보였다. 보고서에 기숙사 304호 열쇠나 다른 소지품에 대한 기록은 전혀 없었다. 강 경감은 내 우려가 타당하다고 동의하며, 어제 문현준이 접수한 신고도 경찰이 이미 파악하고 있다고 확인해 주었다.',
  'Day 10 — Unmasked': '10일 차 — 벗겨진 가면',
  "Left Central Precinct after the 03:42 AM interrogation in Interview Room 02. Moon gave a statement accusing me before vanishing from Dorm 304, Hyunjoon claimed I hide a box in my room only for the searching officer to find nothing, and Jinseong pointed out that both Hyunjoon and I skipped class—while Hyunjoon insisted he was interning at the lab until late. At 09:45, I messaged Wangho to ask how he was holding up, then went to tell Minseok what happened on Instagram—only to see his latest post captioned 'Did you like my photos, detective?' In DMs, he admitted he saw my police badge when I dropped my wallet the first time I brought Minhyung's things and that he had been stalking me for weeks. When I told him Moon was a victim too, he broke down demanding revenge; I talked him down and reluctantly agreed to let him help on the condition that he tells me everything about his friends and cooperates. Still with no reply from Wangho, I checked X—only to see him having a surprisingly calm morning with Geumjae while panic spreads across campus.":
    '새벽 03시 42분 제2조사실 심문을 마치고 중앙경찰서를 나왔다. 문은 기숙사 304호에서 사라지기 전 나를 지목하는 진술을 남겼고, 현준은 내 방에 상자가 숨겨져 있다고 주장했으나 수색 경찰관은 아무것도 찾지 못했으며, 진성은 현준과 나 둘 다 수업을 빠졌다고 지적했다—현준은 늦게까지 연구실 인턴 중이었다고 우겼다. 09시 45분 왕호에게 안부를 묻는 문자를 보낸 뒤 Instagram으로 민석에게 일어난 일을 알리려 했는데, 막 올라온 게시물 캡션이 ‘내 사진 어땠어요, 형사님?’이었다. DM에서 민석은 내가 처음 민형 물건을 가져다주며 지갑을 떨어뜨렸을 때 경찰 배지를 봤고 몇 주 동안 나를 미행했다고 털어놓았다. 문 역시 피해자라고 말하자 민석은 복수를 부르짖으며 무너졌고, 나는 그를 진정시킨 뒤 친구들에 대한 모든 사실을 털어놓고 수사에 협조한다는 조건으로 마지못해 도움을 허락했다. 여전히 왕호에게서 답이 없어 X를 확인해 보니, 캠퍼스 전역에 공포가 퍼지는 가운데서도 금재와 놀라울 만큼 평온한 아침을 보내고 있었다.',
  'Day 11 — Spy Feed: Suhwan Missing': '11일 차 — Spy 피드: 수환 실종',
  "At 10:54 AM, Minseok's cloned WhatsApp lit up on the Spy app. Wooje messaged Minseok in panic saying Jaehyuk told him Suhwan was arrested last night for alleged street muggings—only for the two-cruiser police transport to be ambushed, leaving three officers dead (one in the front cruiser with Suhwan and two others in the back cruiser a few meters behind) and Suhwan missing. Police suspect Suhwan killed all three officers and fled, but Minseok pointed out he was handcuffed inside the front car. Wait—I watched Suhwan get arrested outside his house at 18:22 yesterday, and now he's gone just like Kwanghee. Did the Bunny Killer intercept the police transport?":
    '오전 10시 54분, Spy 앱에 연결된 민석의 복제 WhatsApp이 울렸다. 우제가 패닉에 빠져 민석에게 문자를 보내, 어젯밤 수환이 노상 강도 혐의로 체포됐다가 두 대의 호송 순찰차가 습격을 받아 경찰관 3명(수환과 함께 탄 앞차 1명, 몇 미터 뒤 후속 차량 2명)이 사망하고 수환이 실종됐다고 재혁에게 들었다고 전했다. 경찰은 수환이 세 명을 모두 살해하고 도주한 것으로 의심하지만, 민석은 수환이 앞차 안에서 수갑을 차고 있었다고 짚었다. 잠깐—어제 18시 22분 수환이 집 앞에서 체포되는 걸 내 눈으로 직접 지켜봤는데, 이제 광희처럼 사라졌다고? 토끼 살인범이 경찰 호송 차량을 가로챈 건가?',
  'Day 12 — 04:00 AM Transmission': '12일 차 — 새벽 04:00의 신호',
  "04:00 AM — Sunday, November 1. Another sleepless hour before dawn. Suddenly, the Spy clone mirroring Minseok's WhatsApp lit up with an unexpected message from Park Suhwan—the very first time he has reached out since vanishing after the police transport ambush.":
    '11월 1일 일요일 새벽 04시 00분. 동트기 전 또 한 번 잠 못 이루는 시간. 갑자기 민석의 WhatsApp을 미러링하는 Spy 복제 앱에 박수환으로부터 뜻밖의 메시지가 도착했다—호송 차량 습격 사건 이후 자취를 감춘 뒤 처음으로 보낸 연락이었다.',

  // === Hospital Pocket Note & Interrogation Audio ===
  'Pocket Note — General Hospital (19:05)': '쪽지 메모 — 종합병원 (19:05)',
  'Central Precinct — Interview Room 02': '중앙경찰서 — 제2조사실',
  '[AUDIO FILE — INTERROGATION LOG]\nDate/Time: Friday, 03:42 AM\nLocation: Central Precinct — Interview Room 02\nPresent: Inspector Kang, Investigative Agent, Choi Hyunjoon, Lee Sanghyeok, Park Jinseong':
    '[음성 파일 — 신문 녹취록]\n일시: 금요일 오전 03:42\n장소: 중앙경찰서 — 제2조사실\n참석자: 강 경감, 수사관, 최현준, 이상혁, 박진성',
  'Central Precinct — Shin Eunhee Statement': '중앙경찰서 — 신은희 진술',

  // === Email Subjects ===
  'Case Handover: Gyeong-gwan Task Force Reassignment':
    '사건 인계: 경관시 특별수사팀 담당자 교체',
  "Re: Confidential: Secret Records on Wangho's Lost Brother":
    'Re: 대외비: 왕호의 실종된 동생 관련 기밀 기록',
  'CONFIDENTIAL — Precinct Meet Tonight (Escort Inbound)':
    '기밀 — 오늘 밤 경찰서 접견 (호송 차량 출발)',
  'Re: Urgent — Are you in class right now?':
    'Re: 긴급 — 지금 수업 중입니까?',
  "Re: Urgent: Approach Geumjae's Father About Their Biological Son":
    'Re: 긴급: 친아들 문제로 금재의 아버지에게 접촉 요청',

  // === Narration Memos (Titles, Locations, Summaries) ===
  'Ryu Minseok — Precinct Statement': '류민석 — 경찰서 진술',
  'Hospital Hallway': '병원 복도',
  'Gyeong-gwan General Hospital': '경관종합병원',
  "Waiting outside Geumjae's blood draw room with Wangho, Sanghyeok spots known suspects.":
    '채혈실 밖에서 왕호와 함께 금재를 기다리던 상혁은 익숙한 용의자들의 모습을 포착한다.',
  "Dorm 304 — Moon's Accusation": '기숙사 304호 — 문의 추궁',
  'Dorm 304 · Living Room': '기숙사 304호 · 거실',
  'Returning to Dorm 304 exhausted at 15:00, Sanghyeok and Hyunjoon are confronted by Moon, who accuses them of being the Bunny Killer, reveals he went to the police about seeing the Bunny Killer through the window trying to get into the dorm last night, and announces he is moving out.':
    '오후 3시 지친 몸으로 기숙사 304호에 돌아온 상혁과 현준은 문과 정면으로 부딪힌다. 문은 두 사람을 토끼 살인범으로 의심하며 어젯밤 창문 너머로 토끼 살인범이 기숙사에 들어오려던 걸 경찰에 신고했다고 밝힌 뒤, 집을 나가겠다고 선언한다.',
  'Technology Center — The Unlocked Phone': '테크놀로지 센터 — 잠금 해제된 휴대전화',
  "GGU Library & Minseok's Neighborhood": '경관대 도서관 및 민석의 동네',
  "At noon, Sanghyeok brings Minhyung's bag to the library, glimpses Jaehyuk leaving a terminal displaying a medical article, and drives Minseok home—where Minseok rushes into a minimarket and leaves his unlocked phone on the passenger seat.":
    '정오 무렵 민형의 가방을 도서관으로 가져간 상혁은 의학 기사가 띄워진 단말기에서 자리를 뜨는 재혁을 스쳐 지나가고, 민석을 집까지 태워준다—그곳에서 민석은 잠금 해제된 휴대전화를 조수석에 둔 채 편의점으로 뛰어 들어간다.',
  'Outside His Building — One More Chance': '건물 앞 — 마지막 기회',
  "Outside Minseok's Building": '민석의 건물 앞',
  "Sanghyeok puts Minseok's phone back seconds before he returns. Outside his building, Minseok drops his detached act—telling Sanghyeok he knows he is investigating, that he only wants revenge for the two people he lost, and giving him one more chance.":
    '민석이 돌아오기 직전 휴대폰을 제자리에 돌려놓은 상혁. 건물 앞에서 민석은 무덤덤한 가면을 벗어던지고—상혁이 수사 중이라는 걸 알고 있으며, 자신이 잃은 두 사람에 대한 복수만을 원한다며 마지막 기회를 주겠다고 말한다.',
  'Dorm 304 — The Bloodstained Room': '기숙사 304호 — 피로 물든 방',
  'Dormitory Block 304': '기숙사 304동',
  'Sanghyeok returns to Dorm 304 at night and finds the hallway empty, the door ajar, and a heavy pool of blood inside. He flees outside, encounters Hyunjoon who enters and accuses him, and then Jinseong who arrives and reveals they both skipped classes.':
    '밤늦게 기숙사 304호로 돌아온 상혁은 텅 빈 복도와 살짝 열린 문, 그리고 방 안 가득 흥건한 핏자국을 발견한다. 밖으로 뛰쳐나온 그는 들어오며 자신을 추궁하는 현준, 그리고 뒤이어 도착해 두 사람 다 수업을 빠졌다고 폭로하는 진성과 마주친다.',
  "Evening Streets — Outside Suhwan's House": '저녁 거리 — 수환의 집 앞',
  'Gyeong-gwan Residential Street': '경관시 주택가 거리',
  "Sanghyeok heads out into the evening streets to check Wangho's favorite spots. Walking past Suhwan's house, he silently watches from the shadows as police push Suhwan into the front patrol car while a second cruiser idles just behind and his grandmother and Jaehyuk try to reason with officers out front.":
    '왕호가 자주 가는 곳들을 확인하러 저녁 거리로 나선 상혁. 수환의 집 앞을 지나던 그는 어둠 속에서 조용히 지켜본다—뒤쪽 순찰차가 대기한 가운데 경찰들이 수환을 앞쪽 순찰차에 밀어 넣고, 집 앞에서는 할머니와 재혁이 경찰관들을 붙잡고 설득하려 애쓰는 장면을.',
  "Central Precinct — Shin Eunhee's Request": '중앙경찰서 — 신은희의 요청',
  'Central Precinct': '중앙경찰서',
  "Sitting at his precinct desk piecing together Geumjae's altered birth dates, late adoption, Shin Eunhee's 2002 beach tragedy, and Suhwan's late birth registration and disappearance, Sanghyeok hears Shin Eunhee in the lobby demanding a restraining order against Wangho and calmly intervenes with Inspector Kang to bring her in for questioning.":
    '경찰서 책상에서 금재의 변조된 생년월일과 늦은 입양 기록, 신은희의 2002년 해변 참사, 그리고 수환의 지연된 출생신고와 실종을 맞춰보던 상혁은 로비에서 왕호에 대한 접근금지 명령을 요구하는 신은희의 목소리를 듣고 강 경감과 함께 차분히 개입해 그녀를 조사실로 부른다.',
  'Central Precinct — Behind the Two-Way Mirror': '중앙경찰서 — 반투명 거울 너머에서',
  "After Shin Eunhee storms out of the precinct, Sanghyeok steps out from behind the two-way mirror to share his theory about Eunhee's past, her missing 2002 son, and why letting her pack and leave town under surveillance—after learning she moved back a week before the garage fire—may expose who she is hiding.":
    '신은희가 격앙되어 경찰서를 뛰쳐나간 뒤, 반투명 거울 뒤에서 걸어 나온 상혁은 은희의 과거와 2002년 실종된 아들, 그리고 차고 화재 일주일 전에 다시 이사 왔다는 사실을 바탕으로 감시 아래 그녀가 짐을 싸서 도시를 떠나게 두면 숨기고 있는 인물이 드러날 것이라는 추론을 공유한다.',
  "Kyu's House — The Ambush & The Woods": '규의 집 — 습격과 숲',
  "Kyu's House · Edge of the Woods": '규의 집 · 숲 가장자리',
  "After searching fruitlessly for Suhwan's route, Sanghyeok receives a muted pocket call from Minseok inside Kyu's bathroom as the Bunny Killer breaks down the door—only for Dohyeon to intervene before chasing the killer out the upper-floor window into the woods.":
    '수환의 동선을 찾지 못한 채 허탕을 치던 상혁은 규의 집 화장실 안에서 민석이 주머니 속으로 건 무음 전화를 받는다. 토끼 살인범이 문을 부수고 들이닥치지만, 도현이 끼어들어 위층 창문 너머 숲속으로 범인을 추격한다.',
  "Wooje's House — The Bouquet & The Realization": '우제의 집 — 꽃다발과 깨달음',
  "Wooje's House": '우제의 집',
  "After Minseok's call, Sanghyeok brings a small bouquet to Wooje's house, finds Jihoon numb and Wooje sedated, consoles a heartbroken Wangho—and freezes when Wangho's desperate question exposes a motive behind one isolated murder.":
    '민석의 전화를 받은 뒤 작은 꽃다발을 들고 우제의 집을 찾은 상혁. 넋이 나간 지훈과 진정제를 맞은 우제를 확인하고 비통에 잠긴 왕호를 위로하던 상혁은—왕호가 던진 절박한 질문이 한 외딴 살인 사건 이면의 동기를 찌르는 순간 얼어붙는다.',
  "Dorm 500 — Siwoo's Door & The Broken Line": '기숙사 500동 — 시우의 문과 끊긴 통화',
  "Dorm 500 · Siwoo's Apartment": '기숙사 500동 · 시우의 아파트',
  "Wangho bluffs his way into Siwoo's apartment to bait him into talking about Dohyeon, whispers nervously to Sanghyeok while Siwoo goes into Jinseong's bedroom, and is cut off by a heavy impact and a boot crushing the phone into silence.":
    '시우에게서 도현에 관한 이야기를 끌어내려 거짓말로 아파트에 들어간 왕호. 시우가 진성의 방으로 들어간 사이 상혁에게 다급히 속삭이던 목소리는 거센 둔탁음과 군화가 휴대폰을 짓밟는 소리와 함께 침묵 속으로 끊어진다.',
  'The Woods — End of the Tire Tracks': '숲속 — 타이어 자국의 끝',
  'Campus Woods · Deep Clearing (~3.1 km)': '캠퍼스 숲 · 깊은 공터 (약 3.1km)',
  'Sanghyeok follows the muddy tire tracks to an empty car parked in the middle of nowhere, hears movement nearby, kills his flashlight to track deep boot prints by faint moonlight, and finds Wangho lying on the forest floor across from the Bunny Killer—seeing the Bunny Killer with his own eyes for the first time.':
    '진흙길의 타이어 자국을 따라 인적 없는 곳에 세워진 빈 차량에 도달한 상혁. 근처에서 움직임을 듣고 손전등을 끈 채 희미한 달빛 아래 깊은 군화 발자국을 쫓아간 그는 토끼 살인범 맞은편 숲 바닥에 쓰러져 있는 왕호를 발견하며—처음으로 두 눈으로 직접 토끼 살인범을 마주한다.',
  'The Clearing — Standoff & The Truth': '공터 — 대치와 진실',
  'Campus Woods · Moonlit Clearing': '캠퍼스 숲 · 달빛 아래 공터',
  'Sanghyeok confronts the Bunny Killer in the forest clearing, talks him down from shooting Wangho, reveals that Shin Eunhee—not the original Rabbit Killer—is his biological mother and Geumjae is not his brother, before Mingyu bursts out of the trees shouting Siwoo’s name.':
    '숲 공터에서 토끼 살인범과 대치한 상혁은 왕호를 쏘려는 범인을 설득해 멈춰 세우고, 원조 토끼 살인범이 아니라 신은희가 그의 친모이며 금재는 친동생이 아님을 밝힌다. 그 순간 시우의 이름을 부르짖으며 나무 사이에서 민규가 뛰쳐나온다.',
  'The Clearing — Unmasked': '공터 — 벗겨진 가면',
  "Mingyu keeps shouting as Wangho slips over to Sanghyeok's side, Suhwan stands pale and frozen, and Siwoo bursts into the clearing furious that he was tied up and his car was stolen—until the masked killer pulls off the mask, revealing Jaehyuk dropping his gun in tears as Suhwan breaks down beside him.":
    '민규가 계속 소리치는 사이 왕호는 상혁 쪽으로 몸을 피하고, 수환은 창백하게 굳어버리며, 묶인 채 차를 도난당해 분노한 시우가 공터로 뛰쳐들어온다—마침내 가면 쓴 살인범이 가면을 벗자 눈물을 흘리며 총을 떨어뜨리는 재혁의 얼굴이 드러나고, 수환은 그 옆에서 무너져 내린다.',
  'The Clearing — The Confession & The Brothers': '공터 — 자백과 형제들',
  "Tears stream down Jaehyuk's face as Suhwan and Siwoo struggle to process what happened; Jaehyuk confirms it was always him before Sanghyeok reveals that Jaehyuk switched the DNA tests and that Suhwan is actually Wangho's stolen brother—forcing Jaehyuk to confess everything his grandmother made him promise.":
    '수환과 시우가 벌어진 현실을 받아들이지 못해 흔들리는 동안 재혁의 뺨 위로 눈물이 흘러내린다. 모든 것이 자신의 소행이었음을 시인한 재혁 앞에서 상혁은 그가 DNA 검사 결과를 바꿔치기했고 사실은 수환이 왕호가 잃어버린 친동생임을 밝힌다—그리고 재혁은 할머니에게 맹세했던 모든 진실을 털어놓기 시작한다.',
  'The Clearing — The Grandmother & The Fire': '공터 — 할머니와 그날의 불',
  "Jaehyuk breaks down confessing how his grandmother's obsession, forced antidepressants, nightmares, and the diary drove him to steal the station keys from Dohyeon, set fire to the band's garage, and silence the woman who saw him—while Wangho realizes Suhwan is truly his lost brother Yunho.":
    '할머니의 집착과 강제로 먹이던 항우울제, 악몽, 그리고 일기장이 어떻게 자신을 도현에게서 경찰서 열쇠를 훔치고 밴드 연습실에 불을 지르고 목격자를 침묵시키도록 몰아갔는지 오열하며 고백하는 재혁—그 사이 왕호는 수환이 진정 자신이 잃어버렸던 동생 윤호임을 깨닫는다.',
  'The Clearing — The Whole Truth (Part II)': '공터 — 모든 진실 (2부)',
  "Jaehyuk confesses every murder and mistake—from Minhyung and the Chief Lieutenant's home to Kwanghee's shed, the YouTubers, Hyeonjun, the patrol officers, Jinseong, and Dohyeon—before a ringing phone in his pocket shatters the silence: his grandmother is calling.":
    '민형과 수사과장 자택 사건에서부터 광희의 창고, 유튜버들, 현준, 순찰 경찰들, 진성, 그리고 도현에 이르기까지 모든 살인과 과오를 고백하는 재혁—그 순간 주머니 속에서 울린 전화벨 소리가 침묵을 깬다. 할머니에게서 걸려온 전화였다.',
  'The Clearing — The Call & The Plan': '공터 — 통화와 계획',
  "Forced to answer his grandmother's call under Sanghyeok's watch, Jaehyuk reveals Kyu is held at an abandoned brick kiln wired with explosives—triggering Minseok's gunpoint confrontation before Siwoo leaves for the authorities and Wangho insists on walking into the trap beside Jaehyuk to buy time to rescue Kyu.":
    '상혁의 감시 아래 할머니의 전화를 받은 재혁은 규가 폭발물이 설치된 폐벽돌 가마터에 감금되어 있음을 털어놓는다—이에 민석이 총구를 겨누며 격분하고, 시우가 경찰에 신고하러 떠나는 사이 왕호는 규를 구할 시간을 벌기 위해 재혁과 함께 덫 속으로 걸어 들어가겠다고 고집한다.',
  'The Woods — The Split & The Ridge Path': '숲 — 갈림길과 능선 오솔길',
  'Campus Woods · Dark Trail': '캠퍼스 숲 · 어두운 오솔길',
  'After losing sight of Jaehyuk in the trees, Suhwan breaks down before Wangho gently calms him and guides him back toward the main road—leaving Sanghyeok to steady a weeping Minseok and chart the ridge path north toward the old brick factory.':
    '나무 사이로 재혁을 놓친 뒤 수환이 무너져 내리자, 왕호가 다정히 그를 달래며 큰길 쪽으로 안내한다—남은 상혁은 오열하는 민석을 진정시킨 뒤 옛 벽돌 공장을 향해 북쪽 능선 오솔길로 경로를 잡는다.',
  'Sanghyeok drives Minseok out of Gyeong-gwan to a quiet park bench with warm coffee, where Minseok finally breaks down, thanks him for trusting him, and hears a promise of friendship.':
    '상혁은 민석을 태워 경관시 외곽의 조용한 공원 벤치로 데려가 따뜻한 커피를 건네고, 그곳에서 마침내 감정을 터뜨린 민석은 믿어주어 고맙다는 인사와 함께 변치 않을 우정의 약속을 듣는다.',

  // === PDFs & Judicial Summary ===
  'Minseok_Friends_Dossier.pdf': '민석_친구들_인물정보.pdf',
  'GGUH_DNA_Report_Page1.pdf': '경관대병원_DNA_검사보고서_1쪽.pdf',
  'GGUH_DNA_Report_Page2.pdf': '경관대병원_DNA_검사보고서_2쪽.pdf',
  'Precinct_Interrogation_Dossiers.pdf': '경찰서_신문_사건파일.pdf',
  'Preliminary Judicial Summary - State v. Park Jaehyuk':
    '1차 사법 요약 보고서 - 대한민국 대 박재혁',
  'Seoul Central District Court · Tap to view & zoom':
    '서울중앙지방법원 · 탭하여 보기 및 확대',
  'You still owe me a date tho…': '근데 아직 나한테 데이트 한번 빚진 거 알지…',
  '📷 Image attached': '📷 이미지 첨부됨',

  // === Minseok's Phone Notes ===
  'shopping list': '장보기 목록',
  '- Milk + iced coffee cans\n- Cough drops\n- Bandages & bottled water\n- Extra phone charger cable\n- shampoo extra\n- candy bar to suhwan\n-':
    '- 우유 + 캔 아이스커피\n- 목캔디\n- 밴드 & 생수\n- 여분 휴대폰 충전 케이블\n- 여분 샴푸\n- 수환이 줄 초코바\n-',
  'want to play': '하고 싶은 게임',
  '- Minesweeper (hard)\n- that stupid rhythm game on mute':
    '- 지뢰찾기 (어려움)\n- 무음으로 하는 그 바보 같은 리듬 게임',
  'quiet hallways and late lights,\nkeeping every word inside.\nif the night gets way too cold,\nstill i’m here until you hold.':
    '조용한 복도와 늦은 불빛,\n모든 말을 삼킨 채로.\n밤이 너무 차가워져도,\n네가 붙잡을 때까지 난 여기 있어.',
  'cat\n quiet': '고양이\n 조용함',

  // === Scripted WhatsApp Messages Defined in App.tsx ===
  "Did you guys see everyone posting about Dohyeon's party tonight? Half the campus is going.":
    '다들 오늘 밤 도현이 파티 얘기 올리는 거 봤어? 학교 절반이 가는 것 같던데.',
  "Honestly, it'll probably be safer there than sitting alone in Dorm 304. Nobody's going to try anything with that many people around.":
    '솔직히 304호에 혼자 처박혀 있는 것보다 거기가 훨씬 안전할걸. 사람이 그렇게 많은데 누가 무슨 짓을 하겠어.',
  "Exactly—it's going to be super crowded and Dohyeon has security at the gate. Sanghyeok, you should come with us tonight.":
    '맞아—사람도 엄청 많을 거고 도현이가 입구에 경호원도 세워둔대. 상혁아, 너도 오늘 밤에 우리랑 같이 가자.',
  "Sanghyeok. Don't ignore this—why are you investigating me? I saw the notes you've been writing about my schedule and my desk.":
    '상혁아. 모른 척하지 마—왜 나를 조사하는 거야? 내 일정이랑 내 책상에 대해 네가 적어둔 메모 봤어.',
  "I'm not investigating anyone. With everything going on in Gyeong-gwan, I just keep track of when people come and go.":
    '누굴 조사하는 게 아니야. 경관시에 이런저런 일이 벌어지니까 사람들이 언제 들어오고 나가는지 기록해 두는 것뿐이야.',
  "Save it. Everyone else in Dorm 304 is panicking about tonight's party, and you haven't flinched once. Stay out of my business.":
    '집어치워. 기숙사 304호 다른 애들은 오늘 밤 파티 때문에 다들 겁먹었는데 너만 눈 하나 깜짝 안 하잖아. 내 일에 신경 꺼.',
  'Questioning just wrapped up. Here is the compiled interrogation dossier file on everyone questioned today—saved permanently to your phone under Case Files.':
    '조사가 방금 끝났다. 오늘 조사를 받은 전원 신문 조서를 정리한 파일이야—휴대폰의 사건 파일 항목에 영구 저장될 거다.',
  'Who was that guy at the bistro? The one who walked up calling you hyung—did he hear anything we talked about?':
    '아까 비스트로에서 온 남자 누구였어요? 형이라고 부르며 다가온 사람—우리가 나눈 얘기 들은 거 아니죠?',
  "Sorry for taking so long to reply, I just got back to my place. That was Wooje—we're close friends, don't worry.":
    '답장 늦어서 미안해요, 방금 집에 왔어요. 아까 그 애는 우제예요—친한 친구니까 걱정하지 마세요.',
  "He moved here about three years ago to study. He isn't close with his family at all, so we grew close because I was his senior in college.":
    '3년 전쯤에 공부하러 여기로 이사 왔어요. 가족들이랑은 전혀 사이가 안 좋아서, 대학 선배였던 제가 챙겨주다 보니까 친해졌어요.',
  "Honestly we do everything together like brothers. He can be a little clingy sometimes, which is why he walked right up on us like that—but it's fine, he didn't hear anything we talked about.":
    '솔직히 친형제처럼 뭐든 같이 해요. 가끔 좀 치대긴 해서 아까처럼 불쑥 다가온 거지만—괜찮아요, 우리 얘기는 하나도 못 들었어요.',
  'Also, did you manage to talk to Minseok yet?': '그리고 민석이랑은 연락 닿았어?',
  "Can't today, sorry. I have some errands to run right after class.":
    '미안, 오늘은 안 될 것 같아. 수업 끝나자마자 처리할 볼일이 좀 있어서.',
  // === Email Bodies & Addendums ===
  [`Officer Lee Sanghyeok,

I approached Shin Jaewon separately away from Shin Eunhee just as you asked. He just responded with the formal submission below and attached the records he kept aside over the years.

Come down to the precinct right away so we can check the hospital birth records, baby footprints, and childhood photographs together in person before Eunhee pulls the family out of town.

Inspector Kang Minhyeok
Special Investigation Division · Gyeong-gwan

---------- Forwarded Message ----------
From: Shin Jaewon <jaewon.shin@naver.com>
Subject: Documents Submission - Shin Jaewon

To Inspector Kang
Special Investigation Division

I saw that you have new information regarding my case. I am writing to formally provide the requested records concerning my biological son, Shin Seungmin (formerly registered under my family name prior to his disappearance).

Twenty-two years ago, while our household employed a live-in housekeeper—the woman later identified in connection with the Gyeong-gwan case—my son vanished during a family trip to the coast. What truly happened at the beach that day is something that has haunted me ever since: I made a mistake of briefly stepping away from the shoreline while I was supposed to be watching him near the promenade. Within minutes, Seungmin were gone. Because the tide was rising rapidly and a sudden storm swept the coast that afternoon, local authorities immediately assumed he had wandered into the water and drowned, while believing the housekeeper had simply fled in panic to avoid criminal negligence charges.

From 2002 to 2008, the official investigation treated his disappearance purely as an accidental drowning, focusing entirely on coastal searches and maritime recovery rather than a kidnapping. Despite my repeated pleas to investigate the housekeeper's background and trace her movements, the local police closed the active search after the first year due to a lack of physical evidence. I spent those six years hiring private investigators and following dead-end leads on my own, while my wife, Shin Eunhee, suffered a severe psychological breakdown. She endured immense grief and trauma over his disappearance for those six long years, until we eventually made the decision in 2009 to adopt another child in order to help rebuild our family and give her a reason to move forward.

To cope with the initial loss, her mind settled on the belief that our son had drowned that day. Watching her fragile state, I made the painful decision not to contradict her version of events or press the matter where she could hear it. However, I never believed my son was dead, and I have privately hoped and searched for any trace of him ever since.

I am fully committed to continuing this investigation and uncovering the full truth of what happened to him after that day. Attached to this correspondence, I am submitting his original hospital birth records, baby footprints, and childhood photographs to assist with your official identity verification. Please handle this matter with the utmost discretion regarding my wife's health, as learning the truth under these circumstances would completely shatter her.

Sincerely,
Shin Jaewon`]: `이상혁 순경님,

요청하신 대로 신은희 씨와 떨어진 자리에서 신재원 씨에게 따로 접촉했습니다. 방금 아래와 같은 공식 진술 회신과 함께, 그간 따로 보관해 두었던 기록들을 첨부해 보내왔습니다.

신은희 씨가 가족들을 데리고 도시를 떠나기 전에, 병원 출생 기록과 아기 발도장, 어린 시절 사진들을 직접 함께 확인할 수 있도록 즉시 경찰서로 내려와 주십시오.

강민혁 경감
경관경찰서 특수수사팀

---------- 전달된 메시지 ----------
보낸 사람: 신재원 <jaewon.shin@naver.com>
제목: 문서 제출 - 신재원

강 경감님께
특수수사팀 귀하

제 사건과 관련해 새로운 정보를 확보하셨다는 연락을 받았습니다. 실종 전 제 호적에 올라 있던 친아들 신승민에 대해 요청하신 기록을 공식적으로 제출하고자 글을 올립니다.

22년 전, 저희 집에서 입주 가정부로 일하던 여성—후에 경관 사건과 연루된 인물로 밝혀진 바로 그 사람—과 함께 해안가로 가족 여행을 갔던 날 아들이 실종되었습니다. 그날 해변에서 실제로 있었던 일은 지금까지도 저를 괴롭히고 있습니다. 산책로 근처에서 아이를 지켜보고 있어야 했는데, 잠시 해안가에서 자리를 비운 제 실수였습니다. 불과 몇 분 만에 승민이는 사라지고 말았습니다. 그날 오후 밀물이 빠르게 차오르고 갑작스러운 폭풍까지 해안을 덮친 탓에, 지역 당국은 아이가 물에 들어가 익사한 것으로 곧바로 단정 지었고 가정부 역시 과실치사 혐의를 피하려고 겁에 질려 도주한 것으로 판단했습니다.

2002년부터 2008년까지 공식 수사는 아이의 실종을 유괴가 아닌 단순 익사 사고로만 취급하며 해안 수색과 해상 수습에만 매달렸습니다. 가정부의 신원을 조사하고 행적을 추적해 달라고 거듭 애원했지만, 지역 경찰은 물증이 부족하다는 이유로 첫해가 지나자 적극 수색을 종결했습니다. 저는 그 6년 동안 사설탐정을 고용하고 막다른 단서들을 홀로 쫓았으며, 제 아내 신은희는 심각한 정신적 붕괴를 겪었습니다. 아들을 잃은 지독한 슬픔과 트라우마 속에서 6년이라는 긴 세월을 버텨내던 끝에, 2009년 저희는 가정을 다시 일으키고 아내에게 앞으로 나아갈 이유를 만들어 주기 위해 다른 아이를 입양하기로 결심했습니다.

처음 상실감을 감당하기 위해 아내의 마음은 아들이 그날 물에 빠져 죽었다는 믿음으로 굳어져 버렸습니다. 위태로운 아내의 상태를 지켜보며, 저는 아내가 듣는 앞에서 그 기억을 반박하거나 진실을 캐묻지 않겠다는 고통스러운 결정을 내릴 수밖에 없었습니다. 하지만 저는 아들이 죽었다고 믿은 적이 단 한 번도 없으며, 그날 이후 지금까지도 몰래 희망을 품고 아이의 흔적을 찾아왔습니다.

저는 이 수사가 계속 이어져 그날 이후 아이에게 무슨 일이 일어났는지 온전한 진실이 밝혀지기를 간절히 바라고 있습니다. 이 메일에 공식 신원 확인에 도움이 되도록 아이의 원본 병원 출생 기록과 아기 발도장, 어린 시절 사진들을 첨부해 제출합니다. 다만 이런 상황에서 진실을 알게 되면 아내가 완전히 무너져 내릴 수 있으므로, 아내의 건강을 고려해 이 사안을 각별히 신중하게 다루어 주시기를 부탁드립니다.

신재원 드림`,
  "16:05 Update: Inspector Kang replied after reaching out to Geumjae's father, Shin Jaewon, separately—forwarding Jaewon's formal submission detailing how their biological son, Shin Seungmin, vanished at the coast twenty-two years ago while the housekeeper was employed by their family, along with hospital birth records, baby footprints, and childhood photographs. Kang asked me to come down to the precinct immediately so we can examine the documents together in person.":
    '16:05 업데이트: 강 경위님이 금재의 아버지 신재원에게 따로 접촉한 뒤 답장을 보냈다—가정부가 집에서 일하던 22년 전 해안가에서 친아들 신승민이 실종된 경위를 담은 공식 제출서와 병원 출생 기록, 아기 발도장, 어린 시절 사진들이 첨부되어 있었다. 경위님은 직접 서류를 함께 검토하기 위해 당장 경찰서로 내려와 달라고 요청했다.',

  // === Additional Narration Asset Metadata (Titles & Summaries) ===
  "Sanghyeok brings Minhyung's box to Minseok's address and meets Kim Hyukkyu at the door, learning Minseok vanished after a fight.":
    '상혁은 민형의 상자를 들고 민석의 집을 찾아가 현관에서 김혁규를 만나, 민석이 싸운 뒤 사라졌다는 사실을 알게 된다.',
  'Returning to Dorm 304 exhausted at 15:00, Sanghyeok and Hyunjoon are confronted by Moon, who accuses them of being the Bunny Killer, admits he reported seeing the Bunny Killer through the window trying to get into the dorm, and declares he is moving out today.':
    '오후 3시 지친 몸으로 기숙사 304호에 돌아온 상혁과 현준은 문과 마주친다. 문은 둘 중 하나가 토끼 살인마라고 몰아세우며, 창밖으로 토끼 살인마가 기숙사에 들어오려던 걸 경찰에 신고했다고 밝히고 오늘 당장 이사 나가겠다고 선언한다.',
  "At noon, Sanghyeok brings Minhyung's bag to the university library, glimpses Jaehyuk hurrying away from a terminal displaying a medical article, and drives Minseok home—only for Minseok to rush into a corner minimarket and leave his unlocked phone on the passenger seat.":
    '정오에 민형의 가방을 대학 도서관으로 가져다주던 상혁은 의학 논문이 떠 있는 단말기에서 급히 자리를 뜨는 시우를 목격하고, 민석을 집에 태워다 준다. 잠시 편의점에 들어간 민석은 잠금이 풀린 휴대전화를 조수석에 남겨두고 내린다.',
  "Sanghyeok locks Minseok's phone and sets it back on the passenger seat seconds before he returns from the minimarket. Outside his building, Minseok drops his detached act—admitting he knows Sanghyeok is investigating, swearing he only wants revenge for the two people he lost, and giving Sanghyeok one more chance.":
    '편의점에서 돌아오기 몇 초 전 상혁은 민석의 휴대전화를 잠그고 조수석에 도로 내려놓는다. 건물 앞에 도착하자 민석은 담담한 가면을 벗고, 상혁이 수사 중이라는 사실을 알고 있다며 복수를 위해 돕고 싶다면서 한 번의 기회를 더 주겠다고 말한다.',
  "Sanghyeok walked through the city streets that late afternoon. On the way back to his own place, he passed by Suhwan's residence.":
    '늦은 오후 상혁은 도시 거리를 걸었다. 집으로 돌아가는 길에 그는 수환의 집 앞을 지나가게 된다.',
  'Central Precinct — Request': '중앙경찰서 — 요청',
  'Sitting at his precinct desk, Sanghyeok hears someone in the lobby.':
    '경찰서 책상에 앉아 있던 상혁은 로비에서 들려오는 목소리를 듣는다.',
  "After Shin Eunhee storms out of the precinct, Sanghyeok steps out from behind the two-way mirror to share his theory about Eunhee's past.":
    '신은희가 경찰서를 박차고 나간 뒤, 상혁은 양면 거울 뒤에서 나와 은희의 과거에 대한 가설을 공유한다.',
  "After searching fruitlessly for Suhwan's route, Sanghyeok receives a muted pocket call from Minseok inside Kyu's bathroom as the Bunny Killer breaks down the door.":
    '수환의 이동 경로를 헛되이 수색하던 상혁은, 토끼 살인마가 문을 부수는 가운데 규의 집 화장실에서 걸려 온 민석의 음소거 전화를 받는다.',
  "After Minseok's call, Sanghyeok brings himself to Wooje’s house, finding four broken friends in the room.":
    '민석의 전화를 받은 뒤, 상혁은 우제의 집으로 향하고 방 안의 부서져 버린 네 친구를 마주한다.',
  "Twenty minutes after chatting with Sanghyeok, Wangho calls secretly from outside Siwoo's apartment building.":
    '상혁과 대화한 지 20분 뒤, 왕호가 시우의 아파트 건물 밖에서 몰래 전화를 건다.',
  'After talking to Minseok about the gun, Sanghyeok walks deep into the forest to the end of the muddy tire tracks and finds an empty parked car in the middle of nowhere. Hearing movement nearby, he discovers deep boot prints replacing the tire marks, switches off his flashlight to track them by faint moonlight, and creeps closer until he sees Wangho lying on the ground—and across from him, the Bunny Killer with his own eyes for the first time.':
    '총에 대해 민석과 이야기한 뒤 숲 깊숙이 진흙 타이어 자국 끝까지 걸어간 상혁은 인적 없는 곳에 세워진 빈 차를 발견한다. 근처에서 나는 인기척을 듣고 타이어 자국을 대신하는 깊은 부츠 자국을 따라 손전등을 끈 채 달빛에만 의지해 접근한 그는, 땅에 쓰러져 있는 왕호와 그 맞은편에 서 있는 토끼 살인마를 처음으로 두 눈으로 직접 마주한다.',
  "Sanghyeok creeps up to the clearing where Wangho and the masked killer are arguing, steps out when the killer aims a gun at Wangho, reveals that Shin Eunhee—not the original Rabbit Killer—is his real mother and Geumjae is not his brother, before Mingyu bursts out of the trees shouting Siwoo's name.":
    '상혁은 왕호와 가면 쓴 살인마가 다투는 공터로 다가가 살인마가 왕호에게 총을 겨누자 모습을 드러낸다. 그리고 원조 토끼 살인마가 아닌 신은희가 그의 친어머니이며 금재는 동생이 아니라고 폭로하지만, 바로 그때 민규가 시우의 이름을 외치며 숲에서 튀어나온다.',
  "Tears stream down Jaehyuk's face as Suhwan refuses to believe he killed anyone and Siwoo accuses him over Dohyeon; Jaehyuk confirms there was no misunderstanding before Sanghyeok reveals that Jaehyuk switched the DNA tests and that Suhwan is actually Wangho's stolen brother—leading Jaehyuk to confess everything his grandmother told him.":
    '가면 벗은 재혁의 얼굴에 눈물이 흐르는 가운데 수환은 그가 사람을 죽였을 리 없다며 부정하고, 시우는 도현의 죽음으로 그를 추궁한다. 재혁이 오해는 없다고 인정한 뒤, 상혁은 재혁이 유전자 검사를 바꿔치기했고 수환이 바로 왕호의 잃어버린 동생임을 폭로한다.',
  'After losing sight of Jaehyuk in the trees, Suhwan breaks down.':
    '나무 사이에서 재혁을 놓친 뒤, 수환이 무너져 내린다.',
};

export default translations;
