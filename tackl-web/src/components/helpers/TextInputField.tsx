import type { JSX } from "react/jsx-runtime";

type TextInputFieldProps = {
    placeholder?: string;
};

export default function TextInputField(props: TextInputFieldProps): JSX.Element {
    return (
        <div>
            <input type="text" placeholder={props.placeholder} className="text-input" />
        </div>

    );
}


