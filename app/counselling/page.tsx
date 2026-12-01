const INTERESTS: Array<[string, string]> = [
  ["computers", "Computers / Coding"],
  ["programming", "Programming"],
  ["agriculture", "Agriculture / Farming"],
  ["plants", "Plants"],
  ["animals", "Animals"],
  ["business", "Business"],
  ["economics", "Economics / Finance"],
  ["science", "Science / Research"],
  ["health", "Health / Medical"],
  ["engineering", "Engineering / Machines"],
  ["food", "Food"],
  ["environment", "Environment / Nature"],
  ["data", "Data / AI"],
  ["society", "Society / People"],
  ["design", "Design"],
  ["management", "Management"],
];

export default function CounsellingQuizPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold">Career Counselling Quiz</h1>
      <p className="text-sm text-slate-500 mt-1">
        2 minute ka quiz — apki interests ke hisaab se degrees suggest
        karenge.
      </p>

      <form
        method="GET"
        action="/counselling/result"
        className="bg-white border rounded p-6 mt-6 space-y-6"
      >
        <div>
          <label className="block font-medium mb-2">
            1. Aapki education level kya hai?
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="education_level"
                value="matric"
                required
              />{" "}
              Matric
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="education_level"
                value="inter"
                required
              />{" "}
              Intermediate
            </label>
          </div>
        </div>

        <div>
          <label className="block font-medium mb-2">
            2. Kin cheezon mein interest hai? (aik ya zyada select karen)
          </label>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {INTERESTS.map(([value, label]) => (
              <label
                key={value}
                className="flex items-center gap-2 border rounded px-3 py-2"
              >
                <input type="checkbox" name="interests" value={value} />{" "}
                {label}
              </label>
            ))}
          </div>
        </div>

        <div>
          <label
            className="block font-medium mb-2"
            htmlFor="favourite_subject"
          >
            3. Favourite subject (optional)
          </label>
          <input
            id="favourite_subject"
            type="text"
            name="favourite_subject"
            placeholder="e.g. Computer Science, Biology..."
            className="w-full border border-slate-300 rounded px-3 py-2"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-700 text-white py-2.5 rounded font-semibold"
        >
          Mujhe degrees suggest karen →
        </button>
      </form>
    </div>
  );
}
