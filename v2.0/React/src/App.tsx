import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Layout } from './components/layout';
import {
  HomePage,
  MemorandumPage,
  TranscriptPage,
  ExhibitAPage,
  ExhibitBPage,
  ExhibitCPage,
  ExhibitDPage,
} from './pages';

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/memorandum" element={<MemorandumPage />} />
            <Route path="/transcript" element={<TranscriptPage />} />
            <Route path="/exhibit-a" element={<ExhibitAPage />} />
            <Route path="/exhibit-b" element={<ExhibitBPage />} />
            <Route path="/exhibit-c" element={<ExhibitCPage />} />
            <Route path="/exhibit-d" element={<ExhibitDPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
