import { useState } from "react";

function AddCourseForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [instructor, setInstructor] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    onAdd({
      title: title.trim(),
      description: description.trim(),
      instructor: instructor.trim(),
      price: Number(price),
      category: category.trim(),
    });

    setTitle("");
    setDescription("");
    setInstructor("");
    setPrice("");
    setCategory("");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Course title"
        aria-label="Course title"
        required
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        aria-label="Description"
        rows={3}
        required
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <input
        type="text"
        placeholder="Instructor"
        aria-label="Instructor"
        required
        value={instructor}
        onChange={(e) => setInstructor(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        aria-label="Price"
        min={0}
        required
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="text"
        placeholder="Category"
        aria-label="Category"
        required
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit">Add course</button>
    </form>
  );
}

export default AddCourseForm;
