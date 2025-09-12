import { Selected, SelectedDirection, SelectedType } from "./Selected"
import NodeUtils from "./NodeUtils";
import { Equals, DTO } from "../types/Types"


export interface HighlightDTO {
	anchorPath: number[];
	anchorOffset: number;
	containerPath: number[];
	focusPath: number[];
	focusOffset: number;
	type: SelectedType | string;
	direction: SelectedDirection | string;
	color: string;
	id: string;
	isVisible: boolean;
}

export class Highlight implements DTO<HighlightDTO> {
	public selection: Selected
	public color: string;
	public tms: string;
	public isVisible: boolean;


	constructor(selection: Selected, color: string, isVisible: boolean) {
		this.selection = selection;
		this.color = color;
		this.tms = Date.now().toString();
		this.isVisible = isVisible;
	}

	public getSelection(): Selected {
		return this.selection;
	}

	toDTO(): HighlightDTO {
		return {
			anchorPath: NodeUtils.getPath(this.selection.getAnchor()!),
			anchorOffset: this.selection.getAnchorOffset(),
			containerPath: NodeUtils.getPath(this.selection.getContainer()!),
			focusPath: NodeUtils.getPath(this.selection.getFocus()!),
			focusOffset: this.selection.getFocusOffset(),
			type: this.selection.getType(),
			direction: this.selection.getDirection(),
			color: this.color,
			id: this.tms,
			isVisible: this.isVisible
		};
	}

}

// export class HighlightDTO implements Equals<HighlightDTO> {
// 	public readonly anchorPath: number[];
// 	public readonly anchorOffset: number;
// 	public readonly containerPath: number[];
// 	public readonly focusPath: number[];
// 	public readonly focusOffset: number;
// 	public readonly type: SelectedType | string;
// 	public readonly direction: SelectedDirection | string;
// 	public readonly color: string;
// 	public readonly tms: string;
// 	public readonly status: boolean;

// 	constructor(highlight: Highlight) {
// 		this.anchorPath = NodeUtils.getPath(highlight.getSelection().anchor!)
// 		this.anchorOffset = highlight.getSelection().anchorOffset;
// 		this.containerPath = NodeUtils.getPath(highlight.getSelection().container!);
// 		this.focusPath = NodeUtils.getPath(highlight.getSelection().focus!);
// 		this.focusOffset = highlight.getSelection().focusOffset
// 		this.type = highlight.getSelection().type;
// 		this.direction = highlight.getSelection().direction;
// 		this.color = highlight.color;
// 		this.tms = highlight.tms;
// 		this.status = highlight.isVisible;
// 	}

// 	equals(otherObject: HighlightDTO): boolean {
// 		return this.tms === otherObject.tms;
// 	}
// }