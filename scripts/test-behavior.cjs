const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
function excerpt(start, end) {
  const first = html.indexOf(start);
  const last = html.indexOf(end, first);
  if (first < 0 || last < 0) throw new Error('Missing function: ' + start);
  return html.slice(first, last);
}
const store = new Map();
const alerts = [];
const context = vm.createContext({
  console, Set, JSON, Number, Object, String, Date,
  vocabularyData: [{word:'example'}],
  localStorage: {
    getItem: key => store.has(key) ? store.get(key) : null,
    setItem: (key, value) => store.set(key, value),
    removeItem: key => store.delete(key)
  },
  confirm: () => true,
  alert: message => alerts.push(message),
  initFlashcards: () => {},
  renderHeatmap: () => {}
});
vm.runInContext("const SM2_KEY='sm2', DAILY_KEY='daily', GOAL_KEY='goal'; let sm2Store={}, dailyStore={}, dailyGoal=20;", context);
vm.runInContext(excerpt('async function restoreBackup(input)', 'function shuffleArray(a)'), context);
vm.runInContext(excerpt('function localDateKey(date)', 'function saveDaily()'), context);
const elements = {};
context.document = {getElementById: id => elements[id] || (elements[id] = {style:{}})};
context.shuffleArray = array => array;
context.renderQuestion = () => {};
context.fillBlankQuestions = Array.from({length:30}, (_, index) => index);
vm.runInContext("let quizCount=0, quizQuestions=[], quizIndex=0, quizScore=0, quizMistakes=[], quizAnswered=false;", context);
vm.runInContext(excerpt('function startQuiz()', 'function renderQuestion()'), context);
async function run() {
  const backup = { sm2: { example: { ef:2.5, interval:1, reps:1, due:1, lapses:0, seen:1 } }, daily: {'2026-12-30':2}, goal:20 };
  const input = data => ({files:[{size:20,text:async()=>JSON.stringify(data)}],value:'backup.json'});
  await context.restoreBackup(input(backup));
  assert.equal(JSON.parse(store.get('sm2')).example.reps, 1);
  assert.equal(JSON.parse(store.get('daily'))['2026-12-30'], 2);
  const saved = store.get('sm2');
  await context.restoreBackup(input({...backup, goal:0}));
  assert.equal(store.get('sm2'), saved);
  context.confirm = () => false;
  await context.restoreBackup(input({...backup, sm2:{}}));
  assert.equal(store.get('sm2'), saved);
  assert.equal(context.localDateKey(new Date(2026, 0, 2, 0, 15)), '2026-01-02');
  context.startQuiz();
  assert.equal(vm.runInContext('quizQuestions.length', context), 30);
  assert.equal(vm.runInContext('quizCount', context), 0);
  context.fillBlankQuestions.push(30);
  context.startQuiz();
  assert.equal(vm.runInContext('quizQuestions.length', context), 31);
  assert.ok(alerts.some(message => message.startsWith('Backup could not be restored')));
  console.log('Backup restore, invalid input, cancellation, local dates and quiz selection passed.');
}
run().catch(error => { console.error(error); process.exitCode = 1; });

