const weightKey = 'weight-log';
const weightFormat = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 });

function isWeightPage() {
  return location.hash === '#p5/weight';
}

function weightRecords() {
  return Object.entries(get(weightKey, {})).sort(([a], [b]) => a.localeCompare(b));
}

function weightPage() {
  const records = weightRecords();
  const latest = records.at(-1);
  const change = latest ? Number((latest[1] - records[0][1]).toFixed(2)) : 0;
  return box('减肥记录', `
    <p><a href="#p5">返回生活健康</a></p>
    <form id="weight-form">
      <div class="actions">
        <label>记录日期 <input name="date" type="date" required value="${today()}" max="${today()}"></label>
        <label>体重（公斤） <input name="weight" type="number" required min="0.01" step="0.01" inputmode="decimal" value="${get(weightKey, {})[today()] ?? ''}"></label>
        <button class="primary">保存记录</button>
      </div>
      <small>每个日期保留一条记录。记录存放在当前浏览器。</small>
      <p id="weight-status" role="status" hidden></p>
    </form>
  `) + box('体重趋势', latest ? `
    <p>最近记录 <strong>${weightFormat.format(latest[1])} 公斤</strong> · ${esc(latest[0])}</p>
    ${records.length > 1 ? `
      <p>较首条记录变化 ${change > 0 ? '+' : ''}${weightFormat.format(change)} 公斤</p>
      <canvas id="weight-trend" width="720" height="280" style="width:100%;max-width:720px;height:auto" role="img" aria-label="体重按日期变化，具体数值见历史记录"></canvas>
    ` : '<p class="muted">记录第二个日期后即可查看趋势。</p>'}
  ` : '<p class="muted">保存第一条体重记录后，这里会显示数据。</p>') + (latest ? box('历史记录',
    [...records].reverse().map(([date, weight]) => `
      <div class="row">
        <time datetime="${esc(date)}">${esc(date)}</time> · <strong>${weightFormat.format(weight)} 公斤</strong>
        <button type="button" data-edit-weight="${esc(date)}">编辑<span class="weight-edit-date"> ${esc(date)}</span></button>
      </div>
    `).join('')) : '');
}

function drawWeightTrend() {
  const canvas = $('#weight-trend');
  if (!canvas) return;
  const context = canvas.getContext('2d');
  const records = weightRecords();
  const values = records.map(([, weight]) => weight);
  const low = Math.min(...values);
  const high = Math.max(...values);
  const padding = Math.max((high - low) / 8, 0.1);
  const min = low - padding;
  const max = high + padding;
  const start = Date.parse(records[0][0]);
  const end = Date.parse(records.at(-1)[0]);
  const left = 100;
  const right = 690;
  const top = 18;
  const bottom = 235;
  const points = records.map(([date, weight]) => [
    left + (right - left) * (Date.parse(date) - start) / (end - start),
    bottom - (bottom - top) * (weight - min) / (max - min)
  ]);

  context.font = '24px system-ui, sans-serif';
  context.fillStyle = '#355646';
  context.strokeStyle = '#c7d4cb';
  context.textBaseline = 'middle';
  context.textAlign = 'right';
  for (const fraction of [0, 0.5, 1]) {
    const y = bottom - (bottom - top) * fraction;
    context.beginPath();
    context.moveTo(left, y);
    context.lineTo(right, y);
    context.stroke();
    context.fillText(weightFormat.format(min + (max - min) * fraction), left - 12, y);
  }
  context.textAlign = 'left';
  context.fillText(records[0][0], left, bottom + 24);
  context.textAlign = 'right';
  context.fillText(records.at(-1)[0], right, bottom + 24);

  context.strokeStyle = '#286246';
  context.fillStyle = '#286246';
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) context.lineTo(...point);
  context.stroke();
  for (const [x, y] of points) {
    context.beginPath();
    context.arc(x, y, 5, 0, 2 * Math.PI);
    context.fill();
  }
}

function fillWeightForm(form) {
  form.elements.weight.value = get(weightKey, {})[form.elements.date.value] ?? '';
}

function showWeightStatus(message) {
  const status = $('#weight-status');
  status.hidden = false;
  status.textContent = message;
}

document.addEventListener('change', event => {
  if (event.target.matches('#weight-form [name="date"]')) fillWeightForm(event.target.form);
});

document.addEventListener('click', event => {
  const button = event.target.closest('[data-edit-weight]');
  if (!button) return;
  const form = $('#weight-form');
  form.elements.date.value = button.dataset.editWeight;
  fillWeightForm(form);
  form.elements.weight.focus();
});

document.addEventListener('submit', event => {
  const form = event.target;
  if (form.id !== 'weight-form') return;
  event.preventDefault();
  if (!form.reportValidity()) return;
  const date = form.elements.date.value;
  const weight = form.elements.weight.valueAsNumber;
  if (!date || date > today() || !Number.isFinite(weight) || weight <= 0) return;

  try {
    save(weightKey, { ...get(weightKey, {}), [date]: weight });
  } catch {
    showWeightStatus('无法写入浏览器存储，请检查存储设置。');
    return;
  }
  render();
  const updated = $('#weight-form');
  updated.elements.date.value = date;
  updated.elements.weight.value = weight;
  updated.querySelector('button').focus({ preventScroll: true });
  showWeightStatus(`已保存 ${date} 的记录。`);
});
