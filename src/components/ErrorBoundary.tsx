import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[TerraVue] Component error caught by boundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: '#050B14',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'JetBrains Mono', monospace",
            color: '#F8FAFC',
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: 'rgba(11, 22, 36, 0.95)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: '8px',
              padding: '2rem',
              maxWidth: '480px',
              width: '90%',
              textAlign: 'center',
              boxShadow: '0 0 40px rgba(239, 68, 68, 0.15)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
              <AlertTriangle style={{ width: '2rem', height: '2rem', color: '#EF4444' }} />
            </div>
            <h2 style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '0.5rem', color: '#EF4444' }}>
              SYSTEM EXCEPTION CAUGHT
            </h2>
            <p style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '1rem', lineHeight: '1.6' }}>
              {this.state.error?.message || 'An unexpected rendering error occurred in the TerraVue engine.'}
            </p>
            <button
              onClick={this.handleReset}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(56, 189, 248, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.4)',
                borderRadius: '6px',
                color: '#38BDF8',
                fontSize: '12px',
                fontFamily: "'JetBrains Mono', monospace",
                padding: '0.5rem 1.25rem',
                cursor: 'pointer',
                letterSpacing: '0.08em',
              }}
            >
              <RefreshCw style={{ width: '14px', height: '14px' }} />
              REINITIALIZE SYSTEM
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
