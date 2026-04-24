export const BackgroundBlobs = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Blush pink — top-left */}
      <div
        className="blob-1 absolute -top-[15%] -left-[12%] w-[55%] h-[55%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(252,210,220,0.55) 0%, rgba(252,210,220,0) 70%)",
          filter: "blur(70px)",
        }}
      />

      {/* Lavender — top-right */}
      <div
        className="blob-2 absolute -top-[5%] right-[-8%] w-[48%] h-[48%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(214,190,255,0.50) 0%, rgba(214,190,255,0) 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Baby blue — centre */}
      <div
        className="blob-3 absolute top-[35%] left-[30%] w-[45%] h-[45%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(190,228,255,0.40) 0%, rgba(190,228,255,0) 70%)",
          filter: "blur(90px)",
        }}
      />

      {/* Mint — bottom-left */}
      <div
        className="blob-4 absolute bottom-[-12%] left-[-5%] w-[50%] h-[50%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(180,245,210,0.42) 0%, rgba(180,245,210,0) 70%)",
          filter: "blur(75px)",
        }}
      />

      {/* Peach — bottom-right */}
      <div
        className="blob-5 absolute bottom-[-5%] right-[5%] w-[40%] h-[40%] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,218,185,0.38) 0%, rgba(255,218,185,0) 70%)",
          filter: "blur(80px)",
        }}
      />
    </div>
  );
};
