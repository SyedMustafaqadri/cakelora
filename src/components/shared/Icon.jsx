import React from 'react';
import { 
  Palette, 
  ChefHat, 
  Flame, 
  Clock, 
  Calendar, 
  Star, 
  Check, 
  Menu, 
  X,
  ChevronRight,
  ChevronDown,
  Instagram,
  Facebook,
  Twitter,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
  Heart
} from 'lucide-react';

const icons = {
  palette: Palette,
  chef: ChefHat,
  flame: Flame,
  clock: Clock,
  calendar: Calendar,
  star: Star,
  check: Check,
  menu: Menu,
  close: X,
  chevronRight: ChevronRight,
  chevronDown: ChevronDown,
  instagram: Instagram,
  facebook: Facebook,
  twitter: Twitter,
  mail: Mail,
  map: MapPin,
  phone: Phone,
  arrowRight: ArrowRight,
  heart: Heart
};

const Icon = ({ name, size = 24, className = '', ...props }) => {
  const IconComponent = icons[name] || icons.star; // Fallback to star
  
  return <IconComponent size={size} className={className} {...props} />;
};

export default Icon;
