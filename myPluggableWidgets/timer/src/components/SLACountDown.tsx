import { ReactElement, createElement } from "react";

//import { TimerContainerProps } from "../../typings/TimerProps";

import "../ui/SLACountDown.css";

export interface TimerContainerProps {
    value: Date;
}

export function TextInput({ value }: TimerContainerProps): ReactElement {
        const formattedValue = value
        ? value.toISOString().slice(0, 16) // yyyy-MM-ddTHH:mm
        : "";
    return <input type="date" value={formattedValue} />;
}
