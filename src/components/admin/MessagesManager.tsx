import React, { useState } from 'react';
import { ContactMessage } from '../../types';
import { storage } from '../../services/storage';
import { 
  Mail, 
  Search, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  Eye, 
  X, 
  Send, 
  Phone, 
  User, 
  Calendar,
  AlertCircle
} from 'lucide-react';

interface MessagesManagerProps {
  messages: ContactMessage[];
  onRefresh: () => void;
}

export const MessagesManager: React.FC<MessagesManagerProps> = ({ messages, onRefresh }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replySent, setReplySent] = useState(false);

  const filtered = messages.filter((msg) => {
    const matchesStatus = filterStatus === 'all' || msg.status === filterStatus;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      msg.name.toLowerCase().includes(q) ||
      msg.email.toLowerCase().includes(q) ||
      msg.subject.toLowerCase().includes(q) ||
      msg.message.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleOpenMessage = (msg: ContactMessage) => {
    setSelectedMessage(msg);
    setReplyText(`Hello ${msg.name},\n\nThank you for contacting TechNova Solutions regarding "${msg.subject}". Our engineering leadership reviewed your requirements and would like to schedule a 30-minute discovery call.\n\nBest regards,\nTechNova Solutions Architecture Team`);
    setReplySent(false);

    // Auto mark as read if unread
    if (msg.status === 'unread') {
      storage.updateMessageStatus(msg.id, 'read');
      onRefresh();
    }
  };

  const handleToggleStatus = (id: number, currentStatus: string) => {
    const nextStatus = currentStatus === 'unread' ? 'read' : 'unread';
    storage.updateMessageStatus(id, nextStatus);
    onRefresh();
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Delete this client inquiry permanently from MySQL contact_messages?')) {
      storage.deleteMessage(id);
      if (selectedMessage?.id === id) setSelectedMessage(null);
      onRefresh();
    }
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMessage) return;
    storage.updateMessageStatus(selectedMessage.id, 'replied');
    setReplySent(true);
    onRefresh();
  };

  return (
    <div id="messages-manager-view" className="space-y-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono bg-amber-500/20 text-amber-400 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              MySQL Table: contact_messages ({messages.length} total)
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Client Inquiries & Project Leads
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage incoming proposals submitted via the public contact form.
          </p>
        </div>
      </div>

      {/* Search & Status Filter */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-2.5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search inquiries by client name, email, or topic..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>

        <div className="flex gap-2">
          {['all', 'unread', 'read', 'replied'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`text-xs px-3 py-1.5 rounded-xl capitalize font-semibold transition-colors cursor-pointer ${
                filterStatus === st
                  ? 'bg-amber-500 text-slate-950'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Messages Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[11px]">
                <th className="py-3.5 px-4 font-mono">ID</th>
                <th className="py-3.5 px-4">Sender</th>
                <th className="py-3.5 px-4">Subject</th>
                <th className="py-3.5 px-4">Received</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-300">
              {filtered.map((msg) => (
                <tr key={msg.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono text-slate-400 font-bold">#{msg.id}</td>
                  <td className="py-3.5 px-4">
                    <div>
                      <div className="font-bold text-white flex items-center gap-1.5">
                        {msg.name}
                        {msg.status === 'unread' && (
                          <span className="w-2 h-2 rounded-full bg-red-500" />
                        )}
                      </div>
                      <div className="text-[11px] text-slate-400 font-mono">{msg.email}</div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-200 max-w-xs truncate">
                    {msg.subject}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-slate-400">
                    {msg.created_at}
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                        msg.status === 'unread'
                          ? 'bg-red-500/20 text-red-400 border-red-500/30'
                          : msg.status === 'replied'
                          ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                          : 'bg-slate-800 text-slate-300 border-slate-700'
                      }`}
                    >
                      {msg.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenMessage(msg)}
                        className="p-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors cursor-pointer"
                        title="View Message Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleToggleStatus(msg.id, msg.status)}
                        className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors cursor-pointer"
                        title="Toggle Unread/Read Status"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(msg.id)}
                        className="p-1.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors cursor-pointer"
                        title="Delete Message"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Message View & Reply Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 text-left">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white">
                  Inquiry Details (MySQL Record #{selectedMessage.id})
                </h3>
                <p className="text-xs text-slate-400">{selectedMessage.created_at}</p>
              </div>
              <button
                onClick={() => setSelectedMessage(null)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Sender Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
                <div>
                  <div className="text-[11px] text-slate-500 uppercase font-bold">Client Name</div>
                  <div className="text-sm font-bold text-white mt-0.5">{selectedMessage.name}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 uppercase font-bold">Email Address</div>
                  <div className="text-sm font-mono text-blue-400 mt-0.5">{selectedMessage.email}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 uppercase font-bold">Phone Number</div>
                  <div className="text-xs text-slate-300 mt-0.5">{selectedMessage.phone || 'N/A'}</div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 uppercase font-bold">Subject</div>
                  <div className="text-xs font-bold text-amber-400 mt-0.5">{selectedMessage.subject}</div>
                </div>
              </div>

              {/* Message Body */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Inquiry Content
                </label>
                <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Reply Section */}
              <form onSubmit={handleSendReply} className="space-y-3 pt-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Quick Reply Composer
                </label>
                <textarea
                  rows={4}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />

                {replySent ? (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Reply simulated and inquiry marked as Replied!</span>
                  </div>
                ) : (
                  <div className="flex justify-end gap-2">
                    <button
                      type="submit"
                      className="flex items-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-2 rounded-xl text-xs font-bold shadow-md cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" /> Dispatch Reply Email
                    </button>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
