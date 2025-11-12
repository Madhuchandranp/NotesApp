function Form({ formData, setFormData, handleSubmit }) {
  return (
    <main className="bg-white p-4 rounded-lg border border-gray-200">
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-gray-700 text-sm mb-1">Title</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, title: e.target.value }))
            }
            placeholder="Title"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
        </div>

        <div>
          <label className="block text-gray-700 text-sm mb-1">Content</label>
          <textarea
            value={formData.content}
            onChange={(e) =>
              setFormData((prev) => ({ ...prev, content: e.target.value }))
            }
            placeholder="Write something..."
            required
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm resize-none focus:outline-none focus:ring-1 focus:ring-blue-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-md hover:bg-blue-700 transition-colors"
        >
          Add Note
        </button>
      </form>
    </main>
  );
}

export default Form;
