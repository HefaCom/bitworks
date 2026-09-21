'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B1B3D] text-white p-4">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Something went wrong</h2>
        <button
          onClick={() => reset()}
          className="bg-[#E5A83B] text-white px-5 py-2.5 rounded-lg font-semibold"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
