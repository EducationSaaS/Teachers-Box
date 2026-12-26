const NINE = 'নবম-দশম শ্রেণি';
const names = ['বাস্তব সংখ্যা', 'সেট ও ফাংশন', 'বীজগাণিতিক রাশি', 'সূচক ও লগারিদম', 'এক চলকবিশিষ্ট সমীকরণ', 'রেখা, কোণ ও ত্রিভুজ', 'ব্যবহারিক জ্যামিতি', 'বৃত্ত', 'ত্রিকোণমিতিক অনুপাত', 'দূরত্ব ও উচ্চতা', 'বীজগাণিতিক অনুপাত ও সমানুপাত', 'দুই চলকবিশিষ্ট সরল সহসমীকরণ', 'সসীম ধারা', 'অনুপাত, সদৃশতা ও প্রতিসমতা', 'ক্ষেত্রফল সম্পর্কিত উপপাদ্য ও সম্পাদ্য', 'পরিমিতি', 'পরিসংখ্যান'];

const chapterQ = {
  1: ['মূলদ সংখ্যা কাকে বলে?', '√২ মূলদ নাকি অমূলদ?', '০.৫ কে ভগ্নাংশে প্রকাশ করো।'],
  2: ['A = {1, 2, 3} এবং B = {3, 4} হলে A ∩ B নির্ণয় করো।', 'f(x) = 2x + 3 হলে f(4) এর মান কত?', 'ফাঁকা সেট কাকে বলে?'],
  6: ['ত্রিভুজের তিন কোণের সমষ্টি কত?', 'সমদ্বিবাহু ত্রিভুজ কাকে বলে?', 'পূরক কোণ কাকে বলে?']
};

const cls = document.getElementById('cls');
const sub = document.getElementById('sub');
if (![...cls.options].some(o => o.value === NINE)) cls.add(new Option(NINE));

document.head.insertAdjacentHTML('beforeend', `<style>
  .chapters { display:none; grid-template-columns:repeat(auto-fill,minmax(105px,1fr)); gap:10px; background:#1f2340; padding:16px; border-radius:18px; margin:16px 0; }
  .chapters button { display:flex; flex-direction:column; justify-content:flex-end; text-align:left; min-height:125px; padding:10px; border:0; border-bottom:6px solid #0003; border-radius:10px; font:inherit; font-size:13px; line-height:1.4; cursor:pointer; }
  .chapters b { font-size:24px; }
  .chapters button.on { outline:3px solid #fff; }
</style>`);

const box = document.createElement('div');
box.className = 'chapters no-print';
document.getElementById('school').before(box);

names.forEach((name, i) => {
  const n = (i + 1).toLocaleString('bn-BD');
  const [bg, fg] = i < 5 ? ['#4f46e5', '#fff'] : i < 9 ? ['#7c3aed', '#fff'] : i < 13 ? ['#fbbf24', '#1f2340'] : ['#eef2ff', '#1f2340'];
  const b = document.createElement('button');
  b.style.background = bg;
  b.style.color = fg;
  b.innerHTML = '<b>' + n + '</b>অধ্যায় ' + n + ': ' + name;
  b.onclick = () => {
    box.querySelectorAll('button').forEach(x => x.classList.remove('on'));
    b.classList.add('on');
    questions[NINE + ' গণিত'] = chapterQ[i + 1] || [];
    showQuestions();
    document.getElementById('title').textContent = NINE + ' গণিত: ' + name + (chapterQ[i + 1] ? '' : ' (প্রশ্ন শীঘ্রই আসছে)');
  };
  box.appendChild(b);
});

function toggleChapters() {
  box.style.display = cls.value === NINE && sub.value === 'গণিত' ? 'grid' : 'none';
}
cls.addEventListener('change', toggleChapters);
sub.addEventListener('change', toggleChapters);
cls.value = NINE;
sub.value = 'গণিত';
toggleChapters();
