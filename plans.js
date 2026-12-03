const planDate = date => date.toLocaleDateString('sv-SE');
const planMonthTitle = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'long' });
const planDayTitle = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' });
const planWeekdays = ['一', '二', '三', '四', '五', '六', '日'];
const weeklyPlan = [
  [['整理本周学习笔记', 30], ['制定下周学习目标', 15]],
  [['复习政治学概念卡片', 20], ['复习雅思词汇', 15]],
  [['精读一篇政治学文献', 45], ['记录论证与证据', 20]],
  [['练习学术英语长难句', 20], ['复习雅思词汇', 15]],
  [['比较两个政治制度案例', 35], ['整理待验证的研究问题', 20]],
  [['阅读时政新闻并写分析', 30], ['复习雅思词汇', 15]],
  [['整理本周文献和笔记', 30], ['安排运动', 30]]
];

let selectedPlanDate = new Date();
let planMessage = '';

function planDates() {
  const year = selectedPlanDate.getFullYear();
  const month = selectedPlanDate.getMonth();
  const days = new Date(year, month + 1, 0).getDate();
  return Array.from({ length: days }, (_, index) => new Date(year, month, index + 1));
}

function monthlyPlan() {
  const dates = planDates();
  const selected = planDate(selectedPlanDate);
  const todayKey = today();
  const offset = (dates[0].getDay() + 6) % 7;
  let total = 0;
  let done = 0;
  const cells = dates.map(date => {
    const key = planDate(date);
    const list = tasks(key);
    const completed = list.filter(task => task[2]).length;
    total += list.length;
    done += completed;
    return `<button class="plan-day" type="button" data-plan-day="${date.getDate()}"
        aria-pressed="${key === selected}" ${key === todayKey ? 'aria-current="date"' : ''}
        aria-label="${planDayTitle.format(date)}，${list.length} 项任务，完成 ${completed} 项">
      <span class="plan-date-number">${date.getDate()}</span>
      ${list.length ? `<span class="plan-day-count">${completed}/${list.length}</span>
      <span class="plan-day-task">${esc(list[0][0])}</span>` : ''}
    </button>`;
  }).join('');

  return box('每月安排', `
    <div class="plan-toolbar">
      <button type="button" data-plan-month="-1">上月</button>
      <strong aria-live="polite">${planMonthTitle.format(selectedPlanDate)}</strong>
      <button type="button" data-plan-month="1">下月</button>
      <button type="button" data-plan-today>回到今天</button>
    </div>
    <p>本月完成 <strong>${done} / ${total}</strong> 项</p>
    <div class="plan-calendar" aria-label="月历">
      ${planWeekdays.map(day => `<span class="plan-weekday">周${day}</span>`).join('')}
      ${'<span aria-hidden="true"></span>'.repeat(offset)}
      ${cells}
    </div>
    <div class="actions">
      <button type="button" data-plan-generate>生成本月学习安排</button>
      <small>按星期填入学习任务，从今天起补充本月尚未安排的日期。</small>
    </div>
    <p role="status" ${planMessage ? '' : 'hidden'}>${esc(planMessage)}</p>
  `) + box('每日任务清单', `
    <p>${planDayTitle.format(selectedPlanDate)}</p>
    ${tasksHTML(selected) || '<p class="muted plan-empty"><img src="reading-monkey.webp" alt="" width="48" height="48">当天还没有任务。</p>'}
    <form id="newtask" class="actions">
      <input required name="task" aria-label="任务名称" placeholder="新增任务">
      <label>预计分钟 <input required name="minutes" type="number" min="1" max="1440" value="15" style="width:5rem"></label>
      <button>添加任务</button>
    </form>
  `);
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-plan-day], [data-plan-month], [data-plan-today], [data-plan-generate]');
  if (!button) return;
  const { planDay, planMonth, planToday } = button.dataset;
  planMessage = '';
  if (planDay) {
    selectedPlanDate.setDate(Number(planDay));
  } else if (planMonth) {
    selectedPlanDate = new Date(selectedPlanDate.getFullYear(), selectedPlanDate.getMonth() + Number(planMonth), 1);
  } else if (planToday !== undefined) {
    selectedPlanDate = new Date();
  } else {
    const todayKey = today();
    let added = 0;
    for (const date of planDates()) {
      const key = planDate(date);
      if (key < todayKey || tasks(key).length) continue;
      save('tasks' + key, weeklyPlan[date.getDay()].map(([name, minutes]) => [name, minutes, false]));
      added++;
    }
    planMessage = added ? `已为 ${added} 天添加学习任务。` : '本月没有可以补充的日期。';
  }
  render();
  const selector = planDay ? `[data-plan-day="${planDay}"]` :
    planMonth ? `[data-plan-month="${planMonth}"]` : planToday !== undefined ? '[data-plan-today]' : '[data-plan-generate]';
  $(selector).focus({ preventScroll: true });
});

document.addEventListener('submit', event => {
  const form = event.target;
  if (form.id !== 'newtask') return;
  event.preventDefault();
  const name = form.elements.task.value.trim();
  if (!name || !form.reportValidity()) return;
  const key = planDate(selectedPlanDate);
  save('tasks' + key, [...tasks(key), [name, form.elements.minutes.valueAsNumber, false]]);
  render();
  $('#newtask [name="task"]').focus({ preventScroll: true });
});
