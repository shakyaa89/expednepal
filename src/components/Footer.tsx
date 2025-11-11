import { Mountain } from "lucide-react";

function Footer() {
  return (
    <footer className="py-12" style={{ backgroundColor: "#144736" }}>
      <div className="max-w-7xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Mountain className="w-8 h-8 text-white" />
          <span className="text-2xl font-bold text-white">ExpedNepal</span>
        </div>
        <p className="text-white opacity-70">
          © 2024 ExpedNepal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
