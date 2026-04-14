export const BackgroundBlobs = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200/30 rounded-full blur-[100px] animate-blob" />
      <div className="absolute top-[20%] right-[-5%] w-[35%] h-[35%] bg-blue-200/30 rounded-full blur-[100px] animate-blob animation-delay-2000" />
      <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-pink-100/30 rounded-full blur-[100px] animate-blob animation-delay-4000" />
      <div className="absolute bottom-[20%] right-[10%] w-[30%] h-[30%] bg-peach-100/30 rounded-full blur-[100px] animate-blob" 
           style={{ backgroundColor: "rgba(255, 218, 185, 0.2)" }} />
    </div>
  );
};
