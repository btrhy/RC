(() => {
  const themes = {
    field: 'Field',
    studio: 'Studio',
    blueprint: 'Blueprint',
    timber: 'Timber',
    basalt: 'Basalt',
  };
  const root = document.documentElement;

  document.addEventListener('DOMContentLoaded', () => {
    const control = document.createElement('div');
    control.className = 'theme-switcher';
    control.setAttribute('role', 'group');
    control.setAttribute('aria-label', 'Website theme');

    for (const [value, name] of Object.entries(themes)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = name;
      button.setAttribute('aria-pressed', String(value === root.dataset.theme));
      button.addEventListener('click', () => {
        const active = control.querySelector('[aria-pressed="true"]');
        active?.setAttribute('aria-pressed', 'false');
        button.setAttribute('aria-pressed', 'true');
        root.dataset.theme = value;
      });
      control.append(button);
    }

    document.body.classList.add('has-theme-switcher');
    document.body.append(control);
  });
})();
