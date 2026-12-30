(function () {
  const el = id => document.getElementById(id);
  const num = n => n.toLocaleString('bn-BD');
  const SIX = 'ষষ্ঠ শ্রেণি', NINE = 'নবম-দশম শ্রেণি';
  if (![...el('cls').options].some(o => o.value === NINE)) el('cls').add(new Option(NINE));
  document.head.insertAdjacentHTML('beforeend', '<style>#list span{white-space:pre-line}</style>');

  function panel(cls, sub, label, groups) {
    const wrap = document.createElement('div');
    wrap.className = 'no-print';
    wrap.style.cssText = 'background:#1f2340;color:#fff;padding:16px;border-radius:18px;margin:16px 0';
    el('school').before(wrap);
    groups.forEach(([heading, chapters, color]) => {
      wrap.insertAdjacentHTML('beforeend', '<h3>' + heading + '</h3>');
      const grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px';
      wrap.appendChild(grid);
      chapters.forEach(([name, list], i) => {
        const b = document.createElement('button');
        b.style.cssText = 'min-height:100px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + color;
        b.textContent = num(i + 1) + '. ' + name;
        b.onclick = () => {
          const key = cls + ' ' + sub, old = questions[key];
          questions[key] = list.map(([q, a, why]) => {
            if (typeof explain !== 'undefined') explain[q] = [a, why];
            return q;
          });
          el('cls').value = cls;
          el('sub').value = sub;
          showQuestions();
          questions[key] = old;
          el('title').textContent = cls + ' ' + label + ': ' + name;
        };
        grid.appendChild(b);
      });
    });
    const toggle = () => wrap.style.display = el('cls').value === cls && el('sub').value === sub ? 'block' : 'none';
    el('cls').addEventListener('change', toggle);
    el('sub').addEventListener('change', toggle);
    toggle();
  }

  const writer = ([name, w]) => [name, [['“' + name + '” পাঠটির লেখক/কবি হিসেবে সূচিপত্রে কী আছে?', w, 'চারুপাঠের সূচিপত্র অনুযায়ী।']]];
  const prose = [['সততার পুরস্কার','মুহম্মদ শহীদুল্লাহ'],['মিনু','বনফুল'],['নীল নদ আর পিরামিডের দেশ','সৈয়দ মুজতবা আলী'],['তোলপাড়','শওকত ওসমান'],['আকাশ','আবদুল্লাহ আল-মুতী'],['মাদার তেরেসা','সন্‌জীদা খাতুন'],['আমাদের লোকশিল্প','কামরুল হাসান'],['কত কাল ধরে','আনিসুজ্জামান'],['কার্টুন, ব্যঙ্গচিত্র ও পোস্টারের ভাষা','সংকলিত']].map(writer);
  const poems = [['জন্মভূমি','রবীন্দ্রনাথ ঠাকুর'],['সুখ','কামিনী রায়'],['মানুষ জাতি','সত্যেন্দ্রনাথ দত্ত'],['ঝিঙে ফুল','কাজী নজরুল ইসলাম'],['আসমানি','জসীমউদ্‌দীন'],['চিঠি বিলি','রোকনুজ্জামান খান'],['বাঁচতে দাও','শামসুর রাহমান'],['পাখির কাছে ফুলের কাছে','আল মাহমুদ'],['ফাগুন মাস','হুমায়ুন আজাদ']].map(writer);

  const story = [
    ['লোক তিনটি কোন দেশের ছিল?',['পারস্য','আরব','মিশর','তুরস্ক'],1],
    ['আল্লাহ ফেরেশতাকে কেন পাঠালেন?',['পরীক্ষা করতে','ব্যবসা করতে','দেশ দেখতে','খাবার দিতে'],0],
    ['ফেরেশতারা কী দিয়ে তৈরি?',['মাটি','আগুন','নূর','পানি'],2],
    ['ধবলরোগী কোন প্রাণী চেয়েছিল?',['গাভি','ছাগল','ঘোড়া','উট'],3],
    ['টাকওয়ালা লোকটি কী পেয়েছিল?',['উট','গাভিন গাই','ছাগল','ভেড়া'],1],
    ['অন্ধ লোকটি কী চেয়েছিল?',['ছাগল','উট','গাভি','ঘোড়া'],0],
    ['পরে ফেরেশতা কী পরিচয়ে আসেন?',['বণিক','রাজা','বিদেশি','চিকিৎসক'],2],
    ['কে ফেরেশতাকে সাহায্য করতে রাজি হয়?',['ধবলরোগী','টাকওয়ালা','তিনজনই','আগের অন্ধ লোকটি'],3],
    ['প্রথম দুজনের প্রধান দোষ কী ছিল?',['অলসতা','অকৃতজ্ঞতা ও মিথ্যা বলা','ভীরুতা','ঝগড়া করা'],1],
    ['গল্পটির মূল শিক্ষা কোনটি?',['ধনী হওয়া','ভ্রমণ করা','সততা ও কৃতজ্ঞতা','পশু পালন'],2]
  ];
  const L = ['ক','খ','গ','ঘ'];
  prose[0][1] = story.map(([q, o, a]) => [q + '\n' + o.map((x, i) => '(' + L[i] + ') ' + x).join('   '), '(' + L[a] + ') ' + o[a], 'গল্পের ঘটনা অনুযায়ী।']);

  panel(SIX, 'বাংলা', 'চারুপাঠ', [['গদ্য', prose, '#4f46e5'], ['কবিতা', poems, '#7c3aed']]);

  panel(SIX, 'গণিত', 'গণিত', [['অধ্যায়', [
    ['স্বাভাবিক সংখ্যা ও ভগ্নাংশ',[['১২ ও ১৮ এর গ.সা.গু. কত?','৬','সবচেয়ে বড় সাধারণ গুণনীয়ক।'],['৭২৩৬ কি ৪ দ্বারা বিভাজ্য?','হ্যাঁ','শেষ দুই অঙ্ক ৩৬।']]],
    ['অনুপাত ও শতকরা',[['১৫ : ২৫ কে লঘিষ্ঠ আকারে লেখো।','৩ : ৫','৫ দিয়ে ভাগ।'],['২০০ টাকার ১৫% কত?','৩০ টাকা','২০০ × ১৫ ÷ ১০০।']]],
    ['পূর্ণসংখ্যা',[['(-৭) + ১২ = কত?','৫','১২ - ৭।'],['(-৬) - (-১০) = কত?','৪','-৬ + ১০।']]],
    ['বীজগণিতীয় রাশি',[['x এর তিন গুণ থেকে ৫ বিয়োগ করলে কী হয়?','৩x - ৫','তিন গুণ, তারপর বিয়োগ।'],['৪a + ৭a - ২a = কত?','৯a','সহগ যোগ-বিয়োগ।']]],
    ['সরল সমীকরণ',[['x + ৯ = ১৫ হলে x কত?','৬','১৫ - ৯।'],['৩x = ২৭ হলে x কত?','৯','২৭ ÷ ৩।']]],
    ['জ্যামিতির মৌলিক ধারণা',[['এক সরল কোণ কত ডিগ্রি?','১৮০°','দুই সমকোণ।'],['৩৫° কোণের পূরক কোণ কত?','৫৫°','৯০° - ৩৫°।']]],
    ['ব্যবহারিক জ্যামিতি',[['৮ সেমি রেখাংশ সমদ্বিখণ্ডিত করলে প্রতি অংশ কত?','৪ সেমি','৮ ÷ ২।'],['৯০° কোণ সমদ্বিখণ্ডিত করলে প্রতি কোণ কত?','৪৫°','৯০° ÷ ২।']]],
    ['তথ্য ও উপাত্ত',[['৬, ৮, ১০, ১২ এর গড় কত?','৯','৩৬ ÷ ৪।'],['৩, ৯, ৫, ৭, ১১ এর মধ্যক কত?','৭','সাজালে মাঝেরটি।']]]
  ], '#4f46e5']]);

  panel(NINE, 'গণিত', 'গণিত', [['অধ্যায়', [
    ['বাস্তব সংখ্যা',[['০.৭৭৭... কে ভগ্নাংশে প্রকাশ করো।','৭/৯','১০x - x = ৭।'],['√২ মূলদ নাকি অমূলদ?','অমূলদ','p/q আকারে লেখা যায় না।']]],
    ['সেট ও ফাংশন',[['A = {১, ২, ৩}, B = {৩, ৪} হলে A ∩ B কত?','{৩}','সাধারণ উপাদান।'],['f(x) = ২x + ৩ হলে f(৪) কত?','১১','৮ + ৩।']]],
    ['বীজগাণিতিক রাশি',[['x² - ১৬ কে উৎপাদকে বিশ্লেষণ করো।','(x + ৪)(x - ৪)','দুই বর্গের অন্তর।'],['a + b = ৫, ab = ৬ হলে a² + b² কত?','১৩','২৫ - ১২।']]],
    ['সূচক ও লগারিদম',[['৩ˣ = ৮১ হলে x কত?','৪','৩⁴ = ৮১।'],['log₅ ১২৫ এর মান কত?','৩','৫³ = ১২৫।']]],
    ['এক চলকবিশিষ্ট সমীকরণ',[['৩x - ৪ = ২x + ৫ সমাধান করো।','x = ৯','৫ + ৪।'],['x² - ৫x + ৬ = ০ সমাধান করো।','x = ২ বা ৩','(x - ২)(x - ৩) = ০।']]],
    ['রেখা, কোণ ও ত্রিভুজ',[['ত্রিভুজের দুটি কোণ ৫৫° ও ৬৫° হলে তৃতীয়টি কত?','৬০°','১৮০° - ১২০°।'],['সমদ্বিবাহু ত্রিভুজের শীর্ষকোণ ৮০° হলে ভূমি কোণ কত?','৫০°','১০০° ÷ ২।']]],
    ['ব্যবহারিক জ্যামিতি',[['৩, ৪, ৮ সেমি বাহুতে ত্রিভুজ হবে কি?','না','৩ + ৪ < ৮।'],['নির্দিষ্ট চতুর্ভুজ আঁকতে সাধারণত কয়টি স্বতন্ত্র উপাত্ত লাগে?','৫টি','চার বাহু যথেষ্ট নয়।']]],
    ['বৃত্ত',[['কেন্দ্রস্থ কোণ ১০০° হলে বৃত্তস্থ কোণ কত?','৫০°','অর্ধেক।'],['অর্ধবৃত্তস্থ কোণ কত?','৯০°','১৮০° এর অর্ধেক।']]],
    ['ত্রিকোণমিতিক অনুপাত',[['sin ৩০° + cos ৬০° কত?','১','১/২ + ১/২।'],['tan θ = ১ হলে সূক্ষ্মকোণ θ কত?','৪৫°','tan ৪৫° = ১।']]],
    ['দূরত্ব ও উচ্চতা',[['৩০√৩ মিটার দূর থেকে উন্নতি কোণ ৩০° হলে উচ্চতা কত?','৩০ মিটার','৩০√৩ × tan ৩০°।'],['২০ মিটার খুঁটির শীর্ষের উন্নতি কোণ ৪৫° হলে দূরত্ব কত?','২০ মিটার','tan ৪৫° = ১।']]],
    ['বীজগাণিতিক অনুপাত ও সমানুপাত',[['a : b = ২ : ৩, b : c = ৪ : ৫ হলে a : b : c কত?','৮ : ১২ : ১৫','b = ১২ ধরো।'],['৪ ও ৯ এর ধনাত্মক মধ্য সমানুপাতী কত?','৬','√৩৬।']]],
    ['দুই চলকবিশিষ্ট সরল সহসমীকরণ',[['x + y = ১০, x - y = ৪ হলে x, y কত?','x = ৭, y = ৩','যোগ করলে ২x = ১৪।'],['২x + y = ৫ ও ৪x + ২y = ১০ এর সমাধান কয়টি?','অসংখ্য','একটি অন্যটির দ্বিগুণ।']]],
    ['সসীম ধারা',[['২, ৫, ৮, ... এর ১০ম পদ কত?','২৯','২ + ৯ × ৩।'],['১ থেকে ২০ পর্যন্ত যোগফল কত?','২১০','২০ × ২১ ÷ ২।']]],
    ['অনুপাত, সদৃশতা ও প্রতিসমতা',[['সদৃশ ত্রিভুজের বাহুর অনুপাত ২ : ৩ হলে ক্ষেত্রফলের অনুপাত কত?','৪ : ৯','বর্গ করো।'],['বর্গের প্রতিসাম্য রেখা কয়টি?','৪টি','২ কর্ণ, ২ মধ্যরেখা।']]],
    ['ক্ষেত্রফল সম্পর্কিত উপপাদ্য ও সম্পাদ্য',[['একই ভূমি ও সমান্তরালের মধ্যে সামান্তরিক ৪০ বর্গ সেমি হলে ত্রিভুজ কত?','২০ বর্গ সেমি','অর্ধেক।'],['লম্ব ৯, ভূমি ১২ সেমি হলে অতিভুজ কত?','১৫ সেমি','√২২৫।']]],
    ['পরিমিতি',[['ভূমি ১০, উচ্চতা ৬ সেমি হলে ত্রিভুজের ক্ষেত্রফল কত?','৩০ বর্গ সেমি','১/২ × ১০ × ৬।'],['ব্যাসার্ধ ৭, উচ্চতা ১০ সেমি হলে বেলনের আয়তন কত?','১৫৪০ ঘন সেমি (প্রায়)','২২/৭ × ৪৯ × ১০।']]],
    ['পরিসংখ্যান',[['৪, ৭, ৯, ১২, ১৫, ১৮ এর মধ্যক কত?','১০.৫','(৯ + ১২) ÷ ২।'],['৫, ৭, ৭, ৯, ৭, ৫ এর প্রচুরক কত?','৭','সবচেয়ে বেশিবার।']]]
  ], '#7c3aed']]);
})();
['ইংরেজি', 'বাংলাদেশ ও বিশ্বপরিচয়', 'তথ্য ও যোগাযোগ প্রযুক্তি', 'ইসলাম ও নৈতিক শিক্ষা', 'কৃষিশিক্ষা', 'গার্হস্থ্য বিজ্ঞান', 'শারীরিক শিক্ষা ও স্বাস্থ্য', 'কর্ম ও জীবনমুখী শিক্ষা', 'চারু ও কারুকলা'].forEach(name => {
  const s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === name)) s.add(new Option(name));
});
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'আনন্দপাঠ', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === S)) s.add(new Option(S));

  const lessons = [['সাত ভাই চম্পা','দক্ষিণারঞ্জন মিত্র মজুমদার'],['আলাউদ্দিনের চেরাগ','হুমায়ূন আহমেদ'],['আষাঢ়ের এক রাতে','হালিমা খাতুন'],['মামার বিয়ের বরযাত্রী','খান মোহাম্মদ ফারাবী'],['আদুভাই','আবুল মনসুর আহমদ'],['হলুদ টিয়া সাদা টিয়া','মাউচিং (বাংলা-রূপ)'],['একটি সুখী গাছের গল্প','শেল সিলভারস্টাইন'],['অতিথি','হোমার'],['অমল ও দইওয়ালা','রবীন্দ্রনাথ ঠাকুর'],['বিলাতের প্রকৃতি','মুহম্মদ আবদুল হাই']];

  const story = [
    ['রাজার কয়জন রানি ছিল?','৭ জন','গল্পের শুরুতে সাত রানির কথা আছে।'],
    ['রাজা কোন রানিকে সবচেয়ে বেশি ভালোবাসতেন?','ছোটরানি','তিনি খুব শান্ত ছিলেন।'],
    ['ছোটরানির কয়টি ছেলে ও কয়টি মেয়ে হয়েছিল?','৭টি ছেলে ও ১টি মেয়ে','তাদের নিয়েই গল্পের মূল ঘটনা।'],
    ['বড় রানিরা শিশুদের কোথায় পুঁতে রেখেছিল?','পাঁশগাদায়','হিংসা থেকে তারা এ কাজ করে।'],
    ['ফুল আনতে গিয়ে প্রথমে কে অবাক হয়?','মালী','ফুলেরা কথা বলছিল।']
  ];

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  lessons.forEach(([name, writer], i) => {
    const b = document.createElement('button');
    b.style.cssText = 'min-height:110px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + (i < 5 ? '#4f46e5' : '#7c3aed');
    b.textContent = (i + 1).toLocaleString('bn-BD') + '. ' + name;
    b.onclick = () => {
      const list = i === 0 ? story : [['“' + name + '” পাঠটির সূচিপত্রে কার নাম আছে?', writer, 'আনন্দপাঠের সূচিপত্র অনুযায়ী।']];
      const old = questions[key];
      questions[key] = list.map(([q, a, why]) => {
        if (typeof explain !== 'undefined') explain[q] = [a, why];
        return q;
      });
      c.value = C;
      s.value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = C + ' ' + S + ': ' + name;
    };
    wrap.appendChild(b);
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'বাংলা ব্যাকরণ ও নির্মিতি', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === S)) s.add(new Option(S));

  const grammar = [
    ['ভাষা ও বাংলা ভাষা', [['ভাষা প্রধানত কয় প্রকার?','২ প্রকার: মৌখিক ও লিখিত','মুখে বলা আর লিখে প্রকাশ করা।'],['বাক্ প্রতিবন্ধীরা হাতের ইশারায় যে ভাষা ব্যবহার করে তাকে কী বলে?','সংকেত ভাষা বা ইশারা ভাষা','হাত ও আঙুলের ভঙ্গিতে ভাব প্রকাশ করা হয়।']]],
    ['ধ্বনিতত্ত্ব', [['বাংলা ধ্বনি প্রধানত কয় প্রকার?','২ প্রকার: স্বরধ্বনি ও ব্যঞ্জনধ্বনি','উচ্চারণের ধরন অনুযায়ী ভাগ।'],['বাংলা স্বরবর্ণ কয়টি?','১১টি','অ থেকে ঔ।']]],
    ['রূপতত্ত্ব', [['বাক্যে ব্যবহৃত শব্দকে কী বলে?','পদ','বাক্যে বসলে শব্দ পদ হয়।'],['পদ প্রধানত কয় প্রকার?','৫ প্রকার','বিশেষ্য, বিশেষণ, সর্বনাম, অব্যয়, ক্রিয়া।']]],
    ['বাক্যতত্ত্ব', [['বাক্যের প্রধান দুটি অংশ কী কী?','উদ্দেশ্য ও বিধেয়','যার সম্পর্কে বলা হয় তা উদ্দেশ্য।'],['গঠন অনুসারে বাক্য কয় প্রকার?','৩ প্রকার: সরল, জটিল, যৌগিক','গঠন দেখে ভাগ করা হয়।']]],
    ['বাগর্থ', [['“আলো” শব্দের বিপরীত শব্দ কী?','অন্ধকার','অর্থে উল্টো।'],['“জল” শব্দের একটি সমার্থক শব্দ লেখো।','পানি','একই অর্থ।']]],
    ['বানান', [['তৎসম শব্দে ঋ, র, ষ-এর পরে সাধারণত কোন “ন” বসে?','মূর্ধন্য ণ','যেমন: ঋণ, কারণ।'],['কোনটি শুদ্ধ: “ব্যাকরণ” না “ব্যকরণ”?','ব্যাকরণ','ব-এ য-ফলা ও আ-কার।']]],
    ['বিরামচিহ্ন', [['প্রশ্নবাক্যের শেষে কোন চিহ্ন বসে?','প্রশ্নবোধক চিহ্ন (?)','প্রশ্ন বোঝাতে।'],['বিবৃতিমূলক বাক্যের শেষে কোন চিহ্ন বসে?','দাঁড়ি (।)','বাক্য শেষ বোঝায়।']]],
    ['অভিধান', [['শব্দের অর্থ ও বানান জানতে কোন বই দেখা হয়?','অভিধান','শব্দের অর্থ সেখানে থাকে।'],['অভিধানে শব্দ কীভাবে সাজানো থাকে?','বর্ণের ক্রম অনুসারে','এতে সহজে খুঁজে পাওয়া যায়।']]]
  ];
  const writing = [
    ['অনুধাবন', [['অনুধাবন বলতে কী বোঝায়?','কোনো অংশ পড়ে তার অর্থ ভালোভাবে বোঝা','বুঝে উত্তর দিতে হয়।'],['অনুধাবনের উত্তর কোন ভাষায় লেখা ভালো?','নিজের সহজ ভাষায়','হুবহু তুলে না দিয়ে।']]],
    ['সারাংশ ও সারমর্ম রচনা', [['সারাংশ সাধারণত কোন ধরনের রচনার হয়?','গদ্যের','পদ্যের ক্ষেত্রে সারমর্ম বলা হয়।'],['সারমর্ম সাধারণত কোন ধরনের রচনার হয়?','পদ্য বা কবিতার','মূল ভাব সংক্ষেপে লেখা।']]],
    ['ভাবসম্প্রসারণ', [['ভাবসম্প্রসারণ কী?','সংক্ষিপ্ত কথার ভাব বিস্তার করে লেখা','উদাহরণ দিয়ে বোঝানো যায়।'],['সারাংশের সাথে ভাবসম্প্রসারণের প্রধান পার্থক্য কী?','সারাংশ ছোট করে, ভাবসম্প্রসারণ বিস্তার করে','দুটির উদ্দেশ্য উল্টো।']]],
    ['পত্র রচনা', [['ব্যক্তিগত পত্র কাদের লেখা হয়?','আত্মীয় ও বন্ধুদের','ঘরোয়া ভাষায় লেখা যায়।'],['ছুটির জন্য প্রধান শিক্ষককে যা লেখা হয় তাকে কী বলে?','আবেদনপত্র','এটি আনুষ্ঠানিক পত্র।']]],
    ['অনুচ্ছেদ রচনা', [['অনুচ্ছেদে সাধারণত কয়টি প্যারা থাকে?','১টি','একটি বিষয় এক প্যারায়।'],['অনুচ্ছেদে কয়টি মূল বিষয় থাকা উচিত?','১টি','অন্য প্রসঙ্গে যাওয়া ঠিক নয়।']]],
    ['প্রবন্ধ রচনা', [['প্রবন্ধের প্রধান তিনটি অংশ কী কী?','ভূমিকা, মূল অংশ, উপসংহার','লেখাকে গোছানো রাখে।'],['প্রবন্ধের শেষ অংশকে কী বলে?','উপসংহার','মূল কথা গুটিয়ে আনা হয়।']]]
  ];

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'background:#1f2340;color:#fff;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  [['ক. ব্যাকরণ', grammar, '#4f46e5'], ['খ. নির্মিতি', writing, '#7c3aed']].forEach(([heading, list, color]) => {
    wrap.insertAdjacentHTML('beforeend', '<h3>' + heading + '</h3>');
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px';
    wrap.appendChild(grid);
    list.forEach(([name, qs], i) => {
      const b = document.createElement('button');
      b.style.cssText = 'min-height:100px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + color;
      b.textContent = (i + 1).toLocaleString('bn-BD') + '. ' + name;
      b.onclick = () => {
        const old = questions[key];
        questions[key] = qs.map(([q, a, why]) => {
          if (typeof explain !== 'undefined') explain[q] = [a, why];
          return q;
        });
        c.value = C;
        s.value = S;
        showQuestions();
        questions[key] = old;
        document.getElementById('title').textContent = C + ' ' + S + ': ' + name;
      };
      grid.appendChild(b);
    });
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'block' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'English Grammar and Composition', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === S)) s.add(new Option(S));

  // question | answer | explanation
  const units = [
    ['Parts of Speech', ['How many parts of speech are there in English?|8|The book lists eight.', 'What is the plural of "child"?|children|It is an irregular plural.', 'Is "money" countable or uncountable?|Uncountable|We say "much money".']],
    ['The Tenses', ['Fill in the blank: She ___ to school every day. (go)|goes|Third person singular takes "es".', 'Write the past tense of "write".|wrote|It is an irregular verb.', 'Fill in the blank: They ___ playing now.|are|Present continuous.']],
    ['Articles: a, an, the', ['Fill in the blank: I ate ___ apple.|an|"Apple" begins with a vowel sound.', 'Fill in the blank: ___ sun rises in the east.|The|There is only one sun.', 'Fill in the blank: He is ___ honest man.|an|The "h" is silent.']],
    ['Possessives', ['Fill in the blank: This is ___ book. (I)|my|Possessive adjective.', 'Make it possessive: the bag of Rina|Rina’s bag|Add an apostrophe and s.', 'Fill in the blank: This pen is ___. (we)|ours|Possessive pronoun.']],
    ['The -ing Form of Verbs', ['Write the -ing form of "run".|running|The final consonant is doubled.', 'Write the -ing form of "make".|making|The silent "e" is dropped.', 'Identify the gerund: Swimming is a good exercise.|Swimming|It works as a noun.']],
    ['Sentences', ['Which kind of sentence is "Open the door."?|Imperative|It gives an order.', 'Make it negative: He is a doctor.|He is not a doctor.|Add "not" after "is".', 'Make it interrogative: You like tea.|Do you like tea?|Use "do" in a question.']],
    ['Introductory There and It', ['Fill in the blank: ___ is a book on the table.|There|It shows that something exists.', 'Fill in the blank: ___ is raining.|It|"It" is used for weather.', 'Fill in the blank: There ___ many students in the class.|are|The subject is plural.']],
    ['Punctuation and Capitalisation', ['Correct it: i live in dhaka.|I live in Dhaka.|"I" and place names take capitals.', 'Which mark ends a question?|Question mark (?)|It shows a question.', 'Punctuate: what is your name|What is your name?|Capital letter and question mark.']],
    ['Letters and E-mails', ['What is written in the subject line of an e-mail?|The topic of the e-mail|It tells the reader what it is about.', 'Write a suitable closing for a letter to a friend.|Yours ever|It is friendly.', 'Who do you write to for leave of absence from school?|The Headmaster or Headmistress|It is a formal application.']],
    ['Writing Paragraphs', ['How many main ideas should a paragraph have?|One|It keeps the writing focused.', 'What is the first sentence that states the main idea called?|Topic sentence|It introduces the paragraph.', 'Write three sentences about your school.|Sample: My school is big. It has a playground. I love my school.|Any correct sentences are acceptable.']]
  ];

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  units.forEach(([name, list], i) => {
    const b = document.createElement('button');
    b.style.cssText = 'min-height:110px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + (i < 8 ? '#4f46e5' : '#7c3aed');
    b.textContent = 'Unit ' + (i + 1) + ': ' + name;
    b.onclick = () => {
      const old = questions[key];
      questions[key] = list.map(line => {
        const [q, a, why] = line.split('|');
        if (typeof explain !== 'undefined') explain[q] = [a, why];
        return q;
      });
      c.value = C;
      s.value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = 'Class Six ' + S + ': ' + name;
    };
    wrap.appendChild(b);
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'ইংরেজি', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === S)) { const o = new Option('English For Today', S); s.add(o); }

  // lesson | question | answer
  const data = `Going to a New School|How did Tarun go to school on his first day?|In a rickshaw
Congratulations! Well Done!|What do we say on hearing good news?|Congratulations!
At a Railway Station|Where was Sajjad going?|To Dhaka
Where are You From?|Answer: Where are you from?|I am from Bangladesh.
Thanks for Your Work|What do we say when someone helps us?|Thank you.
It Smells Good!|Which sense do we use to smell?|The sense of smell, with our nose
Holding Hands|Write the past tense of "hold".|held
Grocery Shopping|Fill in the blank: How ___ is a kilo of rice?|much
Health is Wealth|Write the adjective form of "health".|healthy
Remedies: Modern and Traditional|What is the opposite of "modern"?|traditional
Are You Listening?-1|Write the -ing form of "listen".|listening
An Unseen Beauty of Bangladesh|What is the opposite of "unseen"?|seen
Our Pride|Write the adjective form of "pride".|proud
The Lion's Mane|What is a young lion called?|A cub
An Old People's Home|What is the plural of "person"?|people
Boats Sail on the Rivers|Fill in the blank: Boats sail ___ the rivers.|on
Are You Listening?-2|Write the past tense of "hear".|heard
Make Your Snacks|Write one example of a healthy snack.|Fruit
Stop, Look and Listen|What should you do before crossing a road?|Stop, look and listen.
Hason Raja: The Mystic Bard of Bangladesh|What does "bard" mean?|A poet
Wonders of the World-1|What is the plural of "wonder"?|wonders
Wonders of the World-2|In which country is the Taj Mahal?|India
We Live in a Global Village|What is the noun form of "global"?|globe
Our Wage Earners|What does "wage" mean?|Money paid for work
The Concert for Bangladesh|In which year was the Concert for Bangladesh held?|1971
Buying Clothes|Fill in the blank: Can I try this shirt ___?|on
Andre|Write a sentence with the word "friend".|Rina is my friend.
Are You Listening?-3|What is the opposite of "loud"?|quiet
Taking a Test|Write the past tense of "take".|took
What Should We do?|Fill in the blank: We ___ keep our school clean.|should
Too Much or Too Little Water|What do we call a long time without rain?|A drought
An Invitation for Robin|Write the verb form of "invitation".|invite
The Garden|Who takes care of a garden as a job?|A gardener`;

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  data.split('\n').forEach((line, i) => {
    const [name, q, a] = line.split('|');
    const b = document.createElement('button');
    b.style.cssText = 'min-height:100px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + (i < 17 ? '#4f46e5' : '#7c3aed');
    b.textContent = 'Lesson ' + (i + 1) + ': ' + name;
    b.onclick = () => {
      const old = questions[key];
      if (typeof explain !== 'undefined') explain[q] = [a, i < 3 ? 'বইয়ের Lesson ' + (i + 1) + ' অনুযায়ী।' : 'সাধারণ ইংরেজি অনুশীলন।'];
      questions[key] = [q];
      c.value = C;
      s.value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = 'Class Six English For Today: ' + name;
    };
    wrap.appendChild(b);
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'তথ্য ও যোগাযোগ প্রযুক্তি', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === S)) s.add(new Option(S));

  // প্রশ্ন | উত্তর | ব্যাখ্যা
  const chapters = [
    ['তথ্য ও যোগাযোগ প্রযুক্তি পরিচিতি', ['ICT এর পূর্ণরূপ কী?|Information and Communication Technology|বাংলায় তথ্য ও যোগাযোগ প্রযুক্তি।', 'দূরের খবর জানার দুটি মাধ্যম লেখো।|রেডিও ও টেলিভিশন|এগুলো তথ্য প্রচার করে।', 'SMS এর পূর্ণরূপ কী?|Short Message Service|মোবাইলে ছোট বার্তা পাঠানোর সেবা।', 'পৃথিবীকে “বিশ্বগ্রাম” বলা হয় কেন?|যোগাযোগ প্রযুক্তিতে সবাই কাছাকাছি এসেছে|মুহূর্তেই দূরে যোগাযোগ করা যায়।', 'ENIAC কী?|প্রথম দিকের একটি বড় ইলেকট্রনিক কম্পিউটার|এটি আকারে ঘরজোড়া ছিল।']],
    ['সংশ্লিষ্ট যন্ত্রপাতি', ['দুটি ইনপুট যন্ত্রের নাম লেখো।|কিবোর্ড ও মাউস|এগুলো দিয়ে তথ্য দেওয়া হয়।', 'দুটি আউটপুট যন্ত্রের নাম লেখো।|মনিটর ও প্রিন্টার|এগুলো ফল দেখায়।', 'CPU এর পূর্ণরূপ কী?|Central Processing Unit|এটি প্রক্রিয়াকরণের কাজ করে।', 'তথ্য জমা রাখার দুটি যন্ত্রের নাম লেখো।|হার্ডডিস্ক ও পেনড্রাইভ|এগুলো স্টোরেজ যন্ত্র।', 'কম্পিউটারের অস্থায়ী স্মৃতিকে কী বলে?|RAM|বিদ্যুৎ বন্ধ হলে এর তথ্য মুছে যায়।']],
    ['নিরাপদ ব্যবহার', ['পাসওয়ার্ড কেন ব্যবহার করা হয়?|তথ্য সুরক্ষিত রাখতে|অন্যরা সহজে ঢুকতে পারে না।', 'শক্ত পাসওয়ার্ডে কী কী থাকা ভালো?|অক্ষর, সংখ্যা ও চিহ্ন|অনুমান করা কঠিন হয়।', 'কম্পিউটার ভাইরাস কী?|ক্ষতিকর প্রোগ্রাম|এটি ফাইলের ক্ষতি করতে পারে।', 'ভাইরাস থেকে রক্ষা পেতে কী ব্যবহার করা হয়?|অ্যান্টিভাইরাস|এটি ভাইরাস খুঁজে সরায়।', 'অনেকক্ষণ স্ক্রিন দেখলে কী করা উচিত?|মাঝে মাঝে বিরতি নেওয়া|চোখ বিশ্রাম পায়।']],
    ['ওয়ার্ড প্রসেসিং', ['ওয়ার্ড প্রসেসিং কী?|কম্পিউটারে লেখা তৈরি ও সাজানো|লেখা সহজে সংশোধন করা যায়।', 'একটি ওয়ার্ড প্রসেসরের নাম লেখো।|Microsoft Word|লেখালেখির জনপ্রিয় সফটওয়্যার।', 'ফাইল সেভ করার শর্টকাট কী?|Ctrl + S|কাজ জমা থাকে।', 'কপি ও পেস্টের শর্টকাট কী কী?|Ctrl + C ও Ctrl + V|একই লেখা আবার বসানো যায়।', 'লেখা মোটা করার শর্টকাট কী?|Ctrl + B|B মানে Bold।']],
    ['ইন্টারনেট পরিচিতি', ['ইন্টারনেট কী?|বিশ্বজুড়ে যুক্ত কম্পিউটার নেটওয়ার্ক|এতে তথ্য আদান-প্রদান হয়।', 'WWW এর পূর্ণরূপ কী?|World Wide Web|ওয়েব পেজের সংগ্রহ।', 'দুটি ওয়েব ব্রাউজারের নাম লেখো।|Chrome ও Firefox|ওয়েবসাইট দেখতে লাগে।', 'দুটি সার্চ ইঞ্জিনের নাম লেখো।|Google ও Bing|তথ্য খুঁজতে ব্যবহার হয়।', 'ই-মেইল কী?|ইন্টারনেটে পাঠানো ডিজিটাল চিঠি|দ্রুত পৌঁছে যায়।']]
  ];

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  chapters.forEach(([name, list], i) => {
    const b = document.createElement('button');
    b.style.cssText = 'min-height:110px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + (i < 3 ? '#4f46e5' : '#7c3aed');
    b.textContent = (i + 1).toLocaleString('bn-BD') + '. ' + name;
    b.onclick = () => {
      const old = questions[key];
      questions[key] = list.map(line => {
        const [q, a, why] = line.split('|');
        if (typeof explain !== 'undefined') explain[q] = [a, why];
        return q;
      });
      c.value = C;
      s.value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = C + ' ' + S + ': ' + name;
    };
    wrap.appendChild(b);
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'বাংলাদেশ ও বিশ্বপরিচয়', key = C + ' ' + S;
  // অধ্যায় : প্রশ্ন | উত্তর
  const more = {
    'সমাজ বিবর্তনের ইতিহাস': ['সমাজ গঠনের প্রথম ধাপ কোনটি?|পরিবার', 'মানব সমাজের আদিমতম রূপ কোনটি?|শিকার ও খাদ্য সংগ্রহভিত্তিক সমাজ', 'কৃষিকাজের উদ্ভাবক কারা বলে মনে করা হয়?|মেয়েরা', 'শিল্পবিপ্লবের পথিকৃৎ কোন দেশ?|ইংল্যান্ড', 'রাজশাহীতে রেশম শিল্প গড়ে ওঠার কারণ কী?|তুঁতগাছ জন্মে, যাতে রেশম কীট থাকে'],
    'বাংলাদেশের ইতিহাস': ['বিজয় দিবস কবে?|১৬ ডিসেম্বর', 'পাল রাজবংশের প্রতিষ্ঠাতা কে?|গোপাল', 'পুণ্ড্রনগর কোথায় অবস্থিত ছিল?|মহাস্থানগড়ে (বগুড়া)', 'পলাশীর যুদ্ধ কত সালে হয়?|১৭৫৭ সালে', 'বাংলা ভাষার প্রাচীন নিদর্শন কোনটি?|চর্যাপদ'],
    'বাংলাদেশের সংস্কৃতি ও সমাজ': ['সংস্কৃতির উপাদান কয় ভাগে ভাগ করা যায়?|২ ভাগে: বস্তুগত ও অবস্তুগত', 'তৈজসপত্র কোন ধরনের সংস্কৃতি?|বস্তুগত', 'ভাষা কোন ধরনের সংস্কৃতি?|অবস্তুগত', 'নকশিকাঁথা সংস্কৃতির কোন ধরনের উপাদান?|বস্তুগত', 'গারোদের একটি উৎসবের নাম লেখো।|ওয়ানগালা'],
    'বাংলাদেশের অর্থনীতি': ['শিল্পের কাঁচামালের অন্যতম উৎস কোন খাত?|কৃষিখাত', 'দক্ষ মানুষকে কী বলা হয়?|মানবসম্পদ', 'গ্রামের অধিকাংশ মানুষের প্রধান পেশা কী?|কৃষি', 'প্রবাসীদের পাঠানো অর্থকে কী বলে?|রেমিট্যান্স', 'অর্থনীতির দুটি প্রধান খাতের নাম লেখো।|কৃষি ও শিল্প'],
    'বাংলাদেশ ও বাংলাদেশের নাগরিক': ['রাষ্ট্রের উপাদান কয়টি?|৪টি: জনসমষ্টি, ভূখণ্ড, সরকার, সার্বভৌমত্ব', 'নাগরিকত্ব লাভের প্রধান উপায় কয়টি?|২টি: জন্মসূত্রে ও অনুমোদনসূত্রে', 'রাষ্ট্রের সবচেয়ে গুরুত্বপূর্ণ উপাদান হিসেবে বইয়ে কোনটিকে বলা হয়েছে?|সার্বভৌমত্ব', 'দুটি দেশের নাগরিকত্ব থাকাকে কী বলে?|দ্বৈত নাগরিকত্ব', 'বাংলাদেশের আয়তন কত?|১,৪৭,৫৭০ বর্গকিলোমিটার'],
    'বাংলাদেশের পরিবেশ': ['প্রকৃতির মূল উপাদান কী কী?|মাটি, পানি, বায়ু ও আলো', 'আলো ও তাপের প্রধান উৎস কী?|সূর্য', 'মাত্রাতিরিক্ত শব্দে কোন দূষণ হয়?|শব্দদূষণ', 'সূর্যের ক্ষতিকর রশ্মি ঠেকায় কোন স্তর?|ওজোন স্তর', 'বৈশ্বিক উষ্ণায়নে সমুদ্রের পানির কী হচ্ছে?|উচ্চতা বাড়ছে'],
    'শিশুর বেড়ে ওঠা ও প্রতিবন্ধকতা: সামাজিকীকরণ': ['শিশুর সামাজিকীকরণ শুরু হয় কোথা থেকে?|পরিবার', 'সামাজিকীকরণ কত দিন চলে?|জন্ম থেকে মৃত্যু পর্যন্ত', 'সামাজিকীকরণের দুটি মাধ্যমের নাম লেখো।|পরিবার ও শিক্ষা প্রতিষ্ঠান', 'একটি গণমাধ্যমের নাম লেখো।|সংবাদপত্র', 'শিশুশ্রমের একটি প্রধান কারণ কী?|দরিদ্রতা'],
    'বাংলাদেশ ও আঞ্চলিক সহযোগিতা': ['সার্ক কত সালে গঠিত হয়?|১৯৮৫ সালে', 'আসিয়ানের সদর দপ্তর কোথায়?|জাকার্তায়', 'সার্কের সদর দপ্তর কোথায়?|কাঠমান্ডুতে', 'ইউরোপীয় ইউনিয়নের মুদ্রার নাম কী?|ইউরো', 'বাংলাদেশ কত সালে জাতিসংঘের সদস্য হয়?|১৯৭৪ সালে']
  };

  document.querySelectorAll('button').forEach(b => {
    const name = Object.keys(more).find(n => b.textContent.endsWith('. ' + n));
    if (!name) return;
    b.onclick = () => {
      const old = questions[key];
      questions[key] = more[name].map(line => {
        const [q, a] = line.split('|');
        if (typeof explain !== 'undefined') explain[q] = [a, 'পাঠ্যবইয়ের “' + name + '” অধ্যায় অনুযায়ী।'];
        return q;
      });
      document.getElementById('cls').value = C;
      document.getElementById('sub').value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = C + ' ' + S + ': ' + name;
    };
  });
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'বিজ্ঞান', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');

  // প্রশ্ন | উত্তর | ব্যাখ্যা
  const chapters = [
    ['বৈজ্ঞানিক প্রক্রিয়া ও পরিমাপ', ['দৈর্ঘ্যের আন্তর্জাতিক একক কী?|মিটার|SI পদ্ধতির একক।', 'ভরের আন্তর্জাতিক একক কী?|কিলোগ্রাম|SI পদ্ধতির একক।', 'বৈজ্ঞানিক প্রক্রিয়ার প্রথম ধাপ কী?|সমস্যা নির্ধারণ|কী জানতে চাই তা আগে ঠিক করতে হয়।']],
    ['জীবজগৎ', ['জীবের দুটি লক্ষণ লেখো।|বৃদ্ধি ও বংশবৃদ্ধি|জড় বস্তুতে এগুলো নেই।', 'মেরুদণ্ডী প্রাণীর একটি উদাহরণ দাও।|মাছ|এর মেরুদণ্ড আছে।', 'অপুষ্পক উদ্ভিদের একটি উদাহরণ দাও।|ফার্ন|এতে ফুল হয় না।']],
    ['উদ্ভিদ ও প্রাণীর কোষীয় সংগঠন', ['জীবদেহের গঠন ও কাজের একক কী?|কোষ|কোষ দিয়ে দেহ গঠিত।', 'উদ্ভিদকোষে থাকে কিন্তু প্রাণিকোষে থাকে না এমন একটি অংশ কী?|কোষপ্রাচীর|এটি কোষকে দৃঢ় রাখে।', 'কোষের নিয়ন্ত্রণ কেন্দ্র কোনটি?|নিউক্লিয়াস|কোষের কাজ নিয়ন্ত্রণ করে।']],
    ['উদ্ভিদের বাহ্যিক বৈশিষ্ট্য', ['উদ্ভিদের মাটির নিচের অংশ সাধারণত কী?|মূল|পানি ও খনিজ শোষণ করে।', 'পাতার চ্যাপ্টা অংশকে কী বলে?|পত্রফলক|এখানে বেশি খাদ্য তৈরি হয়।', 'আম গাছের মূল কোন ধরনের?|প্রধান মূল|ভ্রূণমূল থেকে তৈরি।']],
    ['সালোকসংশ্লেষণ', ['সালোকসংশ্লেষণে কোন গ্যাস লাগে?|কার্বন ডাই-অক্সাইড|বাতাস থেকে নেয়।', 'সালোকসংশ্লেষণে কোন গ্যাস বের হয়?|অক্সিজেন|প্রাণীরা এটি শ্বাসে নেয়।', 'পাতার সবুজ রঞ্জকের নাম কী?|ক্লোরোফিল|আলো শোষণ করে।']],
    ['সংবেদী অঙ্গ', ['মানুষের সংবেদী অঙ্গ কয়টি?|৫টি|চোখ, কান, নাক, জিহ্বা, ত্বক।', 'কান শোনা ছাড়া আর কী কাজ করে?|দেহের ভারসাম্য রক্ষা|অন্তঃকর্ণ এতে সাহায্য করে।', 'দেহের সবচেয়ে বড় অঙ্গ কোনটি?|ত্বক|সারা দেহ ঢেকে রাখে।']],
    ['পদার্থের বৈশিষ্ট্য এবং বাহ্যিক প্রভাব', ['পদার্থ কাকে বলে?|যার ভর আছে ও জায়গা দখল করে|যেমন: পানি, বাতাস।', 'কঠিন থেকে তরল হওয়াকে কী বলে?|গলন|যেমন: বরফ থেকে পানি।', 'তাপ দিলে ধাতুর সাধারণত কী হয়?|আয়তন বাড়ে|একে প্রসারণ বলে।']],
    ['মিশ্রণ', ['লবণ-পানি কোন ধরনের মিশ্রণ?|সমসত্ত্ব মিশ্রণ|সব অংশে গঠন একই।', 'লবণ-পানিতে দ্রাবক কোনটি?|পানি|যা দ্রবীভূত করে।', 'বালি ও পানি আলাদা করার একটি উপায় কী?|ছাঁকন|বালি ছাঁকনিতে আটকে থাকে।']],
    ['আলোর ঘটনা', ['আলো কোন পথে চলে?|সরলরেখায়|তাই ছায়া তৈরি হয়।', 'আয়নায় আলো ফিরে আসাকে কী বলে?|প্রতিফলন|এতে প্রতিবিম্ব দেখি।', 'যে বস্তুর ভেতর দিয়ে আলো যেতে পারে না তাকে কী বলে?|অস্বচ্ছ বস্তু|যেমন: কাঠ।']],
    ['গতি', ['সময়ের সাথে অবস্থান পরিবর্তনকে কী বলে?|গতি|চারপাশের সাপেক্ষে বোঝা যায়।', 'ঘড়ির কাঁটার গতি কোন ধরনের?|বৃত্তাকার গতি|কেন্দ্র ঘিরে ঘোরে।', 'দোলনার গতি কোন ধরনের?|দোলন গতি|সামনে-পেছনে বারবার চলে।']],
    ['বল এবং সরল যন্ত্র', ['বল কী করতে পারে?|বস্তুর গতি বা আকার বদলাতে পারে|ধাক্কা বা টান।', 'সরল যন্ত্রের দুটি উদাহরণ দাও।|লিভার ও কপিকল|কাজ সহজ করে।', 'কাঁচি কোন সরল যন্ত্রের উদাহরণ?|লিভার|একটি আলম্বে ঘোরে।']],
    ['পৃথিবীর উৎপত্তি ও গঠন', ['পৃথিবীর বাইরের শক্ত স্তরকে কী বলে?|ভূত্বক|আমরা এর ওপর বাস করি।', 'পৃথিবীর কেন্দ্রের অংশকে কী বলে?|কেন্দ্রমণ্ডল|এটি খুব উত্তপ্ত।', 'পৃথিবীর উপগ্রহ কোনটি?|চাঁদ|পৃথিবীকে ঘিরে ঘোরে।']],
    ['খাদ্য ও পুষ্টি', ['দেহ গঠনে প্রধানত কোন খাদ্য উপাদান লাগে?|আমিষ|মাছ, ডাল, ডিমে থাকে।', 'ভিটামিন C-এর অভাবে কোন রোগ হয়?|স্কার্ভি|মাড়ি থেকে রক্ত পড়ে।', 'সুষম খাদ্য কী?|সব পুষ্টি উপাদান সঠিক পরিমাণে থাকা খাদ্য|দেহ সুস্থ রাখে।']],
    ['পরিবেশের ভারসাম্য এবং আমাদের জীবন', ['খাদ্যশৃঙ্খল সাধারণত কী দিয়ে শুরু হয়?|সবুজ উদ্ভিদ|এরা নিজে খাদ্য তৈরি করে।', 'বায়ু দূষণের একটি কারণ লেখো।|কলকারখানার ধোঁয়া|বাতাসে ক্ষতিকর পদার্থ মেশে।', 'গাছ লাগানো কেন দরকার?|অক্সিজেন ও পরিবেশের ভারসাম্যের জন্য|মাটিও রক্ষা করে।']]
  ];

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  chapters.forEach(([name, list], i) => {
    const b = document.createElement('button');
    b.style.cssText = 'min-height:110px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + (i < 7 ? '#4f46e5' : '#7c3aed');
    b.textContent = (i + 1).toLocaleString('bn-BD') + '. ' + name;
    b.onclick = () => {
      const old = questions[key];
      questions[key] = list.map(line => {
        const [q, a, why] = line.split('|');
        if (typeof explain !== 'undefined') explain[q] = [a, why];
        return q;
      });
      c.value = C;
      s.value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = C + ' ' + S + ': ' + name;
    };
    wrap.appendChild(b);
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'শারীরিক শিক্ষা ও স্বাস্থ্য', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === S)) s.add(new Option(S));

  // প্রশ্ন | উত্তর | ব্যাখ্যা
  const chapters = [
    ['শরীরচর্চা ও সুস্থ জীবন', ['শরীরচর্চা কাকে বলে?|অঙ্গ-প্রত্যঙ্গের নিয়মিত নড়াচড়া|একে ব্যায়ামও বলে।', 'ক্লাস শুরুর আগে শিক্ষার্থীদের একত্র হওয়াকে কী বলে?|প্রাত্যহিক সমাবেশ|শৃঙ্খলা শেখায়।', 'সমাবেশের শুরুতে কী উত্তোলন করা হয়?|জাতীয় পতাকা|সবাই সম্মান প্রদর্শন করে।', 'নিয়মিত ব্যায়ামের একটি উপকার লেখো।|শরীর সুস্থ ও সবল থাকে|মনও ভালো থাকে।']],
    ['স্কাউটিং ও গার্ল গাইডিং', ['স্কাউট আন্দোলনের প্রতিষ্ঠাতা কে?|লর্ড ব্যাডেন পাওয়েল|১৯০৭ সালে শুরু।', 'স্কাউটদের মূলমন্ত্র কী?|সদা প্রস্তুত|সবসময় সাহায্যে তৈরি থাকা।', 'মেয়েদের জন্য স্কাউটিংয়ের অনুরূপ সংগঠন কোনটি?|গার্ল গাইড|সেবা ও নেতৃত্ব শেখায়।', 'স্কাউটিং থেকে কী শেখা যায়?|শৃঙ্খলা, সেবা ও নেতৃত্ব|চরিত্র গঠনে সাহায্য করে।']],
    ['স্বাস্থ্যবিজ্ঞান পরিচিতি ও স্বাস্থ্যসেবা', ['খাওয়ার আগে কী করা উচিত?|সাবান দিয়ে হাত ধোয়া|জীবাণু দূর হয়।', 'একটি পানিবাহিত রোগের নাম লেখো।|ডায়রিয়া|দূষিত পানি থেকে ছড়ায়।', 'দাঁত কখন ব্রাশ করা ভালো?|সকালে ও রাতে ঘুমানোর আগে|দাঁত ভালো থাকে।', 'প্রাথমিক চিকিৎসা কী?|চিকিৎসক পাওয়ার আগে দেওয়া তাৎক্ষণিক সাহায্য|ক্ষতি কমায়।']],
    ['আমাদের জীবনে বয়ঃসন্ধিকাল', ['বয়ঃসন্ধিকাল কী?|শৈশব থেকে বড় হয়ে ওঠার পরিবর্তনের সময়|শরীর ও মনে পরিবর্তন আসে।', 'বয়ঃসন্ধিকালে একটি সাধারণ শারীরিক পরিবর্তন লেখো।|উচ্চতা দ্রুত বাড়ে|এটি স্বাভাবিক।', 'এ সময় কোনো চিন্তা হলে কার সাথে কথা বলা উচিত?|বাবা-মা, শিক্ষক বা চিকিৎসক|বিশ্বস্ত বড়রা সাহায্য করতে পারেন।', 'এ সময় পরিচ্ছন্নতার একটি অভ্যাস লেখো।|প্রতিদিন গোসল করা|শরীর পরিষ্কার ও সুস্থ থাকে।']],
    ['জীবনের জন্য খেলাধুলা', ['ফুটবলে প্রতি দলে কয়জন খেলোয়াড় থাকে?|১১ জন|গোলরক্ষকসহ।', 'ক্রিকেটে প্রতি দলে কয়জন খেলোয়াড় থাকে?|১১ জন|মাঠে একদল ফিল্ডিং করে।', 'বাংলাদেশের জাতীয় খেলা কী?|কাবাডি|গ্রামেও খুব জনপ্রিয়।', 'খেলাধুলার একটি উপকার লেখো।|শরীর ভালো থাকে ও দলগত কাজ শেখা যায়|আনন্দও পাওয়া যায়।']]
  ];

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  chapters.forEach(([name, list], i) => {
    const b = document.createElement('button');
    b.style.cssText = 'min-height:110px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + (i < 3 ? '#4f46e5' : '#7c3aed');
    b.textContent = (i + 1).toLocaleString('bn-BD') + '. ' + name;
    b.onclick = () => {
      const old = questions[key];
      questions[key] = list.map(line => {
        const [q, a, why] = line.split('|');
        if (typeof explain !== 'undefined') explain[q] = [a, why];
        return q;
      });
      c.value = C;
      s.value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = C + ' ' + S + ': ' + name;
    };
    wrap.appendChild(b);
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();

(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'কর্ম ও জীবনমুখী শিক্ষা', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === S)) s.add(new Option(S));

  // প্রশ্ন | উত্তর | ব্যাখ্যা
  const chapters = [
    ['কর্মেই আনন্দ', ['আত্মমর্যাদা কী?|নিজেকে সম্মান করা|নিজের মূল্য বোঝা।', 'নিজের কাজ নিজে করলে কী বাড়ে?|আত্মবিশ্বাস ও আত্মমর্যাদা|অন্যের ওপর নির্ভরতা কমে।', 'শরীর খাটিয়ে করা কাজকে কী বলে?|কায়িক শ্রম|যেমন: ঘর ঝাড়ু দেওয়া।', 'চিন্তা ও বুদ্ধি খাটিয়ে করা কাজকে কী বলে?|মেধাশ্রম|যেমন: অঙ্ক করা, লেখা।', 'নতুন কিছু ভাবা ও তৈরি করার ক্ষমতাকে কী বলে?|সৃজনশীলতা|নতুন ধারণা থেকে আসে।']],
    ['আমাদের প্রয়োজনীয় কাজ', ['ঘরের দুটি প্রয়োজনীয় কাজ লেখো।|ঘর গোছানো ও কাপড় ভাঁজ করা|নিজেই করা যায়।', 'ঘরের কাজ কার করা উচিত?|পরিবারের সবার|ছেলে-মেয়ে সবাই অংশ নেবে।', 'স্কুলে শিক্ষার্থীরা করতে পারে এমন একটি কাজ লেখো।|শ্রেণিকক্ষ পরিষ্কার রাখা|পরিবেশ সুন্দর থাকে।', 'ময়লা কোথায় ফেলা উচিত?|নির্দিষ্ট ডাস্টবিনে|পরিবেশ পরিষ্কার থাকে।', 'কোনো কাজকে ছোট মনে করা উচিত কি?|না|সব সৎ কাজই সম্মানের।']],
    ['শিক্ষায় সাফল্য', ['পড়ালেখায় সাফল্যের একটি উপায় লেখো।|নিয়মিত পড়া|অল্প অল্প করে শেখা হয়।', 'পড়ার রুটিন কেন দরকার?|সময় ঠিকভাবে কাজে লাগাতে|সব বিষয়ে সময় দেওয়া যায়।', 'না বুঝলে কী করা উচিত?|শিক্ষক বা অন্যকে জিজ্ঞেস করা|প্রশ্ন করলে শেখা সহজ হয়।', 'পড়ায় মনোযোগের একটি উপায় লেখো।|শান্ত জায়গায় পড়া|বিঘ্ন কম হয়।', 'ভুল থেকে কী করা উচিত?|শিক্ষা নিয়ে আবার চেষ্টা করা|এতে উন্নতি হয়।']]
  ];

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  chapters.forEach(([name, list], i) => {
    const b = document.createElement('button');
    b.style.cssText = 'min-height:110px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:#4f46e5';
    b.textContent = (i + 1).toLocaleString('bn-BD') + '. ' + name;
    b.onclick = () => {
      const old = questions[key];
      questions[key] = list.map(line => {
        const [q, a, why] = line.split('|');
        if (typeof explain !== 'undefined') explain[q] = [a, why];
        return q;
      });
      c.value = C;
      s.value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = C + ' ' + S + ': ' + name;
    };
    wrap.appendChild(b);
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'কৃষিশিক্ষা', key = C + ' ' + S;
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  if (![...s.options].some(o => o.value === S)) s.add(new Option(S));

  // প্রশ্ন | উত্তর | ব্যাখ্যা
  const chapters = [
    ['আমাদের জীবনে কৃষি', ['মানুষের মৌলিক চাহিদাগুলো কী কী?|খাদ্য, বস্ত্র, বাসস্থান, চিকিৎসা ও শিক্ষা|কৃষি এর অনেকগুলো মেটাতে সাহায্য করে।', 'দুটি মাঠ ফসলের নাম লেখো।|ধান ও পাট|বড় জমিতে চাষ হয়।', 'বাংলাদেশের একটি প্রধান অর্থকরী ফসল কী?|পাট|একে সোনালি আঁশ বলা হয়।', 'প্রাণিজ আমিষের দুটি উৎস লেখো।|মাছ ও ডিম|দেহ গঠনে লাগে।']],
    ['কৃষি প্রযুক্তি ও যন্ত্রপাতি', ['জমি চাষের একটি আধুনিক যন্ত্রের নাম লেখো।|পাওয়ার টিলার|কম সময়ে চাষ করা যায়।', 'জমিতে কৃত্রিমভাবে পানি দেওয়াকে কী বলে?|সেচ|ফসলের পানির চাহিদা মেটায়।', 'ফসল কাটার একটি হাতিয়ারের নাম লেখো।|কাস্তে|ধান, গম কাটতে লাগে।', 'কৃষি প্রযুক্তি ব্যবহারের একটি উপকার লেখো।|সময় ও শ্রম বাঁচে|উৎপাদনও বাড়তে পারে।']],
    ['কৃষি উপকরণ', ['ফসল উৎপাদনের দুটি উপকরণের নাম লেখো।|বীজ ও সার|চাষের জন্য প্রয়োজন।', 'একটি জৈব সারের নাম লেখো।|গোবর সার|মাটির উর্বরতা বাড়ায়।', 'ইউরিয়া সার প্রধানত কোন পুষ্টি দেয়?|নাইট্রোজেন|পাতা সবুজ ও সতেজ রাখে।', 'ভালো বীজের একটি বৈশিষ্ট্য লেখো।|পুষ্ট ও রোগমুক্ত|ভালো চারা গজায়।']],
    ['কৃষি ও জলবায়ু', ['আবহাওয়া ও জলবায়ুর পার্থক্য কী?|আবহাওয়া অল্প সময়ের, জলবায়ু বহু বছরের গড় অবস্থা|সময়ের ব্যবধানে পার্থক্য।', 'বাংলাদেশে বর্ষাকালে কোন ধান চাষ হয়?|আমন|বৃষ্টির পানি কাজে লাগে।', 'গ্রীষ্ম ও বর্ষার ফসল যে মৌসুমে চাষ হয় তাকে কী বলে?|খরিপ মৌসুম|শীতের মৌসুম রবি।', 'ফসলের ক্ষতি করে এমন দুটি দুর্যোগ লেখো।|বন্যা ও খরা|অতিরিক্ত বা কম পানি ক্ষতি করে।']],
    ['কৃষিজ উৎপাদন', ['হাঁস-মুরগি থেকে কী পাই?|ডিম ও মাংস|আমিষের উৎস।', 'বাংলাদেশের জাতীয় মাছ কী?|ইলিশ|স্বাদ ও অর্থনীতিতে গুরুত্বপূর্ণ।', 'দুটি শীতকালীন সবজির নাম লেখো।|ফুলকপি ও বাঁধাকপি|শীতে ভালো জন্মে।', 'গবাদিপশু থেকে পাওয়া দুটি জিনিস লেখো।|দুধ ও মাংস|চামড়াও পাওয়া যায়।']],
    ['বনায়ন', ['বনায়ন কী?|পরিকল্পিতভাবে গাছ লাগিয়ে বন তৈরি|পরিবেশ রক্ষা করে।', 'বাংলাদেশের বড় ম্যানগ্রোভ বন কোনটি?|সুন্দরবন|উপকূলকে রক্ষা করে।', 'গাছ লাগানোর উপযুক্ত সময় কখন?|বর্ষাকাল|মাটিতে যথেষ্ট পানি থাকে।', 'দুটি কাঠের গাছের নাম লেখো।|সেগুন ও মেহগনি|আসবাব তৈরিতে লাগে।']]
  ];

  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  chapters.forEach(([name, list], i) => {
    const b = document.createElement('button');
    b.style.cssText = 'min-height:110px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + (i < 3 ? '#4f46e5' : '#7c3aed');
    b.textContent = (i + 1).toLocaleString('bn-BD') + '. ' + name;
    b.onclick = () => {
      const old = questions[key];
      questions[key] = list.map(line => {
        const [q, a, why] = line.split('|');
        if (typeof explain !== 'undefined') explain[q] = [a, why];
        return q;
      });
      c.value = C;
      s.value = S;
      showQuestions();
      questions[key] = old;
      document.getElementById('title').textContent = C + ' ' + S + ': ' + name;
    };
    wrap.appendChild(b);
  });

  const toggle = () => wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none';
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  toggle();
})();
(function () {
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  const books = [['বাংলা','চারুপাঠ'], ['আনন্দপাঠ'], ['বাংলা ব্যাকরণ ও নির্মিতি'], ['ইংরেজি','English For Today'], ['English Grammar and Composition'], ['গণিত'], ['তথ্য ও যোগাযোগ প্রযুক্তি'], ['বাংলাদেশ ও বিশ্বপরিচয়'], ['বিজ্ঞান'], ['শারীরিক শিক্ষা ও স্বাস্থ্য'], ['কর্ম ও জীবনমুখী শিক্ষা'], ['কৃষিশিক্ষা'], ['গার্হস্থ্য বিজ্ঞান'], ['চারু ও কারুকলা'], ['ইসলাম ও নৈতিক শিক্ষা','ইসলাম শিক্ষা']];

  books.forEach(([value, text]) => {
    if (![...s.options].some(o => o.value === value)) s.add(new Option(text || value, value));
  });

  function rename() {
    const o = [...s.options].find(x => x.value === 'বাংলা');
    o.textContent = c.value === 'সপ্তম শ্রেণি' ? 'সপ্তবর্ণা' : c.value === 'ষষ্ঠ শ্রেণি' ? 'চারুপাঠ' : 'বাংলা';
  }
  c.addEventListener('change', rename);
  s.addEventListener('focus', rename);
  rename();
})();
(function () {
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  function rename() {
    if (c.value !== 'অষ্টম শ্রেণি') return;
    [...s.options].find(o => o.value === 'বাংলা').textContent = 'সাহিত্য-কণিকা';
  }
  c.addEventListener('change', rename);
  s.addEventListener('focus', rename);
  rename();
})();
(function () {
  const c = document.getElementById('cls'), s = document.getElementById('sub');
  const junior = first => [['বাংলা', first], ['আনন্দপাঠ'], ['বাংলা ব্যাকরণ ও নির্মিতি'], ['ইংরেজি', 'English For Today'], ['English Grammar and Composition'], ['গণিত'], ['তথ্য ও যোগাযোগ প্রযুক্তি'], ['বাংলাদেশ ও বিশ্বপরিচয়'], ['বিজ্ঞান'], ['শারীরিক শিক্ষা ও স্বাস্থ্য'], ['কর্ম ও জীবনমুখী শিক্ষা'], ['কৃষিশিক্ষা'], ['গার্হস্থ্য বিজ্ঞান'], ['চারু ও কারুকলা'], ['ইসলাম ও নৈতিক শিক্ষা', 'ইসলাম শিক্ষা']];
  const senior = [['বাংলা'], ['বাংলা সহপাঠ'], ['বাংলা ব্যাকরণ ও নির্মিতি'], ['ইংরেজি', 'English For Today'], ['English Grammar and Composition'], ['গণিত'], ['উচ্চতর গণিত'], ['তথ্য ও যোগাযোগ প্রযুক্তি'], ['বিজ্ঞান'], ['পদার্থবিজ্ঞান'], ['রসায়ন'], ['জীববিজ্ঞান'], ['বাংলাদেশ ও বিশ্বপরিচয়'], ['হিসাববিজ্ঞান'], ['ফিন্যান্স ও ব্যাংকিং'], ['ব্যবসায় উদ্যোগ'], ['ভূগোল ও পরিবেশ'], ['বাংলাদেশের ইতিহাস ও বিশ্বসভ্যতা'], ['পৌরনীতি ও নাগরিকতা'], ['অর্থনীতি'], ['কৃষিশিক্ষা'], ['গার্হস্থ্য বিজ্ঞান'], ['ইসলাম ও নৈতিক শিক্ষা', 'ইসলাম শিক্ষা']];
  const byClass = {
    'ষষ্ঠ শ্রেণি': junior('চারুপাঠ'),
    'সপ্তম শ্রেণি': junior('সপ্তবর্ণা'),
    'অষ্টম শ্রেণি': junior('সাহিত্য-কণিকা'),
    'নবম-দশম শ্রেণি': senior
  };

  function apply() {
    const list = byClass[c.value];
    if (!list) return;
    const old = s.value;
    s.innerHTML = '';
    list.forEach(([value, text]) => s.add(new Option(text || value, value)));
    if (list.some(([value]) => value === old)) s.value = old;
    document.getElementById('list').innerHTML = '';
    document.getElementById('title').textContent = '';
    addMarks();
    s.dispatchEvent(new Event('change'));
  }
  c.addEventListener('change', apply);
  const oldPick = window.pick;
  window.pick = name => { oldPick(name); apply(); };
  apply();
})();
