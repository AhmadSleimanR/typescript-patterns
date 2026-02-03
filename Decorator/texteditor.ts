interface TextInterface {
  render(): string;
}

class PlainText implements TextInterface {
  constructor(private content: string) {}
  render() {
    return this.content;
  }
}

class BoldWrapper implements TextInterface {
  constructor(private wrapped: TextInterface) {}
  render(): string {
    return "<b>" + this.wrapped.render() + "</b>";
  }
}

class ItalicWrapper implements TextInterface {
  constructor(private wrapped: TextInterface) {}
  render(): string {
    return "<i>" + this.wrapped.render() + "</i>";
  }
}

// Usage Test
let text: TextInterface = new PlainText("Hello");
text = new BoldWrapper(text);
text = new ItalicWrapper(text);

console.log(text.render());
// Expected Output: "<i><b>Hello</b></i>" (or "<b><i>Hello</i></b>" depending on order)
