// Phone menu
const menuButton = document.querySelector('.menu-button')
const nav = document.querySelector('.site-nav')

function setMenu(open) {
  nav.classList.toggle('open', open)
  menuButton.setAttribute('aria-expanded', String(open))
}

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
nav.addEventListener('click', event => {
  if (event.target.closest('a')) setMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !nav.classList.contains('open')) return
  setMenu(false)
  menuButton.focus()
})

// Settings tabs
const tabList = document.querySelector('.tabs')
const tabs = [...tabList.querySelectorAll('[role="tab"]')]

function selectTab(selected) {
  for (const tab of tabs) {
    const on = tab === selected
    tab.setAttribute('aria-selected', String(on))
    tab.tabIndex = on ? 0 : -1
    document.getElementById(tab.getAttribute('aria-controls')).hidden = !on
  }
}

for (const tab of tabs) {
  const panel = document.getElementById(tab.getAttribute('aria-controls'))
  panel.setAttribute('role', 'tabpanel')
  panel.setAttribute('aria-labelledby', tab.id)
  tab.addEventListener('click', () => selectTab(tab))
}

tabList.addEventListener('keydown', event => {
  const now = tabs.indexOf(document.activeElement)
  const next = {
    ArrowRight: (now + 1) % tabs.length,
    ArrowLeft: (now - 1 + tabs.length) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key]
  if (now < 0 || next === undefined) return
  event.preventDefault()
  selectTab(tabs[next])
  tabs[next].focus()
})

tabList.parentElement.classList.add('tabbed')
tabList.hidden = false
selectTab(tabs[0])
