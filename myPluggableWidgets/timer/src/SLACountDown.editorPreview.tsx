import { ReactElement, createElement } from "react";
import { TextInput } from "./components/SLACountDown";
import { SLACountDownPreviewProps } from "../typings/SLACountDownProps";

export function preview({ submittedDate }: SLACountDownPreviewProps): ReactElement {
    return <TextInput value={new Date(submittedDate)} />;
}

export function getPreviewCss(): string {
    return require("./ui/SLACountDown.css");
}
