export default function Footer() {
  return (
    <footer className="bg-gray-800 p-8 mt-10 border-t border-gray-700 text-gray-300">
      <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold mb-2 text-white">About Us</h3>
          <p className="text-sm leading-6 text-gray-400">
            Mobile World is your trusted place for the latest smartphones at competitive prices.
            We focus on quality products and fast service for every customer.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 text-white">Contact</h3>
          <p className="text-sm text-gray-400">Phone: 071 778 3633</p>
          <p className="text-sm text-gray-400">Email: support@mobileworld.lk</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2 text-white">Report</h3>
          <p className="text-sm text-gray-400">
            For any issues, complaints, or order concerns, please contact us through WhatsApp or email.
          </p>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        <p>&copy; 2026 Mobile World. All rights reserved.</p>
      </div>
    </footer>
  );
}