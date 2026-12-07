import HorizonCurtain from "@/components/motion/HorizonCurtain";

/** Re-mounts on every navigation, so the dawn curtain plays as each new page arrives. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <HorizonCurtain />
      {children}
    </>
  );
}
