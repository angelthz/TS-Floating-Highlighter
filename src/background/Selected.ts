import NodeUtils from "./NodeUtils"


export const enum SelectedType {
    SINGLE,
    MULTIPLE
}

export const enum SelectedDirection {
    FORWARD,
    BACKWARD
}

export class Selected {
    public anchor: Node | null;
    public anchorOffset: number;
    public container: Node | null;
    public focus: Node | null;
    public focusOffset: number;
    public type: SelectedType | string;
    public direction: SelectedDirection | string;

    constructor() {
        this.direction = "";
        this.anchor = null;
        this.anchorOffset = 0;
        this.container = null;
        this.focus = null;
        this.focusOffset = 0;
        this.type = "";
    }

    private buildAnchor(selection: Selection): void {
        if (selection.anchorNode !== null && selection.focusNode !== null) {
            let dir = this.direction;
            if (dir === SelectedDirection.FORWARD) {
                this.anchor = selection.anchorNode;
                this.anchorOffset = selection.anchorOffset;
            }
            else {
                this.anchor = selection.focusNode;
                this.anchorOffset = selection.focusOffset;
            }
        }
    }

    private buildContainer(selection: Selection): void {
        this.container = selection.getRangeAt(0).commonAncestorContainer;
    }

    private buildFocus(selection: Selection): void {
        if (selection.anchorNode !== null && selection.focusNode !== null) {
            let dir = this.direction;
            if (dir === SelectedDirection.FORWARD) {
                this.focus = selection.focusNode;
                this.focusOffset = selection.focusOffset;
            }
            else {
                this.focus = selection.anchorNode;
                this.focusOffset = selection.anchorOffset;
            }
        }
    }

    private buildDirection(selection: Selection) {
        if (selection.anchorNode !== null && selection.focusNode !== null) {
            let range = document.createRange();
            range.setStart(selection.anchorNode, selection.anchorOffset);
            range.setEnd(selection.focusNode, selection.focusOffset);
            let backwards = range.collapsed;
            this.direction = backwards ? SelectedDirection.BACKWARD : SelectedDirection.FORWARD;
        }
        else
            return "";
    }

    private buildType() {
        this.type = this.getSelectedType();
    }



    public getSelectedType(): SelectedType {
        return this.anchor === this.focus ? SelectedType.SINGLE : SelectedType.MULTIPLE;
    }


    public buildFromSelection(selection: Selection): Selected {
        this.buildDirection(selection);
        this.buildAnchor(selection);
        this.buildContainer(selection);
        this.buildFocus(selection);
        this.buildType();
        return this;
    }

    public buildFromElement(element: Element): Selected {
        this.anchor = element.firstChild;
        this.anchorOffset = 0;
        this.container = NodeUtils.getLowestCommonParent(element as HTMLElement, element as HTMLElement);
        this.focusOffset = element.lastChild!.textContent!.length;
        this.focus = element.lastChild;
        this.direction = this.getDirection();
        this.type = this.getSelectedType();
        return this;
    }

    public buildFromParams(anchor: number[],
        anchorOffset: number,
        container: number[],
        focus: number[],
        focusOffset: number,
        type: SelectedType,
        direction: SelectedDirection): Selected {
        this.anchor = NodeUtils.getNode(anchor);
        this.anchorOffset = anchorOffset;
        this.container = NodeUtils.getNode(container);
        this.focus = NodeUtils.getNode(focus);
        this.focusOffset = focusOffset;
        this.direction = direction;
        this.type = type;
        return this;
    }

    /**
     * Return all nodes in the user selction
     * @returns 
     */
    public getSelectedNodes(): Node[] {
        let selected = [];
        let anchor = this.anchor;
        let container = this.container;
        let focus = this.focus;

        const nodeIterator = document.createNodeIterator(
            container as Node,
            NodeFilter.SHOW_TEXT,
            {
                acceptNode: function (node: Node) {
                    if (!NodeUtils.isaWhiteNode(node)) {
                        if (node === anchor) {
                            return NodeFilter.FILTER_ACCEPT;
                        }
                        else if (node === focus) {
                            return NodeFilter.FILTER_ACCEPT;
                        }
                        else if (node.compareDocumentPosition(anchor as Node) == 2 && node.compareDocumentPosition(focus as Node) == 4) {
                            return NodeFilter.FILTER_ACCEPT;
                        }
                        else {
                            return NodeFilter.FILTER_REJECT;
                        }
                    }
                    else {
                        return NodeFilter.FILTER_REJECT;

                    }
                }
            }
        );
        let node = nodeIterator.nextNode();
        while (node) {
            selected.push(node);
            node = nodeIterator.nextNode();
        };
        return selected;
    }

    //getters
    public getAnchor(): Node | null {
        return this.anchor;
    }

    public getAnchorOffset(): number {
        return this.anchorOffset;
    }

    public getContainer(): Node | null {
        return this.container;
    }

    public getFocus(): Node | null {
        return this.focus;
    }

    public getFocusOffset(): number {
        return this.focusOffset;
    }

    public getType(): SelectedType | string {
        return this.type;
    }

    public getDirection(): SelectedDirection | string {
        return this.direction;
        // if (this.anchor !== null && this.focus !== null) {
        //     let range = document.createRange();
        //     range.setStart(this.anchor, this.anchorOffset);
        //     range.setEnd(this.focus, this.focusOffset);
        //     let backwards = range.collapsed;
        //     return backwards ? SelectedDirection.BACKWARD : SelectedDirection.FORWARD;
        // }
        // else
        //     return "";
    }

}
