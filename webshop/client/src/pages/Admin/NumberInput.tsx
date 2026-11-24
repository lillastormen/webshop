import { TextField } from '@mui/material';

type NumberInputProps = {
    id?: string,
    label?: string;
    value: number;
    onChange: (value: number) => void;
    required?: boolean,
    disabled?: boolean,
    step?: number,
    'data-cy'?: string
}

export default function NumberInput({
    id,
    label,
    value,
    onChange,
    required = false,
    disabled = false,
    step = 1,
}: NumberInputProps) {
    return (
        <TextField
            id={id}
            label={label}
            type='number'
            fullWidth
            required={required}
            disabled={disabled}
            slotProps={{ 
                htmlInput: { 
                    min: 0,
                step,
                'data-cy': id
                } 
            }}
            value={value}
            onChange={(event) => {
                if (event.target instanceof HTMLInputElement) {
                    const nextValue = event.target.valueAsNumber;

                    if (Number.isFinite(nextValue)) {
                        onChange(nextValue)
                    }
                }
               
            }}
        />
    )
}