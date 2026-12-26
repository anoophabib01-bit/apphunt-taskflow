const icons = require('lucide-react');
const wanted = ['Twitter', 'Linkedin', 'Github', 'GitHub', 'Facebook', 'Instagram', 'Youtube', 'Rss', 'Globe', 'Mail', 'Send', 'Message', 'External', 'Link', 'Share'];
const found = wanted.filter(name => icons[name]);
const missing = wanted.filter(name => !icons[name]);
console.log('Found:', found.join(', '));
console.log('Missing:', missing.join(', '));
console.log('Similar to Github:', Object.keys(icons).filter(k => k.toLowerCase().includes('github')).join(', '));
console.log('Similar to Twitter:', Object.keys(icons).filter(k => k.toLowerCase().includes('twitter')).join(', '));
