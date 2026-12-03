let deobfuscated = false
let deobfuscatedAt = null

function deobfuscate(evt) {
  if (deobfuscated) {
    // Block events for 100ms to make sure on mobile devices tap to load doesn't also trigger link
    if (evt && evt.type === 'click' && new Date() - deobfuscatedAt < 100) evt.preventDefault()
    return
  }
  document.body.removeEventListener("mousemove", deobfuscate)
  let elements = []
  for (let el of document.getElementsByClassName("obfuscated")) {
    let obfuscated = el.getAttribute("data-obfuscated")
    let data = atob([...obfuscated].reverse().join(''))
    let target = el.getAttribute("data-target") || "innerText"
    if (el[target].indexOf(":data:") == -1) {
      el[target] = data
    } else {
      el[target] = el[target].replace(":data:", data)
    }
    elements.push(el)
  }

  for (let el of elements) { el.classList.remove('obfuscated') }

  deobfuscated = true
  deobfuscatedAt = new Date()
  if (evt && evt.type === 'click') {
    evt.preventDefault()
  }
}

document.body.addEventListener("mousemove", deobfuscate)

function toggleNavigation() {
  let navigation = document.getElementById("navigation_wrap")
  if (navigation.classList.contains('open')) {
    navigation.classList.remove('open')
  } else {
    navigation.classList.add('open')
  }
}

document.querySelectorAll("pre.code").forEach(pre => {
  if (!navigator.clipboard) return
  let code = pre.querySelector("code") ?? null
  if (!code) return
  let button = document.createElement("button")
  button.innerHTML = "&#x2398;"
  button.className = "copy"
  pre.appendChild(button);
  button.addEventListener("click", async () => {
    await navigator.clipboard.writeText(code.innerText)
    button.innerHTML = "COPIED &#x2713;"
    button.disabled = true
    window.setTimeout(() => {
      button.innerHTML = "&#x2398;"
      button.disabled = false
    }, 4000)
  })
})

// Close skill dialogs when clicking the backdrop
document.querySelectorAll("dialog.skill-dialog").forEach(dialog => {
  dialog.addEventListener("click", evt => { if (evt.target === dialog) dialog.close() })
})

// Play YouTube links in a popup; the iframe is only created on click so YouTube is not contacted before
const videoDialog = document.getElementById("video-dialog")
document.querySelectorAll('a[href^="https://youtu.be/"]').forEach(link => {
  link.addEventListener("click", evt => {
    evt.preventDefault()
    let iframe = document.createElement("iframe")
    iframe.src = "https://www.youtube-nocookie.com/embed/" + new URL(link.href).pathname.slice(1) + "?autoplay=1"
    iframe.title = link.innerText
    iframe.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"
    iframe.allowFullscreen = true
    videoDialog.replaceChildren(iframe)
    videoDialog.showModal()
  })
})
videoDialog.addEventListener("click", evt => { if (evt.target === videoDialog) videoDialog.close() })
videoDialog.addEventListener("close", () => videoDialog.replaceChildren()) // stops playback
