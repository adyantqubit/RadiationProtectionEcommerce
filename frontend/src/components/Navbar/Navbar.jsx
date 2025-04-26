import { useMediaQuery } from "react-responsive";
import DesktopNavbar from "./DesktopNavbar";
import MobileNavbar from "./MobileNavbar";

export default function Navbar({items, otherItems, placement}) {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  return isMobile ? <MobileNavbar items={items} otherItems={otherItems} placement={placement} /> : <DesktopNavbar items={items} otherItems={otherItems} placement={placement} />;
}
