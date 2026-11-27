export default function Footer() {
    return (
        <footer className="px-6 md:px-10 py-8 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between text-sm text-white/40">
            <span>© {new Date().getFullYear()} Agha Naveed</span>
            <div className="flex gap-6">{["GitHub", "LinkedIn", "Twitter"].map((s) => <a key={s} href="#" className="hover:text-white transition-colors">{s}</a>)}</div>
        </footer>
    );
}
