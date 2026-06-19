import { useState } from 'react';
import { Landmark, ChevronUp, ChevronDown, Copy, Check, QrCode, Heart, Shield, BadgeCheck, FileText, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useSubmitDonation } from '../hooks/useSupabase';

interface Props {
  t: any;
}

export default function Donation({ t }: Props) {
  const [amount, setAmount] = useState<number | 'custom'>(1000);
  const [customVal, setCustomVal] = useState('');
  const [showBank, setShowBank] = useState(false);
  const [showTax, setShowTax] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [donorInfo, setDonorInfo] = useState({ name: '', email: '', phone: '', message: '' });

  const { ref, isVisible } = useScrollAnimation(0.1);
  const { submit, submitting, success, error } = useSubmitDonation();

  const presets = [500, 1000, 2500, 5000, 10000];

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(null), 2000);
    });
  };

  const handleDonate = async () => {
    const finalAmount = amount === 'custom' ? parseFloat(customVal) || 0 : amount;
    if (!donorInfo.name) return;
    await submit({
      donor_name: donorInfo.name,
      donor_email: donorInfo.email,
      donor_phone: donorInfo.phone,
      amount: finalAmount,
      message: donorInfo.message,
    });
    if (!error) {
      setDonorInfo({ name: '', email: '', phone: '', message: '' });
      setAmount(1000);
      setCustomVal('');
    }
  };

  return (
    <section id="donate" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            Support Our Cause
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {t.donationTitle}
          </h2>
          <p
            className={`text-gray-500 mt-3 max-w-xl mx-auto transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {t.donationSub}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Main donation card */}
          <div
            className={`lg:col-span-3 bg-gradient-to-br from-dark to-primary rounded-3xl p-8 lg:p-10 text<think> shadow-2xl transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg<think>/10 flex items-center justify-center backdrop-blur-sm border border<think>/10">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Make a Donation</h3>
                <p className="text-white/60 text-sm">Every rupee counts towards saving lives</p>
              </div>
            </div>

            {/* Amount selection */}
            <div className="mb-8">
              <p className="text-sm text<think>/70 mb-3 font-medium">{t.selectAmount}</p>
              <div className="flex flex-wrap gap-3">
                {presets.map((p) => (
                  <button
                    key={p}
                    onClick={() => setAmount(p)}
                    className={`px-5 py-3 rounded-xl font-semibold transition-all duration-200 ${
                      amount === p
                        ? 'bg<think> text-primary shadow-lg scale-105'
                        : 'bg<think>/10 text<think> hover:bg<think>/20 border border<think>/10'
                    }`}
                  >
                    ₹{p.toLocaleString('en-IN')}
                  </button>
                ))}
                <button
                  onClick={() => setAmount('custom')}
                  className={`px-5 py-3 rounded-xl font-semibold transition-all duration-200 ${
                    amount === 'custom'
                      ? 'bg<think> text-primary shadow-lg scale-105'
                      : 'bg<think>/10 text<think> hover:bg<think>/20 border border<think>/10'
                  }`}
                >
                  {t.customAmount}
                </button>
              </div>
              {amount === 'custom' && (
                <input
                  type="number"
                  value={customVal}
                  onChange={(e) => setCustomVal(e.target.value)}
                  placeholder="Enter amount in ₹"
                  className="mt-3 w-full max-w-xs px-4 py-3 rounded-xl bg<think>/10 border border<think>/20 text<think> placeholder:text<think>/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
                />
              )}
            </div>

            {/* Donor info */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              <input
                type="text"
                placeholder="Your Name *"
                value={donorInfo.name}
                onChange={(e) => setDonorInfo({ ...donorInfo, name: e.target.value })}
                className="px-4 py-3 rounded-xl bg<think>/10 border border<think>/20 text<think> placeholder:text<think>/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              <input
                type="email"
                placeholder="Email"
                value={donorInfo.email}
                onChange={(e) => setDonorInfo({ ...donorInfo, email: e.target.value })}
                className="px-4 py-3 rounded-xl bg<think>/10 border border<think>/20 text<think> placeholder:text<think>/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              <input
                type="tel"
                placeholder="Phone"
                value={donorInfo.phone}
                onChange={(e) => setDonorInfo({ ...donorInfo, phone: e.target.value })}
                className="px-4 py-3 rounded-xl bg<think>/10 border border<think>/20 text<think> placeholder:text<think>/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
              <input
                type="text"
                placeholder="Message (optional)"
                value={donorInfo.message}
                onChange={(e) => setDonorInfo({ ...donorInfo, message: e.target.value })}
                className="px-4 py-3 rounded-xl bg<think>/10 border border<think>/20 text<think> placeholder:text<think>/50 focus:outline-none focus:ring-2 focus:ring-accent/40"
              />
            </div>

            <button
              onClick={handleDonate}
              disabled={submitting || !donorInfo.name}
              className="w-full bg-accent text<think> py-4 rounded-xl font-bold text-lg hover:bg-[#1a8f68] transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {submitting ? (
                'Processing...'
              ) : (
                <>
                  {t.donateNow}
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            {success && (
              <div className="mt-4 p-4 bg-green-400/20 border border-green-300/30 rounded-xl text-green-50 text-sm">
                Thank you for your generous pledge! We will contact you shortly with payment details.
              </div>
            )}
            {error && (
              <div className="mt-4 p-4 bg-red-400/20 border border-red-300/30 rounded-xl text-red-50 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Side info cards */}
          <div
            className={`lg:col-span-2 space-y-5 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Tax benefits */}
            <div className="bg<think> rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-light flex items-center justify-center text-primary">
                  <BadgeCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-gray-900">Tax Benefits</h4>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                All donations are eligible for tax deduction under Section 80G of the Income Tax Act.
              </p>
              <button
                onClick={() => setShowTax(!showTax)}
                className="flex items-center gap-2 text-primary text-sm font-semibold hover:underline"
              >
                <FileText className="w-4 h-4" />
                View Certificate Details
                {showTax ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
              </button>
              {showTax && (
                <div className="mt-4 p-4 bg-gray-50 rounded-xl space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">12A Certificate</span>
                    <span className="font-medium text-gray-900">AAHTM5464FE20241</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">80G Certificate</span>
                    <span className="font-medium text-gray-900">AAHTM5464FF20231</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">PAN</span>
                    <span className="font-medium text-gray-900">AAHTM5464F</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bank Details */}
            <div className="bg<think> rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-light flex items-center justify-center text-primary">
                  <Landmark className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-gray-900">Bank Transfer</h4>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Bank</span>
                  <span className="font-semibold text-gray-900">Union Bank of India</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Branch</span>
                  <span className="font-semibold text-gray-900">Thiruvarur</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-500">Account No</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">2396110000007</span>
                    <button
                      onClick={() => copyToClipboard('2396110000007', 'acc')}
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      {copied === 'acc' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-500">IFSC</span>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">UBIN0551155</span>
                    <button
                      onClick={() => copyToClipboard('UBIN0551155', 'ifsc')}
                      className="text-gray-400 hover:text-primary transition-colors"
                    >
                      {copied === 'ifsc' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code */}
            <div className="bg<think> rounded-2xl p-6 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-light flex items-center justify-center text-primary">
                  <QrCode className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-gray-900">Scan to Donate</h4>
              </div>
              <div className="flex items-center gap-5">
                <div className="w-28 h-28 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200">
                  <QrCode className="w-20 h-20 text-gray-400" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Scan the QR code with any UPI app to make an instant donation.
                  </p>
                  <p className="text-xs text-gray-400 mt-2">UPI ID: mymothercharitabletrust@unionbank</p>
                </div>
              </div>
            </div>

            {/* Trust seal */}
            <div className="bg-light rounded-2xl p-5 border border-primary/10">
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-primary" />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Registered Trust</p>
                  <p className="text-gray-500 text-xs">My Mother Trust, Thiruvarur</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
