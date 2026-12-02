const GEN = {e:"Everys",u:"Universe",c:"Cliché",a:"Abyss",x:"Special"};

const M = [
 {id:"yuni",name:"아야츠노 유니",en:"Ayatsuno Yuni",g:"e",bd:"05-21",debut:"2023.01.08",fan:"아르냥 ☪️🤍",video:"https://www.youtube.com/watch?v=xwK9s3dKZYg&t=7s",outfits:[["기본","images/yuni/basic.png"],["사복","images/yuni/casual.jpeg"],["교복","images/yuni/school.jpg"],["수영복","images/yuni/swimsuit.jpg"],["할로윈","images/yuni/halloween.jpeg"],["한복","images/yuni/hanbok.jpeg"],["3D","images/yuni/3d.jpeg"],["아르냥","images/yuni/arn.jpeg"]],tags:["lively","chaos","playful"]},
 {id:"huya",name:"사키하네 후야",en:"Sakihane Huya",g:"e",bd:"07-07",debut:"2025.09.20 (편입)",dmd:"09-20",fan:"바쿠 💜🐲",video:"https://www.youtube.com/watch?v=KRVjucBtzeg",outfits:[["기본","images/huya/basic.png"],["수영복","images/huya/swimsuit.jpeg"],["잠옷","images/huya/cs.jpeg"],["할로윈","images/huya/hw.jpeg"],["바쿠","images/huya/baku.jpeg"]],tags:["cool","chaos","bold"]},
 {id:"hina",name:"시라유키 히나",en:"Shirayuki Hina",g:"u",bd:"01-05",debut:"2023.06.10",dmd:"06-10",fan:"해둥이 🎀❄",video:"https://www.youtube.com/watch?v=0bNhK439WXI&t=2s",outfits:[["기본","images/hina/basic.png"],["청초 의상","images/hina/cungcho.jpeg"],["사복","images/hina/casual.jpeg"],["수영복","images/hina/swimsuit.jpeg"],["할로윈","images/hina/halloween.jpeg"],["한복","images/hina/hanbok.jpeg"],["해둥이","images/hina/hd.png"]],tags:["calm","sweet","dreamy"]},
 {id:"mashiro",name:"네네코 마시로",en:"Neneko Mashiro",g:"u",bd:"02-22",debut:"2023.06.10",dmd:"06-19",fan:"마로 🧇🥛",video:"https://www.youtube.com/watch?v=_1z4AhxlI-I",outfits:[["기본","images/mashiro/basic.png"],["사복","images/mashiro/casual.jpeg"],["한복","images/mashiro/hanbok.jpeg"],["메이드","images/mashiro/maid.jpeg"],["수영복","images/mashiro/swimsuit.jpeg"],["마로","images/mashiro/maro.jpeg"]],tags:["sweet","calm","warm"]},
 {id:"lize",name:"아카네 리제",en:"Akane Lize",g:"u",bd:"10-01",debut:"2023.06.11",dmd:"06-11",fan:"피엔나 🍷🩸",video:"https://stellive.me/lize",outfits:[["기본","images/lize/basic.png"],["잠옷","images/lize/casual.jpeg"],["섹시 의상","images/lize/sexy.jpeg"],["한복","images/lize/hanbok.jpeg"],["수영복","images/lize/swimsuit.jpeg"],["할로윈","images/lize/halloween.jpeg"],["피엔나","images/lize/pn.jpg"]],tags:["cool","calm","sharp"]},
 {id:"tabi",name:"아라하시 타비",en:"Arahashi Tabi",g:"u",bd:"09-07",debut:"2023.06.10~11",fan:"뿡댕이 🧭🌊",video:"https://www.youtube.com/watch?v=IBLeCqhVf28",outfits:[["기본","images/tabi/basic.png"],["사복","images/tabi/casual.jpeg"],["잠옷","images/tabi/sleep.jpeg"],["기욤의상","images/tabi/cute.jpeg"],["한복","images/tabi/hanbok.jpeg"],["수영복","images/tabi/swimsuit.png"],["할로윈","images/tabi/halloween.jpg"],["뿡댕이","images/tabi/bb.png"]],tags:["lively","playful","warm"]},
 {id:"shibuki",name:"텐코 시부키",en:"Tenko Shibuki",g:"c",bd:"03-21",debut:"2024.05.18",fan:"이나리 ⛩️🕹",video:"https://www.youtube.com/watch?v=MxakDlTIz20",outfits:[["기본","images/shibuki/basic.png"],["사복","images/shibuki/casual.png"],["한복","images/shibuki/hanbok.jpg"],["수영복","images/shibuki/ss.png"],["할로윈","images/shibuki/hw.jpg"],["이나리","images/shibuki/ir.png"]],tags:["cool","sharp","bold"]},
 {id:"rin",name:"아오쿠모 린",en:"Aokumo Rin",g:"c",bd:"05-03",debut:"2024.05.18",fan:"쿠리미 ☁️🛼",video:"https://www.youtube.com/watch?v=QORdR7Eursg&t=375s",outfits:[["기본","images/rin/basic.png"],["멋쨍이 의상","images/rin/cool.jpeg"],["사복","images/rin/cs.png"],["한복","images/rin/hb.jpeg"],["수영복","images/rin/ss.jpeg"],["할로윈","images/rin/hw.jpeg"],["쿠리미","images/rin/curim.jpeg"]],tags:["lively","sweet","playful"]},
 {id:"nana",name:"하나코 나나",en:"Hanako Nana",g:"c",bd:"08-07",debut:"2024.05.19",dmd:"05-19",fan:"페토 🔫🐰",video:"https://www.youtube.com/watch?v=F3Oi9iBFz7o",outfits:[["기본","images/nana/basic.png"],["섹시 의상","images/nana/sx.jpeg"],["사복","images/nana/cs.jpeg"],["한복","images/nana/hb.jpeg"],["수영복","images/nana/ss.jpeg"],["할로윈","images/nana/hw.jpeg"],["페토","images/nana/pt.jpeg"]],tags:["bold","chaos","playful"]},
 {id:"riko",name:"유즈하 리코",en:"Yuzuha Riko",g:"c",bd:"04-13",debut:"2024.05.19",dmd:"05-19",fan:"치코 ⚔️🍀",video:"https://www.youtube.com/watch?v=F3Oi9iBFz7o",outfits:[["기본","images/riko/basic.png"],["사복","images/riko/cs.jpeg"],["잠옷","images/riko/sl.jpeg"],["한복","images/riko/hb.jpeg"],["수영복","images/riko/ss.jpeg"],["할로윈","images/riko/hw.jpeg"],["치코","images/riko/chiko.jpeg"]],tags:["lively","sweet","warm"]},
 {id:"toa",name:"시즈키 토아",en:"Shizuki Toa",g:"a",bd:"11-22",debut:"2026.10.17",dmd:"10-17",fan:"부마 🩷🪦",video:"https://www.youtube.com/watch?v=YUD_TY5Sja4",outfits:[["기본","images/toa/basic.png"]],tags:["calm","dreamy","sharp"]},
 {id:"rang",name:"코가네 랑",en:"Cogane Rang",g:"a",bd:"08-22",debut:"2026.10.17",fan:"호치 🐯",video:"https://www.youtube.com/watch?v=DKwAoyid-b0",outfits:[["기본","images/rang/basic.png"]],tags:["cool","bold","lively"]},
 {id:"hiyori",name:"하나요 히요리",en:"Hanayo Hiyori",g:"a",bd:"03-31",debut:"2026.10.18",fan:"도리 👻🌸",video:"https://www.youtube.com/watch?v=Mj0QTMXlbHw",outfits:[["기본","images/hiyori/basic.png"]],tags:["calm","dreamy","warm"]},
 {id:"mary",name:"토키노 메리",en:"Tokino Mary",g:"a",bd:"06-13",debut:"2026.10.18",fan:"단추 🪡🧸",video:"https://www.youtube.com/watch?v=q4ABdGflPbc",outfits:[["기본","images/mary/basic.png"]],tags:["chaos","dreamy","playful"]},
 {id:"kanna",name:"아이리 칸나",en:"Airi Kanna",g:"x",role:"졸업생 (2024.12.02 졸업)",debut:"2023.01.07",fan:"비늘이 🐉💎",dmd:"01-07",video:"https://www.youtube.com/watch?v=Ng_eHSFDENY",outfits:[["기본","images/kanna/basic.jpeg"],["잠옷","images/kanna/sl.jpeg"],["한복","images/kanna/hb.jpeg"],["교복","images/kanna/sch.jpeg"],["비늘이","images/kanna/bn.jpg"]],note:"1기 미스틱으로 데뷔했고 2024년 12월 2일 졸업했어요.",tags:["cool","warm","dreamy"]},
 {id:"gangji",name:"강지",en:"Gangji",g:"x",role:"사장 (스텔라이브 설립자)",debut:"아프리카TV 첫 방송 2012.11.27",video:"https://www.youtube.com/watch?v=oSn5FeYZy0c",outfits:[["기본","images/gang/basic.png"],["생일","images/gang/bir.jpg"],["사복","images/gang/cs.jpeg"],["사복2","images/gang/cs2.png"],["한복","images/gang/hb.jpeg"],["메이드","images/gang/maid.png"],["잠옷","images/gang/sl.png"],["교복","images/gang/sch.png"]],note:"스텔라이브를 만든 사장이자 스트리머예요. 스텔라이브는 2022년 12월 28일 설립됐어요.",tags:["sharp","bold","warm"]}
];

// 취향 테스트 (7문항 · 선택지 5개씩)
const Q = [
 {
  q:"쉬는 날 오후, 가장 끌리는 시간은?",
  o:[
   ["방 안에서 조용히 영화·애니 몰아보기",["calm","dreamy"]],
   ["친구들과 핫플이나 맛집 투어 나가기",["lively","warm"]],
   ["즉흥적으로 처음 해보는 취미 도전하기",["chaos","bold"]],
   ["정성껏 간식 만들거나 주변 사람 챙기기",["sweet","warm"]],
   ["혼자 카페에서 음악 들으며 감성 충전하기",["calm","sharp"]]
  ]
 },
 {
  q:"방송에서 가장 보고 싶은 콘텐츠는?",
  o:[
   ["노래·ASMR 등 잔잔하고 감성적인 방송",["calm","dreamy"]],
   ["텐션 끌어올리는 합방·파티 게임 방송",["lively","playful"]],
   ["실력이나 카리스마가 돋보이는 승부 콘텐츠",["cool","sharp"]],
   ["예상치 못한 전개와 드립이 터지는 토크",["chaos","playful"]],
   ["따뜻한 리액션과 소통이 중심인 잡담 방송",["sweet","warm"]]
  ]
 },
 {
  q:"끌리는 분위기나 색감은?",
  o:[
   ["포근하고 말랑말랑한 파스텔·따뜻한 톤",["sweet","warm"]],
   ["몽환적이고 신비로운 새벽·별빛 분위기",["dreamy","calm"]],
   ["선명하고 세련된 도회적·쿨한 분위기",["cool","sharp"]],
   ["톡톡 튀고 에너지 넘치는 비비드한 느낌",["lively","bold"]],
   ["독특하고 개성 강한 나만의 세계관",["chaos","dreamy"]]
  ]
 },
 {
  q:"가까운 사이가 된다면 어떤 케미가 좋을까?",
  o:[
   ["고민을 차분히 들어주고 다독여주는 사이",["sweet","calm"]],
   ["티격태격 장난치며 웃음 끊이지 않는 사이",["playful","chaos"]],
   ["중요할 때 든든하게 중심 잡아주는 사이",["cool","sharp"]],
   ["같이 있으면 텐션이 자동으로 올라가는 사이",["lively","bold"]],
   ["말하지 않아도 결이 잘 통하는 편안한 사이",["warm","dreamy"]]
  ]
 },
 {
  q:"새로운 일이나 계획을 대하는 스타일은?",
  o:[
   ["꼼꼼하게 조사하고 차근차근 준비한다",["calm","sharp"]],
   ["일단 해보고 부딪히며 흐름을 탄다",["bold","chaos"]],
   ["분위기를 즐기며 주변과 함께 맞춰간다",["warm","lively"]],
   ["나만의 아이디어와 감각으로 새롭게 꾸민다",["dreamy","playful"]],
   ["상대방이 편하도록 배려하며 조율한다",["sweet","warm"]]
  ]
 },
 {
  q:"선물이나 응원을 건넬 때 더 어울리는 방식은?",
  o:[
   ["실용적이고 센스 있는 아이템 챙겨주기",["sharp","cool"]],
   ["진심이 담긴 긴 편지와 따뜻한 말 건네기",["sweet","warm"]],
   ["깜짝 이벤트나 웃음 주는 서프라이즈 준비",["playful","chaos"]],
   ["함께 맛있는 거 먹으며 시간 보내기",["lively","warm"]],
   ["여운 남는 노래나 작품 추천해주기",["dreamy","calm"]]
  ]
 },
 {
  q:"나를 한 줄로 표현한다면?",
  o:[
   ["조용하지만 속이 깊고 여운이 남는 사람",["calm","dreamy"]],
   ["밝고 유쾌해서 주변 공기까지 환해지는 사람",["lively","playful"]],
   ["당당하고 결단력 있어 믿음직한 사람",["bold","sharp"]],
   ["다정하고 섬세해서 챙김을 주는 사람",["sweet","warm"]],
   ["자유롭고 예측불가한 매력을 가진 사람",["chaos","cool"]]
  ]
 }
];

const TXT = {
 calm:"차분하고 잔잔한 매력",
 lively:"활발하고 에너지 넘치는 매력",
 cool:"쿨하고 세련된 매력",
 sweet:"다정하고 포근한 매력",
 chaos:"엉뚱하고 예측불가한 매력",
 warm:"따뜻하고 정이 많은 매력",
 sharp:"이성적이고 센스 있는 매력",
 playful:"장난기 많고 유쾌한 매력",
 dreamy:"몽환적이고 감성적인 매력",
 bold:"대담하고 카리스마 있는 매력"
};