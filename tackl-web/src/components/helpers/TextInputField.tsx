import type { JSX } from "react/jsx-runtime";

type TextInputFieldProps = {
    id? : string;
    placeholder?: string;
    value?: string;
    onChange?: (value: string) => void;
    width?: number | string;
    type?: "text" | "date";
};

export default function TextInputField(props: TextInputFieldProps): JSX.Element {
    return (
        <div style={{ width: props.width }}>
            <input 
                id={props.id} 
                type={props.type ?? "text"}
                placeholder={props.placeholder} 
                className="text-input" 
                value={props.value}
                onChange={(e) => props.onChange?.(e.target.value)}
            />
        </div>

    );
}


