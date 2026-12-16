import { Route, Routes } from "react-router";
import { Layout } from "./components/layout.tsx";
import { AboutPage } from "./pages/about.tsx";
import { FieldPage } from "./pages/field.tsx";
import { FieldsPage } from "./pages/fields.tsx";
import { HomePage } from "./pages/home.tsx";
import { NotFoundPage } from "./pages/not-found.tsx";
import { PeoplePage } from "./pages/people.tsx";
import { PrivacyPage } from "./pages/privacy.tsx";
import { StoryPage } from "./pages/story.tsx";
import { WeekPage } from "./pages/week.tsx";

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="week" element={<WeekPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="people" element={<PeoplePage />} />
        <Route path="fields" element={<FieldsPage />} />
        <Route path="field/:category" element={<FieldPage />} />
        <Route path="stories/:slug" element={<StoryPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
