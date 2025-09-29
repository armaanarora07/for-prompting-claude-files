import React, { useEffect, useState } from 'react';

// ShareModal Component
interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  invoiceDetails: {
    businessName: string;
    totalAmount: string;
  };
  billId: string | null;
}

const ShareModal: React.FC<ShareModalProps> = ({ isOpen, onClose, invoiceDetails, billId }) => {
  const [copySuccess, setCopySuccess] = useState('');

  if (!isOpen) return null;

  const invoiceUrl = billId ? `${window.location.origin}/public-invoice/${billId}` : window.location.href;
  const { businessName, totalAmount } = invoiceDetails;
  const message = `Here is your invoice from ${businessName} for a total of ₹${totalAmount}. You can view it here: ${invoiceUrl}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(invoiceUrl).then(() => {
      setCopySuccess('Link copied to clipboard!');
      setTimeout(() => setCopySuccess(''), 2000);
    }, () => {
      setCopySuccess('Failed to copy link.');
      setTimeout(() => setCopySuccess(''), 2000);
    });
  };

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
        className="bg-white rounded-lg shadow-xl p-6 w-full max-w-sm"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Share Invoice</h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-800 text-2xl leading-none"
          >
            ×
          </button>
        </div>
        
        <div className="space-y-3">
          <button 
            onClick={handleShareWhatsApp} 
            className="w-full flex items-center p-3 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.384 1.908 6.179l-1.06 3.873 3.936-1.02z"/>
            </svg>
            <span className="ml-3 font-medium text-gray-700">Share via WhatsApp</span>
          </button>
          
          <button 
            onClick={handleShareEmail} 
            className="w-full flex items-center p-3 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M0 3v18h24v-18h-24zm21.518 2l-9.518 7.713-9.518-7.713h19.036zm-19.518 14v-11.817l10 8.104 10-8.104v11.817h-20z"/>
            </svg>
            <span className="ml-3 font-medium text-gray-700">Share via Email</span>
          </button>
          
          <button 
            onClick={handleCopyLink} 
            className="w-full flex items-center p-3 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
          >
            <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6.188 8.719c.439-.439.926-.801 1.444-1.087 2.887-1.591 6.589-.745 8.445 2.069l-2.246 2.245c-.644-1.469-2.243-2.305-3.834-1.949-.599.134-1.168.433-1.633.898l-4.304 4.306c-1.307 1.307-1.307 3.433 0 4.74 1.307 1.307 3.433 1.307 4.74 0l1.327-1.327c1.207.479 2.501.67 3.779.575l-2.929 2.929c-2.511 2.511-6.582 2.511-9.093 0s-2.511-6.582 0-9.093l4.304-4.306zm6.836-6.836l-2.929 2.929c1.277-.096 2.572.096 3.779.574l1.326-1.326c1.307-1.307 3.433-1.307 4.74 0 1.307 1.307 1.307 3.433 0 4.74l-4.305 4.305c-1.311 1.311-3.44 1.3-4.74 0-.303-.303-.564-.68-.727-1.051l-2.246 2.245c.236.358.481.667.796.982.812.812 1.846 1.417 3.036 1.704 1.542.371 3.194.166 4.613-.617.518-.286 1.005-.648 1.444-1.087l4.304-4.305c2.512-2.511 2.512-6.582.001-9.093-2.511-2.51-6.581-2.51-9.092 0z"/>
            </svg>
            <span className="ml-3 font-medium text-gray-700">Copy Link</span>
          </button>

          {copySuccess && (
            <p className="text-sm text-center text-green-600 mt-2">{copySuccess}</p>
          )}
        </div>
        
        <div className="mt-4 p-3 bg-yellow-50 rounded-md">
          <p className="text-xs text-gray-600">
            <span className="font-semibold">Note:</span> Sharing a link requires your administrator to set up a public invoice page.
          </p>
        </div>
      </div>
    </div>
  );
};

// Main InvoicePage Component
const InvoicePage: React.FC = () => {
  const [invoiceData, setInvoiceData] = useState<any>({});
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [invoiceType, setInvoiceType] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState('template1');
  const [showPdfModal, setShowPdfModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [billId, setBillId] = useState<string>('');
  const [isInvoiceGenerated, setIsInvoiceGenerated] = useState(false);

  // Mock data for demonstration
  const mockData = {
    rows: [
      { hsn_code: '1234', product_info: 'Product 1', quantity: 2, price: 100, cgst: 9, sgst: 9, unit: 'pcs' },
      { hsn_code: '5678', product_info: 'Product 2', quantity: 3, price: 150, cgst: 9, sgst: 9, unit: 'pcs' }
    ],
    userDetails: {
      tradeName: 'ABC Trading Co.',
      legalName: 'ABC Trading Company Ltd.',
      primaryAddress: '123 Main St, City',
      shippingAddress: '456 Ship St, City',
      invoiceDate: '2024-01-15',
      invoiceNo: 'INV-001',
      phoneNo: '9876543210'
    },
    business: {
      gstin: '29ABCDE1234F1Z5',
      legal_name: 'XYZ Business Ltd.',
      trade_name: 'XYZ Trading',
      principal_address: '789 Business Ave, City',
      shipping_address: '789 Business Ave, City'
    }
  };

  useEffect(() => {
    // Initialize with mock data
    const initialInvoiceData = calculateInvoiceTotals({
      firstParty: mockData.business,
      party: mockData.userDetails,
      quantities: mockData.rows.map(r => r.quantity),
      hsn_details: mockData.rows.map(r => ({
        hsn_code: r.hsn_code,
        product_info: r.product_info,
        cgst: r.cgst,
        sgst: r.sgst,
        unit: r.unit
      })),
      rates: mockData.rows.map(r => r.price)
    });
    
    setInvoiceData(initialInvoiceData);
    generatePreview(initialInvoiceData);
    setInvoiceType('gstinvoice');
  }, [selectedTemplate]);

  const calculateInvoiceTotals = (data: any) => {
    if (!data || !Array.isArray(data.hsn_details)) return null;

    const calculatedData = { ...data };
    let overallTotalTaxableAmount = 0;
    let overallTotalTax = 0;
    let overallTotalCGSTTax = 0;
    let overallTotalSGSTTax = 0;
    let overallTotalAmount = 0;

    calculatedData.hsn_details.forEach((item: any, index: number) => {
      const quantity = Number(calculatedData.quantities[index]) || 0;
      const unitPrice = Number(calculatedData.rates[index]) || 0;
      const cgstRate = parseFloat(item.cgst) || 0;
      const sgstRate = parseFloat(item.sgst) || 0;
      const taxRate = cgstRate + sgstRate;

      const taxableAmount = unitPrice * quantity;
      const taxPerUnit = (unitPrice * taxRate) / 100;
      const totalTax = taxPerUnit * quantity;
      const totalAmount = taxableAmount + totalTax;

      const CGSTtaxPerUnit = (unitPrice * cgstRate) / 100;
      const totalCGSTTax = CGSTtaxPerUnit * quantity;

      const SGSTtaxPerUnit = (unitPrice * sgstRate) / 100;
      const totalSGSTTax = SGSTtaxPerUnit * quantity;

      item.taxableAmount = taxableAmount.toFixed(2);
      item.totalTax = totalTax.toFixed(2);
      item.totalCGSTTax = totalCGSTTax.toFixed(2);
      item.totalSGSTTax = totalSGSTTax.toFixed(2);
      item.totalAmount = totalAmount.toFixed(2);

      overallTotalTaxableAmount += taxableAmount;
      overallTotalTax += totalTax;
      overallTotalCGSTTax += totalCGSTTax;
      overallTotalSGSTTax += totalSGSTTax;
      overallTotalAmount += totalAmount;
    });

    calculatedData.totalTaxableAmount = overallTotalTaxableAmount.toFixed(2);
    calculatedData.totalTax = overallTotalTax.toFixed(2);
    calculatedData.totalCGSTTax = overallTotalCGSTTax.toFixed(2);
    calculatedData.totalSGSTTax = overallTotalSGSTTax.toFixed(2);
    calculatedData.totalAmount = overallTotalAmount.toFixed(2);

    return calculatedData;
  };

  const generatePreview = (templateData: any) => {
    // Mock preview generation
    setPreviewUrl('/api/placeholder/800/600');
  };

  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTemplate(e.target.value);
  };

  const handleCloseModal = () => {
    setShowPdfModal(false);
  };

  const handleDownloadPDF = () => {
    if (!previewUrl) {
      alert('No Items are added');
      return;
    }
    alert('Downloading PDF...');
  };

  const addBill = async () => {
    // Simulate API call
    setTimeout(() => {
      setBillId('BILL-' + Date.now());
      setIsInvoiceGenerated(true);
      setShowPdfModal(true);
      alert('Invoice generated successfully!');
    }, 1000);
  };

  const generateEway = () => {
    alert(`Generating E-Way Bill for ${billId}`);
  };

  const createNewBill = () => {
    setIsInvoiceGenerated(false);
    setBillId('');
    alert('Creating new bill...');
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  return (
    <div className="flex flex-col lg:flex-row w-full p-8 lg:space-x-6 bg-gray-50 min-h-screen">
      {/* Left Pane - PDF Preview */}
      <div className="flex-1 p-6 bg-white border rounded-lg shadow-xl border-gray-200 overflow-hidden mt-2">
        <div className="text-2xl font-bold text-gray-800 mb-3">
          Invoice Preview
        </div>

        <div className="flex justify-center">
          <div className="w-full h-96 lg:h-full min-h-96 bg-gray-200 border-2 border-dashed rounded-xl flex items-center justify-center">
            <span className="text-gray-500">Invoice Preview Area</span>
          </div>
        </div>
      </div>

      {/* Right Pane - Controls */}
      <div className="w-full lg:w-96 h-auto p-6 bg-white border rounded-lg shadow-xl border-gray-200 flex flex-col items-center mt-2">
        <div className="text-2xl font-bold text-gray-800 mb-3">
          Customize Invoice
        </div>
        
        {/* Template Selection */}
        <div className="w-full max-w-sm mb-6">
          <label className="block text-gray-700 text-xl font-bold mb-2">Select Template</label>
          <select
            value={selectedTemplate}
            onChange={handleTemplateChange}
            className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="template1">Template 1</option>
            <option value="template2">Template 2</option>
          </select>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col space-y-4 w-full">
          <button
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-200"
            onClick={addBill}
          >
            Generate Invoice
          </button>
          
          {isInvoiceGenerated && billId && (
            <button
              className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition duration-200 flex items-center justify-center"
              onClick={handleShare}
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z"/>
              </svg>
              Share Invoice
            </button>
          )}
          
          <button
            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition duration-200"
            onClick={() => alert('Edit Invoice')}
          >
            Edit Invoice
          </button>
          
          {isInvoiceGenerated && (
            <>
              <button
                className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition duration-200"
                onClick={generateEway}
              >
                Generate E-Way Bill
              </button>
              
              <button
                className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition duration-200"
                onClick={createNewBill}
              >
                Create New Bill
              </button>
              
              <button
                className="px-6 py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition duration-200"
                onClick={handleDownloadPDF}
              >
                Download PDF
              </button>
            </>
          )}
        </div>

        {/* Status Indicator */}
        {isInvoiceGenerated && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg w-full">
            <p className="text-green-700 text-sm font-medium">
              ✓ Invoice Generated Successfully
            </p>
            <p className="text-green-600 text-xs mt-1">
              Bill ID: {billId}
            </p>
          </div>
        )}
      </div>

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        invoiceDetails={{
          businessName: mockData.business.trade_name,
          totalAmount: invoiceData.totalAmount || '0.00'
        }}
        billId={billId}
      />
    </div>
  );
};

export default InvoicePage;
