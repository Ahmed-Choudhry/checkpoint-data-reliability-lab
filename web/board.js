const $ = selector => document.querySelector(selector);
const stages = ['Baseline', 'Late batch', 'Recovered', 'Replay'];
const sum = (rows, key) => rows.reduce((n, row) => n + (row[key] ?? 0), 0);
const rate = (n, d) => d ? (100*n/d).toFixed(1)+'%' : '—';
const maxVolume = Math.max(...runs.flatMap(r => r.lanes.map(x => x.attempts)));
let current = 1;

$('nav').innerHTML = stages.map(stage => `<button>${stage}</button>`).join('');
const buttons = document.querySelectorAll('nav button');
buttons.forEach((button,i) => button.onclick = () => {current=i; render()});
$('#airport').onchange = render;

function laneRow(x) {
  const missing = x.attempts === null;
  const bar = missing ? '<strong>Missing</strong>' :
    `<div class="plot"><div style="width:${100*x.attempts/maxVolume}%"></div></div><b>${x.attempts}</b>`;
  return `<tr class="${x.health}">
    <th scope="row">${x.airport} ${x.lane}</th>
    <td><div class="volume">${bar}</div></td>
    <td>${rate(x.verified,x.attempts)}</td>
    <td>${x.age_min} min${x.health==='stale'?' · stale':''}</td>
  </tr>`;
}

function render() {
  const r = runs[current];
  const [received, inserted, duplicates, rejected] = r.counts;
  const stories = [
    'All six lanes reported on time.',
    'Both VLA lanes are overdue.',
    `VLA recovered ${inserted} attempts.`,
    `Replay added ${inserted} new events.`
  ];
  $('h2').textContent = stories[current];
  $('h2').classList.toggle('stale', r.status==='failed');
  buttons.forEach((button,i) => button.setAttribute('aria-pressed',i===current));

  const rows = r.lanes.filter(x => !$('#airport').value || $('#airport').value===x.airport);
  const count = rows.some(x => x.attempts!==null) ? sum(rows,'attempts') : null;
  const fresh = rows.filter(x => x.health==='fresh').length;
  $('#stats').innerHTML = `<span><b>${count??'—'}</b> attempts</span>
    <span><b>${rate(sum(rows,'verified'),count)}</b> verified</span>
    <span><b>${fresh}/${rows.length}</b> fresh lanes</span>`;
  $('tbody').innerHTML = rows.map(laneRow).join('');

  const tests = Object.values(r.tests);
  const passed = tests.filter(status => status==='pass').length;
  const evidence = [received+' received', inserted+' inserted',
    duplicates+(duplicates===1?' duplicate':' duplicates'), rejected+' quarantined',
    r.total+' unique events', passed+'/'+tests.length+' checks passed'];
  $('#trace').innerHTML = '<b>Network</b> '+evidence.map(item=>`<span>${item}</span>`).join('');
  const end = new Date(r.lanes[0].as_of.replace(' ','T')+'Z');
  const clock = date => date.toISOString().slice(11,16);
  $('#window').textContent = clock(new Date(+end-900000))+'–'+clock(end)+' UTC';
}
render();
