'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  Calendar,
  TreePine,
  ArrowLeft,
  Sparkles,
  Zap,
  Heart,
  Menu,
} from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { usePathname, useRouter } from 'next/navigation';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

export function Header() {
  const pathname = usePathname();
  const isBookPage = pathname === '/book';
  const [, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();
  // Determine which icon to use
  const ButtonIcon = isBookPage ? ArrowLeft : Calendar;

  const navigationItems = [
    { name: 'Home', href: '\\#home', icon: Sparkles },
    { name: 'Rooms', href: '\\#rooms', icon: Heart },
    { name: 'Dining', href: '\\#dining', icon: Zap },
    { name: 'Gallery', href: '\\#gallery', icon: Sparkles },
    { name: 'Testimonials', href: '\\#testimonials', icon: Heart },
    { name: 'Contact', href: '\\#contact', icon: Zap },
  ];

  function getPathBackOrBook() {
    if (isBookPage) {
      return '/';
    }
    return '/book';
  }

  return (
    <header className="fixed top-0 w-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl z-50 shadow-lg border-b border-slate-200/50 dark:border-slate-700/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          className="flex items-center space-x-3"
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          <Link href="/" className="flex items-center space-x-3">
            <motion.div
              className="w-10 h-10 bg-primary-gradient rounded-xl shadow-lg flex items-center justify-center"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <TreePine className="h-6 w-6 text-white" />
            </motion.div>
            {/* <span className="text-xl md:text-2xl font-bold text-primary-gradient">
              Deepali Resort
            </span> */}
          </Link>
        </motion.div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navigationItems.map((item) => (
            <motion.div
              key={item.name}
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <Link
                href={item.href}
                className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors duration-300 relative group font-medium flex items-center space-x-1"
              >
                <item.icon className="h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity" />
                <span>{item.name}</span>
                <motion.div
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"
                  initial={false}
                />
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-4">
          <ThemeToggle />
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative"
            onClick={() => {
              if (isBookPage) {
                router.push('/');
              } else {
                router.push('/book');
              }
            }}
          >
            <Link href={getPathBackOrBook()} passHref>
              <Button className="bg-primary-gradient hover:bg-primary-gradient-hover text-white shadow-lg hover:shadow-xl transition-all duration-300 [&>svg]:size-5">
                <ButtonIcon className="mr-2" />
                {isBookPage ? 'Back Home' : 'Book Now'}
              </Button>
            </Link>
            {/* Animated glow effect */}
            <motion.div
              className="absolute inset-0 bg-primary-light rounded-md blur-xl opacity-0"
              animate={{
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center space-x-3">
          <ThemeToggle />

          {/* Mobile Menu Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetHeader className="text-left">
                <SheetTitle className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary-gradient rounded-lg flex items-center justify-center">
                    <TreePine className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-lg font-bold text-primary-gradient">
                    Deepal Downtown Resort
                  </span>
                </SheetTitle>
                <SheetDescription>
                  Navigate through our luxury resort experience
                </SheetDescription>
              </SheetHeader>

              <div className="py-6">
                <nav className="space-y-4">
                  {navigationItems.map((item) => (
                    <motion.div
                      key={item.name}
                      whileHover={{ x: 5 }}
                      transition={{ type: 'spring', stiffness: 400 }}
                    >
                      <Link
                        href={item.href}
                        className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors duration-200"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <item.icon className="h-5 w-5 text-primary" />
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {item.name}
                        </span>
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <SheetFooter className="pt-6">
                <Link
                  href={isBookPage ? '/' : '/book'}
                  passHref
                  className="w-full"
                >
                  <Button className="w-full bg-primary-gradient hover:bg-primary-gradient-hover text-white shadow-lg">
                    <ButtonIcon className="mr-2 h-4 w-4" />
                    {isBookPage ? 'Back Home' : 'Book Now'}
                  </Button>
                </Link>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
