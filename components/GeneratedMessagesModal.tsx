import React from 'react';
import { GeneratedMessage, Business } from '../types';
import { X, Send, Loader2, Check, MessageSquare, ExternalLink } from 'lucide-react';

interface GeneratedMessagesModalProps {
  isOpen: boolean;
  onClose: () => void;
  messages: GeneratedMessage[];
  businesses: Business[];
  isSending: boolean;
  onSend: () => void;
  type: 'email' | 'sms';
}

const GeneratedMessagesModal: React.FC<GeneratedMessagesModalProps> = ({
  isOpen,
  onClose,
  messages,
  businesses,
  isSending,
  onSend,
  type
}) => {
  if (!isOpen) return null;

  const cleanPhone = (phone: string) => phone.replace(/[^0-9+]/g, '');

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
                  Review {type === 'email' ? 'Emails' : 'SMS Messages'}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Review generated messages. Use "Open in App" to send via your device.
                </p>
               </div>
               <button onClick={onClose} className="text-slate-400 hover:text-slate-500">
                 <X className="h-6 w-6" />
               </button>
            </div>
            
            <div className="mt-2 max-h-[60vh] overflow-y-auto space-y-6">
              {messages.map((msg) => {
                const business = businesses.find(b => b.id === msg.businessId);
                const contactInfo = type === 'sms' ? business?.phoneNumber : business?.email;
                const hasContact = !!contactInfo;

                return (
                  <div key={msg.businessId} className="border border-slate-200 rounded-lg p-4 bg-slate-50">
                    <div className="flex justify-between items-center mb-2">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                            <span className="font-semibold text-slate-800 text-sm">{business?.name}</span>
                            <span className={`text-xs px-2 py-0.5 rounded border ${hasContact ? 'bg-white border-slate-200 text-slate-500' : 'bg-red-50 border-red-100 text-red-500'}`}>
                                {hasContact ? contactInfo : 'Missing contact info'}
                            </span>
                        </div>
                        {msg.status === 'sent' && (
                            <span className="text-green-600 text-xs flex items-center font-medium">
                                <Check className="h-3 w-3 mr-1" /> Logged as Sent
                            </span>
                        )}
                    </div>
                    
                    <div className="space-y-2">
                        {type === 'email' && (
                            <div className="bg-white border border-slate-200 rounded px-3 py-2 text-sm">
                                <span className="text-slate-500 font-medium mr-2">Subject:</span>
                                {msg.subject}
                            </div>
                        )}
                        <div className="bg-white border border-slate-200 rounded px-3 py-2 text-sm whitespace-pre-wrap font-mono text-xs text-slate-600">
                            {msg.body}
                        </div>
                    </div>

                    <div className="mt-3 flex gap-2">
                        {type === 'sms' && business?.phoneNumber && (
                            <a 
                                href={`sms:${cleanPhone(business.phoneNumber)}?body=${encodeURIComponent(msg.body)}`}
                                className="text-xs bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 px-3 py-2 rounded-md inline-flex items-center transition-colors font-medium"
                            >
                                <ExternalLink className="w-3 h-3 mr-1.5" />
                                Open in Messages App
                            </a>
                        )}
                        {type === 'email' && business?.email && (
                            <a 
                                href={`mailto:${business.email}?subject=${encodeURIComponent(msg.subject || '')}&body=${encodeURIComponent(msg.body)}`}
                                className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 px-3 py-2 rounded-md inline-flex items-center transition-colors font-medium"
                            >
                                <ExternalLink className="w-3 h-3 mr-1.5" />
                                Open in Email App
                            </a>
                        )}
                        {!hasContact && (
                            <span className="text-xs text-slate-400 italic py-2">Cannot send: Missing {type === 'sms' ? 'phone number' : 'email'}</span>
                        )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="bg-slate-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse items-center justify-between">
            <div className="flex flex-row-reverse gap-3 w-full sm:w-auto">
                <button
                type="button"
                className={`w-full inline-flex justify-center items-center rounded-md border border-transparent shadow-sm px-4 py-2 text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 ${
                    type === 'email' 
                    ? 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500' 
                    : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                }`}
                onClick={onSend}
                disabled={isSending || messages.some(e => e.status === 'sent')}
                >
                {isSending ? (
                    <>
                        <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                        Logging...
                    </>
                ) : (
                    <>
                    {type === 'email' ? <Send className="mr-2 h-4 w-4" /> : <MessageSquare className="mr-2 h-4 w-4" />}
                    Mark All as Sent
                    </>
                )}
                </button>
                <button
                type="button"
                className="mt-3 w-full inline-flex justify-center rounded-md border border-slate-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                onClick={onClose}
                disabled={isSending}
                >
                Close
                </button>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block mr-4 text-left">
                "Mark All as Sent" updates the status in your dashboard. Use "Open in App" buttons above to actually send messages via your device.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneratedMessagesModal;