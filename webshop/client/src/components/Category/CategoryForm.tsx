import { useState, type SubmitEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

type CategoryFormProps = {
  initialName?: string;
  error?: string;
  onSubmit: (name: string) => void;
};

const nameInputProps = { "data-cy": "category-name-input" };

export function CategoryForm({
  initialName = "",
  error,
  onSubmit,
}: CategoryFormProps) {
  const [name, setName] = useState(initialName);
  const [nameError, setNameError] = useState<string | null>(null);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (trimmedName === "") {
      setNameError("Name is required");
      return;
    }

    setNameError(null);
    onSubmit(trimmedName);
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2}>
        {error && (
          <Alert severity="error" data-cy="category-form-error">
            {error}
          </Alert>
        )}

        <Box>
          <TextField
            id="category-name"
            label="Name"
            fullWidth
            value={name}
            error={nameError !== null}
            slotProps={{ htmlInput: nameInputProps }}
            onChange={(event) => {
              setName(event.target.value);
              setNameError(null);
            }}
          />

          {nameError && (
            <Typography
              variant="body2"
              color="error"
              data-cy="category-name-error"
            >
              {nameError}
            </Typography>
          )}

          <Button type="submit" variant="contained" data-cy="category-submit">
            Save
          </Button>
        </Box>
      </Stack>
    </Box>
  );
}
