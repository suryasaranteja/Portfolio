import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Page failed to render', error, info)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    return (
      <div className="page py-24" role="alert">
        <h1 className="text-title">This page didn’t load</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          Something went wrong while loading this page. Reload to try again, or go back to the homepage.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
            Reload page
          </button>
          <a href="/" className="btn btn-secondary">
            Go to homepage
          </a>
        </div>
      </div>
    )
  }
}
