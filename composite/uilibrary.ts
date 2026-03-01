export {};

interface UIComponent {
  render(): string;
}

class Button implements UIComponent {
  constructor(private label: string) {}
  render() {
    return `<button>${this.label}</button>`;
  }
}

class Panel implements UIComponent {
  public elements: UIComponent[] = [];

  add(element: UIComponent) {
    this.elements.push(element);
  }

  render() {
    return `<div>${this.elements.map((element) => element.render()).join("")}</div>`;
  }
}

const mainPanel = new Panel();
mainPanel.add(new Button("OK"));
mainPanel.add(new Button("Cancel"));

const subPanel = new Panel();
subPanel.add(new Button("Help"));

mainPanel.add(subPanel);

console.log(mainPanel.render());
