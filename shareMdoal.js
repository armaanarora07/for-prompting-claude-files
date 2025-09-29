import React, { useState } from 'react';

// Icons for the share options (using inline SVGs for simplicity)
const WhatsAppIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.384 1.908 6.179l-1.06 3.873 3.936-1.02z" /></svg>
);
const EmailIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z" /></svg>
);
const LinkIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6.188 8.719c.439 0 .791.352.791.791s-.352.791-.791.791-.791-.352-.791-.791.352-.791.791-.791zm3.606 0c.439 0 .791.352.791.791s-.352.791-.791.791-.791-.352-.791-.791.352-.791.791-.791zm3.606 0c.439 0 .791.352.791.791s-.352.791-.791.791-.791-.352-.791-.791.352-.791.791-.791zm6.014 6.07c-1.302.212-2.673.324-4.053.324-1.383 0-2.756-.112-4.061-.326-.086 1.289-1.229 2.288-2.618 2.288-1.443 0-2.618-1.178-2.618-2.619 0-1.441 1.175-2.619 2.618-2.619.213 0 .42.026.621.076 1.053-.559 2.01-1.32 2.825-2.228.32-.352.628-.717.92-1.096-1.511-.536-2.529-1.996-2.529-3.619 0-2.203 1.791-3.994 3.994-3.994s3.994 1.791 3.994 3.994c0 1.611-1.009 2.999-2.493 3.601.272.359.537.712.791 1.066.822.924 1.791 1.701 2.85 2.257.202-.049.409-.074.623-.074 1.443 0 2.618 1.178 2.618 2.619s-1.175 2.619-2.618 2.619z" /></svg>
);


const ShareModal = ({ onClose, invoiceDetails, billId }) => {
    const [copySuccess, setCopySuccess] = useState('');

    // Construct the public URL for the invoice
    // Note: The backend needs to implement a route to serve this page
    const invoiceUrl = billId ? `${window.location.origin}/public-invoice/${billId}` : window.location.href;
    const { businessName, totalAmount } = invoiceDetails;

    const message = `Here is your invoice from ${businessName} for a total of ₹${totalAmount}. You can view it here: ${invoiceUrl}`;

    const handleCopyLink = () => {
        navigator.clipboard.writeText(invoiceUrl).then(() => {
            setCopySuccess('Link copied to clipboard!');
            setTimeout(() => setCopySuccess(''), 2000); // Hide message after 2 seconds
        }, () => {
            setCopySuccess('Failed to copy link.');
            setTimeout(() => setCopySuccess(''), 2000);
        });
    };
    
    // The "Email" option will open the default mail client, which could be Outlook.
    const handleShareEmail = () => {
        const subject = `Invoice from ${businessName}`;
        const body = message;
        window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    const handleShareWhatsApp = () => {
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`, '_blank');
    };


    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
            onClick={onClose}
        >
            <div 
                className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-sm"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">Share Invoice</h2>
                    <button onClick={onClose} className="text-gray-500 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white">&times;</button>
                </div>
                
                <div className="space-y-3">
                    <button onClick={handleShareWhatsApp} className="w-full flex items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        <WhatsAppIcon />
                        <span className="ml-3 font-medium text-gray-700 dark:text-gray-200">Share via WhatsApp</span>
                    </button>
                    
                    <button onClick={handleShareEmail} className="w-full flex items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        <EmailIcon />
                        <span className="ml-3 font-medium text-gray-700 dark:text-gray-200">Share via Email / Outlook</span>
                    </button>
                    
                    <button onClick={handleCopyLink} className="w-full flex items-center p-3 bg-gray-100 dark:bg-gray-700 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                        <LinkIcon />
                        <span className="ml-3 font-medium text-gray-700 dark:text-gray-200">Copy Link</span>
                    </button>

                    {copySuccess && (
                        <p className="text-sm text-center text-green-600 dark:text-green-400 mt-2">{copySuccess}</p>
                    )}
                </div>
                 <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                    <p><span className="font-bold">Note:</span> Sharing a link requires your administrator to set up a public invoice page.</p>
                </div>
            </div>
        </div>
    );
};

export default ShareModal;

