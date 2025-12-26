import { createElement, ReactElement, useEffect, useState } from "react";
import { EditableValue } from "mendix";

import "./ui/SLACountDown.css";

export interface SLACountDownContainerProps {
    submittedDate?: EditableValue<Date>;
    isMinuteEnabled?: boolean;
    isSecondsEnabled?: boolean;
    warningThreshold: number;
    breachMessage?: string;
    warningMessage?: string;
    normalMessage?: string;
}

export function SLACountDown(props: SLACountDownContainerProps): ReactElement {
    const [remaining, setRemaining] = useState("00:00:00");
    const [textColor, setTextColor] = useState<"normal" | "warning" | "breached">("normal");
    const [message, setmessage] = useState("");

    useEffect(() => {
        if (!props.submittedDate?.value) {
            setRemaining("00:00:00");
            setTextColor('normal');
            return;
        }

        const threshold = props.warningThreshold * 1000;

        const update = () => {
            let diffMs = calculateRemainingTime(props.submittedDate?.value!);
            if (diffMs > threshold) {
                setTextColor('normal');
                setmessage(props.normalMessage ?? 'Normal');
            } else if (diffMs < threshold && diffMs > 0) {
                setTextColor('warning');
                setmessage(props.warningMessage ?? 'Warning');
            } else {
                setTextColor('breached');
                diffMs = Math.abs(diffMs);
                setmessage(props.breachMessage ?? 'Overdue');
            }
            const totalSeconds = Math.floor(diffMs / 1000);
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            let returnValue;
            if (props.isSecondsEnabled) {
                returnValue = `${hours.toString().padStart(2, "0")}:${minutes
                    .toString()
                    .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
            } else if (props.isMinuteEnabled) {
                returnValue = `${hours.toString().padStart(2, "0")}:${minutes
                    .toString()
                    .padStart(2, "0")}`;
            } else {
                returnValue = `${hours.toString().padStart(2, "0")}`;

            }

            setRemaining(returnValue);
        };

        update();
        const updateInterval =
            props.isSecondsEnabled ? 1000 :
                props.isMinuteEnabled ? 60000 :
                    3600000;
        const interval = setInterval(update, updateInterval);

        return () => clearInterval(interval);
    }, [props.submittedDate?.value,
    props.isMinuteEnabled,
    props.isSecondsEnabled,
    props.warningThreshold,
    props.breachMessage,
    props.normalMessage,
    props.warningMessage]);

    return (<div className={`slacountdown text-${textColor}`}>
        {remaining} - {message}
    </div>);
}

function calculateRemainingTime(start: Date): number {
    const currentDate = new Date();
    const d = new Date(start);
    let diffMs = d.getTime() - currentDate.getTime();
    return diffMs;
}