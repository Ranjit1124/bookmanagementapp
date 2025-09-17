import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControlLabel,
  Checkbox,
  Box,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";

const BookDialog = ({ open, onClose, onSave, initialData }) => {
  const {
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: initialData?.title || "",
      author: initialData?.author || "",
      genre: initialData?.genre || "",
      year: initialData?.year || "",
      available: initialData?.available || false,
    },
  });

  const submitHandler = (data) => {
    // convert year to number
    onSave({ ...data, year: parseInt(data.year) });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{initialData ? "Edit Book" : "Add Book"}</DialogTitle>
      <DialogContent>
        <Box
          component="form"
          onSubmit={handleSubmit(submitHandler)}
          sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}
        >
          <Controller
            name="title"
            control={control}
            rules={{ required: "Title is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Title"
                error={!!errors.title}
                helperText={errors.title?.message}
                fullWidth
              />
            )}
          />

          <Controller
            name="author"
            control={control}
            rules={{ required: "Author is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Author"
                error={!!errors.author}
                helperText={errors.author?.message}
                fullWidth
              />
            )}
          />

          <Controller
            name="genre"
            control={control}
            rules={{ required: "Genre is required" }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Genre"
                error={!!errors.genre}
                helperText={errors.genre?.message}
                fullWidth
              />
            )}
          />

          <Controller
            name="year"
            control={control}
            rules={{
              required: "Year is required",
              min: { value: 1000, message: "Year must be valid" },
              max: { value: new Date().getFullYear(), message: "Year must be valid" },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Year"
                type="number"
                error={!!errors.year}
                helperText={errors.year?.message}
                fullWidth
              />
            )}
          />

          <Controller
            name="available"
            control={control}
            render={({ field }) => (
              <FormControlLabel
                control={<Checkbox {...field} checked={field.value} />}
                label="Available"
              />
            )}
          />

          <DialogActions>
            <Button onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="contained">
              {initialData ? "Update" : "Add"}
            </Button>
          </DialogActions>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default BookDialog;
