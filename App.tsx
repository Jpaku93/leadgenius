import React, { useState, useEffect } from 'react';
import SearchHeader from './components/SearchHeader';
import BusinessTable from './components/BusinessTable';
import TemplateEditor from './components/TemplateEditor';
import GeneratedMessagesModal from './components/GeneratedMessagesModal';
import LoginPage from './components/LoginPage';
import { Business, EmailTemplate, SmsTemplate, GeneratedMessage, LoadingState } from './types';
import { DEFAULT_EMAIL_TEMPLATE, DEFAULT_SMS_TEMPLATE } from './constants';
import { searchBusinesses, generatePersonalizedEmail, generatePersonalizedSms } from './services/businessFinder';
import { Sparkles, EyeOff, Eye, MessageSquare, Mail, LogOut } from 'lucide-react';

const ITEMS_PER_PAGE = 10;

const App: React.FC = () => {
  // Auth State
  const [user, setUser] = useState<string | null>(null);

  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  
  // Template States
  const [emailTemplate, setEmailTemplate] = useState<EmailTemplate>(DEFAULT_EMAIL_TEMPLATE);
  const [smsTemplate, setSmsTemplate] = useState<SmsTemplate>(DEFAULT_SMS_TEMPLATE);
  
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  
  // Messaging State
  const [generatedMessages, setGeneratedMessages] = useState<GeneratedMessage[]>([]);
  const [messageType, setMessageType] = useState<'email' | 'sms'>('email');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [locationCoords, setLocationCoords] = useState<{lat: number, lng: number} | null>(null);
  
  // Pagination & Filter State
  const [currentPage, setCurrentPage] = useState(1);
  const [hideContacted, setHideContacted] = useState(false);

  useEffect(() => {
    // Attempt to get user location on mount for better search context
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => console.log("Geolocation blocked or error:", error)
      );
    }
  }, []);

  const handleSearch = async (niche: string, location: string) => {
    setLoadingState('searching');
    setBusinesses([]);
    setSelectedIds([]);
    setCurrentPage(1); // Reset to first page on new search
    
    try {
      // Use the specific location string in the query, but pass coordinates if available for retrieval config
      const query = `${niche} in ${location}`;
      const results = await searchBusinesses(query, locationCoords);
      setBusinesses(results);
      
      // Auto-select businesses without websites by default
      const noWebsiteIds = results
        .filter(b => !b.hasWebsite)
        .map(b => b.id);
      setSelectedIds(noWebsiteIds);
      
    } catch (error) {
      alert("Failed to fetch businesses. Please try again.");
    } finally {
      setLoadingState('idle');
    }
  };

  const handleGenerateEmails = () => {
    if (selectedIds.length === 0) return;

    setLoadingState('generating_emails');
    setGeneratedMessages([]); // Clear previous
    setMessageType('email');

    try {
      const selectedBusinesses = businesses.filter(b => selectedIds.includes(b.id));

      const results: GeneratedMessage[] = selectedBusinesses.map((biz) => {
        const result = generatePersonalizedEmail(biz, emailTemplate);
        return {
            businessId: biz.id,
            subject: result.subject,
            body: result.body,
            status: 'draft',
            type: 'email'
        };
      });

      setGeneratedMessages(results);
      setIsModalOpen(true);
      
    } catch (error) {
        console.error(error);
        alert("Error generating emails.");
    } finally {
      setLoadingState('idle');
    }
  };

  const handleGenerateSms = () => {
    if (selectedIds.length === 0) return;

    // Optional: Filter for businesses that actually have phone numbers?
    // For now, we will generate for all selected, but show empty info in modal if missing.
    const selectedBusinesses = businesses.filter(b => selectedIds.includes(b.id));
    
    // Warn if some businesses don't have phones? 
    // We'll proceed but the user will see in the modal.

    setLoadingState('generating_sms');
    setGeneratedMessages([]);
    setMessageType('sms');

    try {
      const results: GeneratedMessage[] = selectedBusinesses.map((biz) => {
        const result = generatePersonalizedSms(biz, smsTemplate);
        return {
            businessId: biz.id,
            body: result.body,
            status: 'draft',
            type: 'sms'
        };
      });

      setGeneratedMessages(results);
      setIsModalOpen(true);

    } catch (error) {
        console.error(error);
        alert("Error generating SMS.");
    } finally {
        setLoadingState('idle');
    }
  };

  const handleSendAll = async () => {
    setLoadingState('sending');
    
    // Simulate API delay for sending
    await new Promise(resolve => setTimeout(resolve, 2000));

    setGeneratedMessages(prev => prev.map(e => ({ ...e, status: 'sent' })));
    
    // Update main business list to reflect sent status
    setBusinesses(prev => prev.map(b => {
        const msgGenerated = generatedMessages.find(e => e.businessId === b.id);
        if (msgGenerated) {
            if (messageType === 'email') return { ...b, emailSent: true };
            if (messageType === 'sms') return { ...b, smsSent: true };
        }
        return b;
    }));

    // Deselect the businesses we just sent to
    const sentIds = generatedMessages.map(e => e.businessId);
    setSelectedIds(prev => prev.filter(id => !sentIds.includes(id)));
    
    setTimeout(() => {
        setLoadingState('idle');
        alert(`Successfully sent ${generatedMessages.length} ${messageType === 'email' ? 'emails' : 'text messages'}!`);
        setIsModalOpen(false);
    }, 500);
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleTogglePage = (pageIds: string[], select: boolean) => {
    if (select) {
        setSelectedIds(prev => {
            const newSet = new Set(prev);
            pageIds.forEach(id => newSet.add(id));
            return Array.from(newSet);
        });
    } else {
        setSelectedIds(prev => prev.filter(id => !pageIds.includes(id)));
    }
  };

  const handleLogout = () => {
    setUser(null);
    setBusinesses([]);
    setSelectedIds([]);
  };

  // --- Authenticated Check ---
  if (!user) {
    return <LoginPage onLogin={setUser} />;
  }

  // --- Pagination & Filtering Logic ---
  
  // 1. Filter
  const filteredBusinesses = businesses.filter(b => {
    if (hideContacted && (b.emailSent || b.smsSent)) return false;
    return true;
  });

  // 2. Paginate
  const totalPages = Math.ceil(filteredBusinesses.length / ITEMS_PER_PAGE);
  const safeCurrentPage = Math.max(1, Math.min(currentPage, totalPages || 1));
  
  const paginatedBusinesses = filteredBusinesses.slice(
    (safeCurrentPage - 1) * ITEMS_PER_PAGE,
    safeCurrentPage * ITEMS_PER_PAGE
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <div className="bg-slate-900 text-slate-200 px-4 py-2 text-xs flex justify-between items-center">
        <span>Logged in as: {user}</span>
        <button onClick={handleLogout} className="flex items-center hover:text-white transition-colors">
            <LogOut className="h-3 w-3 mr-1" />
            Sign Out
        </button>
      </div>

      <SearchHeader onSearch={handleSearch} isLoading={loadingState === 'searching'} />

      <main className="flex-grow max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col lg:flex-row gap-6">
        
        {/* Left: Results Table */}
        <div className="flex-grow lg:w-2/3 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h2 className="text-lg font-semibold text-slate-800">
              Found Businesses 
              {businesses.length > 0 && <span className="ml-2 text-sm font-normal text-slate-500">({filteredBusinesses.length} shown)</span>}
            </h2>

            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                {/* Filter Toggle */}
                {businesses.length > 0 && (
                  <button
                    onClick={() => setHideContacted(!hideContacted)}
                    className={`inline-flex items-center px-3 py-1.5 border text-xs font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${
                      hideContacted 
                        ? 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100' 
                        : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {hideContacted ? (
                      <>
                        <EyeOff className="mr-1.5 h-3 w-3" />
                        Hidden Contacted
                      </>
                    ) : (
                      <>
                        <Eye className="mr-1.5 h-3 w-3" />
                        Show All
                      </>
                    )}
                  </button>
                )}

                <div className="h-6 w-px bg-slate-300 hidden sm:block"></div>

                <div className="text-sm text-slate-500 flex items-center">
                    <span className="font-medium text-slate-800 mr-1">{selectedIds.length}</span> selected
                </div>
                
                <div className="flex gap-2">
                    <button
                        onClick={handleGenerateEmails}
                        disabled={selectedIds.length === 0 || loadingState !== 'idle'}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        title="Create Emails"
                    >
                        {loadingState === 'generating_emails' ? (
                            "..."
                        ) : (
                            <>
                                <Mail className="mr-2 h-4 w-4" />
                                Email
                            </>
                        )}
                    </button>
                    <button
                        onClick={handleGenerateSms}
                        disabled={selectedIds.length === 0 || loadingState !== 'idle'}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        title="Create Text Messages"
                    >
                         {loadingState === 'generating_sms' ? (
                            "..."
                        ) : (
                            <>
                                <MessageSquare className="mr-2 h-4 w-4" />
                                SMS
                            </>
                        )}
                    </button>
                </div>
            </div>
          </div>
          
          <BusinessTable
            businesses={paginatedBusinesses}
            totalItems={filteredBusinesses.length}
            selectedIds={selectedIds}
            onToggleSelect={handleToggleSelect}
            onTogglePage={handleTogglePage}
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>

        {/* Right: Template Editor */}
        <div className="lg:w-1/3 min-w-[350px]">
          <div className="sticky top-28 h-[calc(100vh-8rem)]">
            <TemplateEditor 
              emailTemplate={emailTemplate} 
              onEmailChange={setEmailTemplate}
              smsTemplate={smsTemplate}
              onSmsChange={setSmsTemplate}
            />
          </div>
        </div>
      </main>

      <GeneratedMessagesModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        messages={generatedMessages}
        businesses={businesses}
        isSending={loadingState === 'sending'}
        onSend={handleSendAll}
        type={messageType}
      />
    </div>
  );
};

export default App;
