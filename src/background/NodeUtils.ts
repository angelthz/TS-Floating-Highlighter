export default class NodeUtils {

    /**
     *returns the path from the given node 
     * @param node 
     * @returns number[]
     */
    public static getPath(node: Node): number[] {
        let path: number[] = [];
        let parent: ParentNode;
        if (node === document.documentElement) return path;

        while (node !== document.body) {
            parent = node.parentNode as ParentNode;
            let idx = Array.prototype.indexOf.call(parent.childNodes, node);
            path.push(idx);
            node = parent as HTMLElement;
        }
        return path;
    }

    /**
     * returns a html Node from path
     * @param path 
     * @returns Node
     */
    public static getNode(path: number[]): Node | null {
        let node = document.body;
        for (let idx = path.length - 1; idx >= 0; idx--) {
            if (!node) return null;
            node = node.childNodes[path[idx]] as HTMLElement;
        }
        return node;
    }

    //check if a node is a blankspaces node
    public static isaWhiteNode(node: Node): boolean {
        return !/[^\t\n\r ]/.test(node.textContent || "");
    }

    //check if a node is text node
    public static isaTextNode(node: HTMLElement): boolean {
        if (node !== null)
            return node.nodeType === 3;
        else
            return false;
    }

    public static isHighlighted(node: HTMLElement) {
        if (node.parentNode !== null) {
            let nodo = node.parentNode as HTMLElement;
            return nodo.classList.contains("highlighted");
        }
        return false;
    }

    public static getLowestCommonParent(nodeA: HTMLElement, nodeB: HTMLElement): HTMLElement | null {
        while (nodeA = nodeA.parentElement as HTMLElement) {
            if (nodeA.contains(nodeB)) {
                return nodeA;
            }
        }
        return null;
    }
}