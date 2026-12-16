/* 허지스테이 게스트 가이드 — 화면 구성 (해시 라우팅, 4개 언어) */
(function () {
  'use strict';
  var D = window.HZ;
  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var FLAGS = { ko: 'KO', en: 'EN', ja: 'JA', zh: '中文' };
  var GLOBE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" style="width:18px;height:18px;margin-right:4px"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>';
  var lang = pickLang();
  var app = document.getElementById('app');

  function pickLang() {
    var m = /[?&]lang=(ko|en|ja|zh)/.exec(location.search);
    if (m) return m[1];
    try { var s = localStorage.getItem('hz-lang'); if (s && LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var n = (navigator.language || 'en').toLowerCase();
    if (n.indexOf('ko') === 0) return 'ko';
    if (n.indexOf('ja') === 0) return 'ja';
    if (n.indexOf('zh') === 0) return 'zh';
    return 'en';
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem('hz-lang', l); } catch (e) {}
    var u = new URL(location.href); u.searchParams.set('lang', l);
    history.replaceState(null, '', u.pathname + u.search + location.hash);
    render();
  }
  /* L(['ko','en','ja','zh']) */
  function L(a) { if (!a) return ''; if (typeof a === 'string') return a; return a[LANGS.indexOf(lang)] || a[1] || a[0]; }
  function U(k) { return L(D.ui[k]); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* icons */
  var I = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    door: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="15" cy="12" r="1"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    bed: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 18V7M21 18v-5a3 3 0 0 0-3-3H10v8M3 14h18"/><circle cx="6.5" cy="11" r="1.5"/></svg>',
    rules: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
    food: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 6s1 4 3 4v8"/></svg>',
    cafe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/></svg>',
    shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14M15 6v14"/></svg>',
    out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 14L3 11l1-2 8 1 5-6a1.5 1.5 0 0 1 2 2l-5 6 1 8-2 1-3-7z"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="7" width="14" height="13" rx="2"/><path d="M9 7V4h6v3"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>',
    sos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>',
    q: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.5v.5"/></svg>',
    scooter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h6l3-6h-4M14 6h3l1 5M4 11h6l1 3"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s7-6 7-12a7 7 0 0 0-14 0c0 6 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>'
  };

  /* map links */
  function naverUrl(q) { return 'https://map.naver.com/p/search/' + encodeURIComponent(q); }
  function googleUrl(p) { return p.google || ('https://www.google.com/maps/search/?api=1&query=' + p.lat + ',' + p.lon); }

  /* ---------- page content ---------- */
  var P = {};

  P.home = function () {
    var strip = D.gallery.slice(0, 12).map(function (g, i) {
      return '<button data-lb="' + i + '" aria-label="' + esc(L(g[1])) + '"><img loading="lazy" src="' + g[0] + '" alt="' + esc(L(g[1])) + '"></button>';
    }).join('');
    return top(true) +
      '<div class="hero"><img src="images/extra_01.png" alt="' + esc(L(['허지스테이 침실과 로고', 'HerziStay bedroom with logo', 'HerziStay 寝室とロゴ', 'HerziStay 卧室与标志'])) + '"></div>' +
      '<div class="hero-text"><div class="eyebrow">' + L(['왕십리 · 숙소 전체', 'Wangsimni · Entire home', '往十里・一棟貸切', '往十里 · 整套房源']) + '</div>' +
      '<h1>' + L(['허지스테이', 'HerziStay', 'HerziStay（ホジステイ）', 'HerziStay 民宿']) + '</h1>' +
      '<div class="lead">' + L(['왕십리역 도보 6분,\n방 2개 숙소 전체.', '6 min from Wangsimni Station.\nA 2-bedroom home, all yours.', '往十里駅から徒歩6分、\n2ベッドルームを貸切で。', '距往十里站步行6分钟，\n两居室整套独享。']) + '</div>' +
      '<div class="now" id="now"></div></div>' +
      '<div class="row2 shortcuts"><a class="mini" href="#delivery"><span class="emo">🛵</span><b>' + L(['음식 배달', 'Food delivery', 'デリバリー', '点外卖']) + '</b><span>' + L(['영어로 주문 · 메뉴 찾기', 'Order in English', '英語で注文', '英文下单']) + '</span></a>' +
      '<a class="mini" href="#taxi"><span class="emo">🚕</span><b>' + L(['택시용 주소', 'Taxi address', 'タクシー用住所', '出租车地址']) + '</b><span>' + L(['기사님께 보여 주기', 'Show the driver', '運転手に見せる', '出示给司机']) + '</span></a></div>' +
      (seasonOn() ? '<a class="feature has-ph" href="#tour">' + featPh(D.seasonal.homePhoto, D.seasonal.homeCredit) + '<span class="fin"><span class="chip">❄ ' + L(['12월 한정', 'December only', '12月限定', '12月限定']) + '</span>' +
        '<h3>' + L(['크리스마스 마켓 · 빛축제 · 스케이트장', 'Christmas markets, light shows & ice rink', 'クリスマスマーケット・光の祭り・スケート', '圣诞市集 · 灯光节 · 滑冰场']) + '</h3>' +
        '<p>' + L(['지금 서울에서 열리는 겨울 행사 ' + D.seasonal.items.length + '곳과 가는 법.', D.seasonal.items.length + ' winter events on in Seoul now, with directions.', '今ソウルで開催中の冬のイベント' + D.seasonal.items.length + 'か所と行き方。', '首尔正在举办的' + D.seasonal.items.length + '个冬季活动及交通方式。']) + '</p>' +
        '<span class="go">' + L(['12월 추천 보기 →', 'See December picks →', '12月のおすすめ →', '查看12月推荐 →']) + '</span></span></a>' : '') +
      '<a class="feature has-ph" href="#tour">' + featPh(D.tourHomePhoto, D.tourHomeCredit) + '<span class="fin"><span class="chip">' + L(['왕십리에서 가까운 곳', 'Close to Wangsimni', '往十里から近い', '往十里附近']) + '</span>' +
      '<h3>' + L(['성수 · 서울숲 · DDP는 20분', 'Seongsu, Seoul Forest & DDP in 20 min', '聖水・ソウルの森・DDPまで20分', '圣水、首尔林、DDP 只需20分钟']) + '</h3>' +
      '<p>' + L(['곱창거리는 걸어서, 명동·경복궁·롯데월드는 지하철로. 관광지 14곳의 가는 법을 모았어요.', 'Gopchang Street on foot; Myeongdong, Gyeongbokgung and Lotte World by subway. 14 places with directions.', 'ホルモン通りは徒歩で、明洞・景福宮・ロッテワールドは地下鉄で。14か所の行き方をまとめました。', '烤肠街步行可达，明洞、景福宫、乐天世界乘地铁即到。整理了14个景点的交通方式。']) + '</p>' +
      '<span class="go">' + L(['관광 보기 →', 'See places →', '観光を見る →', '查看景点 →']) + '</span></span></a>' +
      '<h2>' + L(['지금 어떤 상황이세요?', 'Where are you now?', '今どんな状況ですか？', '您现在是什么情况？']) + '</h2>' +
      '<div class="situ">' +
      situ('#arrive', I.door, ['체크인 전', 'Before check-in', 'チェックイン前', '入住前'], ['찾아오는 길 · 공항버스 · 셀프 체크인', 'Directions · airport bus · self check-in', '行き方・空港バス・セルフチェックイン', '路线 · 机场巴士 · 自助入住']) +
      situ('#hub', I.home, ['체크인 후', 'After check-in', 'チェックイン後', '入住后'], ['와이파이 · 집 사용법 · 쓰레기', 'Wi-Fi · house guide · trash', 'Wi-Fi・使い方・ゴミ', 'Wi-Fi · 房屋使用 · 垃圾']) +
      situ('#delivery', I.scooter, ['배달시켜 먹고 싶을 때', 'Order delivery', 'デリバリーしたい時', '想点外卖'], ['코리아오더 · 셔틀 · 치즈갈비 · 낙지 · 치킨', 'KoreaOrder · Shuttle · cheese galbi · octopus · chicken', 'コリアオーダー・シャトル・チーズカルビ・タコ・チキン', 'KoreaOrder · Shuttle · 芝士排骨 · 章鱼 · 炸鸡']) +
      situ('#food', I.food, ['배고플 때', 'Hungry?', 'お腹がすいたら', '饿了吗？'], ['호스트 추천 맛집 · 카페', 'Host’s restaurants & cafés', 'ホストおすすめグルメ・カフェ', '房东推荐美食 · 咖啡']) +
      situ('#checkout', I.out, ['체크아웃', 'Check-out', 'チェックアウト', '退房'], ['오전 11시까지 · 떠나기 전 확인', 'By 11:00 · before you leave', '午前11時まで・出発前の確認', '上午11点前 · 离开前确认']) +
      '</div>' +
      '<h2 style="display:flex;justify-content:space-between;align-items:baseline">' + L(['집 둘러보기', 'Look around', 'お部屋を見る', '房屋一览']) + ' <a href="#gallery" style="font-size:15px;color:var(--accent-text)">' + U('seeAll') + '</a></h2>' +
      '<div class="strip">' + strip + '</div>' + footer();
  };

  P.hub = function () {
    var h = new Date().getHours();
    var greet = h < 11 ? ['좋은 아침입니다', 'Good morning', 'おはようございます', '早上好'] : h < 18 ? ['좋은 오후입니다', 'Good afternoon', 'こんにちは', '下午好'] : ['좋은 저녁입니다', 'Good evening', 'こんばんは', '晚上好'];
    return top() + '<h1 class="page">' + L(greet) + '</h1><div class="now" id="now"></div>' +
      '<div class="times"><div><span>' + L(['체크인', 'Check-in', 'チェックイン', '入住']) + '</span><b>16:00</b></div><div><span>' + L(['체크아웃', 'Check-out', 'チェックアウト', '退房']) + '</span><b>11:00</b></div></div>' +
      '<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:10px"><a href="#wifi" style="min-width:0"><span class="label">' + L(['와이파이', 'Wi-Fi', 'Wi-Fi', 'Wi-Fi']) + '</span><br><b style="word-break:break-all">' + esc(D.stay.wifi.ssid) + '</b></a><button class="btn sm" style="width:auto;white-space:nowrap" data-copy="' + esc(D.stay.wifi.pw) + '">' + U('copyPw') + '</button></div>' +
      '<div class="row2"><a class="mini" href="#luggage"><span>' + L(['짐 보관', 'Luggage', '荷物預かり', '行李寄存']) + '</span><b>' + L(['가능해요', 'Available', '可能です', '可以']) + '</b><span>' + L(['체크인 전 · 후', 'before / after', '前・後', '入住前/退房后']) + '</span></a>' +
      '<a class="mini" href="#contact"><span>' + L(['호스트', 'Host', 'ホスト', '房东']) + '</span><b>' + L(['연락하기', 'Contact', '連絡する', '联系']) + '</b><span>Jenny</span></a></div>' +
      '<h2>' + L(['머무는 동안', 'During your stay', '滞在中', '入住期间']) + '</h2><div class="grid3">' +
      tile('#arrive', I.door, ['체크인', 'Check-in', 'チェックイン', '入住']) + tile('#wifi', I.wifi, ['와이파이', 'Wi-Fi', 'Wi-Fi', 'Wi-Fi']) + tile('#house', I.home, ['집 사용법', 'House guide', '使い方', '使用说明']) +
      tile('#gallery', I.bed, ['객실·욕실', 'Rooms', '客室・浴室', '客房·浴室']) + tile('#rules', I.rules, ['규칙', 'Rules', 'ルール', '规则']) + tile('#waste', I.trash, ['쓰레기', 'Trash', 'ゴミ', '垃圾']) +
      tile('#food', I.food, ['맛집', 'Food', 'グルメ', '美食']) + tile('#food/cafe', I.cafe, ['카페', 'Cafés', 'カフェ', '咖啡']) + tile('#delivery', I.scooter, ['배달', 'Delivery', 'デリバリー', '外卖']) +
      tile('#area', I.shop, ['편의시설', 'Nearby', '周辺施設', '周边设施']) + tile('#tour', I.map, ['관광', 'Sightseeing', '観光', '观光']) + tile('#checkout', I.out, ['체크아웃', 'Check-out', 'チェックアウト', '退房']) + tile('#faq', I.q, ['자주 묻는 질문', 'FAQ', 'よくある質問', '常见问题']) +
      tile('#airport', I.plane, ['공항', 'Airport', '空港', '机场']) + tile('#emergency', I.sos, ['비상 연락', 'Emergency', '緊急連絡', '紧急联系']) +
      '</div>' + footer();
  };

  P.arrive = function () {
    return top() + head(['체크인 안내', 'Check-in', 'チェックイン案内', '入住指南'], ['셀프 체크인 · 비밀번호는 체크인 당일 오후 3시 이후 메시지로', 'Self check-in · door code sent by message after 3 PM on arrival day', 'セルフチェックイン・暗証番号は当日15時以降メッセージで', '自助入住 · 门锁密码于入住当天下午3点后通过消息发送']) +
      '<div class="callout"><b>' + L(['체크인은 16:00부터입니다', 'Check-in from 16:00', 'チェックインは16:00から', '16:00起可入住']) + '</b>' +
      L(['셀프 체크인이에요. 숙소 비밀번호는 체크인 당일 오후 3시 이후에 에어비앤비 메시지로 보내 드려요.', 'Self check-in. We send the door code via Airbnb message after 3 PM on your check-in day.', 'セルフチェックインです。暗証番号はチェックイン当日の15時以降にAirbnbメッセージでお送りします。', '自助入住。门锁密码会在入住当天下午3点后通过Airbnb消息发送给您。']) + '</div>' +
      '<h2>' + L(['찾아오는 길', 'Getting here', 'アクセス', '交通路线']) + '</h2><p class="sub">' + L(['왕십리역 10번 출구에서 도보 6~7분, 평지라 캐리어 끌기 편해요.', '6–7 min walk from Wangsimni Stn. Exit 10 — flat road, easy with suitcases.', '往十里駅10番出口から徒歩6〜7分。平坦な道でスーツケースも楽です。', '从往十里站10号出口步行6–7分钟，平路，拉行李箱很方便。']) + '</p>' +
      addrCard() +
      '<div class="card"><div class="kv"><span>' + L(['가까운 역', 'Nearest stations', '最寄り駅', '最近车站']) + '</span><b>' + L(['왕십리역 10번 출구 도보 6~7분', 'Wangsimni Exit 10 · 6–7 min', '往十里駅10番出口 徒歩6〜7分', '往十里站10号出口 步行6–7分钟']) + '<br>' + L(['행당역 2번 출구 도보 9분', 'Haengdang Exit 2 · 9 min', '杏堂駅2番出口 徒歩9分', '杏堂站2号出口 步行9分钟']) + '</b></div>' +
      '<div class="kv"><span>' + L(['노선', 'Lines', '路線', '线路']) + '</span><b>' + L(['2호선 · 5호선 · 수인분당선 · 경의중앙선', 'Line 2 · 5 · Suin-Bundang · Gyeongui-Jungang', '2号線・5号線・水仁盆唐線・京義中央線', '2号线 · 5号线 · 水仁盆唐线 · 京义中央线']) + '</b></div>' +
      '<div class="kv"><span>' + L(['주차', 'Parking', '駐車', '停车']) + '</span><b>' + L(['숙소 주차 불가 · 근처 공영주차장 이용', 'No parking at the stay · use a public lot', '駐車場なし・近くの公営駐車場へ', '无停车位 · 请使用附近公共停车场']) + '</b></div></div>' +
      '<div class="btns"><a class="btn ghost" target="_blank" rel="noopener" href="' + D.stay.walkFromStation + '">' + L(['역에서 오는 길 (영상)', 'Walk from station', '駅からの道', '从车站步行路线']) + '</a><a class="btn ghost" href="#airport">' + L(['공항에서 오는 길', 'From the airport', '空港から', '从机场出发']) + '</a></div>' +
      '<h2>' + L(['셀프 체크인', 'Self check-in', 'セルフチェックイン', '自助入住']) + '</h2><ol class="steps">' +
      step(['골목으로 들어오세요', 'Enter the alley', '路地に入ってください', '进入小巷'], ['골목에 들어오면 오른쪽에 “herzistay” 간판이 있어요.', 'On your right you’ll see the “herzistay” sign.', '右側に「herzistay」の看板があります。', '右手边可以看到 “herzistay” 招牌。']) +
      step(['B02호를 찾으세요', 'Find unit B02', 'B02号室へ', '找到B02号']) +
      step(['비밀번호 입력 후 * 누르기', 'Enter the code, then press *', '暗証番号を入力して * を押す', '输入密码后按 *'], ['비밀번호 끝에 ‘*’를 꼭 눌러 주세요. 1층에서 계단 한 칸 내려가는 구조예요.', 'Always press ‘*’ at the end. The unit is one step down from the ground floor.', '最後に必ず「*」を押してください。1階から階段を1段下りた位置です。', '密码最后一定要按“*”。房间在一楼往下一个台阶的位置。']) +
      step(['신발은 현관에서 벗어 주세요', 'Shoes off at the entrance', '玄関で靴を脱いでください', '请在玄关脱鞋'], ['실내화는 실내에서만 사용해 주세요.', 'Slippers are for indoor use only.', 'スリッパは室内専用です。', '拖鞋仅限室内使用。']) +
      '</ol><div class="callout"><b>' + L(['비밀번호는 이 앱에 적지 않아요', 'Door codes are never shown in this app', '暗証番号はこのアプリには載せていません', '本应用不显示门锁密码']) + '</b>' + L(['보안을 위해 출입 비밀번호는 체크인 당일 에어비앤비 메시지로만 보내 드려요.', 'For security, the door code is only sent by Airbnb message on check-in day.', '安全のため、暗証番号は当日Airbnbメッセージでのみお送りします。', '为了安全，门锁密码仅在入住当天通过Airbnb消息发送。']) + '</div>' +
      '<h2>' + L(['얼리 체크인', 'Early check-in', 'アーリーチェックイン', '提前入住']) + '</h2><div class="card soft">' +
      L(['당일 청소 상황에 따라 가능 여부가 정해져요. 비용은 30분당 10,000원이고, 최소 9시간 전에 메시지로 문의해 주세요. 공항에 도착하시면 메시지 주세요.', 'Depends on cleaning that day. ₩10,000 per 30 min — please ask by message at least 9 hours ahead, and message us when you land.', '当日の清掃状況によります。30分ごとに10,000ウォン、9時間前までにメッセージでご相談ください。空港に着いたらご連絡ください。', '视当天清洁情况而定。每30分钟10,000韩元，请至少提前9小时发消息询问。到达机场后请给我们发消息。']) + '</div>' +
      '<div class="btns"><a class="btn" href="#wifi">' + L(['와이파이 보기', 'Wi-Fi', 'Wi-Fiを見る', '查看Wi-Fi']) + '</a><a class="btn ghost" href="#contact">' + U('contactHost') + '</a></div>' + footer();
  };

  P.airport = function () {
    return top() + head(['공항에서 오시는 길', 'From the airport', '空港からのアクセス', '从机场出发'], ['인천공항 → 허지스테이', 'Incheon Airport → HerziStay', '仁川空港 → HerziStay', '仁川机场 → HerziStay']) +
      '<figure><img src="images/extra_13.jpeg" alt="6010"><figcaption>' + L(['공항버스 6010번', 'Airport bus 6010', '空港バス6010番', '机场巴士6010路']) + '</figcaption></figure>' +
      '<div class="card"><span class="chip">' + L(['가장 편해요', 'Easiest', 'いちばん楽', '最方便']) + '</span><h3 style="margin-top:8px">' + L(['공항버스 6010번', 'Airport limousine bus 6010', '空港リムジンバス6010番', '机场大巴6010路']) + '</h3>' +
      '<p>' + L(['입국장 정류장에서 6010번 탑승 → 왕십리역에서 하차 → 숙소까지 도보 7~8분(평지).', 'Board bus 6010 at the arrivals-hall bus stop → get off at Wangsimni Station → 7–8 min walk (flat).', '到着ロビーのバス乗り場で6010番に乗車 → 往十里駅で下車 → 徒歩7〜8分（平坦）。', '在到达大厅巴士站乘坐6010路 → 往十里站下车 → 步行7–8分钟（平路）。']) + '</p>' +
      '<div class="kv"><span>' + L(['소요', 'Time', '所要', '用时']) + '</span><b>' + L(['1시간~1시간 30분 (출퇴근 시간 최대 2시간)', '60–90 min (up to 2 h at rush hour)', '1時間〜1時間30分（ラッシュ時は最大2時間）', '1–1.5小时（高峰期最长2小时）']) + '</b></div>' +
      '<div class="kv"><span>' + L(['요금', 'Fare', '料金', '票价']) + '</span><b>' + L(['어른 17,000원 · 어린이 12,000원', 'Adult ₩17,000 · Child ₩12,000', '大人17,000ウォン・子ども12,000ウォン', '成人17,000韩元 · 儿童12,000韩元']) + '</b></div>' +
      '<div class="kv"><span>' + L(['결제', 'Payment', '支払い', '支付']) + '</span><b>' + L(['신용카드 · 현금 (클라이밋카드 불가)', 'Card or cash (Climate Card not accepted)', 'カード・現金（気候同行カード不可）', '信用卡或现金（不可用气候同行卡）']) + '</b></div>' +
      '<p class="note">' + L(['출처: 호스트 안내 메시지(2026). 요금은 바뀔 수 있어요.', 'Source: host messages (2026). Fares may change.', '出典：ホストの案内メッセージ（2026）。料金は変わる場合があります。', '来源：房东消息（2026）。票价可能变动。']) + '</p></div>' +
      '<div class="card"><h3>' + L(['공항철도 + 지하철', 'AREX + subway', '空港鉄道＋地下鉄', '机场快线 + 地铁']) + '</h3><p>' + L(['공항철도(AREX)로 홍대입구역(약 50~60분) → 2호선 환승, 왕십리역(약 20분) → 10번 출구, 도보 약 7분.', 'AREX to Hongik Univ. (50–60 min) → Line 2 to Wangsimni (~20 min) → Exit 10, ~7 min walk.', '空港鉄道で弘大入口（約50〜60分）→ 2号線に乗換え往十里（約20分）→ 10番出口、徒歩約7分。', '乘机场快线到弘大入口站（约50–60分钟）→ 换乘2号线到往十里站（约20分钟）→ 10号出口步行约7分钟。']) + '</p></div>' +
      '<div class="card"><h3>' + L(['택시', 'Taxi', 'タクシー', '出租车']) + '</h3><p>' + L(['짐이 많거나 밤 늦게 도착하면 추천해요. 약 60~80분, 요금 약 6만~9만원(리스팅 안내 기준). 자정 이후에는 대중교통이 끊겨요.', 'Best with lots of luggage or late at night. ~60–80 min, about ₩60,000–90,000 (per listing). Public transport stops after midnight.', '荷物が多い時や深夜到着におすすめ。約60〜80分、約6〜9万ウォン（リスティング記載）。深夜0時以降は公共交通がありません。', '行李多或深夜到达时推荐。约60–80分钟，约6万–9万韩元（房源说明）。午夜后没有公共交通。']) + '</p>' +
      '<a class="btn" href="#taxi">' + U('showTaxi') + '</a></div>' +
      '<figure><img loading="lazy" src="images/extra_12.png" alt="guide"><figcaption>' + L(['인천공항 → 왕십리역 교통 안내 (호스트 제작, 중국어)', 'Incheon → Wangsimni transport guide (by host, Chinese)', '仁川空港→往十里駅 交通案内（ホスト作成・中国語）', '仁川机场→往十里站交通指南（房东制作）']) + '</figcaption></figure>' + footer();
  };

  P.taxi = function () {
    return top() + head(['택시용 주소', 'Address for taxi', 'タクシー用住所', '出租车用地址'], D.ui.showTaxi) +
      '<div class="card soft"><div class="taxi">' + D.stay.addrKo + '</div><p class="sub" style="margin-top:10px">' + D.stay.addrEn + '</p>' +
      '<button class="btn" data-copy="' + esc(D.stay.addrKo) + '">' + U('copyAddr') + '</button></div>' +
      '<p class="note">' + L(['카카오T 앱에 이 주소를 붙여 넣어도 돼요.', 'You can also paste it into the Kakao T app.', 'カカオTアプリに貼り付けてもOKです。', '也可以粘贴到Kakao T App中。']) + '</p>' + footer();
  };

  P.luggage = function () {
    return top() + head(['짐 보관', 'Luggage storage', '荷物預かり', '行李寄存'], ['체크인 전 · 체크아웃 후', 'Before check-in · after check-out', 'チェックイン前・チェックアウト後', '入住前 · 退房后']) +
      '<div class="callout"><b>' + L(['짐 보관 가능해요 (무료)', 'Free luggage storage', '荷物預かり可能（無料）', '可免费寄存行李']) + '</b>' + L(['체크인 전이나 체크아웃 후에 짐을 맡길 수 있어요. 보관 장소는 메시지로 안내해 드려요. 앞 손님이 없으면 일찍 체크인을 도와드리기도 해요.', 'You can leave bags before check-in or after check-out. We’ll tell you where by message. If no guest is before you, we may let you in early.', 'チェックイン前・チェックアウト後に荷物を預けられます。場所はメッセージでご案内します。前のゲストがいなければ早めに入室できることもあります。', '入住前或退房后都可以寄存行李，具体位置会通过消息告知。如果前面没有客人，也可能提前入住。']) + '</div>' +
      '<a class="btn" href="#contact">' + U('contactHost') + '</a>' + footer();
  };

  P.wifi = function () {
    return top() + head(['와이파이', 'Wi-Fi', 'Wi-Fi', 'Wi-Fi'], ['초고속 와이파이', 'High-speed Wi-Fi', '高速Wi-Fi', '高速Wi-Fi']) +
      '<div class="card"><div class="kv"><span>' + L(['네트워크', 'Network', 'ネットワーク', '网络名称']) + '</span><b style="word-break:break-all">' + esc(D.stay.wifi.ssid) + '</b></div>' +
      '<div class="kv"><span>' + L(['비밀번호', 'Password', 'パスワード', '密码']) + '</span><b style="word-break:break-all;font-family:ui-monospace,Consolas,monospace">' + esc(D.stay.wifi.pw) + '</b></div>' +
      '<button class="btn" data-copy="' + esc(D.stay.wifi.pw) + '">' + U('copyPw') + '</button></div>' +
      '<div class="card soft"><b>' + L(['QR코드로도 연결돼요', 'Or scan the QR code', 'QRコードでも接続できます', '也可以扫码连接']) + '</b><p>' + L(['주방 쪽 스위치에 붙은 QR코드를 휴대폰 카메라로 찍으면 바로 연결돼요.', 'Point your phone camera at the QR code on the switch by the kitchen.', 'キッチン側のスイッチに貼ってあるQRコードをカメラで読み取ってください。', '用手机相机扫描厨房开关上的二维码即可连接。']) + '</p></div>' +
      '<div class="callout"><b>' + L(['연결이 안 될 때', 'Trouble connecting?', 'つながらない時', '连不上时']) + '</b>' + L(['휴대폰 와이파이를 껐다 켜 보세요. 그래도 안 되면 메시지 주세요.', 'Toggle Wi-Fi off and on. If it still fails, message us.', 'Wi-Fiを一度オフ・オンしてください。それでもだめならメッセージを。', '请关闭再打开手机Wi-Fi，仍不行请发消息。']) + '</div>' +
      '<div class="btns"><a class="btn" href="#house">' + L(['집 사용법', 'House guide', '使い方', '使用说明']) + '</a><a class="btn ghost" href="#contact">' + U('contactHost') + '</a></div>' + footer();
  };

  P.house = function () {
    function sec(t, body, img) { return '<h2>' + L(t) + '</h2>' + (img ? '<figure><img loading="lazy" src="' + img + '" alt=""></figure>' : '') + '<div class="card">' + body + '</div>'; }
    function kv(k, v) { return '<div class="kv"><span>' + L(k) + '</span><b>' + L(v) + '</b></div>'; }
    return top() + head(['집 사용법', 'House guide', 'お部屋の使い方', '房屋使用说明'], ['난방 · 에어컨 · 주방 · 욕실 · 비품', 'Heating · A/C · kitchen · bathroom · supplies', '暖房・エアコン・キッチン・浴室・備品', '暖气 · 空调 · 厨房 · 浴室 · 用品']) +
      sec(['난방 · 온수', 'Heating & hot water', '暖房・お湯', '暖气 · 热水'],
        '<p>' + L(['바닥 난방이고 기본 온도로 맞춰져 있어요. 보일러 조절기는 큰방 입구에 있어요. 온수는 따로 켜지 않아도 나와요.', 'Underfloor heating, preset to a comfortable temperature. The boiler controller is at the entrance of the large bedroom. Hot water works without switching anything on.', '床暖房で基本温度に設定済みです。ボイラーの調節器は大きい部屋の入口にあります。お湯は操作しなくても出ます。', '地暖已设定为默认温度。锅炉调节器在大卧室门口。热水无需另外开启。']) + '</p>' +
        '<div class="callout" style="margin-bottom:0"><b>' + L(['겨울에는 보일러를 끄지 마세요', 'In winter, don’t turn the boiler off', '冬はボイラーを切らないでください', '冬季请勿关闭锅炉']) + '</b>' + L(['동파 방지를 위해 퇴실하실 때도 꺼 두지 말아 주세요.', 'Please leave it on when you check out, to prevent frozen pipes.', '凍結防止のため、退室時も切らないでください。', '为防止水管冻裂，退房时也请不要关闭。']) + '</div>') +
      sec(['에어컨 · 드라이어', 'A/C & hair dryer', 'エアコン・ドライヤー', '空调 · 吹风机'],
        kv(['에어컨 리모컨', 'A/C remote', 'エアコンのリモコン', '空调遥控器'], ['작은방 커튼 뒤 창틀', 'Small bedroom, window sill behind the curtain', '小さい部屋のカーテン裏の窓枠', '小卧室窗帘后的窗台']) +
        kv(['헤어드라이어', 'Hair dryer', 'ドライヤー', '吹风机'], ['작은방 옷걸이 밑 바구니', 'Basket under the clothes rack in the small bedroom', '小さい部屋のハンガーラック下のかご', '小卧室衣架下的篮子'])) +
      sec(['주방', 'Kitchen', 'キッチン', '厨房'],
        '<p>' + L(['냉장고 · 가스레인지 · 전자레인지 · 커피머신 · 전기 주전자, 수저 · 냄비 · 머그컵 · 와인잔 · 소금 · 설탕 등 기본 식기가 있어요.', 'Fridge, gas stove, microwave, coffee machine, kettle, plus cutlery, pots, mugs, wine glasses, salt and sugar.', '冷蔵庫・ガスコンロ・電子レンジ・コーヒーメーカー・電気ケトル、食器・鍋・マグ・ワイングラス・塩・砂糖など。', '冰箱、燃气灶、微波炉、咖啡机、电热水壶，以及餐具、锅、马克杯、红酒杯、盐、糖等。']) + '</p>' +
        '<div class="callout" style="margin-bottom:0"><b>' + L(['냄새가 강한 요리는 안 돼요', 'No strong-smelling cooking', '匂いの強い料理はご遠慮ください', '请勿烹饪气味浓烈的食物']) + '</b>' + L(['고기 · 생선 · 청국장 등은 실내에서 조리할 수 없어요.', 'Grilling meat or fish, cheonggukjang, etc. is not allowed indoors.', '肉・魚・チョングクチャンなどは室内で調理できません。', '室内禁止烹饪肉、鱼、清麴酱等。']) + '</div>', 'images/kitchen_01.png') +
      sec(['욕실', 'Bathroom', 'バスルーム', '浴室'],
        '<p>' + L(['샴푸 · 컨디셔너 · 바디워시 · 폼클렌저 · 메이크업 리무버 · 치약을 드려요. 일회용품(칫솔 등)은 없으니 챙겨 와 주세요.', 'Shampoo, conditioner, body wash, cleanser, makeup remover and toothpaste provided. No disposables (e.g. toothbrushes) — please bring your own.', 'シャンプー・コンディショナー・ボディソープ・洗顔料・メイク落とし・歯磨き粉があります。使い捨て品（歯ブラシ等）はありません。', '提供洗发水、护发素、沐浴露、洗面奶、卸妆液、牙膏。不提供一次性用品（如牙刷），请自备。']) + '</p>' +
        kv(['수건', 'Towels', 'タオル', '毛巾'], ['1인 2장 + 욕실에 여분 (추가 제공은 어려워요)', '2 per guest + spares in the bathroom (no extra on request)', '1人2枚＋浴室に予備（追加はできません）', '每人2条 + 浴室备用（不额外提供）']) +
        kv(['천장', 'Ceiling', '天井', '天花板'], ['높지 않은 편 (180cm 이상은 주의)', 'On the low side (mind your head if over 180 cm)', 'やや低め（180cm以上の方はご注意）', '偏低（身高180cm以上请注意）']) +
        kv(['샤워 커튼', 'Shower curtain', 'シャワーカーテン', '浴帘'], ['샤워할 때 안쪽으로 넣어 주세요', 'Keep it inside the tub area while showering', 'シャワー時は内側に入れてください', '淋浴时请把浴帘放在里侧']), 'images/cover_09.jpeg') +
      sec(['비품', 'Supplies', '備品', '用品'],
        kv(['있어요', 'Provided', 'あり', '有'], ['헤어드라이어 · 옷걸이 · 여분 베개·담요 · 청소용품 · 커피', 'Hair dryer, hangers, extra pillows & blankets, cleaning supplies, coffee', 'ドライヤー・ハンガー・予備の枕と毛布・掃除用品・コーヒー', '吹风机、衣架、备用枕头和毯子、清洁用品、咖啡']) +
        kv(['없어요', 'Not provided', 'なし', '没有'], ['칫솔 · 변환 어댑터 · 다리미 · 고데기', 'Toothbrush, plug adapter, iron, hair straightener', '歯ブラシ・変換プラグ・アイロン・ヘアアイロン', '牙刷、转换插头、熨斗、卷发棒']) +
        kv(['잠긴 수납장', 'Locked cabinet', '鍵付き収納', '上锁的柜子'], ['비품 보관용이라 열지 않으셔도 돼요', 'Host storage — no need to open', '備品保管用なので開けなくて大丈夫です', '房东储物用，无需打开'])) +
      '<div class="btns"><a class="btn" href="#waste">' + L(['쓰레기 버리기', 'Trash guide', 'ゴミの出し方', '垃圾处理']) + '</a><a class="btn ghost" href="#rules">' + L(['이용 규칙', 'House rules', '利用ルール', '入住规则']) + '</a></div>' + footer();
  };

  P.rules = function () {
    function r(t, d) { return '<div class="kv"><span>' + L(t) + '</span><b>' + L(d) + '</b></div>'; }
    return top() + head(['이용 규칙', 'House rules', '利用ルール', '入住规则'], ['서로 배려하는 조용한 주거 지역이에요', 'A quiet residential area — thank you for your care', '静かな住宅街です。ご配慮ください', '安静的住宅区，请互相体谅']) +
      '<div class="card">' +
      r(['금연', 'No smoking', '禁煙', '禁烟'], ['실내 전체 금연(전자담배 포함). 흡연 시 화재경보기가 울리고 20만원이 청구돼요. 흡연은 1층 바깥에서, 꽁초는 직접 처리해 주세요.', 'No smoking or vaping indoors. The smoke alarm will go off and ₩200,000 will be charged. Smoke outside on the street level and dispose of butts yourself.', '室内全面禁煙（電子タバコ含む）。火災報知器が鳴り、20万ウォンを請求します。喫煙は1階の外で、吸い殻はお持ち帰りください。', '室内全面禁烟（含电子烟）。吸烟会触发火警并收取20万韩元。请在一楼室外吸烟并自行处理烟头。']) +
      r(['인원', 'Guests', '人数', '人数'], ['최대 4명 · 예약 인원 외 출입·숙박 불가', 'Max 4 · only registered guests may enter or stay', '最大4名・予約者以外の出入り・宿泊不可', '最多4人 · 非预订人员不得进入或留宿']) +
      r(['소음', 'Noise', '騒音', '噪音'], ['밤 8시 이후 큰 소리는 자제해 주세요', 'Please keep noise down after 8 PM', '夜8時以降は大きな音を控えてください', '晚上8点后请保持安静']) +
      r(['신발', 'Shoes', '靴', '鞋子'], ['실내에서는 꼭 신발을 벗어 주세요', 'Shoes off indoors', '室内では必ず靴を脱いでください', '室内请务必脱鞋']) +
      r(['요리', 'Cooking', '料理', '烹饪'], ['냄새가 강한 음식(고기·생선·청국장 등) 실내 조리 불가', 'No strong-smelling food (meat, fish, cheonggukjang) indoors', '匂いの強い料理（肉・魚・チョングクチャン等）は不可', '禁止室内烹饪气味浓烈的食物（肉、鱼、清麴酱等）']) +
      r(['반려동물 · 행사', 'Pets · events', 'ペット・イベント', '宠物 · 活动'], ['반려동물 동반 불가 · 파티·이벤트 불가', 'No pets · no parties or events', 'ペット不可・パーティー不可', '禁止携带宠物 · 禁止聚会活动']) +
      r(['파손', 'Damage', '破損', '损坏'], ['시설 파손·분실·심한 오염은 배상 청구될 수 있어요', 'Damage, loss or heavy soiling may be charged', '破損・紛失・ひどい汚れは賠償の対象になります', '设施损坏、丢失或严重污损可能需要赔偿']) +
      '</div><figure><img loading="lazy" src="images/extra_14.png" alt="House rules"><figcaption>' + L(['숙소 이용 규칙 안내문 (호스트 제작)', 'House rules sheet (by host)', '利用ルール案内（ホスト作成）', '入住规则（房东制作）']) + '</figcaption></figure>' +
      '<p class="note">' + L(['출처: 에어비앤비 리스팅 「기타 알아두어야 할 사항」·이용규칙 (2026-12-12)', 'Source: Airbnb listing rules (2026-12-12)', '出典：Airbnbリスティングのルール（2026-12-12）', '来源：Airbnb房源规则（2026-12-12）']) + '</p>' +
      '<div class="btns"><a class="btn" href="#emergency">' + L(['비상 연락처', 'Emergency', '緊急連絡先', '紧急联系']) + '</a><a class="btn ghost" href="#waste">' + L(['쓰레기', 'Trash', 'ゴミ', '垃圾']) + '</a></div>' + footer();
  };

  P.waste = function () {
    return top() + head(['쓰레기 분리수거', 'Trash & recycling', 'ゴミの分別', '垃圾分类'], ['숙소 안에서 나눠 주세요', 'Please sort inside the house', '室内で分別してください', '请在室内分类']) +
      '<div class="card"><div class="kv"><span>' + L(['일반 쓰레기', 'General trash', '一般ゴミ', '一般垃圾']) + '</span><b>' + L(['흰색 봉투', 'White bag', '白い袋', '白色袋子']) + '</b></div>' +
      '<div class="kv"><span>' + L(['음식물', 'Food waste', '生ゴミ', '厨余垃圾']) + '</span><b>' + L(['싱크대 아래 베이지색 통 (뚜껑 닫기)', 'Beige bin under the sink (close the lid)', 'シンク下のベージュの容器（ふたを閉める）', '水槽下方米色桶（盖好盖子）']) + '</b></div>' +
      '<div class="kv"><span>' + L(['여분 봉투', 'Spare bags', '予備の袋', '备用袋子']) + '</span><b>' + L(['가스레인지 아래 서랍', 'Drawer under the gas stove', 'ガスコンロ下の引き出し', '燃气灶下方抽屉']) + '</b></div></div>' +
      '<div class="callout"><b>' + L(['통이 가득 차면', 'When a bag is full', '袋がいっぱいになったら', '袋子装满时']) + '</b>' + L(['흰색 봉투는 문 밖 골목의 주황색 통 옆에 두시고, 음식물 봉투는 주황색 통에 넣어 주세요. 검은 봉투는 수거되지 않아요.', 'Put white bags next to the orange bin in the alley outside, and food-waste bags into the orange bin. Black bags are not collected.', '白い袋は外の路地のオレンジ色の容器の横に、生ゴミ袋はオレンジ色の容器に入れてください。黒い袋は回収されません。', '白色袋子放在门外小巷的橙色桶旁边，厨余袋放进橙色桶里。黑色袋子不会被回收。']) + '</div>' +
      '<div class="card soft"><b>' + L(['퇴실할 때', 'At check-out', '退室時', '退房时']) + '</b><p>' + L(['쓰레기는 그냥 두셔도 돼요. 사용하신 물건은 제자리에 두시면 됩니다.', 'You can leave the trash as it is. Please just put things you used back where they were.', 'ゴミはそのままで大丈夫です。使ったものは元の場所に戻してください。', '垃圾可以直接留下，用过的物品请放回原处即可。']) + '</p></div>' + footer();
  };

  P.checkout = function () {
    return top() + head(['체크아웃', 'Check-out', 'チェックアウト', '退房'], ['오전 11시까지 · 떠나시기 전 확인', 'By 11:00 · before you leave', '午前11時まで・出発前の確認', '上午11点前 · 离开前确认']) +
      '<div class="callout"><b>' + L(['체크아웃은 11:00까지입니다', 'Check-out by 11:00', 'チェックアウトは11:00まで', '请于11:00前退房']) + '</b>' + L(['다음 손님을 위해 시간을 꼭 지켜 주세요.', 'Please be on time for the next guests.', '次のゲストのため時間厳守でお願いします。', '为了下一位客人，请准时退房。']) + '</div>' +
      '<div class="card"><ul class="check">' +
      ['<li>' + L(['사용하신 물건은 제자리에', 'Put things back where they were', '使ったものは元の場所へ', '用过的物品放回原处']) + '</li>',
       '<li>' + L(['쓰레기는 두고 가셔도 돼요', 'Trash can be left behind', 'ゴミは置いていって大丈夫', '垃圾可以留下']) + '</li>',
       '<li>' + L(['조명 · 에어컨 끄기 (겨울엔 보일러는 켜 두기)', 'Lights and A/C off (in winter, leave the boiler on)', '照明・エアコンを消す（冬はボイラーはつけたまま）', '关灯、关空调（冬季锅炉保持开启）']) + '</li>',
       '<li>' + L(['샤워 커튼 · 실내화 제자리에', 'Shower curtain and slippers back in place', 'シャワーカーテン・スリッパを元の場所に', '浴帘、拖鞋放回原处']) + '</li>',
       '<li>' + L(['창문 닫고 문 닫힘 확인', 'Close windows and make sure the door locks', '窓を閉め、ドアの施錠を確認', '关好窗户并确认门已锁好']) + '</li>'].join('') + '</ul></div>' +
      '<a class="feature" href="#luggage"><span class="chip">' + L(['무료', 'Free', '無料', '免费']) + '</span><h3>' + L(['체크아웃 후 짐 보관 가능', 'Luggage storage after check-out', 'チェックアウト後も荷物を預けられます', '退房后可寄存行李']) + '</h3><p>' + L(['비행기 시간까지 짐을 맡기고 가볍게 다니세요. 보관 장소는 메시지로 안내해 드려요.', 'Leave your bags until your flight and explore light. We’ll tell you where by message.', 'フライトまで荷物を預けて身軽に観光を。場所はメッセージでご案内します。', '可寄存到登机前，轻松出游。具体位置会通过消息告知。']) + '</p><span class="go">' + L(['짐 보관 안내 →', 'Luggage info →', '荷物預かり案内 →', '行李寄存说明 →']) + '</span></a>' +
      '<h2>' + L(['레이트 체크아웃', 'Late check-out', 'レイトチェックアウト', '延迟退房']) + '</h2><div class="card soft">' + L(['당일 청소 상황에 따라 가능 여부가 정해져요. 30분당 10,000원이며 최소 9시간 전에 메시지로 문의해 주세요.', 'Depends on cleaning that day. ₩10,000 per 30 min — ask by message at least 9 hours ahead.', '当日の清掃状況によります。30分ごとに10,000ウォン、9時間前までにメッセージでご相談ください。', '视当天清洁情况而定，每30分钟10,000韩元，请至少提前9小时发消息询问。']) + '</div>' +
      '<div class="btns"><a class="btn" href="#luggage">' + L(['짐 보관', 'Luggage', '荷物預かり', '行李寄存']) + '</a><a class="btn ghost" href="#contact">' + U('contactHost') + '</a></div>' + footer();
  };

  P.contact = function () {
    return top() + head(['호스트에게 연락', 'Contact the host', 'ホストへの連絡', '联系房东'], ['에어비앤비 메시지가 가장 빨라요', 'Airbnb messages are fastest', 'Airbnbメッセージが一番早いです', 'Airbnb消息最快']) +
      '<div class="card"><span class="label">' + L(['호스트', 'Host', 'ホスト', '房东']) + '</span><div class="addr-big">Jenny</div><p class="sub">' + L(['슈퍼호스트 · 후기 35개 · 평점 4.91 (2026-12-12 기준)', 'Superhost · 35 reviews · 4.91 rating (as of 2026-12-12)', 'スーパーホスト・レビュー35件・評価4.91（2026-12-12時点）', '超赞房东 · 35条评价 · 评分4.91（截至2026-12-12）']) + '</p>' +
      '<a class="btn" target="_blank" rel="noopener" href="' + D.stay.airbnbMessages + '">' + L(['에어비앤비 메시지 열기', 'Open Airbnb messages', 'Airbnbメッセージを開く', '打开Airbnb消息']) + '</a>' +
      '<p class="note">' + L(['에어비앤비 앱이 있으면 앱에서, 없으면 웹에서 열려요. 로그인한 예약 계정으로 메시지를 보내 주세요.', 'Opens in the Airbnb app if installed, otherwise on the web. Sign in with the account you booked with.', 'Airbnbアプリがあればアプリで、なければWebで開きます。予約したアカウントでログインしてください。', '如已安装Airbnb App会在App中打开，否则在网页打开。请用预订账户登录。']) + '</p></div>' +
      '<div class="card soft"><b>' + L(['문의 전에', 'Before you ask', 'お問い合わせの前に', '咨询前']) + '</b><p>' + L(['자주 묻는 질문에 답이 있을 수 있어요.', 'Your answer may already be in the FAQ.', 'よくある質問に答えがあるかもしれません。', '常见问题中可能已有答案。']) + '</p><a class="btn ghost" href="#faq">FAQ</a></div>' +
      '<h2>' + L(['가까운 병원 · 약국', 'Hospital & pharmacy nearby', '近くの病院・薬局', '附近医院 · 药店']) + '</h2>' +
      D.area.filter(function (p) { return p.id === 'hospital' || p.id === 'pharmacy' || p.id === 'pharmacy2'; }).map(placeCard).join('') +
      '<div class="btns"><a class="btn ghost" href="#emergency">' + L(['비상 연락처', 'Emergency', '緊急連絡先', '紧急联系']) + '</a><a class="btn ghost" target="_blank" rel="noopener" href="' + D.stay.airbnbListing + '">' + L(['리스팅 보기', 'View listing', 'リスティング', '查看房源']) + '</a></div>' + footer();
  };

  P.emergency = function () {
    function e(n, t) { return '<a href="tel:' + n + '"><b>' + n + '</b>' + L(t) + '</a>'; }
    return top() + head(['비상 연락처', 'Emergency', '緊急連絡先', '紧急联系'], ['급한 일은 바로 전화하세요', 'Call right away in an emergency', '緊急時はすぐにお電話を', '紧急情况请立即拨打']) +
      '<div class="emer">' + e('119', ['화재 · 구급', 'Fire · ambulance', '火災・救急', '火警 · 急救']) + e('112', ['경찰', 'Police', '警察', '警察']) +
      e('1330', ['관광 통역 안내 (영·일·중)', 'Tourist hotline (EN/JA/ZH)', '観光通訳案内（英日中）', '旅游翻译热线（英日中）']) + e('1339', ['응급의료 상담', 'Medical advice', '救急医療相談', '急救医疗咨询']) + '</div>' +
      '<h2>' + L(['가까운 병원 · 약국', 'Hospital & pharmacy', '病院・薬局', '医院 · 药店']) + '</h2>' +
      D.area.filter(function (p) { return p.id === 'hospital' || p.id === 'pharmacy' || p.id === 'pharmacy2'; }).map(placeCard).join('') +
      '<p class="note">' + L(['숙소에는 화재경보기와 일산화탄소 경보기, 소화기가 있어요.', 'The stay has a smoke alarm, CO alarm and fire extinguisher.', '火災報知器・一酸化炭素警報器・消火器があります。', '房内配有火灾报警器、一氧化碳报警器和灭火器。']) + '</p>' +
      '<a class="btn" href="#contact">' + U('contactHost') + '</a>' + footer();
  };

  P.faq = function () {
    var qs = FAQ();
    return top() + head(['자주 묻는 질문', 'FAQ', 'よくある質問', '常见问题'], ['게스트가 가장 많이 물어본 것', 'What guests ask most', 'ゲストからよくある質問', '客人最常问的问题']) +
      '<p class="sub">' + L(['질문을 누르면 답이 펼쳐집니다.', 'Tap a question to see the answer.', '質問をタップすると答えが表示されます。', '点击问题查看答案。']) + '</p>' +
      qs.map(function (q) { return '<details class="faq"><summary>' + L(q[0]) + '</summary><div>' + L(q[1]) + '</div></details>'; }).join('') +
      '<p class="sub" style="margin-top:20px">' + L(['여기에 없는 궁금증은 에어비앤비 메시지로 물어봐 주세요.', 'Anything else? Ask us via Airbnb messages.', 'ここにない質問はAirbnbメッセージでどうぞ。', '其他问题请通过Airbnb消息询问。']) + '</p><a class="btn" href="#contact">' + U('contactHost') + '</a>' + footer();
  };

  function FAQ() {
    return [
      [['주소가 어떻게 되나요?', 'What is the address?', '住所は？', '地址是什么？'], [D.stay.addrKo + '<br>' + D.stay.addrEn + '<br>', D.stay.addrEn + '<br>(Korean) ' + D.stay.addrKo, D.stay.addrKo + '<br>' + D.stay.addrEn, D.stay.addrKo + '<br>' + D.stay.addrEn]],
      [['몇 층인가요? 엘리베이터가 있나요?', 'Which floor? Is there an elevator?', '何階ですか？エレベーターは？', '在几楼？有电梯吗？'], ['1층에서 계단 한 칸 내려가는 구조예요. 1층으로 되어 있고 햇빛도 잘 들어요. 엘리베이터는 없지만 계단이 한 칸뿐이라 캐리어 옮기기 편해요.', 'Just one step down from the street — it’s on the ground floor and gets good sunlight. No elevator, but with only one step, suitcases are easy.', '道路から階段を1段下りるだけの1階で、日当たりも良いです。エレベーターはありませんが段差は1段なので荷物も楽です。', '从街面往下只有一个台阶，属于一楼，采光也很好。没有电梯，但只有一个台阶，搬行李很方便。']],
      [['방과 침대, 화장실은 몇 개인가요?', 'How many rooms, beds and bathrooms?', '部屋・ベッド・トイレの数は？', '有几个房间、几张床、几个卫生间？'], ['숙소 전체를 단독으로 쓰세요. 방 2개에 각각 퀸 침대가 하나씩, 화장실 겸 욕실은 1개예요. 최대 4명.', 'The whole home is yours: 2 bedrooms with a queen bed each, and 1 bathroom. Up to 4 guests.', '一棟貸切です。寝室2つにクイーンベッドが各1台、バスルームは1つ。最大4名。', '整套独享：2间卧室各一张大床，1个卫生间。最多4人。']],
      [['체크인·체크아웃 시간은?', 'Check-in / check-out times?', 'チェックイン・アウトの時間は？', '入住和退房时间？'], ['체크인 16:00부터, 체크아웃 11:00까지예요. 셀프 체크인이에요.', 'Check-in from 16:00, check-out by 11:00. Self check-in.', 'チェックイン16:00から、チェックアウト11:00まで。セルフチェックインです。', '16:00起入住，11:00前退房。自助入住。']],
      [['비밀번호는 언제 오나요?', 'When will I get the door code?', '暗証番号はいつ届きますか？', '什么时候收到门锁密码？'], ['체크인 당일 오후 3시 이후에 에어비앤비 메시지로 보내 드려요. 3시가 지나도 못 받으셨으면 메시지 주세요.', 'After 3 PM on check-in day, via Airbnb message. If you haven’t received it by then, message us.', 'チェックイン当日15時以降にAirbnbメッセージでお送りします。届かない場合はご連絡ください。', '入住当天下午3点后通过Airbnb消息发送。若3点后仍未收到请联系我们。']],
      [['얼리 체크인 / 레이트 체크아웃 되나요?', 'Early check-in / late check-out?', 'アーリーチェックイン／レイトチェックアウトは？', '可以提前入住/延迟退房吗？'], ['당일 청소 상황에 따라 가능해요. 30분당 10,000원이고, 최소 9시간 전에 메시지로 문의해 주세요.', 'Possible depending on cleaning. ₩10,000 per 30 min; please ask at least 9 hours ahead.', '清掃状況によって可能です。30分ごとに10,000ウォン、9時間前までにご相談ください。', '视清洁情况而定，每30分钟10,000韩元，请至少提前9小时询问。']],
      [['짐을 맡길 수 있나요?', 'Can I leave my luggage?', '荷物を預けられますか？', '可以寄存行李吗？'], ['네, 무료로 맡길 수 있어요. 장소는 메시지로 안내해 드려요.', 'Yes, free of charge. We’ll tell you where by message.', 'はい、無料で預けられます。場所はメッセージでご案内します。', '可以，免费寄存，具体位置会通过消息告知。']],
      [['와이파이 비밀번호는?', 'Wi-Fi password?', 'Wi-Fiのパスワードは？', 'Wi-Fi密码是什么？'], ['와이파이 화면에서 이름과 비밀번호를 보고 복사할 수 있어요. 주방 쪽 스위치의 QR코드로도 연결돼요.', 'See and copy the network name and password on the Wi-Fi page, or scan the QR code on the switch by the kitchen.', 'Wi-Fi画面でネットワーク名とパスワードを確認・コピーできます。キッチン側スイッチのQRコードでも接続できます。', '在Wi-Fi页面可查看并复制网络名称和密码，也可以扫描厨房开关上的二维码连接。']],
      [['세탁기가 있나요?', 'Is there a washing machine?', '洗濯機はありますか？', '有洗衣机吗？'], ['숙소에는 없고, 걸어서 2~3분 거리에 365 무인빨래방(행당로17길 27)이 있어요. 현금만 돼요(지폐 교환기 있음).', 'Not in the unit. 365 Self Laundry (27 Haengdang-ro 17-gil) is a 2–3 min walk. Cash only (bill changer inside).', '室内にはありません。徒歩2〜3分の365コインランドリー（杏堂路17ギル27）をご利用ください。現金のみ（両替機あり）。', '房内没有，步行2–3分钟有365自助洗衣房（杏堂路17街27），仅限现金（有换钞机）。']],
      [['주차할 수 있나요?', 'Is there parking?', '駐車できますか？', '可以停车吗？'], ['숙소에는 주차가 어려워요. 주변 도로는 단속이 있어서 근처 공영주차장을 이용해 주세요.', 'No parking at the stay. Street parking is enforced — please use a public car park.', '駐車場はありません。路上は取り締まりがあるため公営駐車場をご利用ください。', '住宿无停车位，路边有执法检查，请使用附近公共停车场。']],
      [['수건과 칫솔이 있나요?', 'Towels and toothbrushes?', 'タオルと歯ブラシは？', '有毛巾和牙刷吗？'], ['수건은 1인 2장과 욕실 여분이 있어요. 일회용품을 줄이기 위해 칫솔은 준비하지 않았어요.', '2 towels per guest plus spares. To reduce waste, no toothbrushes are provided.', 'タオルは1人2枚＋予備があります。使い捨て削減のため歯ブラシはありません。', '每人2条毛巾，另有备用。为减少一次性用品，不提供牙刷。']],
      [['공항 픽업이 되나요?', 'Do you offer airport pickup?', '空港送迎はありますか？', '提供机场接送吗？'], ['공항 픽업 서비스는 운영하지 않아요. 공항버스 6010번이 가장 편해요.', 'We don’t offer pickup. Airport bus 6010 is the easiest way.', '送迎はありません。空港バス6010番が一番便利です。', '不提供接机服务，乘坐6010路机场巴士最方便。']],
      [['담배를 피워도 되나요?', 'Can I smoke?', 'タバコは吸えますか？', '可以吸烟吗？'], ['건물 안은 전부 금연이에요. 1층 바깥(골목)에서 피우시고 꽁초는 직접 처리해 주세요.', 'No smoking anywhere inside. Smoke outside in the alley and take your butts with you.', '建物内は全面禁煙です。1階の外（路地）で吸い、吸い殻はご自身で処理してください。', '楼内全面禁烟。请在一楼室外（小巷）吸烟，并自行处理烟头。']],
      [['근처에 마트·편의점이 있나요?', 'Any shops nearby?', '近くにスーパー・コンビニは？', '附近有超市便利店吗？'], ['CU 편의점 도보 1분, 형부네 할인마트 도보 2분이에요(늦은 시간엔 닫아요). 이마트는 왕십리역 건물에 있어요.', 'CU convenience store (1 min), Hyungbune Mart (2 min, closes late evening). E-mart is in Wangsimni Station.', 'コンビニCU徒歩1分、ヒョンブネスーパー徒歩2分（夜遅くは閉店）。イーマートは往十里駅ビルにあります。', 'CU便利店步行1分钟，Hyungbune超市步行2分钟（较晚关门）。易买得在往十里站楼内。']]
    ];
  }

  P.gallery = function () {
    return top() + head(['집 둘러보기', 'Look around', 'お部屋を見る', '房屋一览'], D.ui.tapPhoto) +
      '<div class="gal">' + D.gallery.map(function (g, i) { return '<button data-lb="' + i + '"><img loading="lazy" src="' + g[0] + '" alt="' + esc(L(g[1])) + '"><span>' + L(g[1]) + '</span></button>'; }).join('') + '</div>' +
      '<p class="note">' + L(['방 2개(각 퀸 침대) · 욕실 1개 · 주방 · 식사 공간 · 약 12평', '2 bedrooms (queen each) · 1 bath · kitchen · dining · about 40 m²', '寝室2（各クイーン）・浴室1・キッチン・ダイニング・約40㎡', '2间卧室（各一张大床）· 1个浴室 · 厨房 · 餐区 · 约40㎡']) + '</p>' + footer();
  };

  P.food = function (sub) {
    var cafe = sub === 'cafe';
    var tabs = '<div class="tabs"><a href="#food" class="' + (cafe ? '' : 'on') + '">' + L(['맛집', 'Restaurants', 'グルメ', '餐厅']) + ' ' + D.food.length + '</a><a href="#food/cafe" class="' + (cafe ? 'on' : '') + '">' + L(['카페', 'Cafés', 'カフェ', '咖啡']) + ' ' + D.cafe.length + '</a><a href="#area">' + L(['편의시설', 'Nearby', '周辺施設', '周边设施']) + '</a></div>';
    var list = (cafe ? D.cafe : D.food).slice().sort(function (a, b) { return (b.host ? 1 : 0) - (a.host ? 1 : 0) || a.walk - b.walk; });
    return top() + head(cafe ? ['카페', 'Cafés', 'カフェ', '咖啡馆'] : ['맛집', 'Restaurants', 'グルメ', '美食'], cafe ? ['걸어서 갈 수 있는 카페', 'Cafés within walking distance', '歩いて行けるカフェ', '步行可达的咖啡馆'] : ['호스트 추천 + 평점 좋은 동네 맛집', 'Host picks + well-rated local spots', 'ホストおすすめ＋評価の高い店', '房东推荐 + 高评分本地餐厅']) + tabs +
      '<div class="card tint" style="margin-top:16px"><span class="label" style="color:var(--accent-text)">' + L(['호스트 맛집 목록', 'Host’s list', 'ホストのリスト', '房东清单']) + '</span><p>' + L(['체크인 다음 날 아침에 보내 드리는 호스트 추천 목록이 맨 위에 있어요. 배달도 잘 되는 지역이에요.', 'The host’s list (sent the morning after check-in) is at the top. Delivery apps work well here too.', 'チェックイン翌朝にお送りするホストのリストを上に載せています。デリバリーもよく届く地域です。', '入住次日早上发送的房东推荐清单排在最前面。这里外卖也很方便。']) + '</p><a class="btn sm" style="margin-top:10px" href="#delivery">🛵 ' + L(['배달 주문하기 · 메뉴별 가게', 'Order delivery · find by dish', 'デリバリー注文・メニュー別', '点外卖 · 按菜品找']) + '</a></div>' +
      list.map(placeCard).join('') + '<p class="note">' + U('hoursNote') + ' ' + U('walkNote') + '</p>' + footer();
  };

  P.delivery = function (sub) {
    var X = D.delivery;
    var g0 = X.groups.filter(function (g) { return g.id === sub; })[0];
    var tabs = '<div class="tabs">' + X.groups.map(function (g) { return '<a href="#delivery/' + g.id + '" class="' + (g0 && g0.id === g.id ? 'on' : '') + '">' + g.icon + ' ' + L(g.title) + '</a>'; }).join('') + '</div>';
    var svc = X.services.map(function (s) {
      return '<div class="card"><span class="label" style="color:var(--accent-text)">' + L(s.tag) + '</span><h3 style="margin:4px 0 8px">' + L(s.name) + '</h3><p>' + L(s.desc) + '</p>' +
        '<div class="kv"><span>' + L(['결제', 'Payment', '支払い', '支付']) + '</span><b>' + L(s.pay) + '</b></div>' +
        '<a class="btn" style="margin-top:12px" target="_blank" rel="noopener" href="' + s.url + '">' + L(s.btn) + '</a></div>';
    }).join('');
    var memo = '도착하면 문 앞에 놓아 주세요. B02호는 1층에서 계단 한 칸 아래예요.';
    var addr = '<h2>' + L(['주소 입력', 'Entering the address', '住所の入力', '填写地址']) + '</h2><div class="card">' +
      '<div class="kv"><span>' + L(['도로명 주소', 'Street address', '道路名住所', '道路名地址']) + '</span><b>서울 성동구 왕십리로21길 31-10<br><span style="font-weight:400">31-10 Wangsimni-ro 21-gil, Seongdong-gu, Seoul</span></b></div>' +
      '<div class="kv"><span>' + L(['상세 주소', 'Unit', '詳細住所', '详细地址']) + '</span><b>B02호 (B02)</b></div>' +
      '<div class="kv"><span>' + L(['요청 사항', 'Delivery note', '要望', '备注']) + '</span><b>' + L(['아래 한국어 메모를 복사해 붙여 넣으세요', 'Copy the Korean note below into the request box', '下の韓国語メモをコピーして貼り付けてください', '复制下面的韩语备注粘贴即可']) + '<br><span style="font-weight:400">“' + memo + '”</span></b></div>' +
      '<div class="btns"><button class="btn sm" data-copy="서울 성동구 왕십리로21길 31-10, B02호">' + U('copyAddr') + '</button><button class="btn sm ghost" data-copy="' + esc(memo) + '">' + L(['메모 복사', 'Copy note', 'メモをコピー', '复制备注']) + '</button></div></div>' +
      '<div class="callout"><b>' + L(['비밀번호는 적지 마세요', 'Never write the door code', '暗証番号は書かないでください', '请勿填写门锁密码']) + '</b>' + L(['배달 메모에 출입 비밀번호를 남기지 마세요. 문 앞에서 받으시면 돼요.', 'Don’t put the door code in delivery notes — just collect it at the door.', '配達メモに暗証番号を書かないでください。ドアの前で受け取ってください。', '请不要在外卖备注中填写门锁密码，在门口取餐即可。']) + '</div>';
    var picks = (g0 ? [g0] : X.groups).map(function (g) {
      return '<h2>' + g.icon + ' ' + L(g.title) + '</h2><p class="sub">' + L(g.intro) + '</p>' + g.items.map(placeCard).join('');
    }).join('');
    return top() + head(['음식 배달 · 메뉴 찾기', 'Food delivery & what to eat', 'フードデリバリー・メニュー探し', '外卖 · 找美食'], ['영어로 주문하는 배달 2곳 · 치즈갈비 · 낙지볶음 · 치킨', 'Order in English · cheese galbi · spicy octopus · chicken', '英語で注文できる2社・チーズカルビ・ナクチ・チキン', '英文点外卖 · 芝士排骨 · 辣炒章鱼 · 炸鸡']) +
      (g0 ? '' : '<h2>' + L(['주문은 이 두 곳에서', 'Order from these two', '注文はこの2か所で', '在这两个平台下单']) + '</h2><p class="sub">' + L(['한국 배달 앱(배민·쿠팡이츠)은 대부분 한국 휴대폰 번호 인증이 필요해서, 외국 손님은 아래 두 곳이 편해요. 주소를 넣으면 배달 가능한 식당이 나와요.', 'Korean apps (Baemin, Coupang Eats) usually need a Korean phone number, so these two are easier for visitors. Enter the address to see restaurants that deliver.', '韓国のアプリ（ペミン・クーパンイーツ）はたいてい韓国の電話番号認証が必要なので、こちらの2つが便利です。住所を入れると配達できる店が表示されます。', '韩国App（配民、Coupang Eats）通常需要韩国手机号验证，外国客人用下面两个更方便。输入地址即可看到可配送的餐厅。']) + '</p>' + svc + addr) +
      '<h2 style="margin-top:28px">' + L(['먹고 싶은 메뉴로 찾기', 'Find by dish', '食べたいメニューで探す', '按菜品找']) + '</h2>' + tabs +
      '<p class="sub" style="margin-top:12px">' + L(['걸어갈 수 있는 가게예요. 배달 여부는 가게마다 달라서, 배달 서비스에서 가게 이름으로 찾아보거나 직접 가서 드시거나 포장(테이크아웃)해 오세요.', 'All within walking distance. Delivery varies by shop — search the name in a delivery service, eat in, or get it to go.', '歩いて行ける店です。配達の可否は店によるので、デリバリーで店名を検索するか、店で食べるかテイクアウトしてください。', '都在步行范围内。是否外送因店而异，可在外卖平台搜索店名，或到店用餐、打包带走。']) + '</p>' +
      picks + (g0 ? '<a class="btn ghost" href="#delivery">' + L(['배달 주문 방법 보기', 'How to order delivery', '配達の注文方法', '查看外卖下单方法']) + '</a>' : '') +
      '<h2>' + L(['주문이 어려우시면', 'If ordering is tricky', '注文が難しい時は', '下单有困难时']) + '</h2><div class="card soft"><p>' + L(['메시지로 알려 주세요. 함께 방법을 찾아 드릴게요. 걸어서 1분 거리 CU 편의점에서 바로 먹을 것도 살 수 있어요.', 'Message us and we’ll help. The CU convenience store a minute away has ready-to-eat food too.', 'メッセージでお知らせください。一緒に方法を探します。徒歩1分のコンビニCUでもすぐ食べられるものが買えます。', '请给我们发消息，我们一起想办法。步行1分钟的CU便利店也能买到即食食品。']) + '</p>' +
      '<div class="btns"><a class="btn sm" href="#contact">' + U('contactHost') + '</a><a class="btn sm ghost" href="#food">' + L(['동네 맛집 보기', 'Local restaurants', '近所のグルメ', '附近美食']) + '</a></div></div>' +
      '<p class="note">' + L(['가게 메뉴·가격·영업시간은 카카오맵 기준(2026-12-16 확인)이라 바뀔 수 있어요. 도보 시간은 지도상 거리로 계산한 대략값이에요. 배달 서비스 정보는 각 사이트 안내 기준이에요.', 'Menus, prices and hours are from Kakao Map (checked 2026-12-16) and may change. Walking times are estimates. Delivery-service details are from each company’s site.', 'メニュー・価格・営業時間はカカオマップ基準（2026-12-16確認）で変わる場合があります。徒歩時間は目安です。', '菜单、价格、营业时间以Kakao地图为准（2026-12-16确认），可能变动。步行时间为估算。']) + '</p>' + footer();
  };

  P.area = function () {
    return top() + head(['편의시설', 'Nearby essentials', '周辺施設', '周边设施'], ['편의점 · 마트 · 빨래방 · 약국 · 병원', 'Stores · laundry · pharmacy · hospital', 'コンビニ・スーパー・コインランドリー・薬局・病院', '便利店 · 超市 · 洗衣房 · 药店 · 医院']) +
      '<h2>' + L(['교통', 'Transport', '交通', '交通']) + '</h2><div class="card">' +
      '<div class="kv"><span>' + L(['왕십리역', 'Wangsimni Stn.', '往十里駅', '往十里站']) + '</span><b>' + L(['10번 출구 도보 6~7분 · 2·5호선 · 수인분당 · 경의중앙', 'Exit 10 · 6–7 min · Lines 2, 5, Suin-Bundang, Gyeongui-Jungang', '10番出口 徒歩6〜7分・2/5号線・水仁盆唐・京義中央', '10号出口步行6–7分钟 · 2/5号线 · 水仁盆唐 · 京义中央']) + '</b></div>' +
      '<div class="kv"><span>' + L(['행당역', 'Haengdang Stn.', '杏堂駅', '杏堂站']) + '</span><b>' + L(['2번 출구 도보 9분 · 5호선', 'Exit 2 · 9 min · Line 5', '2番出口 徒歩9分・5号線', '2号出口步行9分钟 · 5号线']) + '</b></div>' +
      '<div class="kv"><span>' + L(['공항버스', 'Airport bus', '空港バス', '机场巴士']) + '</span><b>' + L(['6010번 왕십리역 정류장 · 도보 7~8분', 'No. 6010, Wangsimni Stn. stop · 7–8 min', '6010番 往十里駅バス停・徒歩7〜8分', '6010路 往十里站站点 · 步行7–8分钟']) + '</b></div>' +
      '<div class="btns"><a class="btn sm ghost" target="_blank" rel="noopener" href="' + naverUrl('왕십리역') + '">' + U('naver') + '</a><a class="btn sm ghost" href="#airport">' + L(['공항버스 안내', 'Airport bus', '空港バス案内', '机场巴士']) + '</a></div></div>' +
      '<h2>' + L(['생활', 'Daily needs', '生活', '生活']) + '</h2>' +
      D.area.slice().sort(function (a, b) { return a.walk - b.walk; }).map(placeCard).join('') +
      '<p class="note">' + U('hoursNote') + ' ' + U('walkNote') + '</p>' + footer();
  };

  P.tour = function () {
    return top() + head(['관광', 'Sightseeing', '観光', '观光'], ['왕십리에서 가기 좋은 곳 14곳', '14 places that are easy from Wangsimni', '往十里から行きやすい14か所', '从往十里出发方便到达的14个地方']) +
      seasonalBlock() +
      (seasonOn() ? '<h2>' + L(['언제 가도 좋은 곳', 'Year-round favourites', 'いつでもおすすめ', '四季皆宜']) + '</h2>' : '') +
      D.tour.map(tourCard).join('') +
      '<p class="note">' + L(['이동 시간은 왕십리역 기준 노선·정거장 수로 계산한 대략값이에요(숙소→역 도보 7분 포함). 출발 전에 지도 앱에서 확인해 주세요. 장소 정보: 카카오맵, 2026-12-12 확인.', 'Travel times are estimates from Wangsimni Station by line and number of stops (incl. 7-min walk to the station). Please check a map app before you go. Place data: Kakao Map, checked 2026-12-12.', '所要時間は往十里駅からの路線・駅数による目安です（宿→駅の徒歩7分を含む）。出発前に地図アプリでご確認ください。情報：カカオマップ（2026-12-12確認）。', '交通时间根据往十里站出发的线路和站数估算（含住宿到车站步行7分钟），出发前请在地图App确认。地点信息：Kakao地图，2026-12-12确认。']) + '</p>' + footer();
  };

  P.around = function () {
    return top() + head(['맛집 · 관광', 'Eat & See', 'グルメ・観光', '美食 · 观光'], ['동네 맛집부터 서울 명소까지', 'From neighbourhood eats to Seoul highlights', '近所のグルメからソウルの名所まで', '从社区美食到首尔名胜']) +
      '<div class="guide-grid">' +
      gcard('#food', I.food, ['맛집', 'Restaurants', 'グルメ', '美食'], [D.food.length + '곳 · 호스트 추천', D.food.length + ' places · host picks', D.food.length + '軒・ホストおすすめ', D.food.length + '家 · 房东推荐']) +
      gcard('#food/cafe', I.cafe, ['카페', 'Cafés', 'カフェ', '咖啡'], [D.cafe.length + '곳 · 도보권', D.cafe.length + ' cafés nearby', D.cafe.length + '軒・徒歩圏', D.cafe.length + '家 · 步行可达']) +
      gcard('#delivery', I.scooter, ['음식 배달', 'Food delivery', 'デリバリー', '外卖'], ['영어 주문 · 메뉴별 가게', 'Order in English · by dish', '英語で注文・メニュー別', '英文下单 · 按菜品']) +
      gcard('#tour', I.map, ['관광', 'Sightseeing', '観光', '观光'], [D.tour.length + '곳 · 가는 법', D.tour.length + ' places · directions', D.tour.length + 'か所・行き方', D.tour.length + '处 · 交通方式']) +
      gcard('#area', I.shop, ['편의시설', 'Nearby', '周辺施設', '周边设施'], ['편의점 · 빨래방 · 약국', 'Stores · laundry · pharmacy', 'コンビニ・ランドリー・薬局', '便利店 · 洗衣 · 药店']) +
      '</div>' + footer();
  };

  P.guide = function () {
    return top() + head(['가이드', 'Guide', 'ガイド', '指南'], ['허지스테이 이용 안내 전체', 'Everything about your stay', 'HerziStayご利用案内のすべて', 'HerziStay 全部入住指南']) +
      '<h2>' + L(['도착하면', 'Arriving', '到着したら', '到达时']) + '</h2><div class="guide-grid">' +
      gcard('#arrive', I.door, ['체크인 안내', 'Check-in', 'チェックイン案内', '入住指南'], ['셀프 체크인 · 오는 길', 'Self check-in · directions', 'セルフチェックイン・行き方', '自助入住 · 路线']) +
      gcard('#airport', I.plane, ['공항에서 오는 길', 'From the airport', '空港から', '从机场出发'], ['공항버스 6010 · 공항철도', 'Bus 6010 · AREX', '空港バス6010・空港鉄道', '6010路 · 机场快线']) +
      gcard('#luggage', I.bag, ['짐 보관', 'Luggage', '荷物預かり', '行李寄存'], ['체크인 전 · 후', 'Before / after', '前・後', '入住前/退房后']) +
      gcard('#wifi', I.wifi, ['와이파이', 'Wi-Fi', 'Wi-Fi', 'Wi-Fi'], ['이름 · 비밀번호 복사', 'Name · copy password', '名前・パスワードコピー', '名称 · 复制密码']) +
      '</div><h2>' + L(['머무는 동안', 'During your stay', '滞在中', '入住期间']) + '</h2><div class="guide-grid">' +
      gcard('#gallery', I.image, ['집 둘러보기', 'Look around', 'お部屋を見る', '房屋一览'], ['사진 ' + D.gallery.length + '장', D.gallery.length + ' photos', '写真' + D.gallery.length + '枚', D.gallery.length + '张照片']) +
      gcard('#house', I.home, ['집 사용법', 'House guide', '使い方', '使用说明'], ['난방 · 에어컨 · 주방 · 욕실', 'Heating · A/C · kitchen · bath', '暖房・エアコン・キッチン・浴室', '暖气 · 空调 · 厨房 · 浴室']) +
      gcard('#rules', I.rules, ['이용 규칙', 'House rules', '利用ルール', '入住规则'], ['금연 · 밤 8시 이후 정숙', 'No smoking · quiet after 8 PM', '禁煙・夜8時以降は静かに', '禁烟 · 晚8点后保持安静']) +
      gcard('#waste', I.trash, ['쓰레기', 'Trash', 'ゴミ', '垃圾'], ['흰 봉투 · 음식물 통', 'White bag · food bin', '白い袋・生ゴミ容器', '白色袋 · 厨余桶']) +
      gcard('#food', I.food, ['맛집 · 카페', 'Food & cafés', 'グルメ・カフェ', '美食 · 咖啡'], ['호스트 추천', 'Host picks', 'ホストおすすめ', '房东推荐']) +
      gcard('#delivery', I.scooter, ['음식 배달', 'Food delivery', 'デリバリー', '外卖'], ['영어로 주문하기', 'Order in English', '英語で注文', '英文下单']) +
      gcard('#area', I.shop, ['편의시설', 'Nearby', '周辺施設', '周边设施'], ['편의점 · 빨래방 · 약국', 'Stores · laundry · pharmacy', 'コンビニ・ランドリー・薬局', '便利店 · 洗衣 · 药店']) +
      gcard('#tour', I.map, ['관광', 'Sightseeing', '観光', '观光'], ['14곳 · 가는 법', '14 places', '14か所', '14处']) +
      '</div><h2>' + L(['떠나실 때 · 도움이 필요할 때', 'Leaving · need help', '出発時・困った時', '离开时 · 需要帮助时']) + '</h2><div class="guide-grid">' +
      gcard('#checkout', I.out, ['체크아웃', 'Check-out', 'チェックアウト', '退房'], ['11:00까지', 'By 11:00', '11:00まで', '11:00前']) +
      gcard('#faq', I.q, ['자주 묻는 질문', 'FAQ', 'よくある質問', '常见问题'], ['14가지', '14 answers', '14項目', '14个问题']) +
      gcard('#contact', I.chat, ['호스트에게 연락', 'Contact host', 'ホストへ連絡', '联系房东'], ['에어비앤비 메시지', 'Airbnb messages', 'Airbnbメッセージ', 'Airbnb消息']) +
      gcard('#emergency', I.sos, ['비상 연락처', 'Emergency', '緊急連絡先', '紧急联系'], ['119 · 112 · 1330', '119 · 112 · 1330', '119・112・1330', '119 · 112 · 1330']) +
      '</div>' + footer();
  };

  P.credits = function () {
    return top() + head(['사진 출처', 'Photo credits', '写真クレジット', '图片来源'], ['', '', '', '']) +
      '<div class="card"><p>' + L(['숙소 사진과 일부 관광 사진(청계천, 경복궁, 북촌, N서울타워, 꽃밭), 공항버스·올리브영 사진은 호스트가 에어비앤비 리스팅에 올린 사진이에요.', 'Photos of the stay and some sightseeing photos (Cheonggyecheon, Gyeongbokgung, Bukchon, N Seoul Tower, flowers), plus the airport bus and Olive Young, are from the host’s Airbnb listing.', '宿の写真と一部の観光写真（清渓川、景福宮、北村、Nソウルタワー、花畑）、空港バス・オリーブヤングはホストのAirbnbリスティング掲載写真です。', '房屋照片及部分景点照片（清溪川、景福宫、北村、N首尔塔、花海）以及机场巴士、Olive Young照片来自房东的Airbnb房源。']) + '</p><p>' + L(['맛집·카페·생활시설 카드에 「예시 사진」이라고 적힌 사진은 음식·업종을 보여 주는 참고 사진이고, 그 가게의 실제 사진은 아니에요.', 'Photos marked “Sample photo” on restaurant, café and shop cards illustrate the type of food or store — they are not photos of that actual place.', '「イメージ写真」と表示された写真は料理・業種のイメージで、そのお店の実際の写真ではありません。', '标有“示意图”的照片仅用于展示菜品或店铺类型，并非该店的实拍照片。']) + '</p></div>' +
      '<h2>' + L(['12월 추천 · 홈 카드 사진', 'December picks & home cards', '12月のおすすめ・ホームカード', '12月推荐 · 首页卡片']) + '</h2>' + (D.seasonCredits || []).map(function (c) { return '<a class="result" target="_blank" rel="noopener" href="' + c[3] + '"><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + ' · ' + esc(c[2]) + '</span></a>'; }).join('') +
      '<p class="note">' + L(['위키미디어 커먼즈 사진이에요. 화면에 맞게 자르고 크기만 줄였어요. 광화문 사진은 서울관광재단 공공누리 제1유형, 신세계 사진은 퍼블릭 도메인이에요. 행사 사진은 예전 해 모습이라 올해와 다를 수 있어요.', 'From Wikimedia Commons, cropped and resized only. Gwanghwamun photo: Seoul Tourism Organization, KOGL Type 1; Shinsegae photo: public domain. Event photos are from past years.', 'ウィキメディア・コモンズの写真です（トリミング・縮小のみ）。光化門はソウル観光財団（公共ヌリ第1類型）、新世界はパブリックドメイン。行事の写真は過去の年のものです。', '图片来自维基共享资源，仅裁剪和缩小。光化门照片：首尔观光财团（公共Nuri第1类型）；新世界照片：公有领域。活动照片为往年拍摄。']) + '</p>' +
      '<h2>Wikimedia Commons</h2>' + D.credits.map(function (c) { return '<a class="result" target="_blank" rel="noopener" href="' + c[3] + '"><b>' + esc(c[0]) + '</b><span>' + esc(c[1]) + ' · ' + esc(c[2]) + '</span></a>'; }).join('') +
      '<p class="note">' + L(['각 사진은 원 저작자와 라이선스(CC BY / CC BY-SA / CC0)에 따라 사용했어요. 링크를 누르면 원본 페이지가 열려요. 사진 크기만 줄였어요.', 'Each photo is used under its author’s licence (CC BY / CC BY-SA / CC0); tap to open the source page. Images were only resized.', '各写真は作者のライセンス（CC BY / CC BY-SA / CC0）に従って使用しています。サイズのみ変更。', '各图片均按原作者许可（CC BY / CC BY-SA / CC0）使用，仅调整了尺寸。']) + '</p>' + footer();
  };

  P.search = function () {
    return top() + '<h1 class="page">' + U('searchPh') + '</h1><input class="search-box" id="q" type="search" placeholder="' + esc(U('searchPh')) + '" autocomplete="off">' +
      '<div id="res"><p class="label" style="margin-top:18px">' + U('popular') + '</p><div class="pills">' +
      [['와이파이', 'Wi-Fi', 'Wi-Fi', 'Wi-Fi'], ['체크인', 'Check-in', 'チェックイン', '入住'], ['체크아웃', 'Check-out', 'チェックアウト', '退房'], ['쓰레기', 'Trash', 'ゴミ', '垃圾'], ['빨래방', 'Laundry', 'ランドリー', '洗衣'], ['공항버스', 'Airport', '空港', '机场'], ['배달', 'Delivery', 'デリバリー', '外卖'], ['곱창', 'Gopchang', 'ホルモン', '烤肠'], ['약국', 'Pharmacy', '薬局', '药店']]
        .map(function (w) { return '<button data-q="' + esc(L(w)) + '">' + L(w) + '</button>'; }).join('') + '</div></div>';
  };

  /* ---------- pieces ---------- */
  function top(overlay) {
    var r = route().page;
    var back = r === 'home' ? '' : '<button class="btn-sq" data-back>' + U('back') + '</button>';
    return '<div class="top' + (overlay ? ' overlay' : '') + '">' + back + '<span class="sp"></span>' +
      '<a class="btn-sq" href="#search" aria-label="' + esc(U('search')) + '">' + I.search + '</a>' +
      '<div class="lang"><button class="btn-sq" data-langbtn aria-haspopup="menu" aria-label="Language">' + GLOBE + FLAGS[lang] + '</button><div class="lang-menu" role="menu">' +
      LANGS.map(function (l, i) { return '<button role="menuitemradio" aria-checked="' + (l === lang) + '" data-lang="' + l + '">' + D.ui.langName[i] + '</button>'; }).join('') + '</div></div></div>';
  }
  function head(t, s) { return '<h1 class="page">' + L(t) + '</h1>' + (L(s) ? '<p class="sub">' + L(s) + '</p>' : ''); }
  function situ(h, ic, t, s) { return '<a href="' + h + '"><span class="ic">' + ic + '</span><span><b>' + L(t) + '</b><span>' + L(s) + '</span></span><span class="arr">→</span></a>'; }
  function tile(h, ic, t) { return '<a class="tile" href="' + h + '">' + ic + '<b>' + L(t) + '</b></a>'; }
  function gcard(h, ic, t, s) { return '<a class="gcard" href="' + h + '"><span class="arr">→</span><span class="ic">' + ic + '</span><b>' + L(t) + '</b><span>' + L(s) + '</span></a>'; }
  function step(t, d) { return '<li><b>' + L(t) + '</b>' + (d ? '<span>' + L(d) + '</span>' : '') + '</li>'; }
  function addrCard() {
    return '<div class="card"><span class="label">' + L(['주소', 'Address', '住所', '地址']) + '</span><div class="addr-big">' + D.stay.addrKo + '</div>' +
      '<p class="sub" style="margin:0 0 6px">' + D.stay.addrEn + ' · ' + D.stay.zip + '</p>' +
      '<p class="sub">' + L(['택시를 타실 때 기사님께 이 한글 주소를 보여 주세요.', 'Show this Korean address to your taxi driver.', 'タクシーではこの韓国語の住所を見せてください。', '乘出租车时请向司机出示这个韩文地址。']) + '</p>' +
      '<button class="btn" data-copy="' + esc(D.stay.addrKo) + '">' + U('copyAddr') + '</button>' +
      '<div class="btns"><a class="btn ghost" target="_blank" rel="noopener" href="' + D.stay.naverShare + '">' + U('naver') + '</a><a class="btn ghost" target="_blank" rel="noopener" href="' + D.stay.googleShare + '">' + U('google') + '</a></div>' +
      '<a class="btn ghost" style="margin-top:10px" href="#taxi">' + U('showTaxi') + '</a></div>';
  }
  function photoBlock(p) {
    if (!p.photo) return '';
    return '<div class="ph"><img loading="lazy" src="' + p.photo + '" alt="' + esc(L(p.name)) + '">' + (p.example ? '<span class="ex">' + U('example') + '</span>' : '') + '</div>';
  }
  function placeCard(p) {
    return '<div class="place">' + photoBlock(p) + '<div class="in">' +
      '<div class="badges">' + (p.host ? '<span class="chip warm">★ ' + U('hostPick') + '</span>' : '') + '<span class="chip">' + U('walk') + ' ' + U('approx') + ' ' + p.walk + U('min') + '</span></div>' +
      '<h3>' + esc(L(p.name)) + '</h3>' + (lang !== 'ko' ? '<div class="meta">' + esc(p.nameKo) + '</div>' : '') +
      '<div class="meta">' + L(p.type) + (p.rating ? ' · ★ ' + p.rating : '') + '</div>' +
      '<p>' + L(p.desc) + '</p>' +
      (p.menu ? '<div class="row"><span>' + L(['메뉴', 'Menu', 'メニュー', '菜单']) + '</span><span>' + L(p.menu) + '</span></div>' : '') +
      '<div class="row"><span>' + U('hours') + '</span><span>' + L(p.hours) + '</span></div>' +
      (p.tel ? '<div class="row"><span>' + U('phone') + '</span><span><a href="tel:' + p.tel.replace(/[^0-9+]/g, '') + '" style="color:var(--accent-text);font-weight:700">' + p.tel + '</a></span></div>' : '') +
      '<div class="btns' + (p.tel ? ' three' : '') + '">' + (p.tel ? '<a class="btn sm" href="tel:' + p.tel.replace(/[^0-9+]/g, '') + '">' + U('call') + '</a>' : '') + '<a class="btn sm' + (p.tel ? ' ghost' : '') + '" target="_blank" rel="noopener" href="' + naverUrl(p.nameKo) + '">' + U('naver') + '</a><a class="btn sm ghost" target="_blank" rel="noopener" href="' + googleUrl(p) + '">' + U('google') + '</a></div></div></div>';
  }
  function tourCard(p) {
    return '<div class="place">' + photoBlock(p) + '<div class="in">' +
      '<h3>' + esc(L(p.name)) + '</h3>' + (lang !== 'ko' ? '<div class="meta">' + esc(p.nameKo) + '</div>' : '') +
      '<p>' + L(p.desc) + '</p><div class="row"><span>' + L(['가는 법', 'Route', '行き方', '路线']) + '</span><span>' + L(p.route) + '</span></div>' +
      '<div class="btns"><a class="btn sm" target="_blank" rel="noopener" href="' + naverUrl(p.nameKo) + '">' + U('naver') + '</a><a class="btn sm ghost" target="_blank" rel="noopener" href="' + googleUrl(p) + '">' + U('google') + '</a></div></div></div>';
  }
  /* 시즌 추천 (data.js seasonal) — showUntil 지나면 자동 숨김 */
  var SI = {
    gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/>',
    lantern: '<path d="M12 2v3M9 5h6M7 9c0-2 2-4 5-4s5 2 5 4v6c0 2-2 4-5 4s-5-2-5-4zM7 12h10M10 19v2h4v-2"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    skate: '<path d="M6 3h5v8l6 2c2 .6 3 2 3 4H6zM4 21h16M8 21v-4M16 21v-4"/>',
    screen: '<path d="M3 4h18v12H3zM8 20h8M12 16v4M10 8l5 2-5 2z"/>',
    tree: '<path d="M12 2l4 6h-2l4 6h-3l3 5H6l3-5H6l4-6H8zM12 19v3"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0M12 3v2"/>'
  };
  function featPh(src, cr) { return src ? '<span class="fph"><img src="' + src + '" alt=""><span class="cr">' + L(['사진', 'Photo', '写真', '图片']) + ': ' + esc(cr) + '</span></span>' : ''; }
  function seasonOn() { var z = D.seasonal; return !!(z && z.items && z.items.length && (!z.showUntil || new Date().toISOString().slice(0, 10) <= z.showUntil)); }
  function seasonCard(p) {
    return '<div class="place season">' + (p.photo ? '<div class="ph"><img loading="lazy" src="' + p.photo + '" alt="' + esc(L(p.name)) + '"><span class="cr">' + L(['사진', 'Photo', '写真', '图片']) + ': ' + esc(p.credit) + '</span></div>' : '') + '<div class="in"><div class="shead"><span class="sic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">' + (SI[p.icon] || SI.spark) + '</svg></span><div>' +
      '<h3>' + esc(L(p.name)) + '</h3>' + (lang !== 'ko' ? '<div class="meta">' + esc(p.nameKo) + '</div>' : '') + '</div></div>' +
      '<p>' + L(p.desc) + '</p>' +
      '<div class="row"><span>' + L(['언제', 'When', '期間', '时间']) + '</span><span>' + L(p.when) + '</span></div>' +
      '<div class="row"><span>' + L(['가는 법', 'Route', '行き方', '路线']) + '</span><span>' + L(p.route) + '</span></div>' +
      '<div class="btns"><a class="btn sm" target="_blank" rel="noopener" href="' + naverUrl(p.nameKo) + '">' + U('naver') + '</a><a class="btn sm ghost" target="_blank" rel="noopener" href="' + googleUrl(p) + '">' + U('google') + '</a></div>' +
      '<a class="src" target="_blank" rel="noopener" href="' + p.src + '">' + L(['행사 안내 보기', 'Event info', 'イベント情報', '活动信息']) + ' ↗</a></div></div>';
  }
  function seasonalBlock() {
    if (!seasonOn()) return '';
    var z = D.seasonal;
    return '<section class="seasonal"><span class="chip warm">❄ ' + L(['기간 한정', 'Limited time', '期間限定', '限时']) + '</span><h2>' + L(z.title) + '</h2><p class="sub">' + L(z.sub) + '</p>' +
      z.items.map(seasonCard).join('') +
      '<p class="note">' + L(['기간·시간은 2026-12-16에 공식 안내·보도로 확인했어요. 날씨나 현장 사정으로 바뀔 수 있으니 가기 전에 행사 안내를 한 번 더 봐 주세요. 이동 시간은 대략값이에요.', 'Dates and hours checked on 2026-12-16 from official notices and news. They can change with weather, so please check the event info before you go. Travel times are estimates.', '期間・時間は2026-12-16に公式案内・報道で確認しました。天候などで変わることがあるので、出かける前にもう一度ご確認ください。所要時間は目安です。', '日期和时间于2026-12-16根据官方公告和新闻确认，可能因天气等变动，出发前请再看一下活动信息。交通时间为估算。']) + '</p></section>';
  }
  function footer() {
    return '<footer>© 2026 HerziStay · ' + L(['허지스테이 게스트 가이드', 'Guest guide', 'ゲストガイド', '住客指南']) + ' · <a href="#credits">' + U('photoCredits') + '</a></footer>';
  }

  /* ---------- search ---------- */
  function searchIndex() {
    var idx = [];
    var pages = [['arrive', ['체크인 안내 비밀번호 주소 오는 길', 'check-in door code address directions', 'チェックイン 暗証番号 住所 行き方', '入住 密码 地址 路线']], ['airport', ['공항 공항버스 6010 공항철도 택시', 'airport bus 6010 AREX taxi', '空港 バス 6010 空港鉄道 タクシー', '机场 巴士 6010 机场快线 出租车']], ['wifi', ['와이파이 인터넷 QR', 'wifi internet QR', 'Wi-Fi インターネット QR', 'Wi-Fi 网络 二维码']], ['house', ['보일러 난방 온수 에어컨 드라이어 주방 욕실 수건 칫솔 비품', 'boiler heating hot water A/C hair dryer kitchen bathroom towel toothbrush', 'ボイラー 暖房 お湯 エアコン ドライヤー キッチン 浴室 タオル 歯ブラシ', '锅炉 暖气 热水 空调 吹风机 厨房 浴室 毛巾 牙刷']], ['rules', ['규칙 금연 흡연 소음 신발', 'rules smoking noise shoes', 'ルール 禁煙 喫煙 騒音 靴', '规则 禁烟 吸烟 噪音 鞋']], ['waste', ['쓰레기 분리수거 음식물', 'trash garbage recycling food waste', 'ゴミ 分別 生ゴミ', '垃圾 分类 厨余']], ['checkout', ['체크아웃 퇴실 레이트', 'check-out late', 'チェックアウト レイト', '退房 延迟']], ['luggage', ['짐 보관 캐리어', 'luggage bags storage', '荷物 預かり', '行李 寄存']], ['emergency', ['비상 병원 경찰 119 약국', 'emergency hospital police 119 pharmacy', '緊急 病院 警察 119 薬局', '紧急 医院 警察 119 药店']], ['contact', ['연락 호스트 메시지', 'contact host message', '連絡 ホスト メッセージ', '联系 房东 消息']], ['area', ['편의점 마트 빨래방 세탁 약국 이마트 올리브영 다이소', 'convenience store supermarket laundry pharmacy emart olive young daiso', 'コンビニ スーパー ランドリー 洗濯 薬局', '便利店 超市 洗衣 药店']], ['delivery', ['배달 배민 쿠팡이츠 코리아오더 셔틀 치즈갈비 치즈닭갈비 등갈비 낙지 낙지볶음 쭈꾸미 치킨 통닭 야식', 'delivery order food koreaorder shuttle cheese galbi dakgalbi ribs octopus nakji chicken late night', 'デリバリー 出前 チーズカルビ タッカルビ タコ ナクチ チキン 夜食', '外卖 送餐 芝士排骨 辣炒鸡排 章鱼 炸鸡 夜宵']], ['food', ['맛집 식당 고기 곱창 우동 국밥', 'food restaurant bbq', 'グルメ 食堂 焼肉', '美食 餐厅 烤肉']], ['tour', ['관광 명소', 'sightseeing attractions', '観光 名所', '观光 景点']], ['faq', ['자주 묻는 질문', 'faq questions', 'よくある質問', '常见问题']]];
    var titles = { arrive: ['체크인 안내', 'Check-in', 'チェックイン案内', '入住指南'], airport: ['공항에서 오는 길', 'From the airport', '空港から', '从机场出发'], wifi: ['와이파이', 'Wi-Fi', 'Wi-Fi', 'Wi-Fi'], house: ['집 사용법', 'House guide', '使い方', '使用说明'], rules: ['이용 규칙', 'House rules', '利用ルール', '入住规则'], waste: ['쓰레기', 'Trash', 'ゴミ', '垃圾'], checkout: ['체크아웃', 'Check-out', 'チェックアウト', '退房'], luggage: ['짐 보관', 'Luggage', '荷物預かり', '行李寄存'], emergency: ['비상 연락처', 'Emergency', '緊急連絡先', '紧急联系'], contact: ['호스트에게 연락', 'Contact host', 'ホストへ連絡', '联系房东'], area: ['편의시설', 'Nearby', '周辺施設', '周边设施'], food: ['맛집', 'Restaurants', 'グルメ', '美食'], delivery: ['음식 배달', 'Food delivery', 'デリバリー', '外卖'], tour: ['관광', 'Sightseeing', '観光', '观光'], faq: ['FAQ', 'FAQ', 'FAQ', 'FAQ'] };
    pages.forEach(function (p) { idx.push({ h: '#' + p[0], t: L(titles[p[0]]), s: p[1].join(' ') + ' ' + L(titles[p[0]]), sub: '' }); });
    [['food', D.food], ['food/cafe', D.cafe], ['area', D.area], ['tour', D.tour], ['tour', seasonOn() ? D.seasonal.items : []]].concat(D.delivery.groups.map(function (g) { return ['delivery/' + g.id, g.items]; })).forEach(function (g) {
      g[1].forEach(function (p) { idx.push({ h: '#' + g[0], t: L(p.name), s: p.name.join(' ') + ' ' + p.nameKo + ' ' + (p.type || p.route || []).join(' '), sub: L(p.type || p.route) }); });
    });
    FAQ().forEach(function (q) { idx.push({ h: '#faq', t: L(q[0]), s: q[0].join(' ') + ' ' + q[1].join(' '), sub: 'FAQ' }); });
    return idx;
  }
  function doSearch(v) {
    var res = document.getElementById('res'); if (!res) return;
    v = v.trim().toLowerCase();
    if (!v) { render(); return; }
    var hits = searchIndex().filter(function (x) { return x.s.toLowerCase().indexOf(v) >= 0; }).slice(0, 30);
    res.innerHTML = hits.length ? hits.map(function (x) { return '<a class="result" href="' + x.h + '"><b>' + esc(x.t) + '</b><span>' + esc(x.sub) + '</span></a>'; }).join('') : '<p class="sub" style="margin-top:18px">' + U('noResult') + '</p>';
  }

  /* ---------- router ---------- */
  function route() {
    var h = (location.hash || '#home').slice(1).split('/');
    var page = P[h[0]] ? h[0] : 'home';
    return { page: page, sub: h[1] };
  }
  var NAV = { home: 'home', hub: 'home', arrive: 'home', airport: 'home', taxi: 'home', luggage: 'home', wifi: 'home', house: 'home', gallery: 'home', rules: 'home', waste: 'home', checkout: 'home', contact: 'home', emergency: 'home', around: 'around', food: 'around', delivery: 'around', area: 'around', tour: 'around', guide: 'guide', faq: 'faq' };
  function nav(r) {
    var cur = NAV[r] || '';
    function a(h, k, key) { return '<a href="' + h + '" class="' + (cur === key ? 'on' : '') + '">' + U(k) + '</a>'; }
    return '<nav class="bottom" aria-label="menu"><div>' + a('#home', 'navStay', 'home') + a('#around', 'navAround', 'around') + a('#guide', 'navGuide', 'guide') + a('#faq', 'navFaq', 'faq') + '</div></nav>';
  }
  function render() {
    var r = route();
    document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
    document.title = (lang === 'ko' ? '허지스테이' : 'HerziStay') + ' · ' + L(['게스트 가이드', 'Guest guide', 'ゲストガイド', '住客指南']);
    app.innerHTML = P[r.page](r.sub) + nav(r.page) + '<div class="lightbox" id="lb"><button class="btn-sq" data-lbclose>✕</button><img alt=""><p></p></div><div class="toast" id="toast"></div>';
    var now = document.getElementById('now');
    if (now) {
      var d = new Date();
      var loc = { ko: 'ko-KR', en: 'en-US', ja: 'ja-JP', zh: 'zh-CN' }[lang];
      try { now.textContent = d.toLocaleDateString(loc, { month: 'long', day: 'numeric', weekday: 'short', timeZone: 'Asia/Seoul' }) + '  ' + d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Seoul' }) + ' (' + L(['서울', 'Seoul', 'ソウル', '首尔']) + ')'; } catch (e) { now.textContent = d.toLocaleString(); }
    }
    var q = document.getElementById('q');
    if (q) { q.addEventListener('input', function () { doSearch(q.value); }); setTimeout(function () { q.focus(); }, 50); }
  }
  function toast(msg) { var t = document.getElementById('toast'); if (!t) return; t.textContent = msg; t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 1600); }
  function copy(text) {
    function fallback() { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(fallback); else fallback();
    toast(U('copied'));
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-lang],[data-langbtn],[data-copy],[data-back],[data-lb],[data-lbclose],[data-q]');
    var menu = document.querySelector('.lang-menu');
    if (!t) { if (menu) menu.classList.remove('open'); return; }
    if (t.hasAttribute('data-langbtn')) { menu.classList.toggle('open'); return; }
    if (t.hasAttribute('data-lang')) { setLang(t.getAttribute('data-lang')); return; }
    if (t.hasAttribute('data-copy')) { copy(t.getAttribute('data-copy')); return; }
    if (t.hasAttribute('data-back')) { if (history.length > 1) history.back(); else location.hash = '#home'; return; }
    if (t.hasAttribute('data-q')) { var q = document.getElementById('q'); q.value = t.getAttribute('data-q'); doSearch(q.value); return; }
    if (t.hasAttribute('data-lbclose')) { document.getElementById('lb').classList.remove('open'); return; }
    if (t.hasAttribute('data-lb')) {
      var g = D.gallery[+t.getAttribute('data-lb')]; var lb = document.getElementById('lb');
      lb.querySelector('img').src = g[0]; lb.querySelector('p').textContent = L(g[1]); lb.classList.add('open');
    }
  });
  window.addEventListener('hashchange', function () { render(); window.scrollTo(0, 0); });
  render();
})();
