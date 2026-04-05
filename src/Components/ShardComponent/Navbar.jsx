import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/Components/ui/accordion'
import { Button } from '@/Components/ui/button'
import { Input } from '@/Components/ui/input'
import { Sheet, SheetContent, SheetTrigger } from '@/Components/ui/sheet'
import { Menu, Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import Container from '../Container'
import log from  '../../assets/Logo.png'
const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)


  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
  <>
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
   <div className="flex-shrink-0">
  <Link
    to="/"
    className="text-2xl font-bold text-gray-800 hover:text-gray-600 transition-colors"
  >
    <img
      src={log}
      alt="Logo"
      className="w-30 h-auto object-contain"
    />
  </Link>
</div>


          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Home
            </Link>
            <Link to="/portfolio" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Portfolio
            </Link>
            <Link to="/blog" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              Blog
            </Link>
          </div>

          {/* Desktop Right Section - Only Contact Info */}
          <div className="hidden md:flex items-center">
            <a href="mailto:info@floka.com" className="text-gray-700 hover:text-gray-900 font-medium transition-colors">
              info@floka.com
            </a>
          </div>

          {/* Mobile Section */}
          <div className="md:hidden flex items-center space-x-1">
 

            {/* Mobile Menu Sheet */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="text-gray-700 h-8 w-8 p-0">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px] sm:w-[350px] overflow-y-auto p-4">
                <div className="flex flex-col h-full">
                  {/* Mobile Search - Smaller */}
                  <div className="mb-4 mt-6">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Search..."
                        className="pl-8 pr-3 py-1.5 h-9 text-sm w-full"
                        autoFocus
                      />
                    </div>
                  </div>

                  {/* Mobile Navigation with Accordion */}
                  <Accordion type="single" collapsible className="w-full">
                    {/* Direct Links Section */}
                    <div className="flex flex-col space-y-0.5 mb-1">
                      <Link
                        to="/"
                        onClick={handleLinkClick}
                        className="px-2 py-1.5 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium rounded-md transition-colors"
                      >
                        Home
                      </Link>
                    </div>

                    {/* Portfolio Accordion Item */}
                    <AccordionItem value="portfolio" className="border-b-0">
                      <AccordionTrigger className="px-2 py-1.5 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium rounded-md transition-colors">
                        Portfolio
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="flex flex-col space-y-0.5 pl-5 mt-0.5">
                          <Link
                            to="/portfolio/web-design"
                            onClick={handleLinkClick}
                            className="px-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            Web Design
                          </Link>
                          <Link
                            to="/portfolio/mobile-apps"
                            onClick={handleLinkClick}
                            className="px-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            Mobile Apps
                          </Link>
                          <Link
                            to="/portfolio/ecommerce"
                            onClick={handleLinkClick}
                            className="px-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            E-commerce
                          </Link>
                          <Link
                            to="/portfolio/branding"
                            onClick={handleLinkClick}
                            className="px-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            Branding
                          </Link>
                        </div>
                      </AccordionContent>
                    </AccordionItem>

                    {/* Blog Accordion Item */}
                    <AccordionItem value="blog" className="border-b-0">
                      <AccordionTrigger className="px-2 py-1.5 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium rounded-md transition-colors">
                        Blog
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="flex flex-col space-y-0.5 pl-5 mt-0.5">
                          <Link
                            to="/blog/latest"
                            onClick={handleLinkClick}
                            className="px-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            Latest Posts
                          </Link>
                          <Link
                            to="/blog/tutorials"
                            onClick={handleLinkClick}
                            className="px-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            Tutorials
                          </Link>
                          <Link
                            to="/blog/news"
                            onClick={handleLinkClick}
                            className="px-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            Company News
                          </Link>
                          <Link
                            to="/blog/case-studies"
                            onClick={handleLinkClick}
                            className="px-2 py-1.5 text-xs text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                          >
                            Case Studies
                          </Link>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  {/* Contact Section */}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <a
                      href="mailto:info@floka.com"
                      onClick={handleLinkClick}
                      className="flex items-center px-2 py-1.5 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 font-medium rounded-md transition-colors"
                    >
                      info@floka.com
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

  
      </Container>
    </nav>
  
  </>
  )
}

export default Navbar