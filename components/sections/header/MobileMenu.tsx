import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navigationLinks } from "@/constans"
import { Menu } from "lucide-react"
import Link from "next/link"
const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger>
        <div className='bg-gray-100 p-3 rounded-full hover:bg-orange-500 transition-colors cursor-pointer md:hidden'>
          <Menu size={16} />
        </div>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className='text-center text-2xl font-bold'>Menu</SheetTitle>
          <div className='flex flex-col gap-2 text-lg font-semibold text-center mt-10'>
            {navigationLinks.map((item, index) => (
              <Link href={item.href} key={index} className='text-black hover:text-orange-500 transition-colors'>
                {item.label}
              </Link>
            ))}
          </div>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  )
}

export default MobileMenu