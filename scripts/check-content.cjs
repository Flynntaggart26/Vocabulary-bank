const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
function readArray(name) {
  const start = html.indexOf('const ' + name + '=[');
  const end = html.indexOf('];', start);
  if (start < 0 || end < 0) throw new Error('Missing data array: ' + name);
  const literal = html.slice(start, end + 1).slice(('const ' + name + '=').length);
  return vm.runInNewContext(literal, Object.create(null), { timeout: 1000 });
}
const words = readArray('vocabularyData');
const questions = readArray('fillBlankQuestions');
const issues = [];
const seen = new Set();
for (const word of words) {
  if (!word.word || !word.turkishMeaning || !word.category) issues.push('Incomplete vocabulary entry');
  if (seen.has(word.word)) issues.push('Duplicate word: ' + word.word);
  seen.add(word.word);
}
questions.forEach((q, index) => {
  if (!q.sentence || !q.sentence.includes('________')) issues.push('Missing blank: question ' + (index + 1));
  if (!Array.isArray(q.options) || q.options.length !== 4) issues.push('Invalid options: question ' + (index + 1));
  else if (!q.options.includes(q.correctAnswer)) issues.push('Answer absent from options: question ' + (index + 1));
});
if (issues.length) { console.error(issues.join('\n')); process.exitCode = 1; }
else console.log(words.length + ' words and ' + questions.length + ' questions passed structural checks.');

