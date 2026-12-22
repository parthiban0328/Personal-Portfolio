import { Component } from 'react'

/** Catches render/WebGL errors so a failed 3D canvas never takes the whole page down. */
export default class ErrorBoundary extends Component {
  state = { hasError: false }
  static getDerivedStateFromError() { return { hasError: true } }
  componentDidCatch(error) { console.warn('[ErrorBoundary]', error) }
  render() {
    return this.state.hasError ? this.props.fallback ?? null : this.props.children
  }
}
