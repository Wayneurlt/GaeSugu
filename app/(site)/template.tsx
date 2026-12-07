import ShardCurtain from "@/components/motion/ShardCurtain";

/** Re-mounts on every navigation, so the shard curtain plays as each new page arrives. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ShardCurtain />
      {children}
    </>
  );
}
