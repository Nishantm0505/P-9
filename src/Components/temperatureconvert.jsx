import { useState } from "react";

function TemperatureConvert() {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const handleCelsiusChange = (e) => {
    const value = e.target.value;
    setCelsius(value);

    if (value === "") {
      setFahrenheit("");
    } else {
      setFahrenheit(((parseFloat(value) * 9) / 5 + 32).toFixed(2));
    }
  };

  const handleFahrenheitChange = (e) => {
    const value = e.target.value;
    setFahrenheit(value);

    if (value === "") {
      setCelsius("");
    } else {
      setCelsius(((parseFloat(value) - 32) * 5 / 9).toFixed(2));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-cyan-500 to-indigo-600 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">
        
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🌡️</div>

          <h1 className="text-3xl font-bold text-gray-800">
            Temperature Converter
          </h1>

          <p className="text-gray-500 mt-2">
            Convert Celsius ↔ Fahrenheit
          </p>
        </div>

        {/* Celsius */}
        <div className="mb-5">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Celsius (°C)
          </label>

          <input
            type="number"
            value={celsius}
            onChange={handleCelsiusChange}
            placeholder="Enter Celsius"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl
                       outline-none focus:border-blue-500 focus:ring-2
                       focus:ring-blue-200 transition"
          />
        </div>

        {/* Arrow */}
        <div className="flex justify-center my-4">
          <div className="bg-blue-100 text-blue-600 rounded-full px-4 py-2 font-bold">
            ⇅
          </div>
        </div>

        {/* Fahrenheit */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Fahrenheit (°F)
          </label>

          <input
            type="number"
            value={fahrenheit}
            onChange={handleFahrenheitChange}
            placeholder="Enter Fahrenheit"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl
                       outline-none focus:border-indigo-500 focus:ring-2
                       focus:ring-indigo-200 transition"
          />
        </div>

        {/* Formula */}
        <div className="bg-gray-50 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">°F = (°C × 9/5) + 32</span>
          </p>

          <p className="text-sm text-gray-600 mt-1">
            <span className="font-semibold">°C = (°F − 32) × 5/9</span>
          </p>
        </div>

      </div>
    </div>
  );
}

export default TemperatureConvert;