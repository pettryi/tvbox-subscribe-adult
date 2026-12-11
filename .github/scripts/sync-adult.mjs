// 从主仓的已发布产物里取成人单仓，三个候选地址依次回退，拿到就校验形状。
// 拿不到时以非 0 退出，让 workflow 保留旧文件而不是把订阅写空。
import { mkdirSync, writeFileSync } from 'node:fs';

const SOURCES = [
  'https://raw.githubusercontent.com/pettryi/yingshicang/gh-pages/adult.json',
  'https://cdn.jsdelivr.net/gh/pettryi/yingshicang@gh-pages/adult.json',
  'https://ghproxy.net/https://raw.githubusercontent.com/pettryi/yingshicang/gh-pages/adult.json',
];

let lastError = '';
for (const url of SOURCES) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(25000) });
    if (!res.ok) {
      lastError = `${url} → HTTP ${res.status}`;
      console.log(lastError);
      continue;
    }
    const data = await res.json();
    const sites = Array.isArray(data?.sites) ? data.sites : [];
    if (sites.length === 0) {
      lastError = `${url} → sites 为空`;
      console.log(lastError);
      continue;
    }
    mkdirSync('site', { recursive: true });
    writeFileSync('site/adult.json', JSON.stringify(data, null, 2));
    console.log(`来源 ${url}，成人站 ${sites.length} 个`);
    process.exit(0);
  } catch (error) {
    lastError = `${url} → ${error instanceof Error ? error.message : String(error)}`;
    console.log(lastError);
  }
}

console.error(`三个候选地址都拿不到：${lastError}`);
process.exit(1);
