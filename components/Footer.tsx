export default function Footer() {
  return (
    <footer className="w-full bg-[#f8fafc] border-t border-gray-200 py-6 px-8 mt-auto">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Left Side: Copyright */}
        <div className="text-[13px] text-gray-500 font-medium">
          © 2024 Cost Optimisation • <span className="text-gray-400">Cloud Financial Management</span>
        </div>

        {/* Right Side: Status & Sync */}
        <div className="flex items-center gap-6 text-[13px]">
          <div className="flex items-center gap-2">
            <span className="text-gray-500 font-medium">System Status:</span>
            <span className="text-[#10b981] font-bold italic">
              All Systems Operational
            </span>
          </div>
          
          <div className="hidden md:block w-[1px] h-4 bg-gray-200" />
          
          <div className="text-gray-500 font-medium">
            Last data sync: <span className="text-slate-900 font-semibold">12 mins ago</span>
          </div>
        </div>

      </div>
    </footer>
  );
}