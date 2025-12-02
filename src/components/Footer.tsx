import { Link } from 'react-router-dom';
import { Church, Mail, Phone, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Church Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-hope flex items-center justify-center">
                <Church className="w-5 h-5 text-worship" />
              </div>
              <h3 className="text-lg font-bold">Eternal Grace Fellowship</h3>
            </div>
            <p className="text-sm text-primary-foreground/80 mb-4">
              A vibrant community of believers in Jos, Nigeria, united in worship and service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-hope transition-smooth">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-hope transition-smooth">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-hope transition-smooth">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/sermons" className="text-sm text-primary-foreground/80 hover:text-hope transition-smooth">
                  Sermons
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-sm text-primary-foreground/80 hover:text-hope transition-smooth">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/ministries" className="text-sm text-primary-foreground/80 hover:text-hope transition-smooth">
                  Ministries
                </Link>
              </li>
              <li>
                <Link to="/give" className="text-sm text-primary-foreground/80 hover:text-hope transition-smooth">
                  Give
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h4 className="text-lg font-bold mb-4">Service Times</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Sunday Service: 9:00 AM</li>
              <li>Midweek Service: Wednesday 6:00 PM</li>
              <li>Prayer Meeting: Friday 6:00 PM</li>
              <li>Youth Service: Saturday 4:00 PM</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>123 Faith Avenue, Jos, Plateau State, Nigeria</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+234 803 123 4567</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@eternalgrace.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Eternal Grace Fellowship. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
