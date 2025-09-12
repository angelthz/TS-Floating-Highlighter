export default class Path extends Selected {
    constructor(selection: Selection) {
        this.anchorPath = Node.getPath(selection.anchor);
        this.anchorOffset = selection.anchorOffset;
        this.containerPath = Node.getPath(selection.container);
        this.focusPath = Node.getPath(selection.focus);
        this.focusOffset = selection.focusOffset;
        this.color = selection.color;
        this.tms = selection.tms;
        this.status = selection.status;
    }

    static buildFromPaht(path) {
        return new Selection(
            Node.getNode(this.anchorPath),
            this.anchorOffset,
            Node.getNode(this.containerPath),
            Node.getNode(this.focusPath),
            this.focusOffset,
            this.color
        );
    }
}
