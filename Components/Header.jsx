import Link from "next/link";


export default function Header() {
  return (
    <nav className="bg-black text-white px-6 py-4">
      <div className="flex justify-between items-center">
        
        {/* Logo */}
        
          <Link href="/">
             <h1 className="text-xl font-bold">MyWebsite</h1>
          </Link>
        

        {/* Menu */}
        <ul className="flex gap-8 px-25">
          <li>
            <Link href="/" className="hover:text-gray-300">
              Home
            </Link>
          </li>

          <li>
            <Link href="/about" className="hover:text-gray-300">
              About
            </Link>
          </li>

          <li>
            <Link href="/contact" className="hover:text-gray-300">
              Contact
            </Link>
          </li>
        </ul>

      </div>
    </nav>
  );
}
