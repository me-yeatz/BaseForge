import React, { useState, useEffect } from 'react';
import { isLicenseAccepted, setLicenseAccepted, getLicenseInfo } from '../utils/localStorageUtils';

interface LicenseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LicenseModal: React.FC<LicenseModalProps> = ({ isOpen, onClose }) => {
  const [hasScrolled, setHasScrolled] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const licenseInfo = getLicenseInfo();

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setHasScrolled(false);
      setAccepted(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAccept = () => {
    if (hasScrolled && accepted) {
      setLicenseAccepted(true);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 z-[1000] flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white border-4 border-black p-8 max-w-2xl w-full max-h-[90vh] flex flex-col shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] m-4">
        <div className="flex justify-between items-center mb-6 border-b-2 border-black pb-4">
          <h3 className="text-xl font-black uppercase italic">License Agreement</h3>
          <button 
            onClick={onClose} 
            className="text-black hover:text-[#FF5F1F] transition-colors"
            disabled={isLicenseAccepted()}
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>

        <div 
          className="flex-1 overflow-y-auto custom-scrollbar p-4 bg-gray-50 border border-gray-200 mb-6"
          onScroll={(e) => {
            const element = e.target as HTMLElement;
            if (element.scrollHeight - element.scrollTop <= element.clientHeight + 5) {
              setHasScrolled(true);
            }
          }}
        >
          <div className="prose max-w-none">
            <h4 className="text-lg font-black uppercase mb-4 text-center">MIT License</h4>
            
            <p className="mb-4">
              <strong>Copyright (c) {licenseInfo.year} {licenseInfo.holder}</strong>
            </p>
            
            <p className="mb-4">
              Permission is hereby granted, free of charge, to any person obtaining a copy
              of this software and associated documentation files (the "Software"), to deal
              in the Software without restriction, including without limitation the rights
              to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
              copies of the Software, and to permit persons to whom the Software is
              furnished to do so, subject to the following conditions:
            </p>
            
            <p className="mb-4">
              The above copyright notice and this permission notice shall be included in all
              copies or substantial portions of the Software.
            </p>
            
            <p className="mb-4">
              THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
              IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
              FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
              AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
              LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
              OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
              SOFTWARE.
            </p>
            
            <div className="mt-8 p-4 bg-[#FF5F1F]/10 border-2 border-[#FF5F1F]">
              <h5 className="font-black uppercase mb-2">BaseForge Terms of Use</h5>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>This software is provided as-is without warranty</li>
                <li>You may use this software for commercial and personal purposes</li>
                <li>You may modify and distribute this software under the same license</li>
                <li>Attribution is appreciated but not required</li>
                <li>The author is not liable for any damages caused by this software</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 mb-6">
          <input
            type="checkbox"
            id="accept-license"
            checked={accepted}
            onChange={(e) => setAccepted(e.target.checked)}
            className="mt-1"
          />
          <label htmlFor="accept-license" className="text-sm font-bold">
            I have read and agree to the terms of the license agreement
          </label>
        </div>

        <div className="flex justify-between">
          <button
            onClick={onClose}
            className="px-6 py-3 bg-gray-200 text-black font-black uppercase border-2 border-black hover:bg-black hover:text-white transition-all"
          >
            Decline
          </button>
          <button
            onClick={handleAccept}
            disabled={!hasScrolled || !accepted}
            className={`px-6 py-3 font-black uppercase border-2 border-black transition-all ${
              hasScrolled && accepted
                ? 'bg-[#FF5F1F] text-black hover:bg-black hover:text-[#FF5F1F]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Accept & Continue
          </button>
        </div>

        {!hasScrolled && (
          <div className="mt-4 text-center text-sm text-orange-600 font-bold animate-pulse">
            Please scroll to the bottom to accept the license
          </div>
        )}
      </div>
    </div>
  );
};

export default LicenseModal;