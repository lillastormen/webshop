import { TextField } from '@mui/material';
import { useState } from 'react';

type NumberInputProps = {
    id?: string,
    label?: string;
    value: number;
    onChange: (value: number) => void;
    required?: boolean,
    disabled?: boolean,
}

export default function NumberInput({
    id,
    label,
    value,
    onChange,
    required = false,
    disabled = false
}: NumberInputProps) {
    const [error, setError] = useState(false)
    return (
        <TextField
            id={id}
            label={label}
            type='text'
            fullWidth
            required={required}
            disabled={disabled}
            error={error}
            helperText={error ? 'Use digits only.' : ''}
            slotProps={{ htmlInput: { inputMode: 'numeric' } }}
            value={value === 0 ? '' : value}
            onChange={(event) => {
                const input = event.target.value;

                if (!/^\d*$/.test(input)) {
                   setError(true);
                   return;
                }

                setError(false)
                onChange(Number(input));
            }}
        />
    )
}