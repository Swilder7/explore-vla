// Add released URLs here; leave null until the resource is available.
const projectLinks = { arxiv: null, code: null };
const container = document.getElementById('resources');
for (const [key, label] of [['arxiv','arXiv'],['code','Code']]) {
 const url = projectLinks[key]; const el = document.createElement(url ? 'a' : 'span');
 el.className = 'resource' + (url ? '' : ' pending');
 if (url) { el.href=url; el.target='_blank'; el.rel='noopener noreferrer'; }
 el.append(document.createTextNode(label + (url ? ' ↗' : '')));
 if (!url) { const note=document.createElement('small'); note.textContent='Coming soon'; el.append(note); }
 container.append(el);
}
document.getElementById('copy').addEventListener('click', async () => {
 try { await navigator.clipboard.writeText(document.getElementById('bib').textContent); document.getElementById('copy-status').textContent='Citation copied.'; }
 catch { document.getElementById('copy-status').textContent='Select and copy the citation above.'; }
});
