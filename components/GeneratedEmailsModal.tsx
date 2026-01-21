import React from 'react';
import { GeneratedMessage, Business } from '../types';
import { X, Send, Loader2, Check } from 'lucide-react';

interface GeneratedEmailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  emails: GeneratedMessage[];
  businesses: Business[];
  isSending: boolean;
  onSend: () => void;
}

const GeneratedEmailsModal: React.FC<GeneratedEmailsModalProps> = ({
  isOpen,
  onClose,
  emails,
  businesses,
  isSending,
  onSend
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-slate-500 bg-opacity-75 transition-opacity" aria-hidden="true" onClick={onClose}></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start justify-between mb-5 border-b border-slate-100 pb-4">
               <div>
                <h3 className="text-lg leading-6 font-medium text-slate-900" id="modal-title">
                  Ready to Outreach
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Review generated emails for {emails.length} businesses.
                </p>
               </div>
               <button onClick={onClose} className="text-slate-400 hover:text-slate-500">
                 <X className="h-6 w-6" />
               </button>
            </div>
            
            <div className="mt-2 max-h-[60vh] overflow-y-auto space-y-6">
              {emails.map((email) => {
                const business = businesses.find(b => b.id === email.businessId);
                return (
                  <div key={email.businessId} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
                    <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-slate-800 text-sm">{business?.name}</span>
                        {email.status === 'sent' && (
                            <span className="text-green-600 text-xs flex items-center font-medium">
                                <Check className="h-3 w-3 mr-1" /> Sent
                            </span>
                        )}
                    </div>
                    <div className="space-y-2">
                        <div className="bg-white border border-slate-200 rounded px-3 py-2 text-sm">
                            <span className="text-slate-500 font-medium mr-2">Subject:</span>
                            {email.subject}
                        </div>
                        <div className="bg-white border border-slate-200 rounded px-3 py-2 text-sm whitespace-pre-wrap font-mono text-xs text-slate-600">
                            {email.body}
                        </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-slate-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="button"
              className="w-full inline-flex justify-center items-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50"
              onClick={onSend}
              disabled={isSending || emails.some(e => e.status === 'sent')}
            >
              {isSending ? (
                  <>
                    <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                    Sending...
                  </>
              ) : (
                  <>
                   <Send className="mr-2 h-4 w-4" />
                   Send All Emails
                  </>
              )}
            </button>
            <button
              type="button"
              className="mt-3 w-full inline-flex justify-center rounded-md border border-slate-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              onClick={onClose}
              disabled={isSending}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneratedEmailsModal;