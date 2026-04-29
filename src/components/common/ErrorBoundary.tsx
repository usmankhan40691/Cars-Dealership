import { Component, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface Props { children: ReactNode; }
interface State { hasError: boolean; error?: Error; }

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center">
          <p className="text-6xl mb-4">⚠️</p>
          <h2 className="text-2xl font-bold text-white">Something went wrong</h2>
          <p className="mt-2 text-sm text-slate-400">{this.state.error?.message}</p>
          <Link to="/" className="mt-6 rounded-xl bg-blue-600 px-6 py-2 text-sm font-bold text-white">
            Go Home
          </Link>
        </div>
      );
    }
    return this.props.children;
  }
}
