import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import { CaresProvider } from "./providers/CaresProvider";
import { AnimalsProvider } from "./providers/AnimalsProvider";

import { MainLayout } from "./components/layout/MainLayout";

import { AnimalDetails } from "./pages/Animals/AnimalDetails";
import { AnimalsList } from "./pages/Animals/AnimalList";
import { AnimalForm } from "./pages/Animals/AnimalForm";
import { CaresList } from "./pages/Cares/CaresList";
import { CareForm } from "./pages/Cares/CaresForm";
import { Dashboard } from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <AnimalsProvider>
        <CaresProvider>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Dashboard />} />

              <Route path="/animals" element={<AnimalsList />} />
              <Route path="/animals/new" element={<AnimalForm />} />
              <Route path="/animals/:id" element={<AnimalDetails />} />
              <Route path="/animals/:id/edit" element={<AnimalForm />} />

              <Route path="/cares" element={<CaresList />} />
              <Route path="/cares/new" element={<CareForm />} />
              <Route path="/cares/:id/edit" element={<CareForm />} />
            </Routes>
          </MainLayout>
          <Toaster position="top-right" richColors closeButton duration={3000} />
        </CaresProvider>
      </AnimalsProvider>
    </BrowserRouter>
  );
}

export default App;
