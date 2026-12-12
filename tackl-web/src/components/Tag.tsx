import type {JSX} from "react";

type TagProps = {
    label: string;
    waitingOn?: boolean; // Optional prop to indicate if the tag is for a prerequisite task
};

export function Tag({ label, waitingOn = false }: TagProps): JSX.Element {
    return (
        <span className={waitingOn ? "tag tag--waiting" : "tag"}>
            {label}
        </span>
    );
}