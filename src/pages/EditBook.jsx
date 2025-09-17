import BookDialog from "../components/BookDialog";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchBooks, updateBook } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import Toast from "../components/toast";

const EditBook = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [toast, setToast] = useState({ open: false, message: "", severity: "success" });
  const showToast = (message, severity = "success") =>
    setToast({ open: true, message, severity });
  const handleCloseToast = () => setToast({ ...toast, open: false });

  // Fetch books to get the book to edit
  const { data: books = [] } = useQuery({
    queryKey: ["books"],
    queryFn: fetchBooks,
  });

  const bookToEdit = books.find((b) => b._id === id);

  const updateMutation = useMutation({
    mutationFn: ({ id, book }) => updateBook(id, book),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      showToast("Book updated successfully", "success");
      setTimeout(() => {
    navigate("/");
  }, 1500); 
    },
    onError: () => {
      showToast("Failed to update book", "error");
    },
  });

  if (!bookToEdit) return <div>Loading...</div>;

  return (
    <>
      <BookDialog
        open={true}
        initialData={bookToEdit}
        onClose={() => navigate("/")}
        onSave={(book) => updateMutation.mutate({ id: bookToEdit._id, book })}
      />

      <Toast
        open={toast.open}
        message={toast.message}
        severity={toast.severity}
        onClose={handleCloseToast}
      />
    </>
  );
};

export default EditBook;
