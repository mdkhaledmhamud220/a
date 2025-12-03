import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Weather from "./pages/Weather";
import Current_weather from "./component/Current_weather";
import DailyForecast from "./pages/DailyForecast";
import DailyCard from "./component/DailyCard";
const App = () => {
  return (
    <div className="flex justify-center bg-slate-200 p-10 h-full w-full">
      <Router>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/weather/:location" element={<Weather/>} />
            <Route path="/weather" element={<Current_weather/>} />
            <Route path="/weather/forecast" element={<DailyForecast/>} />
            <Route path="/weather/forecast/day" element={<DailyCard/>} />
          </Routes>
      </Router>
    </div>
  );
};

export default App;