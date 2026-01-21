import React from 'react';
import { Business } from '../types';
import { Globe, XCircle, CheckCircle, Phone, MapPin, Mail, ExternalLink, ChevronLeft, ChevronRight, Send, MessageSquare } from 'lucide-react';

interface BusinessTableProps {
  businesses: Business[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onTogglePage: (ids: string[], selected: boolean) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
}

const BusinessTable: React.FC<BusinessTableProps> = ({
  businesses,
  selectedIds,
  onToggleSelect,
  onTogglePage,
  currentPage,
  totalPages,
  onPageChange,
  totalItems
}) => {
  // Check if all visible businesses are selected
  const allVisibleSelected = businesses.length > 0 && businesses.every(b => selectedIds.includes(b.id));

  const handleSelectAll = (checked: boolean) => {
    onTogglePage(businesses.map(b => b.id), checked);
  };

  if (totalItems === 0) {
    return (
      <div className="text-center py-20 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200 m-4">
        <MapPin className="mx-auto h-12 w-12 text-slate-300" />
        <h3 className="mt-2 text-sm font-medium text-slate-900">No businesses found</h3>
        <p className="mt-1 text-sm text-slate-500">Try adjusting your search terms or location.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="overflow-x-auto border border-slate-200 rounded-lg shadow-sm bg-white">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider w-10">
                <input
                  type="checkbox"
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                  checked={allVisibleSelected}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Business Info
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Contact
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Website Status
              </th>
               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Address
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {businesses.map((business) => (
              <tr 
                key={business.id} 
                className={selectedIds.includes(business.id) ? "bg-blue-50" : "hover:bg-slate-50"}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4 cursor-pointer"
                    checked={selectedIds.includes(business.id)}
                    onChange={() => onToggleSelect(business.id)}
                  />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-slate-900">{business.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col gap-1">
                    {business.phoneNumber ? (
                      <div className="flex items-center text-sm text-slate-500">
                        <Phone className="h-3 w-3 mr-1" />
                        {business.phoneNumber}
                      </div>
                    ) : (
                      <span className="text-xs text-slate-400 italic">No phone</span>
                    )}
                     <div className="flex items-center text-sm text-slate-500">
                        <Mail className="h-3 w-3 mr-1" />
                        {business.email ? business.email : <span className="text-xs text-slate-400 italic">Not found</span>}
                      </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {business.hasWebsite ? (
                     <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                       <CheckCircle className="h-3 w-3 mr-1" />
                       Has Website
                     </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      <XCircle className="h-3 w-3 mr-1" />
                      No Website
                    </span>
                  )}
                  {business.website && (
                    <a href={business.website} target="_blank" rel="noreferrer" className="block text-xs text-blue-500 mt-1 hover:underline truncate max-w-[150px]">
                      {business.website}
                    </a>
                  )}
                </td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                  <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.name + " " + business.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center max-w-[200px] hover:text-blue-600 group"
                    title="View on Google Maps"
                  >
                    <MapPin className="h-3 w-3 mr-1 flex-shrink-0 group-hover:text-blue-600" />
                    <span className="truncate group-hover:underline">{business.address}</span>
                    <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex flex-col gap-1">
                   {business.emailSent && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <Send className="h-3 w-3 mr-1" />
                        Email Sent
                      </span>
                   )}
                   {business.smsSent && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                        <MessageSquare className="h-3 w-3 mr-1" />
                        SMS Sent
                      </span>
                   )}
                   {!business.emailSent && !business.smsSent && (
                      <span className="text-xs text-slate-400">-</span>
                   )}
                   </div>
                </td>
              </tr>
            ))}
            {businesses.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-sm text-slate-500">
                  No businesses to display on this page.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-3 sm:px-6 rounded-lg shadow-sm">
          <div className="flex flex-1 justify-between sm:hidden">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="relative inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="relative ml-3 inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-slate-700">
                Showing page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages}</span>
                <span className="mx-1 text-slate-400">|</span>
                Total <span className="font-medium">{totalItems}</span> results
              </p>
            </div>
            <div>
              <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                <button
                  onClick={() => onPageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center rounded-l-md px-2 py-2 text-slate-400 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="sr-only">Previous</span>
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                {/* Simplified page numbers: just show current/total for now to avoid complex logic */}
                {Array.from({ length: totalPages }).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => onPageChange(idx + 1)}
                        className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${currentPage === idx + 1 ? 'bg-blue-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600' : 'text-slate-900 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0'}`}
                    >
                        {idx + 1}
                    </button>
                ))}
                <button
                  onClick={() => onPageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center rounded-r-md px-2 py-2 text-slate-400 ring-1 ring-inset ring-slate-300 hover:bg-slate-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="sr-only">Next</span>
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessTable;