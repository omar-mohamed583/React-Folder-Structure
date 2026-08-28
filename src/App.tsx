import Header from "./components/layout/Header";
import ThemeProvider from "./components/providers/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <Header />
    </ThemeProvider>
  );
}
