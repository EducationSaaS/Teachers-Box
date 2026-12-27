(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'বাংলা', key = C + ' ' + S;
  const prose = [['সততার পুরস্কার','মুহম্মদ শহীদুল্লাহ'],['মিনু','বনফুল'],['নীল নদ আর পিরামিডের দেশ','সৈয়দ মুজতবা আলী'],['তোলপাড়','শওকত ওসমান'],['আকাশ','আবদুল্লাহ আল-মুতী'],['মাদার তেরেসা','সন্‌জীদা খাতুন'],['আমাদের লোকশিল্প','কামরুল হাসান'],['কত কাল ধরে','আনিসুজ্জামান'],['কার্টুন, ব্যঙ্গচিত্র ও পোস্টারের ভাষা','সংকলিত']];
  const poems = [['জন্মভূমি','রবীন্দ্রনাথ ঠাকুর'],['সুখ','কামিনী রায়'],['মানুষ জাতি','সত্যেন্দ্রনাথ দত্ত'],['ঝিঙে ফুল','কাজী নজরুল ইসলাম'],['আসমানি','জসীমউদ্‌দীন'],['চিঠি বিলি','রোকনুজ্জামান খান'],['বাঁচতে দাও','শামসুর রাহমান'],['পাখির কাছে ফুলের কাছে','আল মাহমুদ'],['ফাগুন মাস','হুমায়ুন আজাদ']];

  const c = document.getElementById('cls'), s = document.getElementById('sub');
  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'background:#1f2340;color:#fff;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  function group(label, list, color) {
    wrap.insertAdjacentHTML('beforeend', '<h3>' + label + '</h3>');
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px';
    wrap.appendChild(grid);
    list.forEach(([name, writer], i) => {
      const q = writer === 'সংকলিত' ? '“' + name + '” পাঠটি কোন ধরনের রচনা: মৌলিক না সংকলিত?' : '“' + name + '” কার লেখা?';
      if (typeof explain !== 'undefined') explain[q] = [writer, 'চারুপাঠের সূচিপত্রে এভাবেই উল্লেখ আছে।'];
      const b = document.createElement('button');
      b.style.cssText = 'min-height:100px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + color;
      b.textContent = (i + 1).toLocaleString('bn-BD') + '. ' + name;
      b.onclick = () => {
        const old = questions[key];
        c.value = C;
        s.value = S;
        questions[key] = [q];
        showQuestions();
        questions[key] = old;
        document.getElementById('title').textContent = C + ' চারুপাঠ: ' + name;
      };
      grid.appendChild(b);
    });
  }
  group('গদ্য', prose, '#4f46e5');
  group('কবিতা', poems, '#7c3aed');

  function toggle() { wrap.style.display = c.value === C && s.value === S ? 'block' : 'none'; }
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
  c.value = C;
  s.value = S;
  c.dispatchEvent(new Event('change'));
})();
(function () {
  const C = 'ষষ্ঠ শ্রেণি', S = 'গণিত', key = C + ' ' + S;
  const chapters = [
    ['স্বাভাবিক সংখ্যা ও ভগ্নাংশ', [['১২ ও ১৮ এর গ.সা.গু. কত?','৬','দুটিকেই ভাগ করে এমন সবচেয়ে বড় সংখ্যা ৬।'],['৭২৩৬ সংখ্যাটি কি ৪ দ্বারা বিভাজ্য?','হ্যাঁ','শেষ দুই অঙ্ক ৩৬, যা ৪ দ্বারা বিভাজ্য।']]],
    ['অনুপাত ও শতকরা', [['১৫ : ২৫ কে লঘিষ্ঠ আকারে লেখো।','৩ : ৫','দুই পদকে ৫ দিয়ে ভাগ।'],['২০০ টাকার ১৫% কত টাকা?','৩০ টাকা','২০০ × ১৫ ÷ ১০০।']]],
    ['পূর্ণসংখ্যা', [['(-৭) + ১২ = কত?','৫','১২ - ৭ = ৫।'],['(-৬) - (-১০) = কত?','৪','-৬ + ১০ = ৪।']]],
    ['বীজগণিতীয় রাশি', [['x এর তিন গুণ থেকে ৫ বিয়োগ করলে রাশিটি কী হবে?','৩x - ৫','তিন গুণ ৩x, তারপর ৫ বিয়োগ।'],['৪a + ৭a - ২a = কত?','৯a','সদৃশ পদের সহগ: ৪ + ৭ - ২।']]],
    ['সরল সমীকরণ', [['x + ৯ = ১৫ হলে x কত?','৬','১৫ - ৯ = ৬।'],['৩x = ২৭ হলে x কত?','৯','২৭ ÷ ৩ = ৯।']]],
    ['জ্যামিতির মৌলিক ধারণা', [['এক সরল কোণ কত ডিগ্রি?','১৮০°','দুই সমকোণের সমান।'],['৩৫° কোণের পূরক কোণ কত?','৫৫°','৯০° - ৩৫°।']]],
    ['ব্যবহারিক জ্যামিতি', [['৮ সেমি রেখাংশকে সমদ্বিখণ্ডিত করলে প্রতি অংশ কত?','৪ সেমি','৮ ÷ ২।'],['৯০° কোণকে সমদ্বিখণ্ডিত করলে প্রতিটি কোণ কত?','৪৫°','৯০° ÷ ২।']]],
    ['তথ্য ও উপাত্ত', [['৬, ৮, ১০, ১২ এর গড় কত?','৯','৩৬ ÷ ৪।'],['৩, ৯, ৫, ৭, ১১ এর মধ্যক কত?','৭','সাজালে মাঝের সংখ্যা ৭।']]]
  ];

  const c = document.getElementById('cls'), s = document.getElementById('sub');
  const wrap = document.createElement('div');
  wrap.className = 'no-print';
  wrap.style.cssText = 'display:none;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px;background:#1f2340;padding:16px;border-radius:18px;margin:16px 0';
  document.getElementById('school').before(wrap);

  chapters.forEach(([name, qs], i) => {
    const b = document.createElement('button');
    b.style.cssText = 'min-height:110px;padding:10px;border:0;border-radius:10px;font:inherit;text-align:left;cursor:pointer;color:#fff;background:' + (i < 4 ? '#4f46e5' : '#7c3aed');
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
      document.getElementById('title').textContent = C + ' গণিত: ' + name;
    };
    wrap.appendChild(b);
  });

  function toggle() { wrap.style.display = c.value === C && s.value === S ? 'grid' : 'none'; }
  c.addEventListener('change', toggle);
  s.addEventListener('change', toggle);
})();
