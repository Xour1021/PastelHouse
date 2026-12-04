// 멤버 정보 파일: 여기만 고치면 프로필, 커버송, 달력, 테스트에 모두 반영돼요.

const GEN = {e:"Everys",u:"Universe",c:"Cliché",a:"Abyss",x:"Special"};

const M = [
 {
  id:"yuni",height:"150cm",youtubeId:"UClbYIn9LDbbFZ9w2shX3K0g",chzzkUrl:"https://chzzk.naver.com/45e71a76e949e16a34764deb962f9d9f",name:"아야츠노 유니",en:"Ayatsuno Yuni",g:"e",bd:"05-21",debut:"2023.01.08",fan:"아르냥 ☪️🤍",
  video:"https://www.youtube.com/watch?v=xwK9s3dKZYg&t=7s",
  topCovers:[
   {title:"내꺼 하는 법",url:"https://youtu.be/pkypi5nXSYM?si=1tXQk168Lu2xzA5S"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PL3HtH_xx9h_4ulddfVG8DdD_EwKUMBqvL&si=AMbsn5LqDg34qpEq",
  coverPlaylist:"https://youtube.com/playlist?list=PL3HtH_xx9h_7ZGoZ9zMUQ-MPumwe21_cc&si=m1Grw-q4C2geLCHe",
  outfits:[["기본","images/yuni/basic.png"],["사복","images/yuni/casual.jpeg"],["교복","images/yuni/school.jpg"],["수영복","images/yuni/swimsuit.jpg"],["할로윈","images/yuni/halloween.jpeg"],["한복","images/yuni/hanbok.jpeg"],["3D","images/yuni/3d.jpeg"],["아르냥","images/yuni/arn.jpeg"]],
  tags:["playful","chaos","lively"],desc:"통통 튀는 텐션과 예측불가 입담으로 보고 있으면 웃음이 터지는 방송"
 },
 {
  id:"huya",height:"162.8cm (굽 포함)",youtubeId:"UC0YQnenKBCu5sGb7H61n6HA",chzzkUrl:"https://chzzk.naver.com/36ddb9bb4f17593b60f1b63cec86611d",name:"사키하네 후야",en:"Sakihane Huya",g:"e",bd:"07-07",debut:"2025.09.20 (편입)",dmd:"09-20",fan:"바쿠 💜🐲",
  video:"https://www.youtube.com/watch?v=KRVjucBtzeg",
  topCovers:[
   {title:"푸른 하늘의 랩소디 [青空のラプソディ/ 코바야시네 메이드래곤 OP]",url:"https://youtu.be/Xo1Q-RPAk2c?si=7YzKgeHj6K5i4G7G"}
  ],
  origPlaylist:"",
  coverPlaylist:"https://youtube.com/playlist?list=PL3rF5rqFNO48ZMgPuZ6XbQ1J9IT3TQtcs&si=LQTlj2bZg1qWUA0l",
  outfits:[["기본","images/huya/basic.png"],["수영복","images/huya/swimsuit.jpeg"],["잠옷","images/huya/cs.jpeg"],["할로윈","images/huya/hw.jpeg"],["바쿠","images/huya/baku.jpeg"]],
  tags:["cool","chaos","bold"],desc:"쿨한 첫인상 뒤에 엉뚱하고 거침없는 매력이 터지는 반전 방송"
 },
 {
  id:"hina",height:"156cm",youtubeId:"UC1afpiIuBDcjYlmruAa0HiA",chzzkUrl:"https://chzzk.naver.com/b044e3a3b9259246bc92e863e7d3f3b8",name:"시라유키 히나",en:"Shirayuki Hina",g:"u",bd:"01-05",debut:"2023.06.10",dmd:"06-10",fan:"해둥이 🎀❄",
  video:"https://www.youtube.com/watch?v=0bNhK439WXI&t=2s",
  topCovers:[
   {title:"사랑해줘 사랑해줘 사랑해줘 (愛して愛して愛して)",url:"https://www.youtube.com/watch?v=Am36NHSuCWQ&list=RDAm36NHSuCWQ&start_radio=1"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PLzdLDJsHzz2OzXsHwt35PHjDq7r93xM1L&si=FpmngpAoNVjw9WbW",
  coverPlaylist:"https://youtube.com/playlist?list=PLzdLDJsHzz2NiuwjyW6QgSck4PrwlSyOc&si=qa0GWZLxLlW6M7h-",
  outfits:[["기본","images/hina/basic.png"],["청초 의상","images/hina/cungcho.jpeg"],["사복","images/hina/casual.jpeg"],["수영복","images/hina/swimsuit.jpeg"],["할로윈","images/hina/halloween.jpeg"],["한복","images/hina/hanbok.jpeg"],["해둥이","images/hina/hd.png"]],
  tags:["calm","dreamy","sweet"],desc:"청아한 노래와 차분하고 다정한 분위기로 힐링하기 좋은 방송"
 },
 {
  id:"mashiro",height:"160cm",youtubeId:"UC_eeSpMBz8PG4ssdBPnP07g",chzzkUrl:"https://chzzk.naver.com/4515b179f86b67b4981e16190817c580",name:"네네코 마시로",en:"Neneko Mashiro",g:"u",bd:"02-22",debut:"2023.06.10",dmd:"06-19",fan:"마로 🧇🥛",
  video:"https://www.youtube.com/watch?v=_1z4AhxlI-I",
  topCovers:[
   {title:"츄 다양성 (ちゅ、多様性)",url:"https://www.youtube.com/watch?v=0nVQggWAzyE&list=PLWwhuXFHGLvhgZZb5_rmQEMI1B0ysKJxG&index=6"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PLWwhuXFHGLvgHQY8lryIUP7vf9i8-TJrk&si=92ujVdPMQmsoAbDz",
  coverPlaylist:"https://youtube.com/playlist?list=PLWwhuXFHGLvhgZZb5_rmQEMI1B0ysKJxG&si=d8beckuOHQ-TaCZj",
  outfits:[["기본","images/mashiro/basic.png"],["사복","images/mashiro/casual.jpeg"],["한복","images/mashiro/hanbok.jpeg"],["메이드","images/mashiro/maid.jpeg"],["수영복","images/mashiro/swimsuit.jpeg"],["마로","images/mashiro/maro.jpeg"]],
  tags:["sweet","warm","calm"],desc:"포근하고 다정한 리액션으로 하루 피로가 사르르 녹는 방송"
 },
 {
  id:"lize",height:"165cm",youtubeId:"UC7-m6jQLinZQWIbwm9W-1iw",chzzkUrl:"https://chzzk.naver.com/4325b1d5bbc321fad3042306646e2e50",name:"아카네 리제",en:"Akane Lize",g:"u",bd:"10-01",debut:"2023.06.11",dmd:"06-11",fan:"피엔나 🍷🩸",
  video:"https://stellive.me/lize",
  topCovers:[
   {title:"케세라세라 (ケセラセラ)",url:"https://www.youtube.com/watch?v=rRvumOvx21Y&list=PL-DHk0WpiRNSM5oI19ImJ8sSV65mnGseX&index=10"},
   {title:"내일의 밤하늘 초계반 (アスノヨゾラ哨戒班)",url:"https://www.youtube.com/watch?v=fTqvR0U0EC4&list=PL-DHk0WpiRNSM5oI19ImJ8sSV65mnGseX&index=24"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PL-DHk0WpiRNSHxQzKx88q2kmJVwlCQCNq&si=hU8lffTwJ7sk6qSF",
  coverPlaylist:"https://youtube.com/playlist?list=PL-DHk0WpiRNSM5oI19ImJ8sSV65mnGseX&si=oa-f3AUB0Ulynh4f",
  outfits:[["기본","images/lize/basic.png"],["잠옷","images/lize/casual.jpeg"],["섹시 의상","images/lize/sexy.jpeg"],["한복","images/lize/hanbok.jpeg"],["수영복","images/lize/swimsuit.jpeg"],["할로윈","images/lize/halloween.jpeg"],["피엔나","images/lize/pn.jpg"]],
  tags:["cool","sharp","playful"],desc:"도도하고 세련된 분위기 속에 허당미와 놀리는 맛이 살아 있는 방송"
 },
 {
  id:"tabi",height:"150cm",youtubeId:"UCAHVQ44O81aehLWfy9O6Elw",chzzkUrl:"https://chzzk.naver.com/a6c4ddb09cdb160478996007bff35296",name:"아라하시 타비",en:"Arahashi Tabi",g:"u",bd:"09-07",debut:"2023.06.10~11",fan:"뿡댕이 🧭🌊",
  video:"https://www.youtube.com/watch?v=IBLeCqhVf28",
  topCovers:[
   {title:"사랑 감기에 실려 (恋風邪にのせて)",url:"https://www.youtube.com/watch?v=prBtBX0wGxc&list=PLbIDsfX2JRA0oawGN209gpd_nz9IMvUlb&index=5"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PLbIDsfX2JRA0TXoG69AT8Iu9QEB9lUC2s&si=G_muzcj6-9_YeIR9",
  coverPlaylist:"https://youtube.com/playlist?list=PLbIDsfX2JRA0oawGN209gpd_nz9IMvUlb&si=za-VnFAhY9IgnvNQ",
  outfits:[["기본","images/tabi/basic.png"],["사복","images/tabi/casual.jpeg"],["잠옷","images/tabi/sleep.jpeg"],["기욤의상","images/tabi/cute.jpeg"],["한복","images/tabi/hanbok.jpeg"],["수영복","images/tabi/swimsuit.png"],["할로윈","images/tabi/halloween.jpg"],["뿡댕이","images/tabi/bb.png"]],
  tags:["lively","playful","warm"],desc:"장난기 가득한 에너지와 친근한 티키타카로 같이 놀기 좋은 방송"
 },
 {
  id:"shibuki",height:"157cm",youtubeId:"UCYxLMfeX1CbMBll9MsGlzmw",chzzkUrl:"https://chzzk.naver.com/64d76089fba26b180d9c9e48a32600d9",name:"텐코 시부키",en:"Tenko Shibuki",g:"c",bd:"03-21",debut:"2024.05.18",fan:"이나리 ⛩️🕹",
  video:"https://www.youtube.com/watch?v=MxakDlTIz20",
  topCovers:[
   {title:"Leo (レオ)",url:"https://www.youtube.com/watch?v=G5A-UDCxUiI&list=PLKVNBOcsLJlVii-8YwoZTD3o4gh5CnIND&index=27"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PLanLo2fF2MkY&si=BWlHv-GmefY82qAn",
  coverPlaylist:"https://youtube.com/playlist?list=PLKVNBOcsLJlVii-8YwoZTD3o4gh5CnIND&si=IlgstFHMJtcJqxwP",
  outfits:[["기본","images/shibuki/basic.png"],["사복","images/shibuki/casual.png"],["한복","images/shibuki/hanbok.jpg"],["수영복","images/shibuki/ss.png"],["할로윈","images/shibuki/hw.jpg"],["이나리","images/shibuki/ir.png"]],
  tags:["sharp","playful","sweet"],desc:"탄탄한 게임 실력에 귀여운 리액션과 놀리는 맛까지 가득한 방송"
 },
 {
  id:"rin",height:"160cm",youtubeId:"UCQmcltnre6aG9SkDRYZqFIg",chzzkUrl:"https://chzzk.naver.com/516937b5f85cbf2249ce31b0ad046b0f",name:"아오쿠모 린",en:"Aokumo Rin",g:"c",bd:"05-03",debut:"2024.05.18",fan:"쿠리미 ☁️🛼",
  video:"https://www.youtube.com/watch?v=QORdR7Eursg&t=375s",
  topCovers:[
   {title:"PLAY (プレイ)",url:"https://www.youtube.com/watch?v=Bhe35DpMlzk&list=PLSDRWR15h-o4uWNeoLv0upOUUGj12f-yU&index=16"},
   {title:"물떼새 (千鳥)",url:"https://www.youtube.com/watch?v=y1nUYj_D1Es&list=PLSDRWR15h-o4uWNeoLv0upOUUGj12f-yU&index=5"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PLSDRWR15h-o7xvAej539Ggs2Kjb22y3_M&si=GVrW1YN2AoOMRToo",
  coverPlaylist:"https://youtube.com/playlist?list=PLSDRWR15h-o4uWNeoLv0upOUUGj12f-yU&si=_VxYk9HVTxM6P_Yb",
  outfits:[["기본","images/rin/basic.png"],["멋쨍이 의상","images/rin/cool.jpeg"],["사복","images/rin/cs.png"],["한복","images/rin/hb.jpeg"],["수영복","images/rin/ss.jpeg"],["할로윈","images/rin/hw.jpeg"],["쿠리미","images/rin/curim.jpeg"]],
  tags:["lively","sweet","dreamy"],desc:"맑고 시원한 에너지와 통통 튀는 귀여움으로 기분까지 환해지는 방송"
 },
 {
  id:"nana",height:"142cm",youtubeId:"UCcA21_PzN1EhNe7xS4MJGsQ",chzzkUrl:"https://chzzk.naver.com/4d812b586ff63f8a2946e64fa860bbf5",name:"하나코 나나",en:"Hanako Nana",g:"c",bd:"08-07",debut:"2024.05.19",dmd:"05-19",fan:"페토 🔫🐰",
  video:"https://www.youtube.com/watch?v=F3Oi9iBFz7o",
  topCovers:[
   {title:"논브레스 오블리주 (ノンブレス・オブリージュ)",url:"https://www.youtube.com/watch?v=YXIz7U42pgk&list=PLJWmDIpvwe7Cri29xtAyQXLC1RLwOChpA&index=3"},
   {title:"걘 아니야 Pt.1 (ZICO)",url:"https://www.youtube.com/watch?v=KJzmhOkm4-E&list=PLJWmDIpvwe7Cri29xtAyQXLC1RLwOChpA&index=16"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PLJWmDIpvwe7CQTYQdGqEipTd7IMX10VHm&si=ev_tCkZ5qRACmeZ0",
  coverPlaylist:"https://youtube.com/playlist?list=PLJWmDIpvwe7Cri29xtAyQXLC1RLwOChpA&si=ozk9h3SGWQcHlplh",
  outfits:[["기본","images/nana/basic.png"],["섹시 의상","images/nana/sx.jpeg"],["사복","images/nana/cs.jpeg"],["한복","images/nana/hb.jpeg"],["수영복","images/nana/ss.jpeg"],["할로윈","images/nana/hw.jpeg"],["페토","images/nana/pt.jpeg"]],
  tags:["bold","chaos","playful"],desc:"거침없는 입담과 화끈한 텐션으로 채팅창 티키타카가 폭발하는 방송"
 },
 {
  id:"riko",height:"158cm",youtubeId:"UCj0c1jUr91dTetIQP2pFeLA",chzzkUrl:"https://chzzk.naver.com/8fd39bb8de623317de90654718638b10",name:"유즈하 리코",en:"Yuzuha Riko",g:"c",bd:"04-13",debut:"2024.05.19",dmd:"05-19",fan:"치코 ⚔️🍀",
  video:"https://www.youtube.com/watch?v=F3Oi9iBFz7o",
  topCovers:[
   {title:"히로인 (ヒロイン)",url:"https://www.youtube.com/watch?v=qao2gYtY7bs&list=PL_D2YrKeYY2UvRIw_SW3lQXzBDO7aBeii&index=15"},
   {title:"걘 아니야 Pt.2 (PENOMECO)",url:"https://youtu.be/cu9oCSWGFIM?si=WIYAun8Sfc84aUhm"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PLIlTnjQC00mc",
  coverPlaylist:"https://youtube.com/playlist?list=PL_D2YrKeYY2UvRIw_SW3lQXzBDO7aBeii&si=d0JxQhvHiJ3hFzFy",
  outfits:[["기본","images/riko/basic.png"],["사복","images/riko/cs.jpeg"],["잠옷","images/riko/sl.jpeg"],["한복","images/riko/hb.jpeg"],["수영복","images/riko/ss.jpeg"],["할로윈","images/riko/hw.jpeg"],["치코","images/riko/chiko.jpeg"]],
  tags:["lively","warm","bold"],desc:"씩씩하고 밝은 에너지와 다정한 소통으로 응원하고 싶어지는 방송"
 },
 {
  id:"toa",height:"157cm",youtubeId:"UClcSEuDF_g_6g4snw_nAavw",chzzkUrl:"https://chzzk.naver.com/2299fad4bebb504b0978e1ec08b2f7d3",name:"시즈키 토아",en:"Shizuki Toa",g:"a",bd:"11-22",debut:"2026.10.17",dmd:"10-17",fan:"부마 🩷🪦",
  video:"https://www.youtube.com/watch?v=YUD_TY5Sja4",
  topCovers:[
   {title:"제육감 (第六感)",url:"https://www.youtube.com/watch?v=MZNKiadMo3U&list=PLcPI9nDgf9PE&index=2"}
  ],
  origPlaylist:"",
  coverPlaylist:"https://youtube.com/playlist?list=PLcPI9nDgf9PE&si=aHqryEVnvcVHNYWC",
  outfits:[["기본","images/toa/basic.png"]],
  tags:["dreamy","cool","calm"],desc:"신비롭고 차분한 톤과 감성적인 무드로 밤에 빠져들기 좋은 방송"
 },
 {
  id:"rang",height:"145cm",youtubeId:"UCQ6LlsI7Bbj2yhSqLMI1gGA",chzzkUrl:"https://chzzk.naver.com/c657aa3592260a2b59669a72ec151936",name:"코가네 랑",en:"Cogane Rang",g:"a",bd:"08-22",debut:"2026.10.17",fan:"호치 🐯",
  video:"https://www.youtube.com/watch?v=DKwAoyid-b0",
  topCovers:[
   {title:"호랑풍류가 [나와 호랑이님 OST]",url:"https://www.youtube.com/watch?v=iAoU1UGPoXc"}
  ],
  origPlaylist:"",
  coverPlaylist:"",
  outfits:[["기본","images/rang/basic.png"]],
  tags:["bold","lively","sharp"],desc:"당당하고 시원시원한 추진력과 쾌활한 에너지가 돋보이는 방송"
 },
 {
  id:"hiyori",height:"161cm",youtubeId:"UCHAr9pWGS30akL4MQCQT4uQ",chzzkUrl:"https://chzzk.naver.com/49d2c3cf8f0b2843d934ec15e82bb54c",name:"하나요 히요리",en:"Hanayo Hiyori",g:"a",bd:"03-31",debut:"2026.10.18",fan:"도리 👻🌸",
  video:"https://www.youtube.com/watch?v=Mj0QTMXlbHw",
  topCovers:[
   {title:"유령이 되고싶어 (ゆうれいになりたい)",url:"https://www.youtube.com/watch?v=ouKcRBeyKbk"}
  ],
  origPlaylist:"",
  coverPlaylist:"",
  outfits:[["기본","images/hiyori/basic.png"]],
  tags:["dreamy","sweet","warm"],desc:"몽글몽글하고 포근한 감성으로 조용히 곁에 두고 싶은 방송"
 },
 {
  id:"mary",height:"159cm",youtubeId:"UCGSt1yNG5l-jpYRLpJ5oNtA",chzzkUrl:"https://chzzk.naver.com/792acf9ca28b42918710327e14b06b68",name:"토키노 메리",en:"Tokino Mary",g:"a",bd:"06-13",debut:"2026.10.18",fan:"단추 🪡🧸",
  video:"https://www.youtube.com/watch?v=q4ABdGflPbc",
  topCovers:[
   {title:"도쿄 테디베어 (東京テディベア)",url:"https://www.youtube.com/watch?v=rKQptWhAvO0"}
  ],
  origPlaylist:"",
  coverPlaylist:"",
  outfits:[["기본","images/mary/basic.png"]],
  tags:["chaos","dreamy","playful"],desc:"독특한 세계관과 엉뚱한 장난기로 볼수록 빠져드는 개성 만점 방송"
 },
 {
  id:"kanna",height:"155cm",youtubeId:"UC6YnTqZidFg4WUiXpiCtSSQ",chzzkUrl:"",name:"아이리 칸나",en:"Airi Kanna",g:"x",bd:"12-2",role:"졸업생 (2024.12.02 졸업)",debut:"2023.01.07",fan:"비늘이 🐉💎",dmd:"01-07",
  video:"https://www.youtube.com/watch?v=Ng_eHSFDENY",
  topCovers:[
   {title:"괴수의 꽃노래 (怪獣の花唄)",url:"https://www.youtube.com/watch?v=of5l0st1kA8&list=PLPYH8IVZa3oSIDy7eB72qpCNSQJtqWzdF&index=6"},
   {title:"최종화",url:"https://www.youtube.com/watch?v=ajDAmJYPQ-U&list=RDajDAmJYPQ-U&start_radio=1"}
  ],
  origPlaylist:"https://youtube.com/playlist?list=PLPYH8IVZa3oQO7j6aiVjYboMkMZuBjSbU&si=TnHn31UYMn8S3FpY",
  coverPlaylist:"https://youtube.com/playlist?list=PLPYH8IVZa3oSIDy7eB72qpCNSQJtqWzdF&si=du5lMXDiQWdgJege",
  outfits:[["기본","images/kanna/basic.jpeg"],["잠옷","images/kanna/sl.jpeg"],["한복","images/kanna/hb.jpeg"],["교복","images/kanna/sch.jpeg"],["비늘이","images/kanna/bn.jpg"]],
  note:"1기 미스틱으로 데뷔했고 2024년 12월 2일 졸업했어요.",
  tags:["cool","dreamy","warm"],desc:"압도적인 보컬 감성과 따뜻한 진심이 여운처럼 남는 방송"
 },
 {
  id:"gangji",height:"172cm",youtubeId:"UCIVFv8AiQLqM9oLHTixrNYw",chzzkUrl:"https://chzzk.naver.com/b5ed5db484d04faf4d150aedd362f34b",name:"강지",en:"Gangji",g:"x",bd:"11-15",role:"사장 (스텔라이브 설립자)",debut:"아프리카TV 첫 방송 2012.11.27",
  video:"https://www.youtube.com/watch?v=oSn5FeYZy0c",
  outfits:[["기본","images/gang/basic.png"],["생일","images/gang/bir.jpg"],["사복","images/gang/cs.jpeg"],["사복2","images/gang/cs2.png"],["한복","images/gang/hb.jpeg"],["메이드","images/gang/maid.png"],["잠옷","images/gang/sl.png"],["교복","images/gang/sch.png"]],
  note:"스텔라이브를 만든 사장이자 스트리머예요. 스텔라이브는 2022년 12월 28일 설립됐어요.",
  tags:["sharp","bold","warm"],desc:"노련한 진행과 현실감 넘치는 입담으로 시간 순삭되는 방송"
 }
];

// 취향 테스트 ("이런 방송을 보고 싶다" 중심 · 7문항 · 선택지 5개씩)
const Q = [
 {
  q:"지금 틀어두고 싶은 방송 분위기는?",
  o:[
   ["노래나 잡담 들으며 마음 편히 쉬는 방송",["calm","dreamy"]],
   ["웃음이 끊이지 않고 신나게 달리는 방송",["lively","playful"]],
   ["멋지고 임팩트 있는 순간이 많은 방송",["cool","bold"]],
   ["다정하게 챙겨주고 포근하게 맞아주는 방송",["sweet","warm"]],
   ["어디로 튈지 몰라 눈을 뗄 수 없는 방송",["chaos","dreamy"]]
  ]
 },
 {
  q:"같이 놀면서 보고 싶은 콘텐츠는?",
  o:[
   ["게임 실력도 좋고 놀리는 맛도 있는 티키타카 방송",["sharp","playful"]],
   ["여러 명이 북적이며 텐션 폭발하는 합방·파티 게임",["lively","bold"]],
   ["잔잔한 음악·노래로 감성 충전하는 방송",["dreamy","calm"]],
   ["기상천외한 아이디어와 돌발 상황이 터지는 방송",["chaos","playful"]],
   ["소소하게 일상을 나누며 다정하게 소통하는 방송",["warm","sweet"]]
  ]
 },
 {
  q:"방송하는 친구의 말투나 리액션은 어땠으면 좋겠어?",
  o:[
   ["귀엽고 장난기 많아서 자꾸 놀리고 싶어지는 반응",["playful","sweet"]],
   ["나긋나긋하고 차분하게 마음을 풀어주는 말투",["calm","warm"]],
   ["화끈하고 당당해서 기분까지 시원해지는 텐션",["bold","lively"]],
   ["시크한 척하지만 센스 있게 받아치는 말투",["cool","sharp"]],
   ["신비롭고 독특해서 여운이 남는 분위기",["dreamy","cool"]]
  ]
 },
 {
  q:"자기 전에 보기 좋을 것 같은 방송은?",
  o:[
   ["조명 낮추고 잔잔하게 감성 적시기 좋은 방송",["dreamy","calm"]],
   ["새벽 감성 살리면서 속 깊은 얘기 나누는 방송",["calm","warm"]],
   ["시간 가는 줄 모르고 수다 떨며 웃는 방송",["warm","playful"]],
   ["뜬금없는 드립과 엉뚱함으로 잠이 깨는 방송",["chaos","lively"]],
   ["세련되고 차분한 무드로 깔끔하게 흘러가는 방송",["cool","sweet"]]
  ]
 },
 {
  q:"'얘가 이래서 좋다니까..'라는 매력을 느끼는 포인트는?",
  o:[
   ["예상치 못한 한마디로 판을 뒤집을 때",["chaos","bold"]],
   ["상대를 배려하고 분위기를 부드럽게 감쌀 때",["sweet","warm"]],
   ["게임이나 승부에서 실력·카리스마가 폭발할 때",["sharp","bold"]],
   ["귀여운 리액션과 센스 있는 티키타카가 터질 때",["playful","sweet"]],
   ["나만의 세계관과 감성이 꽉 차 있을 때",["dreamy","cool"]]
  ]
 },
 {
  q:"채팅으로 멤버와 소통한다면?",
  o:[
   ["서로 놀리고 장난치며 밈을 만들어가는 놀이",["playful","chaos"]],
   ["응원하고 박수 치며 함께 신나게 달리는 응원전",["lively","bold"]],
   ["조용히 지켜보다가 가끔씩 다정하게 호응하는 시간",["calm","sweet"]],
   ["재치 있는 드립과 센스 있는 한 줄로 티키타카하기",["sharp","cool"]],
   ["여운 남는 감상이나 따뜻한 마음을 나누는 대화",["warm","dreamy"]]
  ]
 },
 {
  q:"가장 끌리는 방송의 한 줄 느낌은?",
  o:[
   ["포근하고 다정한 안식처 같은 방송",["sweet","warm"]],
   ["유쾌하고 활기찬 에너지 충전소 같은 방송",["lively","playful"]],
   ["실력과 센스, 귀여움까지 다 갖춘 매력 만점 방송",["sharp","playful"]],
   ["엉뚱하고 신비로운 매력으로 가득한 방송",["chaos","dreamy"]],
   ["쿨하고 당당한 카리스마로 시선을 끄는 방송",["cool","bold"]]
  ]
 }
];


// ============================================================================
// [RECOMMEND 탭] 팬사이트 & 팬게임 링크 목록
// 아래 FAN_CREATIONS 배열에 { title, desc, tag, url } 형태로 항목을 추가하면
// RECOMMEND 탭에서 세로 스크롤 카드로 바로 표시됩니다!
// ============================================================================
const FAN_CREATIONS = [
 {
  tag: "FAN SITE",
  title: "Stellight",
  desc: "멤버들의 스케줄을 한눈에 확인할 수 있는 사이트",
  url: "https://stellight.fans/#/"
 },
 {
  tag: "OFFICIAL CAFE",
  title: "스텔라이브 팬카페",
  desc: "스텔라이브 공식 네이버 팬카페",
  url: "https://cafe.naver.com/tteokbokk1"
 },
 {
  tag: "FAN GAME",
  title: "히나 만들기",
  desc: "팬메이드 미니게임",
  url: "https://eclectic-chebakia-bb91c0.netlify.app/"
 },
 {
  tag: "OFFICIAL GOODS",
  title: "팬딩 (Fanding)",
  desc: "스텔라이브 공식 굿즈 판매 사이트",
  url: "https://fanding.kr/@stellive/"
 },
 {
  tag: "FAN SITE",
  title: "StelChat",
  desc: "멤버들이 남긴 채팅 기록 아카이브",
  url: "https://stelchat.xyz/"
 },
 {
  tag: "FAN ART",
  title: "Nenekomashiro",
  desc: "팬아트 모아보기 페이지",
  url: "https://nenekomashiro.com/all"
 },
 {
  tag: "FAN SITE",
  title: "Stellive Hub",
  desc: "스텔라이브 팬 커뮤니티 허브",
  url: "https://stellive-hub.kr/"
 },
 {
  tag: "FAN SITE",
  title: "스텔라리움 (Stellarium)",
  desc: "스텔라이브 팬메이드 웹 사이트",
  url: "https://stellarium.kr/"
 },
 {
  tag: "FAN SITE",
  title: "Stelcount.",
  desc: "멤버별 유튜브·치지직 통계 및 영상 조회 사이트",
  url: "https://stelcount.fans/home"
 },
 {
  tag: "FAN SITE",
  title: "Spacelive",
  desc: "스페이스 댓글을 채팅창처럼 실시간으로 보는 사이트",
  url: "https://spacelive.vercel.app/GANGZIIII"
 },
 {
  tag: "FAN SITE",
  title: "Stellog",
  desc: "스텔라 팔로우 기간 및 정보 확인 서비스",
  url: "https://stellog.fans/"
 },
 {
  tag: "FAN SITE",
  title: "Pastel pass",
  desc: "유튜브 구독 기간 조회 서비스",
  url: "https://pastelpass.fans/"
 },
 {
  tag: "FAN SITE",
  title: "Stelline",
  desc: "유튜브에서 검색되지 않는 노래 및 노래방 번호 조회 사이트",
  url: "https://stel-line.vercel.app/"
 }
];
