import React, { Component } from "react";
import { AlertCircle } from "lucide-react";
import Button from "./Button";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container-site flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <AlertCircle className="mx-auto mb-6 text-red-500" size={64} />
          <h1 className="text-3xl font-black text-slate-900">Oops, something went wrong!</h1>
          <p className="mt-4 max-w-md text-slate-600">
            We're sorry for the inconvenience. Please try refreshing the page or go back home.
          </p>
          <div className="mt-8 flex gap-3">
            <Button onClick={() => window.location.reload()}>Refresh Page</Button>
            <Button to="/" variant="outline">
              Go Home
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
