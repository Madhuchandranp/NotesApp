import { useEffect, useState } from "react";
import axios from "axios";
import Form from "./components/Form";

function App() {
  const [notes, setNotes] = useState([]);
  const [formData, setFormData] = useState({ title: "", content: "" });

  const fetchNotes = async () => {
    try {
      const response = await axios.get("http://localhost:8000/api/");
      setNotes(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8000/api/", formData);
      setFormData({ title: "", content: "" });
      fetchNotes();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center bg-gray-50 text-gray-800 p-6">
      <h1 className="text-3xl font-semibold mb-6 text-blue-600">Notes App</h1>

      <div className="w-full max-w-md mb-8">
        <Form
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
        />
      </div>

      <div className="w-full max-w-md">
        {notes.length === 0 ? (
          <p className="text-gray-500 text-center">No Notes Found</p>
        ) : (
          <ul className="space-y-4">
            {notes.map((note) => (
              <li
                key={note._id}
                className="p-4 bg-white border border-gray-200 rounded-lg"
              >
                <h2 className="text-lg font-medium text-blue-700">
                  {note.title}
                </h2>
                <p className="text-sm text-gray-600 mt-1">{note.content}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default App;
