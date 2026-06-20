import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export function PageSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-28 px-6 lg:px-12 w-full max-w-[1600px] mx-auto space-y-24 pb-20"
    >
      {/* Header/Hero Area Skeleton */}
      <div className="space-y-8 pt-12">
        <Skeleton className="h-6 w-32 rounded-full" />
        <div className="space-y-4">
          <Skeleton className="h-16 lg:h-24 w-3/4 md:w-2/3 rounded-lg" />
          <Skeleton className="h-16 lg:h-24 w-2/4 md:w-1/2 rounded-lg" />
        </div>
        <Skeleton className="h-20 w-full max-w-lg rounded-lg opacity-60" />
        <div className="pt-8 flex gap-4">
          <Skeleton className="h-12 w-36 rounded-full" />
          <Skeleton className="h-12 w-32 rounded-full opacity-60" />
        </div>
      </div>

      {/* Content Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-5">
            <Skeleton className="aspect-[4/3] w-full rounded-xl" />
            <div className="space-y-3">
              <Skeleton className="h-8 w-1/2 rounded-md" />
              <Skeleton className="h-4 w-full rounded-md opacity-80" />
              <Skeleton className="h-4 w-5/6 rounded-md opacity-80" />
            </div>
          </div>
        ))}
      </div>
      
      {/* Bottom Text Skeleton */}
      <div className="space-y-6 pt-10">
        <Skeleton className="h-8 w-1/4 rounded-md" />
        <Skeleton className="h-4 w-full rounded-md opacity-70" />
        <Skeleton className="h-4 w-full rounded-md opacity-70" />
        <Skeleton className="h-4 w-2/3 rounded-md opacity-70" />
      </div>
    </motion.div>
  );
}
