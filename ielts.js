const ieltsTopics = {
  '教育': 'curriculum|课程体系;assessment|评估;literacy|读写能力;tuition|学费；教学;scholarship|奖学金;compulsory|义务的；强制的;vocational|职业教育的;academic|学术的;discipline|学科；纪律;qualification|资格；资历;attainment|成就；达到的水平;enrolment|入学注册;pedagogy|教学法;graduate|毕业生；毕业;inequality|不平等',
  '环境': 'emission|排放;renewable|可再生的;conservation|保护；节约;biodiversity|生物多样性;habitat|栖息地;ecosystem|生态系统;deforestation|森林砍伐;drought|干旱;pollution|污染;sustainability|可持续性;degradation|退化；恶化;contamination|污染；沾染;mitigate|减轻;scarcity|短缺;resilience|恢复力；韧性',
  '科技': 'innovation|创新;automation|自动化;algorithm|算法;privacy|隐私;surveillance|监控;infrastructure|基础设施;efficiency|效率;accessible|易于获取的;obsolete|过时的;disseminate|传播;prototype|原型;application|应用；申请;reliable|可靠的;data breach|数据泄露;digital divide|数字鸿沟',
  '健康': 'prevention|预防;sedentary|久坐的;nutrition|营养;prevalence|流行程度；患病率;chronic|慢性的;diagnosis|诊断;immunity|免疫力;rehabilitation|康复;intervention|干预;well-being|健康与福祉;transmission|传播;screening|筛查;sanitation|公共卫生；环境卫生;public health|公共卫生;life expectancy|预期寿命',
  '城市与交通': 'congestion|拥堵;commute|通勤;urbanisation|城市化;pedestrian|行人;municipal|市政的;affordable|负担得起的;amenity|便利设施;suburb|郊区;density|密度;redevelopment|重新开发;evacuation|疏散;zoning|土地用途分区;public transport|公共交通;housing shortage|住房短缺;green space|绿地',
  '经济与工作': 'productivity|生产率;expenditure|支出;revenue|收入;incentive|激励;subsidy|补贴;inflation|通货膨胀;labour|劳动力；劳动;recession|经济衰退;livelihood|生计;entrepreneur|创业者;fluctuate|波动;prosperity|繁荣;outsourcing|外包;employment|就业;consumer|消费者',
  '社会与文化': 'heritage|文化遗产;diversity|多样性;cohesion|凝聚力;migration|迁移;integration|融合;discrimination|歧视;stereotype|刻板印象;demographic|人口统计的;participation|参与;preserve|保护；保存;tradition|传统;identity|认同；身份;representation|代表；呈现;accessibility|可及性;social mobility|社会流动',
  '学术阅读与写作': 'evidence|证据;assumption|假设;interpretation|解释;correlation|相关性;causation|因果关系;substantial|显著的；大量的;consistent|一致的;whereas|然而；相比之下;consequently|因此;derive|源于；推导;indicate|表明;evaluate|评估;constraint|限制条件;implication|影响；含义;trade-off|权衡',
};
const ieltsWords = Object.entries(ieltsTopics).flatMap(([topic, words]) =>
  words.split(';').map(entry => {
    const [word, meaning] = entry.split('|');
    return { topic, word, meaning };
  })
);
const ieltsIntervals = [1, 2, 4, 7, 15, 30];
const ieltsKey = 'ielts-reviews';
let ieltsTopic = '';
let ieltsRevealed = false;

function ieltsPanel() {
  const progress = get(ieltsKey, {});
  const words = ieltsWords.filter(item => !ieltsTopic || item.topic === ieltsTopic);
  const due = words.filter(item => progress[item.word] && progress[item.word].due <= today())
    .sort((a, b) => progress[a.word].due.localeCompare(progress[b.word].due));
  const fresh = words.filter(item => !progress[item.word]);
  const item = due[0] || fresh[0];
  const next = words.map(item => progress[item.word]?.due).filter(Boolean).sort()[0];

  return box('雅思高频词 · 间隔复习', `
    <div class="actions">
      <label>主题 <select id="ielts-topic">
        <option value="">全部主题</option>
        ${Object.keys(ieltsTopics).map(topic => `<option ${topic === ieltsTopic ? 'selected' : ''}>${esc(topic)}</option>`).join('')}
      </select></label>
      <span aria-live="polite">${due.length} 个待复习 · ${fresh.length} 个新词 · 共 ${words.length} 个</span>
    </div>
    ${item ? `<div class="flash">
      <h3>${esc(item.word)}</h3>
      ${ieltsRevealed ? `<p>${esc(item.meaning)}</p>
        <div class="actions">
          <button data-ielts-word="${esc(item.word)}" data-ielts-rating="forgot">忘记了</button>
          <button data-ielts-word="${esc(item.word)}" data-ielts-rating="remembered">记住了</button>
        </div>` : '<button id="ielts-reveal">显示释义</button>'}
    </div>` : `<p>这个主题已完成本轮复习。${next ? '下一次复习日期：' + esc(next) : ''}</p>`}
    <small>答对后依次间隔 1、2、4、7、15、30 天。忘记的词次日再复习。</small>
    <details><summary>查看本主题词表</summary>
      ${words.map(({ word, meaning }) => `<div class="row"><strong>${esc(word)}</strong> · ${esc(meaning)}</div>`).join('')}
    </details>
  `);
}

document.addEventListener('change', event => {
  if (event.target.id !== 'ielts-topic') return;
  ieltsTopic = event.target.value;
  ieltsRevealed = false;
  render();
  $('#ielts-topic').focus();
});

document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.id === 'ielts-reveal') {
    ieltsRevealed = true;
    render();
    $('[data-ielts-rating]').focus();
    return;
  }
  const { ieltsWord: word, ieltsRating: rating } = button.dataset;
  if (!word) return;
  const progress = get(ieltsKey, {});
  const step = rating === 'forgot' ? 0 : Math.min((progress[word]?.step ?? -1) + 1, ieltsIntervals.length - 1);
  const due = new Date();
  due.setDate(due.getDate() + ieltsIntervals[step]);
  progress[word] = { step, due: due.toLocaleDateString('sv-SE') };
  save(ieltsKey, progress);
  ieltsRevealed = false;
  render();
  ($('#ielts-reveal') || $('#ielts-topic')).focus();
});
