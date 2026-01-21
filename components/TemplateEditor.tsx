import React, { useState } from 'react';
import { EmailTemplate, SmsTemplate } from '../types';
import { Mail, MessageSquare } from 'lucide-react';

interface TemplateEditorProps {
  emailTemplate: EmailTemplate;
  onEmailChange: (template: EmailTemplate) => void;
  smsTemplate: SmsTemplate;
  onSmsChange: (template: SmsTemplate) => void;
}

const TemplateEditor: React.FC<TemplateEditorProps> = ({ 
  emailTemplate, 
  onEmailChange,
  smsTemplate,
  onSmsChange
}) => {
  const [activeTab, setActiveTab] = useState<'email' | 'sms'>('email');

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 flex flex-col h-full">
      <div className="border-b border-slate-200 bg-slate-50 rounded-t-lg">
        <div className="flex border-b border-slate-200">
          <button
            onClick={() => setActiveTab('email')}
            className={`flex-1 py-3 px-4 text-sm font-medium flex items-center justify-center gap-2 ${
              activeTab === 'email' 
                ? 'bg-white text-blue-600 border-b-2 border-blue-600' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <Mail className="h-4 w-4" />
            Email Template
          </button>
          <button
            onClick={() => setActiveTab('sms')}
            className={`flex-1 py-3 px-4 text-sm font-medium flex items-center justify-center gap-2 ${
              activeTab === 'sms' 
                ? 'bg-white text-blue-600 border-b-2 border-blue-600' 
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            SMS Template
          </button>
        </div>
        <div className="p-4">
          <p className="text-xs text-slate-500">
            Use <code className="bg-slate-200 px-1 rounded">{`{business_name}`}</code> and <code className="bg-slate-200 px-1 rounded">{`{address}`}</code> as placeholders.
          </p>
        </div>
      </div>
      
      <div className="p-4 flex-grow flex flex-col gap-4">
        {activeTab === 'email' ? (
          <>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Subject Line</label>
              <input
                type="text"
                className="block w-full rounded-md border-slate-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                value={emailTemplate.subject}
                onChange={(e) => onEmailChange({ ...emailTemplate, subject: e.target.value })}
              />
            </div>
            <div className="flex-grow">
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Body</label>
              <textarea
                className="block w-full h-full min-h-[300px] rounded-md border-slate-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm font-mono text-sm"
                value={emailTemplate.body}
                onChange={(e) => onEmailChange({ ...emailTemplate, body: e.target.value })}
              />
            </div>
          </>
        ) : (
          <div className="flex-grow flex flex-col">
            <label className="block text-sm font-medium text-slate-700 mb-1">SMS Message</label>
            <div className="relative flex-grow">
                <textarea
                    className="block w-full h-full min-h-[300px] rounded-md border-slate-300 border p-2 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm font-mono text-sm"
                    value={smsTemplate.body}
                    onChange={(e) => onSmsChange({ ...smsTemplate, body: e.target.value })}
                />
                <div className="absolute bottom-2 right-2 text-xs text-slate-400">
                    {smsTemplate.body.length} chars
                </div>
            </div>
            <p className="text-xs text-slate-500 mt-2">
                Note: SMS messages are best kept under 160 characters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateEditor;