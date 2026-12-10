import { Component, type ReactNode } from "react";
import { useAppStore } from "../stores/useAppStore";

export function ThreeFallback({ message }: { message: string }) {
  const set = useAppStore((s) => s.set);
  return (
    <div className="empty" role="alert" data-testid="webgl-fallback">
      <p>{message}</p>
      <button type="button" onClick={() => set({ view: "2d" })}>Quay về 2D</button>
    </div>
  );
}

export class ThreeErrorBoundary extends Component<{ children: ReactNode }, { error: boolean }> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <ThreeFallback message="Không tải được mô hình 3D. Trạng thái hiện tại vẫn được giữ nguyên." />
    ) : this.props.children;
  }
}
