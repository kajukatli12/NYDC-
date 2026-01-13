import { Instagram, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          <div>
            <h3 className="text-3xl md:text-4xl mb-4">
              NYDC 2026
            </h3>
            <p className="text-lg text-gray-300 mb-6">
              National Youth Development Conference
            </p>
            <p className="text-gray-400 max-w-md">
              Built for the next generation of leaders
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <h4 className="mb-4 text-xl">Connect With Us</h4>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white text-black border-4 border-white hover:bg-[#FFE34D] hover:border-[#FFE34D] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-white text-black border-4 border-white hover:bg-[#6B9EFF] hover:border-[#6B9EFF] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="mailto:info@nydc2026.org"
                className="p-4 bg-white text-black border-4 border-white hover:bg-[#FF6B9D] hover:border-[#FF6B9D] transition-colors"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t-4 border-white pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>© 2026 National Youth Development Conference. All rights reserved.</p>
            <p>March 2026 · India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
