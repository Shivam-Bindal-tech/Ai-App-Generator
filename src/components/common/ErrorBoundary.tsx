import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle } from 'lucide-react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
  componentName?: string;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="p-4 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-semibold text-sm">
                {this.props.componentName ? `Error in ${this.props.componentName}` : 'Unsupported Component'}
              </h4>
              <p className="text-xs text-red-700 dark:text-red-300 font-mono break-all">
                {this.state.error?.message || 'The configuration values provided are incompatible or malformed.'}
              </p>
              <button
                onClick={this.handleReset}
                className="mt-2 text-xs font-medium text-red-600 dark:text-red-400 hover:underline inline-flex items-center gap-1 focus:outline-none"
              >
                Try Re-rendering
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
