import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import MainRouter from "./Router/MainRouter";
import "./index.css";

// Error Boundary: Catches render errors and shows a fallback instead of white screen
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("ERP Error Boundary caught:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-screen w-full flex flex-col items-center justify-center gap-4 bg-[#F8FAFC]">
          <p className="text-red-500 font-black uppercase tracking-widest text-sm">
            Something went wrong
          </p>
          <p className="text-gray-400 text-xs max-w-md text-center">
            {this.state.error?.message || "An unexpected error occurred."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-8 py-3 bg-cyan-600 text-white rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-cyan-700"
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <div className="App">
          <MainRouter />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
