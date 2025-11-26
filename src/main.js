import './style.css'

const container =document.querySelector("#svg-container")

fetch("/weather icons FINAL3.svg")
  .then(res => res.text())
  .then(svgData => {
    container.innerHTML = svgData

    const groups = container.querySelectorAll("g[id]")
    const buttons = document.querySelectorAll("[data-icon]")

    groups.forEach(g => (g.style.display = "none"))

    const defaultLayer = container.querySelector("#NEUTRAL")
    if (defaultLayer) defaultLayer.style.display = "block"

    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        const iconName = btn.dataset.icon

        groups.forEach(g => (g.style.display = "none"))

        const selected = container.querySelector(`#${CSS.escape(iconName)}`)
        if (selected) selected.style.display = "block"
      })
    })
  })