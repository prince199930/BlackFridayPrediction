import React, { useState } from "react";
import axios from "axios";

function App() {
  const [form, setForm] = useState({
    Gender: "M",
    Age: "26-35",
    City_Category: "A",
    Stay_In_Current_City_Years: "2",
    Occupation: 4,
    Marital_Status: 1,
    Product_Category_1: 3,
    Product_Category_2: 8,
    Product_Category_3: 15,
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // manual encoding (must match your model training)
  const encodeFeatures = () => {
    let gender = form.Gender === "M" ? 1 : 0;
    let ageGroup = {
      "0-17": 0,
      "18-25": 1,
      "26-35": 2,
      "36-45": 3,
      "46-50": 4,
      "51-55": 5,
      "55+": 6,
    }[form.Age];
    let city = { A: 0, B: 1, C: 2 }[form.City_Category];
    let stay = parseInt(form.Stay_In_Current_City_Years.replace("+", ""));

    return [
      gender,
      ageGroup,
      city,
      stay,
      Number(form.Occupation),
      Number(form.Marital_Status), // ✅ Add this line
      Number(form.Product_Category_1),
      Number(form.Product_Category_2),
      Number(form.Product_Category_3),
    ];
  };


  const handlePredict = async () => {
    try {
      setLoading(true);
      const features = encodeFeatures();
      const res = await axios.post("http://127.0.0.1:8000/predict", { features });
      setPrediction(res.data.prediction);
    } catch (err) {
      console.error(err);
      setPrediction("Error: Could not connect to backend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-indigo-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-5 text-center text-indigo-700">
          🛍️ Black Friday Spending Predictor
        </h2>

        <div className="space-y-3">
          <div>
            <label className="block text-gray-700">Gender:</label>
            <select
              name="Gender"
              value={form.Gender}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-700">Age Group:</label>
            <select
              name="Age"
              value={form.Age}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              {["0-17", "18-25", "26-35", "36-45", "46-50", "51-55", "55+"].map((age) => (
                <option key={age}>{age}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700">City Category:</label>
            <select
              name="City_Category"
              value={form.City_Category}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              {["A", "B", "C"].map((city) => (
                <option key={city}>{city}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700">Stay in Current City (Years):</label>
            <select
              name="Stay_In_Current_City_Years"
              value={form.Stay_In_Current_City_Years}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              {["1", "2", "3", "4+"].map((year) => (
                <option key={year}>{year}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700">Occupation Code:</label>
            <input
              type="number"
              name="Occupation"
              value={form.Occupation}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block text-gray-700">Product Category 1:</label>
            <input
              type="number"
              name="Product_Category_1"
              value={form.Product_Category_1}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block text-gray-700">Product Category 2:</label>
            <input
              type="number"
              name="Product_Category_2"
              value={form.Product_Category_2}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block text-gray-700">Product Category 3:</label>
            <input
              type="number"
              name="Product_Category_3"
              value={form.Product_Category_3}
              onChange={handleChange}
              className="w-full border rounded p-2"
            />
          </div>

          <div>
            <label className="block text-gray-700">Marital Status:</label>
            <select
              name="Marital_Status"
              value={form.Marital_Status}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              <option value="0">Single</option>
              <option value="1">Married</option>
            </select>
          </div>


          <button
            onClick={handlePredict}
            disabled={loading}
            className="w-full bg-indigo-600 text-white font-bold py-2 rounded mt-4 hover:bg-indigo-700 transition"
          >
            {loading ? "Predicting..." : "Predict Spending"}
          </button>
        </div>

        {prediction && (
          <div className="mt-6 text-center text-xl font-semibold text-green-600">
            Predicted Purchase: ₹{Number(prediction).toFixed(2)}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
