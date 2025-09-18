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
  Pagination,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import { useState } from "react";
import ConfirmDialog from "../components/confirmDialog";
import Toast from "../components/toast";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import GridViewIcon from "@mui/icons-material/GridView";
import TableRowsIcon from "@mui/icons-material/TableRows";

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
    severity: "success",
  });

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const [page, setPage] = useState(1);
  const booksPerPage = 10;

  const [view, setView] = useState("grid");

  const showToast = (message, severity = "success") => {
    setToast({ open: true, message, severity });
  };

  const handleCloseToast = () => setToast({ ...toast, open: false });

  const handleDeleteClick = (book) => {
    setSelectedBook(book);
    setConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedBook) {
      deleteMutation.mutate(selectedBook._id);
      setConfirmOpen(false);
      setSelectedBook(null);
    }
  };

  const handleCancelDelete = () => {
    setConfirmOpen(false);
    setSelectedBook(null);
  };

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

  if (isLoading) return <CircularProgress sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }} />;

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

  const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
  const startIndex = (page - 1) * booksPerPage;
  const paginatedBooks = filteredBooks.slice(
    startIndex,
    startIndex + booksPerPage
  );

  const genres = Array.from(new Set(books.map((b) => b.genre)));

  return (
    
    <Box sx={{ p: 2 }}>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 2,
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >

        <Box sx={{mt:1}}>  
        <IconButton
          onClick={() => setView("grid")}
          color={view === "grid" ? "primary" : "default"}
          size="small"
        >
          <GridViewIcon fontSize="small" />
        </IconButton>

        <IconButton
          onClick={() => setView("table")}
          color={view === "table" ? "primary" : "default"}
          size="small"
        >
          <TableRowsIcon fontSize="small" />
        </IconButton>
      </Box>
        <TextField
          size="small"
          label="Search by Title"
          value={filter}
          onChange={(e) => {
            dispatch(setFilter(e.target.value));
            setPage(1);
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: "20px",
            },
          }}
        />

        <FormControl size="small" sx={{ minWidth: 150 }}>
          <InputLabel>Genre</InputLabel>
          <Select
            value={genreFilter || ""}
            label="Genre"
            onChange={(e) => {
              dispatch(setGenreFilter(e.target.value));
              setPage(1);
            }}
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
            onChange={(e) => {
              dispatch(setStatusFilter(e.target.value));
              setPage(1);
            }}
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
      {view === "grid" && (
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 2,
            mt: 2,
            p: 4,
            justifyContent: "center",
          }}
        >
          {paginatedBooks.map((book) => (
            <Book
              key={book._id}
              book={book}
              onEdit={() => navigate(`/edit/${book._id}`)}
              onDelete={() => handleDeleteClick(book)}
            />
          ))}
        </Box>
      )}

      {view === "table" && (
        <TableContainer component={Paper} sx={{ mt: 3, width: "90%", mx: "auto" }} >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell align="center" sx={{ fontWeight: "bold" }}>Title</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Author</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Genre</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Year</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                <TableCell align="center" sx={{ fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedBooks.map((book) => (
                <TableRow key={book._id}>
                  <TableCell align="center">{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell>{book.genre}</TableCell>
                  <TableCell>{book.year}</TableCell>
                  <TableCell>
                    {book.available ? "Available" : "Issued"}
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      color="primary"
                      onClick={() => navigate(`/edit/${book._id}`)}
                    >
                      <EditIcon />
                    </IconButton>
                    <IconButton
                      color="error"
                      onClick={() => handleDeleteClick(book)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {paginatedBooks.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} align="center">
                    No books found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, value) => setPage(value)}
            color="primary"
          />
        </Box>
      )}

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
