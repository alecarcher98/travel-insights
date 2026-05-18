import { SwipeBack } from "@/components/layout/swipe-back";

export default function TripNestedLayout({ children }: { children: React.ReactNode }) {
  return <SwipeBack>{children}</SwipeBack>;
}
