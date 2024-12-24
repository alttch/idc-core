import { Component, ErrorInfo, ReactNode } from "react";

interface ErrorBoundaryProps {
  element_class: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  element_class: string;
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.element_class = props.element_class;
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Element render error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: "red", backgroundColor: "black", padding: 2 }}>
          <h2>Element {this.element_class} render error</h2>
          <p>{this.state.error?.message}</p>
          <p>Open JS Console for details</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
