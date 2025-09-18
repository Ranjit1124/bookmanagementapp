import axios from "axios";

const API_URL = "https://crudcrud.com/api/117e946efea34bfdae7b404e5fa4180e/books";

export const fetchBooks  = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const addBook = async (book) => {
  const res = await axios.post(API_URL, book);
  return res.data;
};

export const updateBook = async (id, book) => {
  const { _id, ...payload } = book;
  const res = await axios.put(`${API_URL}/${id}`, payload);
  return res.data;
};

export const deleteBook = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
