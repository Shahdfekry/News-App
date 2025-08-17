"use client";

import { useEffect, useState } from "react";
import styles from "./blogs.module.css";

export default function Page() {
  const [blogs, setBlogs] = useState([]);
  const [form, setForm] = useState({ title: "", text: "", type: "" });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("/api/blogs")
      .then((res) => res.json())
      .then((data) => setBlogs(data));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.title || !form.text || !form.type) return;

    if (editId !== null) {
      await fetch(`/api/blogs/${editId}`, {
        method: "PUT",
        body: JSON.stringify(form),
      });
    } else {
      await fetch("/api/blogs", {
        method: "POST",
        body: JSON.stringify(form),
      });
    }

    setForm({ title: "", text: "", type: "" });
    setEditId(null);
    const updated = await fetch("/api/blogs").then((res) => res.json());
    setBlogs(updated);
  };

  const handleDelete = async (id) => {
    await fetch(`/api/blogs/${id}`, { method: "DELETE" });
    const updated = await fetch("/api/blogs").then((res) => res.json());
    setBlogs(updated);
  };

  const handleEdit = (blog) => {
    setForm({ title: blog.title, text: blog.text, type: blog.type });
    setEditId(blog.id);
  };

  return (
    <div className={styles.container}>
      <div className={styles.form}>
        <input
          name="title"
          placeholder="Post title"
          value={form.title}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          name="text"
          placeholder="Post body"
          value={form.text}
          onChange={handleChange}
          className={styles.input}
        />
        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className={styles.select}
        >
          <option value="">Type</option>
          <option value="sports">Sports</option>
          <option value="health">Health</option>
          <option value="business">Business</option>
          <option value="entertainment">Entertainment</option>
          <option value="science">Science</option>
          <option value="technology">Technology</option>
        </select>
        <button onClick={handleSubmit} className={styles.button}>
          {editId !== null ? "Update" : "Add"} Post
        </button>
      </div>

      <div className={styles.grid}>
        {blogs.map((blog) => (
          <div key={blog.id} className={styles.card}>
            <h2 className={styles.cardTitle}>{blog.title}</h2>
            <p className={styles.cardCategory}>{blog.type}</p>
            <p className={styles.cardText}>{blog.text}</p>
            <div className={styles.actions}>
              <button
                onClick={() => handleEdit(blog)}
                className={styles.updateBtn}
              >
                Update
              </button>
              <button
                onClick={() => handleDelete(blog.id)}
                className={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
