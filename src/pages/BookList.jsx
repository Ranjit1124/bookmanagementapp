import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchBooks, deleteBook } from "../api/api";
import { useDispatch, useSelector } from "react-redux";
import {
  setFilter,
  setGenreFilter,
  setStatusFilter,
} from "../store";
import Book from "../components/book";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  CircularProgress,
  TextField,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
} from "@mui/material";
import { useState } from "react";
import ConfirmDialog from "../components/confirmDialog";
import Toast from "../components/toast";

const BookList = () => {
  const queryClient = useQueryClient();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const filter = useSelector((state) => state.ui.filter);
  const genreFilter = useSelector((state) => state.ui.genreFilter);
  const statusFilter = useSelector((state) => state.ui.statusFilter);
  const [toast, setToast] = useState({
  open: false,
  message: "",
  severity: "success", // "success" | "error" | "info" | "warning"
});

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectedBook, setSelectedBook] = useState(null);

    const showToast = (message, severity = "success") => {
  setToast({ open: true, message, severity });
};

// Close toast
const handleCloseToast = () => setToast({ ...toast, open: false });
 
const handleDeleteClick = (book) => {
  setSelectedBook(book);
  setConfirmOpen(true);
};

// Handler when user confirms deletion
const handleConfirmDelete = () => {
  if (selectedBook) {
    deleteMutation.mutate(selectedBook._id);
    setConfirmOpen(false);
    setSelectedBook(null);
  }
};

// Handler when user cancels
const handleCancelDelete = () => {
  setConfirmOpen(false);
  setSelectedBook(null);
};
  // Fetch books
  const { data: books = [], isLoading } = useQuery({
    queryKey: ["books"],
    queryFn: fetchBooks,
  });

  const deleteMutation = useMutation({
  mutationFn: deleteBook,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["books"] });
    showToast("Book deleted successfully", "success");
  },
  onError: () => showToast("Failed to delete book", "error"),
});

  if (isLoading) return <CircularProgress />;

  // Filter books
  const filteredBooks = books.filter((b) => {
    const matchesTitle = b.title.toLowerCase().includes(filter.toLowerCase());
    const matchesGenre = genreFilter ? b.genre === genreFilter : true;
    const matchesStatus =
      statusFilter === "available"
        ? b.available === true
        : statusFilter === "issued"
        ? b.available === false
        : true;
    return matchesTitle && matchesGenre && matchesStatus;
  });

  // Unique genres for dropdown
  const genres = Array.from(new Set(books.map((b) => b.genre)));

  return (
    <Box sx={{ p: 2 }}>
      {/* Filters */}
      <Box sx={{ display: "flex", gap: 2, mb: 2, flexWrap: "wrap" }}>
        <TextField
          size="small"
          label="Filter by Title"
          value={filter}
          onChange={(e) => dispatch(setFilter(e.target.value))}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Genre</InputLabel>
          <Select
            value={genreFilter || ""}
            label="Genre"
            onChange={(e) => dispatch(setGenreFilter(e.target.value))}
          >
            <MenuItem value="">All</MenuItem>
            {genres.map((g) => (
              <MenuItem key={g} value={g}>
                {g}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter || ""}
            label="Status"
            onChange={(e) => dispatch(setStatusFilter(e.target.value))}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="available">Available</MenuItem>
            <MenuItem value="issued">Issued</MenuItem>
          </Select>
        </FormControl>

        <Button variant="contained" onClick={() => navigate("/add")}>
          Add Book
        </Button>
      </Box>

      {/* Book List */}
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, mt: 2 }}>
        {filteredBooks.map((book) => (
          <Book
            key={book._id}
            book={book}
            onEdit={() => navigate(`/edit/${book._id}`)}
            onDelete={() => handleDeleteClick(book)}
          />
        ))}
      </Box>
      <ConfirmDialog
        open={confirmOpen}
        title="Confirm Delete"
        message={`Are you sure you want to delete "${selectedBook?.title}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        />
    <Toast
  open={toast.open}
  message={toast.message}
  severity={toast.severity}
  onClose={handleCloseToast}
/>

    </Box>
  );
};

export default BookList;
