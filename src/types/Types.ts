import { Select } from "@mui/material";
import { SelectedDirection, SelectedType } from "../background/Selected";

export interface HighlightOptions {
    color: string;
}

export interface Equals<T> {
    equals(otherObject: T): boolean;
}

export interface DTO<T> {
    toDTO(): T;
}
