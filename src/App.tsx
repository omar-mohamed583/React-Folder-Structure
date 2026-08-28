import Header from "./components/layout/Header";
import Main from "./components/layout/Main";
import ThemeProvider from "./components/providers/ThemeProvider";

export default function App() {
  return (
    <ThemeProvider>
      <Header />

      <Main />
    </ThemeProvider>
  );
}
