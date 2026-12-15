import { Route, Routes } from "react-router";
import { Layout } from "./components/layout.tsx";
import { AboutPage } from "./pages/about.tsx";
import { FieldPage } from "./pages/field.tsx";
import { HomePage } from "./pages/home.tsx";
import { NotFoundPage } from "./pages/not-found.tsx";
import { PeoplePage } from "./pages/people.tsx";
import { StoryPage } from "./pages/story.tsx";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="people" element={<PeoplePage />} />
        <Route path="field/:category" element={<FieldPage />} />
        <Route path="stories/:slug" element={<StoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
