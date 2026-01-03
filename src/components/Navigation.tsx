"use client";

export default function Navigation() {
    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "Projects", href: "#projects" },
        { name: "Skills", href: "#skills" },
        { name: "What I'm Building", href: "#building" },
        { name: "Achievements & Leadership", href: "#achievements" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-purple-900/10 rounded-full px-8 py-3.5 flex items-center gap-8 bg-clip-padding backdrop-filter backdrop-blur border border-white/10 shadow-lg shadow-purple-200/5">
                {/* Nav Links */}
                <div className="flex items-center gap-8 whitespace-nowrap">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-gray-300 hover:text-white transition-all duration-300 text-sm font-medium hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] whitespace-nowrap"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
}
