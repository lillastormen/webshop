import { MenuItem, TextField } from '@mui/material';
import type { CategorySelectProps } from '../../types/Category';

export default function CategorySelect({
    categories,
    value,
    onChange,
    disabled = false,
    id
}: CategorySelectProps) {
    return (
        <TextField
            select
            id={id}
            label="Category"
            data-cy={id}
            required
            fullWidth
            disabled={disabled}
            value={categories.some((category) => category.id === value) ? value : ''}
            onChange={(event) => onChange(Number(event.target.value))}
        >
            {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                    {category.name}
                </MenuItem>
            ))}
        </TextField>
    )
}