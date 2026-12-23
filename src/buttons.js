class Button {
  // Turns dom into a button
  constructor(dom) {
    this.dom = dom;
    this.callbacks = []

    this.dom.addEventListener('mouseup', () => {
      for (const callback of this.callbacks) {
        callback(this)
      }
    })
  }

  // Callback taking (this) => undefined
  registerCallback(cb) {
    this.callbacks.push(cb)
  }
}


class ToggleButton {
  // Turns dom into a toggle button and returns a ToggleButton that can have its state checked.
  constructor(dom) {
    this.btn = new Button(dom);

    this.state = dom.classList.contains('pressed')

    this.callbacks = []

    this.btn.registerCallback(() => {
      this.state = !this.state

      for (const callback of this.callbacks) {
        callback(this, this.state)
      }

      return this.btn.dom.classList.toggle('pressed')
    })
  }

  // Callback taking (this, on/off) => undefined
  registerCallback(cb) {
    this.callbacks.push(cb)
  }

  get pressed() {
    return this.state;
  }
}

class DropdownButton {
  // Dropdown selection
  constructor(dom, fmt = ((v) => v)) {
    this.btn = new Button(dom.querySelector(":first-child"))
    this.fmt = fmt

    this.content = dom.querySelector(":last-child")
    this.options = []

    const children = Array.from(this.content.children);

    console.assert(children.length >= 1, 'Expected at least one option in dropdown')
    this.btn.dom.innerText = this.fmt(children[0].innerText)

    for (const option of children) {
      this.options.push(new Button(option))
    }
  }
}
