import { HighlightOptions } from "../types/Types";
import { Storage } from "./Storage"
import { Selected, SelectedDirection, SelectedType } from "./Selected";
import { Highlight, HighlightDTO } from "./Highlight";


export default class Hihglighter {
    public targetEl: HTMLElement;
    public defaultColor: string;
    public storage: Storage<HighlightDTO>;

    constructor(targetEl: HTMLElement, options: HighlightOptions) {
        this.targetEl = targetEl;
        this.defaultColor = options.color || "ff000050";
        this.storage = new Storage<HighlightDTO>();
    }


    private highlightNode(node: Node, start: number, end: number, color: string, tms: string) {
        console.log("highlight node")
        let frag: DocumentFragment = document.createDocumentFragment();
        let anchorText: Node = document.createTextNode("text");
        let hihglightText: HTMLElement = document.createElement("span");
        let focusText: Node = document.createTextNode("text");
        let text: string = node.nodeValue || "";

        anchorText.textContent = text.substring(0, start);

        hihglightText.style.setProperty("--color", color);
        hihglightText.classList.add("highlighted");
        hihglightText.classList.add("visible");
        hihglightText.dataset.tms = tms;
        hihglightText.textContent = text.substring(start, end);

        focusText.textContent = text.substring(end);

        frag.appendChild(anchorText);
        frag.appendChild(hihglightText);
        frag.appendChild(focusText);
        (<HTMLElement>node).replaceWith(frag);
    }

    private filterHighlights = (highlight: Highlight) => {
        console.log("filter highlights")
        const selectedNodes: Node[] = highlight.getSelection().getSelectedNodes();
        const anchor: Node = highlight.getSelection().getAnchor()!;
        const anchorOffset: number = highlight.getSelection().getAnchorOffset();
        const focus = highlight.getSelection().getFocus()!;
        const focusOffset = highlight.getSelection().getFocusOffset();
        const mode = highlight.getSelection().getType();
        const tms = highlight.tms;
        const color = highlight.color;

        // a selection could be contain:

        // single line, single text node -> single selection eg. one word
        // [startNode,endNode]

        // single line, multiple text nodes -> multiple selection eg. multiple words in the same line
        // multiple lines: automatically is a multple selection of diferent text nodes
        // [startNode, node,node,node..., endNode]

        //anchor = startNode
        //(node!=anchor || node!=focus) = middleNodes
        //focus = endNode

        selectedNodes.forEach((node: Node) => {
            let textLenght = node.nodeValue!.length;

            //start node
            if (node === anchor) {
                //if selection is a single line single node
                //else selection is a single line multiple nodes
                if (mode === SelectedType.SINGLE)
                    this.highlightNode(node, anchorOffset, focusOffset, color, tms);
                else
                    this.highlightNode(node, anchorOffset, textLenght, color, tms);
            }
            else if (node === focus) {
                //end node
                // console.log("focus")
                this.highlightNode(node, 0, focusOffset, color, tms);
            }
            else {
                //middle nodes of selection
                // console.log("middle")
                this.highlightNode(node, 0, textLenght, color, tms);
            }
        });

    }

    private highlighter = (e: Event) => {
        try {

            console.log("highlight selection")
            let type = (e.target as HTMLElement).localName;

            if (window.getSelection()!.type !== "Range" || type === "input" || type === "textarea") throw new Error("Invalid selection");
            const highlight = new Highlight(
                new Selected().buildFromSelection(window.getSelection()!),
                this.defaultColor,
                true
            );
            const highlightDTO = highlight.toDTO();
            this.storage.saveItem(highlightDTO);
            this.filterHighlights(highlight);

        } catch (err) {
            console.error(err);
        } finally {
            window.getSelection()!.removeAllRanges();
        }
    }

    private deleteHighlight(removed: Highlight) {
        if (removed.getSelection().anchor?.parentNode != null) {
            let removedParent = removed.getSelection().anchor?.parentNode;
            let textFragments = document.createTextNode(removed.getSelection().getSelectedNodes().map(el => el.textContent).join(""));
            (<Element>removedParent).replaceWith(textFragments)
        }
    }

    public run() {
        window.getSelection()!.removeAllRanges();
        document.documentElement.style.setProperty("--selection-color", this.defaultColor);
        document.documentElement.classList.add("highlight");
        this.targetEl.addEventListener("mouseup", this.highlighter)
    }

    public stop() {
        document.documentElement.classList.remove("highlight");
        this.targetEl.removeEventListener("mouseup", this.highlighter);
    }


    public erase = (e: MouseEvent) => {
        if ((<Element>e.target).matches(".highlighted")) {
            let selectedElement = e.target as Element;
            let removed = new Highlight(new Selected().buildFromElement(selectedElement), this.defaultColor, false);
            console.log(removed)
            this.storage.saveItem(removed.toDTO());
            this.deleteHighlight(removed)
        }
    }

    public runEraser() {
        console.log("Enable eraser")
        this.stop();
        this.targetEl.querySelectorAll(".highlighted").forEach(el => el.classList.add("erase"));
        this.targetEl.addEventListener("click", this.erase);
    }

    public stopEraser() {
        console.log("Disable eraser")
        this.targetEl.removeEventListener("click", this.erase);
        this.targetEl.querySelectorAll(".highlighted").forEach(el => el.classList.remove("erase"));
        // this.run();
    }


    initHighlights() {
        const stored = this.storage.getAllItems();
        stored.forEach(item => {
            let highlight = new Highlight(new Selected().buildFromParams(
                item.anchorPath,
                item.anchorOffset,
                item.containerPath,
                item.focusPath,
                item.focusOffset,
                item.type === 0 ? SelectedType.SINGLE : SelectedType.MULTIPLE,
                item.direction === 0 ? SelectedDirection.FORWARD : SelectedDirection.BACKWARD,
            ),
                item.color,
                item.isVisible
            );
            if (highlight.isVisible)
                this.filterHighlights(highlight);
            else
                this.deleteHighlight(highlight)
        });
    }

    hideHighlights() {
        document.querySelectorAll(".highlighted").forEach(el => {
            el.classList.remove("visible");
        })
    }

    showHighlights() {
        document.querySelectorAll(".highlighted").forEach(el => {
            el.classList.add("visible");
        })
    }

    setColor(color: string) {
        this.defaultColor = color;
        document.documentElement.style.setProperty("--selection-color", this.defaultColor);
    }
}