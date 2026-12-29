{
  // The same arithmetic as the app: whole numbers in the currency's smallest unit, and parts that always add up.
  const allocate = (total, weights) => {
    const all = weights.reduce((a, b) => a + b, 0)
    const rows = weights.map((w, i) => { const raw = (total * w) / all; return { i, part: Math.floor(raw), rest: raw % 1 } })
    let left = total - rows.reduce((a, r) => a + r.part, 0)
    for (const r of [...rows].sort((a, b) => b.rest - a.rest)) if (left-- > 0) r.part++
    return rows.map((r) => r.part)
  }

  const people = [['You', 30], ['Tomás', 310], ['Alex', 215], ['Priya', 350]]
  const items = [
    { name: 'Grilled sea bass', cents: 2450, who: [0, 2] },
    { name: 'Mushroom risotto', cents: 1650, who: [3] },
    { name: 'Octopus salad', cents: 1480, who: [1] },
    { name: 'Vinho verde', cents: 2200, who: [0, 1, 2] },
  ]
  // How many of each currency's smallest unit stand in for one cent on the menu. These are menu prices, not exchange rates.
  const money = { EUR: ['€', 1], USD: ['$', 1], GBP: ['£', 1], INR: ['₹', 40], JPY: ['¥', 1.6] }
  let currency = 'EUR', even = false

  const $ = (id) => document.getElementById(id)
  const make = (tag, text, cls) => { const e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e }
  const face = (n) => { const f = make('span', n ? people[n][0][0] : 'You', n ? 'face' : 'face you'); f.style.setProperty('--h', people[n][1]); f.setAttribute('aria-hidden', 'true'); return f }
  const show = (minor) => {
    const f = new Intl.NumberFormat('en', { style: 'currency', currency })
    return f.format(minor / 10 ** f.resolvedOptions().maximumFractionDigits)
  }
  const price = (item) => { const v = item.cents * money[currency][1]; return currency === 'EUR' || currency === 'USD' || currency === 'GBP' ? v : Math.round(v / (currency === 'INR' ? 1000 : 10)) * (currency === 'INR' ? 1000 : 10) }

  for (const [code, [sign]] of Object.entries(money)) {
    const b = make('button', sign)
    b.type = 'button'
    b.setAttribute('aria-label', new Intl.DisplayNames('en', { type: 'currency' }).of(code))
    b.onclick = () => { currency = code; draw() }
    b.dataset.code = code
    $('money').append(b)
  }
  for (const item of items) {
    const li = make('li')
    const faces = make('div', '', 'faces')
    faces.setAttribute('role', 'group')
    faces.setAttribute('aria-label', `Who had the ${item.name.toLowerCase()}`)
    people.forEach(([name], n) => {
      const b = make('button')
      b.type = 'button'
      b.title = name
      b.setAttribute('aria-label', name)
      b.append(face(n))
      b.onclick = () => {
        const on = item.who.includes(n)
        if (on && item.who.length === 1) return void ($('live').textContent = 'Someone has to have had it. Pick another person first.')
        item.who = on ? item.who.filter((x) => x !== n) : [...item.who, n]
        even = false
        draw()
      }
      faces.append(b)
    })
    item.price = make('b')
    item.faces = faces
    li.append(make('span', item.name), faces, item.price)
    $('items').append(li)
  }
  const rows = people.map(([name], n) => {
    const li = make('li'), b = make('b')
    li.append(face(n), make('span', name), b)
    if (n) $('people').append(li)
    return b
  })

  function draw() {
    for (const b of $('money').children) b.setAttribute('aria-pressed', b.dataset.code === currency)
    const sum = items.reduce((t, i) => t + price(i), 0)
    const tip = Math.round((sum * $('tip').value) / 100)
    const ordered = people.map((_, n) => items.reduce((t, i) => t + (i.who.includes(n) ? price(i) / i.who.length : 0), 0))
    const shares = allocate(sum + tip, ordered)
    for (const i of items) {
      i.price.textContent = show(price(i))
      ;[...i.faces.children].forEach((b, n) => b.setAttribute('aria-pressed', i.who.includes(n)))
    }
    $('tipsum').textContent = show(tip)
    $('tip').setAttribute('aria-valuetext', `${$('tip').value}%, ${show(tip)}`)
    $('total').textContent = show(sum + tip)
    shares.forEach((v, n) => (rows[n].textContent = even || !v ? 'settled up' : show(v)))
    const owed = sum + tip - shares[0]
    const none = even || !owed
    $('lead').textContent = none ? 'You’re all' : 'You paid, so you’re owed'
    $('owed').textContent = none ? 'settled up' : show(owed)
    $('result').classList.toggle('even', none)
    $('settle').textContent = even ? 'Start again' : 'Settle up'
    $('live').textContent = none ? 'You’re all settled up' : `You’re owed ${show(owed)}`
  }
  $('tip').oninput = () => { even = false; draw() }
  $('settle').onclick = () => { even = !even; draw() }
  draw()

  // The last coin closes when it comes into view.
  const end = $('end')
  const seen = new IntersectionObserver(([e]) => end.classList.toggle('even', e.isIntersecting), { threshold: 0.45 })
  seen.observe(end)
}
