export default function SearchBox() {
  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h3 className="text-xl font-semibold mb-4">
        Research Topic
      </h3>

      <input
        type="text"
        placeholder="Enter a topic..."
        className="w-full border rounded-lg p-3"
      />

      <div className="flex gap-4 mt-4">

        <select className="border rounded-lg p-3">

          <option>Quick</option>
          <option>Medium</option>
          <option>Deep</option>

        </select>

        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg">
          Start Research
        </button>

      </div>

    </div>
  );
}