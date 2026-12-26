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
