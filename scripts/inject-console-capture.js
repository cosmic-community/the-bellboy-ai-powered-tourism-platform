const fs = require('fs');
const path = require('path');

const buildDir = path.join(process.cwd(), '.next');
const serverDir = path.join(buildDir, 'server', 'app');

function injectScriptTag(htmlContent) {
  const scriptTag = '<script src="/dashboard-console-capture.js"></script>';
  
  if (htmlContent.includes(scriptTag)) {
    return htmlContent;
  }
  
  const headCloseTag = '</head>';
  if (htmlContent.includes(headCloseTag)) {
    return htmlContent.replace(headCloseTag, `  ${scriptTag}\n${headCloseTag}`);
  }
  
  return htmlContent;
}

function processDirectory(dir) {
  if (!fs.existsSync(dir)) {
    return;
  }
  
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processDirectory(filePath);
    } else if (file.endsWith('.html')) {
      const content = fs.readFileSync(filePath, 'utf8');
      const modifiedContent = injectScriptTag(content);
      fs.writeFileSync(filePath, modifiedContent, 'utf8');
      console.log(`✓ Injected console capture into ${filePath}`);
    }
  });
}

console.log('Starting console capture script injection...');
processDirectory(serverDir);
console.log('Console capture script injection complete!');