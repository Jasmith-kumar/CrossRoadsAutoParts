const fs = require('fs');
const path = require('path');

const walk = (d) => {
  let results = [];
  const list = fs.readdirSync(d);
  list.forEach(file => {
    file = path.join(d, file);
    if (fs.statSync(file).isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(file);
    }
  });
  return results;
};

const files = walk('./src');

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Hero Gradients
  content = content.replace(/from-primary-900/g, 'from-bg-base');
  content = content.replace(/via-primary-900\/90/g, 'via-bg-base/90');
  content = content.replace(/to-primary-900\/40/g, 'to-bg-base/40');
  
  // Backgrounds
  content = content.replace(/bg-bg-light/g, 'bg-transparent');
  content = content.replace(/bg-primary-900/g, 'bg-transparent');
  content = content.replace(/bg-primary-800/g, 'bg-white/5');
  content = content.replace(/bg-primary-50/g, 'bg-white/5');
  content = content.replace(/bg-primary-100/g, 'bg-white/10');
  
  // Handling bg-white
  content = content.replace(/bg-white\/95/g, 'glass-panel border-x-0 border-t-0 rounded-none');
  content = content.replace(/bg-white\/90/g, 'bg-black/40 backdrop-blur-md');
  content = content.replace(/bg-white(?!\/)/g, 'glass-panel');
  
  // Text colors
  content = content.replace(/text-primary-900/g, 'text-white');
  content = content.replace(/text-primary-800/g, 'text-gray-200');
  content = content.replace(/text-primary-100/g, 'text-text-muted');
  content = content.replace(/text-secondary-600/g, 'text-text-muted');
  content = content.replace(/text-secondary-500/g, 'text-gray-400');
  
  // Borders
  content = content.replace(/border-gray-100/g, 'border-border-glass');
  content = content.replace(/border-gray-200/g, 'border-border-glass');
  content = content.replace(/border-gray-300/g, 'border-border-glass-strong');
  
  // Shadows
  content = content.replace(/shadow-sm/g, 'shadow-2xl shadow-black/50');
  content = content.replace(/shadow-primary-900\/10/g, 'shadow-accent-500/10');
  content = content.replace(/shadow-primary-900\/5/g, 'shadow-accent-500/5');
  
  // Specific element fixes
  content = content.replace(/bg-accent-50(?!\d)/g, 'bg-accent-500/10');
  
  // Update hover states
  content = content.replace(/hover:bg-primary-100/g, 'hover:bg-white/10');
  content = content.replace(/hover:bg-primary-800/g, 'hover:bg-white/10');
  content = content.replace(/hover:bg-white/g, 'hover:bg-white/10');
  
  // Fix product card images background
  content = content.replace(/bg-gray-100/g, 'bg-white/5');
  
  fs.writeFileSync(file, content);
});
console.log('Classes updated');
