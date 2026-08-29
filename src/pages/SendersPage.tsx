import { useState } from 'react';
import { useSenders } from '../hooks/useSenders';
import { SenderCard } from '../components/senders/SenderCard';
import { CreateSenderModal } from '../components/senders/CreateSenderModal';
import { Plus, Search, Mail, Loader2, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function SendersPage() {
  const navigate = useNavigate();
  const {
    senders,
    isLoading,
    isError,
    refetch,
    createSender,
    isCreating,
    deleteSender,
    updateSender,
  } = useSenders();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this sender account?')) {
      try {
        await deleteSender(id);
      } catch (err) {
        console.error('Failed to delete sender:', err);
      }
    }
  };

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'ACTIVE' ? 'DISABLED' : 'ACTIVE';
    try {
      await updateSender({ id, payload: { status: newStatus } });
    } catch (err) {
      console.error('Failed to toggle sender status:', err);
    }
  };

  const handleRetry = async (id: string) => {
    try {
      await updateSender({ id, payload: { status: 'ACTIVE' } });
    } catch (err) {
      console.error('Failed to retry sender provisioning:', err);
    }
  };

  // Filter senders by search query
  const filteredSenders = senders.filter((sender) => {
    const nameMatch = sender.displayName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const emailMatch = sender.email
      ? sender.email.toLowerCase().includes(searchQuery.toLowerCase())
      : false;
    return nameMatch || emailMatch;
  });

  const pendingCount = senders.filter((s) => s.status === 'PENDING').length;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans">
      {/* Top Header Navigation */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="text-gray-500 hover:text-gray-900 text-sm font-semibold flex items-center gap-1"
            >
              ← Dashboard
            </button>
            <div className="h-4 w-px bg-gray-200" />
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-emerald-600" />
              <h1 className="text-lg font-bold text-gray-900">
                Sender Accounts
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {pendingCount > 0 && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold rounded-full animate-pulse">
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                Polling {pendingCount} pending sender{pendingCount > 1 ? 's' : ''}...
              </span>
            )}
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all"
            >
              <Plus className="w-4 h-4" />
              Add New Ethereal Email
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        {/* Controls Bar: Search & Refetch */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search senders by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-xs"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <span>Total Accounts: <strong>{senders.length}</strong></span>
            <button
              onClick={() => refetch()}
              className="p-2 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-white transition-all border border-transparent hover:border-gray-200"
              title="Refresh Senders List"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Sender Cards Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400 space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
            <p className="text-sm font-medium">Loading sender accounts...</p>
          </div>
        ) : isError ? (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center max-w-md mx-auto my-10">
            <p className="text-rose-700 font-semibold text-sm mb-2">
              Failed to load sender accounts
            </p>
            <p className="text-xs text-rose-500 mb-4">
              Please verify your backend connection or authentication session.
            </p>
            <button
              onClick={() => refetch()}
              className="px-4 py-2 bg-rose-600 text-white text-xs font-semibold rounded-lg hover:bg-rose-700 transition-colors"
            >
              Retry Loading
            </button>
          </div>
        ) : filteredSenders.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center max-w-md mx-auto my-8 shadow-xs">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-1">
              No Sender Accounts Found
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              {searchQuery
                ? `No senders matching "${searchQuery}"`
                : 'Get started by creating your first Ethereal test email sender!'}
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all"
            >
              <Plus className="w-4 h-4" />
              Add New Ethereal Email
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSenders.map((sender) => (
              <SenderCard
                key={sender.id}
                sender={sender}
                onDelete={handleDelete}
                onToggleStatus={handleToggleStatus}
                onRetry={handleRetry}
              />
            ))}
          </div>
        )}
      </main>

      {/* Create Sender Modal */}
      <CreateSenderModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={createSender}
        isCreating={isCreating}
      />
    </div>
  );
}
