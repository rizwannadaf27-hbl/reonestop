const fs = require('fs');
const readline = require('readline');

const rl = readline.createInterface({
  input: fs.createReadStream('C:/Users/Administrator/.gemini/antigravity/brain/700a7e2b-7a28-458c-8a86-9f5ef2874aea/.system_generated/logs/transcript_full.jsonl')
});

rl.on('line', (line) => {
  if (line.includes('"step_index":634')) {
    const obj = JSON.parse(line);
    const text = obj.content;
    const headings = text.match(/#{1,4} [^\r\n]+/g);
    console.log('Found step 634 headings:\n', headings);

    // Look for Requirement or Available or popup
    const matches = text.match(/[^\n]*Requirement[^\n]*/gi);
    console.log('Requirement matches:\n', matches?.slice(0, 15));
  }
});
