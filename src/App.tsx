import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainView } from '@/pages/MainView';
import { CompareView } from '@/pages/CompareView';
import { QuizView } from '@/pages/QuizView';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainView />} />
        <Route path="/compare" element={<CompareView />} />
        <Route path="/quiz" element={<QuizView />} />
      </Routes>
    </Router>
  );
}
