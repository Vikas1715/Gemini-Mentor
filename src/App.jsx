import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import InterviewCoach from './pages/InterviewCoach';
import StudyProject from './pages/StudyProject';
import ThinkingDebugger from './pages/ThinkingDebugger';
import PracticeInterview from './pages/practice/PracticeInterview';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/interview" element={<InterviewCoach />} />
        <Route path="/study" element={<StudyProject />} />
        <Route path="/debugger" element={<ThinkingDebugger />} />
        <Route path="/practice" element={<PracticeInterview />} />
      </Routes>
    </Router>
  );
}

export default App;