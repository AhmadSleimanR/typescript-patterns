interface Text{
    render(): string;
}

class PlainText implements Text{
    constructor(private content: string){}
    render(): string {
        return this.content;
    }
}
