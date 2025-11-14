
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-100 border-t border-gray-200 py-6 mt-auto">
      <div className="container max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-sm text-gray-800 mb-4">About Chase Bank</h3>
            <ul className="text-sm space-y-2">
              <li><a href="https://www.chase.com/personal/about-chase" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">About Us</a></li>
              <li><a href="https://www.chase.com/personal/about-chase/careers" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Careers</a></li>
              <li><a href="https://www.chase.com/personal/about-chase/community" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Community</a></li>
              <li><a href="https://www.jpmorganchase.com/about/our-business/investor-relations" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Investor Relations</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-sm text-gray-800 mb-4">Products & Services</h3>
            <ul className="text-sm space-y-2">
              <li><a href="https://www.chase.com/personal/checking" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Personal Banking</a></li>
              <li><a href="https://creditcards.chase.com/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Credit Cards</a></li>
              <li><a href="https://www.chase.com/personal/mortgage" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Home Loans</a></li>
              <li><a href="https://www.chase.com/personal/investments" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Investment Services</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-sm text-gray-800 mb-4">Online Banking</h3>
            <ul className="text-sm space-y-2">
              <li><Link to="/dashboard" className="text-gray-600 hover:text-chase-blue transition-colors">Account Services</Link></li>
              <li><Link to="/transfer" className="text-gray-600 hover:text-chase-blue transition-colors">Transfer Funds</Link></li>
              <li><a href="https://www.chase.com/personal/credit-cards/bill-pay" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Bill Pay</a></li>
              <li><Link to="/activity" className="text-gray-600 hover:text-chase-blue transition-colors">Statements</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-sm text-gray-800 mb-4">Help & Support</h3>
            <ul className="text-sm space-y-2">
              <li><a href="https://www.chase.com/digital/customer-service" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Customer Service</a></li>
              <li><a href="https://www.chase.com/digital/resources/privacy-security" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Security Center</a></li>
              <li><a href="https://www.chase.com/digital/resources/privacy-security/security" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">Fraud Information</a></li>
              <li><a href="https://www.chase.com/digital/customer-service/faqs" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-chase-blue transition-colors">FAQs</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-300 pt-6">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center">
            <div className="mb-4 md:mb-0">
              <p className="text-xs text-gray-600">© 2025 JPMorgan Chase & Co. All rights reserved. Member FDIC.</p>
            </div>
            
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <a href="https://www.chase.com/digital/resources/privacy-security" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-chase-blue transition-colors">Privacy</a>
              <a href="https://www.chase.com/digital/resources/privacy-security" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-chase-blue transition-colors">Security</a>
              <a href="https://www.chase.com/digital/resources/terms-of-use" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-chase-blue transition-colors">Terms & Conditions</a>
              <a href="https://www.chase.com/digital/resources/privacy-security/security" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-chase-blue transition-colors">Report Fraud</a>
              <a href="https://www.chase.com/digital/resources/sitemap" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-chase-blue transition-colors">Sitemap</a>
              <a href="https://www.chase.com/digital/resources/privacy-security/ad-choices" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-600 hover:text-chase-blue transition-colors">Ad Choices</a>
            </div>
          </div>
        </div>
        
        <div className="mt-6 text-xs text-gray-500">
          <p>Deposit products offered by JPMorgan Chase Bank, N.A. Member FDIC.</p>
          <p className="mt-2">Equal Housing Lender</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
