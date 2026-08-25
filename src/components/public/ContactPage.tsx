import React, { useState, useEffect } from 'react';
import { storage } from '../../services/storage';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Database, 
  AlertCircle,
  Building
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ContactPageProps {
  prefillSubject?: string;
  onMessageSent?: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ prefillSubject = '', onMessageSent }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: prefillSubject || 'Enterprise Cloud Migration',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [lastInsertedId, setLastInsertedId] = useState<number | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (prefillSubject) {
      setFormData((prev) => ({ ...prev, subject: prefillSubject }));
    }
  }, [prefillSubject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim() || formData.name.length < 2) {
      setError('Please provide your full name.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Please provide a valid business email address.');
      return;
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      setError('Message must be at least 10 characters long.');
      return;
    }

    // Insert into MySQL contact_messages storage
    const newMsg = storage.addMessage({
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim() || '+1 (555) 000-0000',
      subject: formData.subject,
      message: formData.message.trim(),
    });

    setLastInsertedId(newMsg.id);
    setSubmitted(true);
    if (onMessageSent) onMessageSent();

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 }
    });
  };

  return (
    <div id="contact-page-root" className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 py-14 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <span className="bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-semibold border border-blue-200 mb-2 inline-block">
            MySQL Table: contact_messages
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Connect With TechNova Solutions
          </h1>
          <p className="mt-3 text-base text-slate-600 max-w-2xl mx-auto">
            Reach our senior engineering team to schedule a technical discovery call or submit an RFP.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Office Details & Map Placeholder */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-6">
              <h2 className="text-xl font-bold text-slate-900">
                Corporate Headquarters
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Headquarters</div>
                    <div className="text-sm font-bold text-slate-800">
                      100 Innovation Parkway, Suite 500
                    </div>
                    <div className="text-xs text-slate-500">
                      Silicon Valley Tech District, CA 94025
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Direct Telephone</div>
                    <div className="text-sm font-bold text-slate-800">
                      +1 (800) 555-TECH (8324)
                    </div>
                    <div className="text-xs text-slate-500">
                      Mon - Fri: 8:00 AM - 6:00 PM PST
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Inquiry Routing</div>
                    <div className="text-sm font-bold text-slate-800">
                      contact@technovasolutions.com
                    </div>
                    <div className="text-xs text-slate-500">
                      support@technovasolutions.com
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-700">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  SRE Emergency Incident Hotline
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  24/7 dedicated telephone routing for existing SLA enterprise contracts.
                </p>
              </div>
            </div>

            {/* Interactive Location Placeholder */}
            <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <Building className="w-4 h-4 text-blue-600" /> Silicon Valley Campus Map
                </div>
                <span className="text-[11px] font-mono text-slate-400">GPS: 37.3861° N, 122.0839° W</span>
              </div>
              <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 mb-2">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="text-sm font-bold text-slate-900">TechNova Innovation Campus</div>
                <div className="text-xs text-slate-500 mt-0.5">100 Innovation Parkway, Suite 500</div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form with Database Storage */}
          <div className="lg:col-span-7">
            <div className="bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xs text-left">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-900">Send an Enterprise Inquiry</h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Submissions are sanitized and inserted directly into the MySQL <code className="text-blue-600 font-mono">contact_messages</code> table.
                </p>
              </div>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-emerald-950">
                      Message Successfully Stored in Database!
                    </h3>
                    <p className="text-xs text-emerald-700 mt-1 max-w-md mx-auto">
                      Thank you, <span className="font-bold">{formData.name}</span>. Your message has been assigned MySQL Reference <span className="font-mono font-bold">#{lastInsertedId}</span>. Our technical leads will follow up within 24 hours.
                    </p>
                  </div>

                  <div className="pt-2 flex justify-center gap-3">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          phone: '',
                          subject: 'Enterprise Cloud Migration',
                          message: '',
                        });
                      }}
                      className="px-5 py-2 text-xs font-bold bg-white text-emerald-800 border border-emerald-300 rounded-xl hover:bg-emerald-100 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alexander Vance"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Business Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 019-2834"
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Inquiry Topic <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                      >
                        <option value="Enterprise Cloud Migration">Enterprise Cloud Migration</option>
                        <option value="Custom Software Development">Custom Software Development</option>
                        <option value="AI & Intelligent Automation">AI & Intelligent Automation</option>
                        <option value="Cybersecurity Audit & Threat Mitigation">Cybersecurity Audit</option>
                        <option value="UI/UX & Product Design">UI/UX & Product Design</option>
                        <option value="General Commercial Consultation">General Commercial Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Project Specifications & Goals <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Outline your technical requirements, goals, current infrastructure, and target launch timeline..."
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-4 h-4" /> Save Inquiry to MySQL Database
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
