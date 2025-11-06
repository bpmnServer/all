const fs = require('fs');
const path = require('path');
const glob = require('glob');
const matter = require('gray-matter');

const docsPath = './docs'; // Local folder with Markdown docs cloned from GitHub

const output = {};

function extractExamples(content) {
  const regex = /```xml\s*[\r\n]+([\s\S]*?)```/gim;
  const matches = [];
  let match;
  const maxSnippetLength = 2000;

  while ((match = regex.exec(content)) !== null) {
    const rawSnippet = match[1].trim();

    if (rawSnippet.length < maxSnippetLength) {
      matches.push({
        _type: 'xml',
        code: rawSnippet
      });
    } else {
      matches.push({
        _type: 'xml',
        code: rawSnippet.slice(0, maxSnippetLength) + '\n<!-- Truncated -->'
      });
    }
  }

  if (matches.length > 0) {
    return matches; // or return matches for all
  } else {
    return null;
  }
}

function extractExamples2(content) {
  const maxChunkSize = 2000;

  const xmlMatch = content.match(/```xml\s*[\r\n]+([\s\S]*?)```/im);
  if (xmlMatch) {
    let code = xmlMatch[1].trim();
    if (code.length > maxChunkSize) {
      code = code.slice(0, maxChunkSize) + '\n<!-- Truncated -->';
    }
    console.log('✅ Found XML block:\n' + code.slice(0, 100) + '...');
    return {
      _type: 'xml',
      code
    };
  } else {
    console.log('❌ No XML block found');
    return null;
  }
}

function normalizeTitle(filePath) {
  return path.basename(filePath, '.md')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

function toCamelCase(str) {
  return str
    .toLowerCase()
    .replace(/[-_\s]+(.)?/g, (_, c) => c ? c.toUpperCase() : '');
}

function processFile(filePath) {
    console.log(`Processing: ${filePath}`);
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { content, data } = matter(raw);
  const examples = extractExamples(content);
  const title = normalizeTitle(filePath);
  const key = toCamelCase(title);
  if (examples !== null) {  
console.log(`${examples[0].code.slice(0, 100)}...`);
    output[key] = {
      title,
      reference: filePath.replace(docsPath, '').replace(/\.md$/, ''),
      description: data?.description || content.slice(0, 200).replace(/\n/g, ' '),
      bpmnPattern: examples[0].code, // You can manually enrich this later
    };
  }
}

// Search all markdown files
glob(`${docsPath}/**/*.md`, {}, (err, files) => {
  if (err) throw err;

  //    processFile('./docs/examples/callProcess.md'); // Process the main index file
  files.forEach(processFile);

  fs.writeFileSync('actionCatalog.json', JSON.stringify(output, null, 2));
  console.log('✅ Action catalog generated: actionCatalog.json');
});
