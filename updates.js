const pagesEdition = document.documentElement.dataset.edition === 'pages';
const refreshInterval = 5 * 60 * 1000;
const updateSections = { 3: '最新政治学论文', 4: '最新国际新闻' };
const journalSources = [
  ['0003-0554', 'American Political Science Review'],
  ['0010-4140', 'Comparative Political Studies'],
  ['0305-7410', 'The China Quarterly'],
  ['0092-5853', 'American Journal of Political Science'],
  ['0022-3816', 'The Journal of Politics'],
  ['0043-8871', 'World Politics'],
];

async function publicPapers() {
  const publishedBefore = new Date().toISOString().slice(0, 10);
  const results = await Promise.allSettled(journalSources.map(async ([issn, source]) => {
    const params = new URLSearchParams({
      filter: 'type:journal-article,until-pub-date:' + publishedBefore,
      sort: 'published',
      order: 'desc',
      rows: 6,
    });
    const response = await fetch('https://api.crossref.org/journals/' + issn + '/works?' + params);
    if (!response.ok) throw Error('Crossref HTTP ' + response.status);
    const { message } = await response.json();
    return message.items
      .filter(item => item.title?.[0] && item.DOI &&
        !/^(corrigendum|front matter|back matter|erratum|reviewers)/i.test(item.title[0]))
      .slice(0, 3)
      .map(item => ({
        title: item.title[0].replace(/<[^>]*>/g, ''),
        source,
        date: (item.published?.['date-parts']?.[0] || []).join('-'),
        url: 'https://doi.org/' + item.DOI.split('/').map(encodeURIComponent).join('/'),
      }));
  }));
  const items = results.flatMap(result => result.status === 'fulfilled' ? result.value : []);
  if (!items.length) throw Error('Crossref 期间未返回论文');
  return { items, updated: new Date().toISOString() };
}

function updatePanel() {
  return box(updateSections[current], `
    <button type="button" id="updates-refresh">刷新</button>
    <p class="muted" id="updates-status" aria-live="polite"></p>
    <div id="updates-results"></div>
  `);
}

const updateLoads = new WeakSet();

async function refreshUpdates() {
  const status = $('#updates-status');
  const list = $('#updates-results');
  if (!status || updateLoads.has(status)) return;
  updateLoads.add(status);
  const button = $('#updates-refresh');
  const section = current;
  const storageKey = 'public-updates:' + section;
  button.disabled = true;
  status.textContent = '正在更新…';
  try {
    let data;
    let cached = false;
    try {
      if (pagesEdition) {
        data = await publicPapers();
      } else {
        const response = await fetch('./api/brief');
        if (!response.ok) throw Error('资讯源暂不可用');
        data = await response.json();
      }
      save(storageKey, data);
    } catch {
      data = get(storageKey, null);
      cached = true;
    }
    if (!status.isConnected) return;
    if (!data?.items?.length) {
      status.textContent = '暂未获得更新，请稍后刷新。';
      return;
    }

    status.textContent = (cached ? '上次成功获取 ' : '更新于 ') +
      new Date(data.updated).toLocaleString('zh-CN');
    list.replaceChildren(...data.items.map(item => {
      const row = document.createElement('div');
      row.className = 'course';
      const meta = document.createElement('small');
      meta.textContent = [item.source, item.date ||
        (item.time ? new Date(item.time).toLocaleDateString('zh-CN') : '')].filter(Boolean).join(' · ');
      const title = document.createElement('h3');
      const link = document.createElement('a');
      link.textContent = item.title;
      if (item.url?.startsWith('https://')) link.href = item.url;
      link.target = '_blank';
      link.rel = 'noopener';
      title.append(link);
      row.append(meta, title);
      if (item.summary) {
        const summary = document.createElement('p');
        summary.textContent = item.summary;
        row.append(summary);
      }
      if (!pagesEdition && typeof useItem === 'function') {
        const analyze = document.createElement('button');
        analyze.type = 'button';
        analyze.textContent = '带入站内分析';
        analyze.onclick = () => {
          const material = $('#material');
          material.value = [item.title, item.source, meta.textContent, item.summary, item.url]
            .filter(Boolean).join('\n');
          material.dispatchEvent(new Event('input'));
          material.focus();
        };
        row.append(analyze);
      }
      return row;
    }));
  } finally {
    updateLoads.delete(status);
    button.disabled = false;
  }
}

const updatesRender = render;
render = function () {
  updatesRender();
  if (pagesEdition ? current !== 3 : current !== 4) return;
  $('#view').querySelector('.intro').insertAdjacentHTML('afterend', updatePanel());
  $('#updates-refresh').onclick = refreshUpdates;
  refreshUpdates();
};
render();

setInterval(() => {
  if (document.visibilityState !== 'visible' || !navigator.onLine) return;
  refreshUpdates();
  if (!pagesEdition && (current === 3 || current === 4) && typeof loadFeed === 'function') loadFeed();
}, refreshInterval);
