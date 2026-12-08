// Add released public URLs here when ready.
const projectLinks = { arxiv: null, github: null };
for (const [key, url] of Object.entries(projectLinks)) {
  if (!url) continue;
  const placeholder = document.querySelector(`[data-resource="${key}"]`);
  const link = document.createElement('a');
  link.className = 'resource';
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = key === 'arxiv' ? 'arXiv' : 'GitHub';
  placeholder.replaceWith(link);
}

document.getElementById('copy-citation').addEventListener('click', async () => {
  const button = document.getElementById('copy-citation');
  const citation = document.getElementById('bibtex');
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    button.textContent = 'Copied';
    status.textContent = 'Citation copied.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Press Ctrl+C or ⌘C to copy.';
  }
});
