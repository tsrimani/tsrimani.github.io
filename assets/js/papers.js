(() => {
  const byId = id => document.getElementById(id);
  const query = byId('query');
  const type = byId('type');
  const period = byId('period');
  const normalize = text => text.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[\u2010-\u2015]/g, '-');
  const groups = [...document.querySelectorAll('#papers section')].map(section => ({
    section,
    items: [...section.querySelectorAll('li')].map(row => ({
      row,
      text: normalize([row.textContent, row.dataset.group, row.dataset.type,
        row.dataset.year, ...Array.from(row.querySelectorAll('a'), a => a.href)].join(' '))
    }))
  }));
  function filter() {
    const words = normalize(query.value.trim()).split(/\s+/);
    let count = 0;
    for (const { section, items } of groups) {
      let visible = 0;
      for (const { row, text } of items) {
        const { group, year, type: kind } = row.dataset;
        const matches = (!type.value || kind === type.value)
          && (!period.value || year === period.value || group === period.value)
          && words.every(word => text.includes(word));
        row.hidden = !matches;
        if (matches) visible++;
      }
      section.hidden = visible === 0;
      count += visible;
    }
    byId('matches').textContent = count + (count === 1 ? ' result' : ' results');
    byId('empty').hidden = count !== 0;
  }
  query.addEventListener('input', filter);
  [type, period].forEach(el => el.addEventListener('change', filter));
  byId('reset').addEventListener('click', () => {
    query.value = type.value = period.value = '';
    filter();
    query.focus();
  });
  byId('filters').hidden = false;
  filter();
})();
