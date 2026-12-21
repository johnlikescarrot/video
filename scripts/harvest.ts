/**
 * Harvest đề thi cuối HKI lớp 10 (năm học 2026-2027) từ vietjack.com & loigiaihay.com.
 * Chạy trên GitHub Actions (nơi mạng ngoài mở). Kết quả: research/bank.json + research/crawl/index.json.
 * Dùng: npx tsx scripts/harvest.ts [--samples]
 */
import {mkdirSync, writeFileSync, readFileSync, existsSync} from 'node:fs';

type Site = 'vietjack' | 'loigiaihay';
type Subject = 'toan' | 'vatli' | 'nguvan' | 'tienganh' | 'other';

interface SourcePage {
  site: Site;
  subject: Subject;
  url: string;
  title: string;
  year2026: boolean;
  questions: RawQuestion[];
}

interface RawQuestion {
  site: Site;
  subject: Subject;
  sourceUrl: string;
  sourceTitle: string;
  number: string;
  section: string;
  kind: 'mcq' | 'truefalse' | 'short' | 'essay' | 'unknown';
  prompt: string;
  options: string[];
  answer?: string;
  explanation?: string;
  images?: string[];
}

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

async function get(url: string, tries = 3): Promise<string | null> {
  for (let t = 0; t < tries; t++) {
    try {
      const r = await fetch(url, {headers: {'User-Agent': UA, 'Accept-Language': 'vi,en;q=0.8'}, redirect: 'follow'});
      if (!r.ok) continue;
      const buf = Buffer.from(await r.arrayBuffer());
      const ct = r.headers.get('content-type') ?? '';
      let html: string;
      if (/charset=(windows-1258|windows-1252|iso-8859-1)/i.test(ct)) {
        html = new TextDecoder('windows-1252').decode(buf);
      } else {
        html = buf.toString('utf8');
      }
      return html;
    } catch (e) {
      await new Promise((res) => setTimeout(res, 1200 * (t + 1)));
    }
  }
  return null;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)));
}

/** Chuyển HTML thành text dòng (giữ xuống dòng theo thẻ block). */
function htmlToLines(html: string): string[] {
  let s = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|li|tr|h[1-6]|table|section|article|blockquote)>/gi, '\n')
    .replace(/<img[^>]*src=["']([^"']+)["'][^>]*>/gi, (_, src) => ` [IMG:${src}] `)
    .replace(/<(td|th)[^>]*>/gi, ' | ')
    .replace(/<[^>]+>/g, ' ');
  s = decodeEntities(s);
  return s
    .split('\n')
    .map((l) => l.replace(/[ \t\u00a0]+/g, ' ').trim())
    .filter((l) => l.length > 0);
}

function classifySubject(url: string, text: string): Subject {
  const u = url.toLowerCase();
  const t = text.toLowerCase();
  if (/toan/.test(u)) return 'toan';
  if (/(vat-li|vat-ly|vatli|ly-10|li-10)/.test(u)) return 'vatli';
  if (/(ngu-van|van-10|nguvan)/.test(u)) return 'nguvan';
  if (/(tieng-anh|anh-10|anh-10|tienganh|global-success)/.test(u)) return 'tienganh';
  if (/hóa|hoa-hoc|sinh|su-10|dia-10|tin-hoc|cong-nghe|ktpl|phap-luat|giao-duc/.test(t)) return 'other';
  return 'other';
}

function extractTitle(html: string): string {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeEntities(m[1]).replace(/\s+/g, ' ').trim() : '';
}

function extractMain(html: string): string {
  // VietJack: nội dung đề nằm trong các khối có id/class chứa 'content' / 'box-content' / 'noidung'
  const candidates = [
    /<div[^>]+(?:id|class)=["'][^"']*(?:content|noidung|post-content|box-content|main-content|article)[^"']*["'][^>]*>([\s\S]*)/i,
  ];
  for (const re of candidates) {
    const m = html.match(re);
    if (m && m[1].length > 1500) return m[1];
  }
  return html;
}

const CIRCLED = /^[①②③④⑤⑥⑦⑧⑨⑩]$/;

function parseVietJackQuestions(html: string, url: string, title: string, subject: Subject): RawQuestion[] {
  const main = extractMain(html);
  const lines = htmlToLines(main);
  const questions: RawQuestion[] = [];
  let section = '';
  let cur: RawQuestion | null = null;
  let mode: 'prompt' | 'option' | 'answer' | 'explain' = 'prompt';
  let curOption = -1;

  const push = () => {
    if (cur) {
      cur.prompt = cleanupText(cur.prompt);
      cur.options = cur.options.map(cleanupText);
      if (cur.explanation) cur.explanation = cleanupText(cur.explanation);
      if (cur.prompt.length > 8) questions.push(cur);
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (/^PHẦN\s+[I1IVX]+/i.test(line) || /^Phần\s+[I1IVX]+/i.test(line)) {
      section = line.slice(0, 80);
      mode = 'prompt';
      continue;
    }
    if (/^(Lời giải|Hướng dẫn giải|Đáp án|ĐÁP ÁN|HƯỚNG DẪN GIẢI|LỜI GIẢI)/.test(line)) {
      mode = 'answer';
      if (cur && line.length > 12) cur.answer = (cur.answer ?? '') + ' ' + line.replace(/^(Lời giải|Hướng dẫn giải|Đáp án|ĐÁP ÁN|HƯỚNG DẪN GIẢI|LỜI GIẢI)[:.\s]*/i, '');
      continue;
    }
    const qMatch = line.match(/^(?:Câu|Câu hỏi|CÂU)\s*(\d+[a-z]?)\s*[.:)]\s*(.*)$/i);
    if (qMatch) {
      push();
      cur = {
        site: 'vietjack', subject, sourceUrl: url, sourceTitle: title,
        number: qMatch[1], section, kind: 'unknown', prompt: qMatch[2] ?? '', options: [],
      };
      mode = 'prompt';
      curOption = -1;
      continue;
    }
    const optMatch = line.match(/^([A-D])\s*[.:)]\s+(.*)$/);
    if (cur && optMatch && mode !== 'answer') {
      cur.options.push(`${optMatch[1]}. ${optMatch[2]}`);
      curOption = cur.options.length - 1;
      mode = 'option';
      continue;
    }
    if (!cur) continue;
    if (mode === 'prompt') cur.prompt += ' ' + line;
    else if (mode === 'option' && curOption >= 0) cur.options[curOption] += ' ' + line;
    else if ((mode as string) === 'answer' || (mode as string) === 'explain') cur.explanation = (cur.explanation ?? '') + ' ' + line;
  }
  push();
  for (const q of questions) {
    q.kind = q.options.length >= 2 ? 'mcq' : /đúng|sai|Đ\s*-\s*S/i.test(q.section) ? 'truefalse' : 'unknown';
    if (q.options.length === 4) q.kind = 'mcq';
    const imgs = [...q.prompt.matchAll(/\[IMG:([^\]]+)\]/g)].map((m) => m[1]);
    if (imgs.length) q.images = imgs;
  }
  return questions;
}

function cleanupText(s: string): string {
  return s
    .replace(/\[IMG:[^\]]+\]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/^[\s\-–—:]+/, '')
    .trim();
}

function parseLoigiaiQuestions(html: string, url: string, title: string, subject: Subject): RawQuestion[] {
  // Loigiaihay: câu hỏi nằm trong các khối class 'q' / 'question' / 'cau-hoi'; đáp án trong 'answer' / 'loi-giai' / 'giai'
  const blocks: string[] = [];
  const re = /<(?:div|li|article|section)[^>]+class=["'][^"']*(?:^|[\s_-])(?:question|cau-hoi|q-item|quiz-item|item-question)[^"']*["'][^>]*>/gi;
  let m: RegExpExecArray | null;
  const idxs: number[] = [];
  while ((m = re.exec(html))) idxs.push(m.index);
  if (idxs.length >= 3) {
    for (let i = 0; i < idxs.length; i++) blocks.push(html.slice(idxs[i], idxs[i + 1] ?? html.length));
  } else {
    blocks.push(extractMain(html));
  }
  const out: RawQuestion[] = [];
  for (const b of blocks) {
    const lines = htmlToLines(b);
    let q: RawQuestion | null = null;
    let mode: 'prompt' | 'option' | 'explain' = 'prompt';
    for (const line of lines) {
      const qm = line.match(/^(?:Câu|Câu hỏi|Bài)\s*(\d+[a-z]?)\s*[.:)]\s*(.*)$/i);
      if (qm) {
        if (q) out.push(finishLgh(q));
        q = {site: 'loigiaihay', subject, sourceUrl: url, sourceTitle: title, number: qm[1], section: '', kind: 'unknown', prompt: qm[2] ?? '', options: []};
        mode = 'prompt';
        continue;
      }
      if (!q) continue;
      const om = line.match(/^([A-D])\s*[.:)]\s+(.*)$/);
      if (om && (mode as string) !== 'explain') {
        q.options.push(`${om[1]}. ${om[2]}`);
        mode = 'option';
        continue;
      }
      if (/^(Lời giải chi tiết|Lời giải|Hướng dẫn giải|Đáp án|Chọn\s+[A-D])/i.test(line)) {
        mode = 'explain';
        q.explanation = (q.explanation ?? '') + ' ' + line;
        const ch = line.match(/Chọn\s+([A-D])/i);
        if (ch) q.answer = ch[1].toUpperCase();
        continue;
      }
      if (mode === 'prompt') q.prompt += ' ' + line;
      else if (mode === 'option') q.options[q.options.length - 1] += ' ' + line;
      else q.explanation = (q.explanation ?? '') + ' ' + line;
    }
    if (q) out.push(finishLgh(q));
  }
  return out.filter((q) => q.prompt.length > 8);
}

function finishLgh(q: RawQuestion): RawQuestion {
  q.prompt = cleanupText(q.prompt);
  q.options = q.options.map(cleanupText);
  if (q.explanation) q.explanation = cleanupText(q.explanation);
  q.kind = q.options.length >= 2 ? 'mcq' : 'unknown';
  return q;
}

function extractLinks(html: string, base: string): {url: string; text: string}[] {
  const out: {url: string; text: string}[] = [];
  const re = /<a[^>]+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    let href = decodeEntities(m[1]);
    const text = decodeEntities(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (!href || href.startsWith('#') || href.startsWith('javascript:')) continue;
    if (href.startsWith('//')) href = 'https:' + href;
    else if (href.startsWith('/')) href = new URL(base).origin + href;
    else if (!href.startsWith('http')) href = new URL(href, base).toString();
    if (!/^https?:\/\/(www\.)?(vietjack|loigiaihay)\.com/.test(href)) continue;
    out.push({url: href.split('#')[0], text});
  }
  return out;
}

const SEEDS: {url: string; site: Site; subject: Subject}[] = [
  // VietJack — danh mục đề cuối kì 1 lớp 10 theo môn
  {url: 'https://vietjack.com/de-kiem-tra-lop-10/de-thi-toan-lop-10-hoc-ki-1.jsp', site: 'vietjack', subject: 'toan'},
  {url: 'https://vietjack.com/de-kiem-tra-lop-10/de-thi-hoc-ki-1-toan-lop-10-ket-noi.jsp', site: 'vietjack', subject: 'toan'},
  {url: 'https://vietjack.com/de-kiem-tra-lop-10/de-thi-ngu-van-lop-10-hoc-ki-1.jsp', site: 'vietjack', subject: 'nguvan'},
  {url: 'https://vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-vat-li-10-hoc-ki-1.jsp', site: 'vietjack', subject: 'vatli'},
  {url: 'https://vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-tieng-anh-10-hoc-ki-1.jsp', site: 'vietjack', subject: 'tienganh'},
  {url: 'https://vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-toan-10.jsp', site: 'vietjack', subject: 'toan'},
  {url: 'https://vietjack.com/de-kiem-tra-lop-10/de-kiem-tra-ngu-van-10.jsp', site: 'vietjack', subject: 'nguvan'},
  // Loigiaihay — danh mục đề HK1 lớp 10
  {url: 'https://loigiaihay.com/tong-hop-de-thi-hoc-ki-1-lop-10-e30189.html', site: 'loigiaihay', subject: 'other'},
  {url: 'https://loigiaihay.com/de-thi-hoc-ki-1-toan-10-ket-noi-tri-thuc-co-dap-an-va-loi-giai-chi-tiet-a124495.html', site: 'loigiaihay', subject: 'toan'},
  {url: 'https://loigiaihay.com/de-thi-hoc-ki-1-van-10-ket-noi-tri-thuc-co-dap-an-va-loi-giai-chi-tiet-a124496.html', site: 'loigiaihay', subject: 'nguvan'},
  {url: 'https://loigiaihay.com/de-thi-hoc-ki-1-anh-10-global-success-co-dap-an-va-loi-giai-chi-tiet-a124497.html', site: 'loigiaihay', subject: 'tienganh'},
];

const KEY_SUBJECT = /(toan|vat-li|vat-ly|ngu-van|van-10|tieng-anh|anh-10)/i;
const KEY_EXAM = /(cuoi-ki-1|cuoi-hoc-ki-1|hoc-ki-1|hk1|ck1|cuoi-ky-1|de-so-\d+)/i;

async function main() {
  const samples = process.argv.includes('--samples');
  mkdirSync('research', {recursive: true});
  mkdirSync('research/crawl/samples', {recursive: true});

  const pageQueue: {url: string; site: Site; subject: Subject; from: string}[] = [];
  const seen = new Set<string>();
  const pageTitles: Record<string, string> = {};

  for (const seed of SEEDS) {
    const html = await get(seed.url);
    if (!html) {
      console.log('SEED FAIL', seed.url);
      continue;
    }
    const title = extractTitle(html);
    pageTitles[seed.url] = title;
    console.log(`SEED OK [${seed.site}/${seed.subject}] ${title.slice(0, 90)} (${html.length} bytes)`);
    if (samples && pageQueue.length < 2) {
      writeFileSync(`research/crawl/samples/seed-${seed.site}-${seed.subject}.html`, html);
    }
    const links = extractLinks(html, seed.url);
    for (const l of links) {
      const subj = classifySubject(l.url + ' ' + l.text, l.text);
      const isExam = /(\.jsp|\.html)$/.test(l.url) && KEY_EXAM.test(l.url + ' ' + l.text);
      const relevant = subj !== 'other' || seed.subject !== 'other';
      const yearOk = seed.site === 'loigiaihay' ? true : /2026\s*[-–—_]\s*2027/.test(l.url + ' ' + l.text);
      // loại trang khối khác (lớp 7, 11, 12...) và giữa kì
      const gradeOk = !/(lop-(6|7|8|9|11|12)|khoi-(6|7|8|9|11|12)|-7-|lop-7|lop-11|lop-12|-11-|-12-)/.test(l.url);
      const notMid = !/giua-ki|giua-hoc-ki|giua-ky/.test(l.url);
      if (isExam && relevant && KEY_SUBJECT.test(l.url + ' ' + l.text) && yearOk && gradeOk && notMid && !seen.has(l.url)) {
        seen.add(l.url);
        pageQueue.push({url: l.url, site: seed.site, subject: subj === 'other' ? seed.subject : subj, from: seed.url});
      }
    }
  }

  console.log(`Tìm thấy ${pageQueue.length} trang đề năm học 2026-2027.`);
  // Giới hạn an toàn
  const MAX_PAGES = 320;
  const queue = pageQueue.slice(0, MAX_PAGES);
  const sources: SourcePage[] = [];
  let done = 0;
  const savedLgh = new Set<string>();


  const workers = Array.from({length: 6}, async () => {
    while (queue.length) {
      const job = queue.shift()!;
      const html = await get(job.url);
      done++;
      if (!html) {
        console.log(`FAIL [${done}] ${job.url}`);
        continue;
      }
      const title = extractTitle(html);
      let qs: RawQuestion[];
      if (job.site === 'vietjack') qs = parseVietJackQuestions(html, job.url, title, job.subject);
      else qs = parseLoigiaiQuestions(html, job.url, title, job.subject);
      const year2026 = /2026\s*[-–—]\s*2027/.test(title + ' ' + html.slice(0, 20000));
      if (job.site === 'loigiaihay' && qs.length === 0) {
        console.log(`0 câu [${done}] ${job.url}`);
      }
      if (qs.length > 0) {
        sources.push({site: job.site, subject: job.subject, url: job.url, title, year2026, questions: qs});
        console.log(`OK [${done}] [${job.site}/${job.subject}] ${qs.length} câu — ${title.slice(0, 80)}`);
      } else {
        console.log(`0 câu [${done}] ${job.url} — ${title.slice(0, 60)}`);
      }
      if (samples && (sources.length <= 3 || (job.site === 'loigiaihay' && !savedLgh.has(job.url)) && savedLgh.size < 2)) {
        if (job.site === 'loigiaihay') savedLgh.add(job.url);
        writeFileSync(`research/crawl/samples/page-${job.site}-${sources.length}-${job.subject}.html`, html);
      }
    }
  });
  await Promise.all(workers);

  const totalQ = sources.reduce((a, s) => a + s.questions.length, 0);
  const bySubject: Record<string, number> = {};
  for (const s of sources) bySubject[s.subject] = (bySubject[s.subject] ?? 0) + s.questions.length;

  writeFileSync('research/crawl/index.json', JSON.stringify({sources: sources.map((s) => ({site: s.site, subject: s.subject, url: s.url, title: s.title, year2026: s.year2026, count: s.questions.length}))}, null, 2));
  writeFileSync('research/crawl/questions.json', JSON.stringify(sources.flatMap((s) => s.questions), null, 1));
  console.log('==== TỔNG KẾT ====');
  console.log('Trang có câu hỏi:', sources.length, '| Tổng câu:', totalQ);
  console.log('Theo môn:', JSON.stringify(bySubject));
  writeFileSync('research/crawl/summary.txt', [
    `generatedAt: ${new Date().toISOString()}`,
    `pages: ${sources.length}`,
    `questions: ${totalQ}`,
    `bySubject: ${JSON.stringify(bySubject)}`,
    ...sources.map((s) => `${s.site}\t${s.subject}\t${s.questions.length}\t${s.year2026 ? '2026-2027' : '-'}\t${s.url}\t${s.title}`),
  ].join('\n'));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
