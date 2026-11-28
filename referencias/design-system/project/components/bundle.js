/* @ds-bundle: {"format":4,"namespace":"Escudo","components":[{"name":"Button"},{"name":"GlassPanel"},{"name":"ThemeToggle"},{"name":"NavBar"},{"name":"QuestionCard"},{"name":"ScoreBar"},{"name":"RiskBadge"}]} */
(function () {
  'use strict';
  var React = window.React;
  var h = React.createElement;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(' ');
  }
  function omit(obj, keys) {
    var out = {};
    for (var k in obj) { if (Object.prototype.hasOwnProperty.call(obj, k) && keys.indexOf(k) === -1) out[k] = obj[k]; }
    return out;
  }

  /* ---------- Icons: 24px grid, 1.75 stroke, currentColor ---------- */
  var ICONS = {
    monitor: [['rect', { x: 3, y: 4, width: 18, height: 12, rx: 2 }], ['path', { d: 'M8 20h8M12 16v4' }]],
    sun: [['circle', { cx: 12, cy: 12, r: 4 }], ['path', { d: 'M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4' }]],
    moon: [['path', { d: 'M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z' }]],
    menu: [['path', { d: 'M4 7h16M4 12h16M4 17h16' }]],
    close: [['path', { d: 'M6 6l12 12M18 6L6 18' }]],
    arrowRight: [['path', { d: 'M5 12h14M13 6l6 6-6 6' }]],
    arrowLeft: [['path', { d: 'M19 12H5M11 6l-6 6 6 6' }]],
    critica: [['path', { d: 'M8.2 2.5h7.6l5.7 5.7v7.6l-5.7 5.7H8.2l-5.7-5.7V8.2z' }], ['path', { d: 'M12 7.5v5.5M12 16.5v.01' }]],
    vulneravel: [['path', { d: 'M10.3 3.6L2.6 17a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z' }], ['path', { d: 'M12 9v4.5M12 17v.01' }]],
    evolucao: [['path', { d: 'M3.5 17a8.5 8.5 0 1 1 17 0' }], ['path', { d: 'M12 17l4-5' }], ['circle', { cx: 12, cy: 17, r: 1 }]],
    boa: [['circle', { cx: 12, cy: 12, r: 9 }], ['path', { d: 'M8 12.5l2.7 2.7L16 9.8' }]]
  };

  function Icon(props) {
    var size = props.size || 20;
    var parts = ICONS[props.name] || [];
    return h('svg', {
      width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: 1.75, strokeLinecap: 'round', strokeLinejoin: 'round',
      'aria-hidden': 'true', focusable: 'false', className: props.className
    }, parts.map(function (p, i) { return h(p[0], Object.assign({ key: i }, p[1])); }));
  }

  /* ---------- Button ---------- */
  function Button(props) {
    var variant = props.variant || 'primary';
    var className = cx('esc-btn', 'esc-btn--' + variant, props.size === 'lg' && 'esc-btn--lg', props.className);
    var rest = omit(props, ['variant', 'size', 'className', 'children', 'href', 'iconBefore', 'iconAfter']);
    var before = props.iconBefore ? h(Icon, { name: props.iconBefore, size: 18 }) : null;
    var after = props.iconAfter ? h(Icon, { name: props.iconAfter, size: 18 }) : null;
    if (props.href) {
      return h('a', Object.assign({ href: props.href, className: className }, rest), before, props.children, after);
    }
    return h('button', Object.assign({ type: 'button', className: className }, rest), before, props.children, after);
  }

  /* ---------- GlassPanel ---------- */
  function GlassPanel(props) {
    var Tag = props.as || 'div';
    var className = cx(
      'esc-glass',
      props.level === 'strong' && 'esc-glass--strong',
      props.padding === 'none' ? null : (props.padding === 'lg' ? 'esc-glass--pad-lg' : 'esc-glass--pad-md'),
      props.interactive && 'esc-glass--interactive',
      props.className
    );
    var rest = omit(props, ['as', 'level', 'padding', 'interactive', 'className', 'children']);
    return h(Tag, Object.assign({ className: className }, rest), props.children);
  }

  /* ---------- ThemeToggle ---------- */
  var THEME_OPTIONS = [
    { value: 'system', label: 'Sistema', icon: 'monitor' },
    { value: 'light', label: 'Claro', icon: 'sun' },
    { value: 'dark', label: 'Escuro', icon: 'moon' }
  ];
  function ThemeToggle(props) {
    var controlled = props.value != null;
    var state = React.useState(props.defaultValue || 'system');
    var value = controlled ? props.value : state[0];
    var refs = React.useRef([]);
    function indexOf(v) { for (var i = 0; i < THEME_OPTIONS.length; i++) { if (THEME_OPTIONS[i].value === v) return i; } return 0; }
    function choose(v, moveFocus) {
      if (!controlled) state[1](v);
      if (props.onChange) props.onChange(v);
      if (moveFocus) { var el = refs.current[indexOf(v)]; if (el) el.focus(); }
    }
    function onKeyDown(e) {
      var i = indexOf(value), n = THEME_OPTIONS.length;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); choose(THEME_OPTIONS[(i + 1) % n].value, true); }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); choose(THEME_OPTIONS[(i + n - 1) % n].value, true); }
    }
    var compact = !!props.compact;
    return h('div', {
      role: 'radiogroup', 'aria-label': props.label || 'Tema', onKeyDown: onKeyDown,
      className: cx('esc-seg', compact && 'esc-seg--compact', props.className)
    }, THEME_OPTIONS.map(function (o, i) {
      var on = o.value === value;
      return h('button', {
        key: o.value, type: 'button', role: 'radio', 'aria-checked': on ? 'true' : 'false', tabIndex: on ? 0 : -1,
        'aria-label': compact ? o.label : undefined, title: compact ? o.label : undefined,
        ref: function (el) { refs.current[i] = el; },
        className: 'esc-seg__opt esc-focusable',
        onClick: function () { choose(o.value, false); }
      }, h(Icon, { name: o.icon, size: 16 }), compact ? null : h('span', null, o.label));
    }));
  }

  /* ---------- NavBar ---------- */
  function NavBar(props) {
    var links = props.links || [];
    var state = React.useState(false);
    var open = state[0], setOpen = state[1];
    var menuId = (props.id || 'esc-nav') + '-menu';
    function linkItems(inDrawer) {
      return links.map(function (l) {
        var a = h('a', {
          href: l.href, className: 'esc-nav__link esc-focusable', 'aria-current': l.current ? 'page' : undefined,
          onClick: inDrawer ? function () { setOpen(false); } : undefined
        }, l.label);
        return inDrawer ? h(React.Fragment, { key: l.href }, a) : h('li', { key: l.href }, a);
      });
    }
    return h('header', { className: cx('esc-nav-wrap', props.className) },
      h('nav', { className: 'esc-nav esc-glass esc-glass--strong', 'aria-label': 'Principal' },
        h('a', { href: props.homeHref || '#', className: 'esc-nav__brand esc-focusable' }, 'Escudo', h('span', null, '4.0')),
        h('ul', { className: 'esc-nav__links' }, linkItems(false)),
        h('div', { className: 'esc-nav__actions' },
          props.actions || null,
          props.cta ? h(Button, { href: props.cta.href, className: 'esc-nav__cta' }, props.cta.label) : null,
          h('button', {
            type: 'button', className: 'esc-nav__menu-btn esc-focusable',
            'aria-expanded': open ? 'true' : 'false', 'aria-controls': menuId,
            'aria-label': open ? 'Fechar menu' : 'Abrir menu',
            onClick: function () { setOpen(!open); }
          }, h(Icon, { name: open ? 'close' : 'menu' }))
        )
      ),
      h('div', { id: menuId, className: 'esc-nav__drawer esc-glass esc-glass--strong', hidden: !open },
        linkItems(true),
        props.cta ? h(Button, { href: props.cta.href, size: 'lg' }, props.cta.label) : null
      )
    );
  }

  /* ---------- QuestionCard ---------- */
  var ANSWERS = [
    { value: 'sim', label: 'Sim' },
    { value: 'parcial', label: 'Parcial', desc: 'Existe, mas não cobre tudo' },
    { value: 'nao', label: 'Não' },
    { value: 'nao-sei', label: 'Não sei', desc: 'Conta como ponto cego' }
  ];
  var NOT_APPLICABLE = { value: 'na', label: 'Não se aplica' };
  function QuestionCard(props) {
    var controlled = props.value !== undefined;
    var state = React.useState(props.defaultValue || null);
    var value = controlled ? props.value : state[0];
    var uid = React.useId ? React.useId().replace(/:/g, '') : 'q';
    var name = 'esc-q-' + (props.id || uid);
    var hintId = name + '-hint';
    var options = props.allowNA ? ANSWERS.concat([NOT_APPLICABLE]) : ANSWERS;
    var hasProgress = props.total > 0 && props.step > 0;
    function pick(v) { if (!controlled) state[1](v); if (props.onChange) props.onChange(v); }
    var meta = [props.functionName, props.id].filter(Boolean).join(' · ');
    return h('section', { className: cx('esc-glass esc-glass--pad-lg esc-q', props.className) },
      h('div', { className: 'esc-q__meta' },
        meta ? h('span', { className: 'esc-chip' }, meta) : h('span', null),
        hasProgress ? h('span', { className: 'esc-q__step' }, 'Pergunta ' + props.step + ' de ' + props.total) : null
      ),
      hasProgress ? h('div', {
        className: 'esc-progress', role: 'progressbar', 'aria-label': 'Progresso do diagnóstico',
        'aria-valuemin': 0, 'aria-valuemax': props.total, 'aria-valuenow': props.step
      }, h('span', { style: { width: Math.round((props.step / props.total) * 100) + '%' } })) : null,
      h('fieldset', { className: 'esc-q__fieldset', 'aria-describedby': props.hint ? hintId : undefined },
        h('legend', { className: 'esc-q__title' }, props.question),
        props.hint ? h('p', { id: hintId, className: 'esc-q__hint' }, props.hint) : null,
        h('div', { className: 'esc-q__options' }, options.map(function (o) {
          var on = value === o.value;
          return h('label', { key: o.value, className: cx('esc-opt', on && 'is-checked') },
            h('input', { type: 'radio', name: name, value: o.value, checked: on, onChange: function () { pick(o.value); }, className: 'esc-opt__input' }),
            h('span', { className: 'esc-opt__dot', 'aria-hidden': 'true' }),
            h('span', { className: 'esc-opt__text' }, o.label),
            o.desc ? h('span', { className: 'esc-opt__desc' }, o.desc) : null
          );
        }))
      ),
      (props.onBack || props.onNext) ? h('div', { className: 'esc-q__nav' },
        h(Button, { variant: 'ghost', iconBefore: 'arrowLeft', onClick: props.onBack, disabled: !props.onBack }, 'Voltar'),
        h(Button, { variant: 'primary', iconAfter: 'arrowRight', disabled: !value, onClick: function () { if (props.onNext) props.onNext(value); } }, props.nextLabel || 'Próxima')
      ) : null
    );
  }

  /* ---------- RiskBadge, ScoreBar ---------- */
  var BANDS = {
    critica: { label: 'Crítica', icon: 'critica' },
    vulneravel: { label: 'Vulnerável', icon: 'vulneravel' },
    evolucao: { label: 'Em evolução', icon: 'evolucao' },
    boa: { label: 'Bem encaminhada', icon: 'boa' }
  };
  function bandFor(score) {
    if (score < 40) return 'critica';
    if (score < 60) return 'vulneravel';
    if (score < 80) return 'evolucao';
    return 'boa';
  }
  function RiskBadge(props) {
    var band = BANDS[props.band] ? props.band : bandFor(props.score || 0);
    var meta = BANDS[band];
    return h('span', { className: cx('esc-badge', 'esc-band--' + band, props.className) }, h(Icon, { name: meta.icon, size: 16 }), meta.label);
  }
  function ScoreBar(props) {
    var score = Math.max(0, Math.min(100, Math.round(props.score || 0)));
    var band = BANDS[props.band] ? props.band : bandFor(score);
    var meta = BANDS[band];
    return h('div', { className: cx('esc-score', 'esc-band--' + band, props.className) },
      h('div', { className: 'esc-score__head' },
        h('span', { className: 'esc-score__label' }, props.label),
        h('span', { className: 'esc-score__value' }, String(score), h('span', { className: 'esc-score__max' }, '/100'))
      ),
      h('div', { className: 'esc-score__track', role: 'img', 'aria-label': props.label + ': ' + score + ' de 100, faixa ' + meta.label },
        h('span', { className: 'esc-score__fill', style: { width: score + '%' } })
      ),
      props.hideBadge ? null : h(RiskBadge, { band: band })
    );
  }

  var api = {
    Button: Button, GlassPanel: GlassPanel, ThemeToggle: ThemeToggle, NavBar: NavBar,
    QuestionCard: QuestionCard, ScoreBar: ScoreBar, RiskBadge: RiskBadge,
    Icon: Icon, bandFor: bandFor
  };
  window.Escudo = window.Escudo || {};
  Object.assign(window.Escudo, api);
})();
