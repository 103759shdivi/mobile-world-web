export default function WhatsAppButton() {
  const phoneNumber = "94771234567"; // මෙතනට ඔයාගේ WhatsApp නම්බර් එක දාන්න (94 ඇතුළත්ව)
  
  return (
    <a
      href={`https://wa.me/${phoneNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 p-4 rounded-full shadow-lg hover:bg-green-600 transition z-50"
    >
      {/* ඔයාට මෙතනට WhatsApp අයිකන් එකක් දාන්න පුළුවන් */}
      <span className="text-white font-bold text-lg">Chat</span>
    </a>
  );
}