import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';
import orderService from '../../services/orderService';
import { isSupabaseConfigured, supabase } from '../../services/supabase';
import Button from '../common/Button';

export const CheckoutModal = ({ project, isOpen, onClose }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('easypaisa_simulated');
  const [accountNumber, setAccountNumber] = useState('03001234567');
  const [paymentProofFile, setPaymentProofFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderReceipt, setOrderReceipt] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState({
    easypaisa: '03001234567',
    jazzcash: '03019876543',
    bank: 'PK36MEZN009988776655'
  });

  useEffect(() => {
    if (!isOpen) return;
    orderService.getPaymentMethods()
      .then((response) => setPaymentMethods((previous) => ({ ...previous, ...(response.data || {}) })))
      .catch(() => undefined);
  }, [isOpen]);

  if (!isOpen || !project) return null;

  const handleProcessPayment = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!paymentProofFile) {
        throw new Error('Upload a screenshot of your payment receipt before continuing.');
      }

      let paymentProofPath = null;
      if (paymentProofFile) {
        if (!isSupabaseConfigured) throw new Error('Payment proof storage is not configured.');
        const { data: { user: currentUser }, error: userError } = await supabase.auth.getUser();
        if (userError) throw userError;
        if (!currentUser) throw new Error('Sign in again before uploading payment proof.');
        const safeName = paymentProofFile.name.replace(/[^a-zA-Z0-9._-]/g, '-');
        const randomPart = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : Date.now();
        paymentProofPath = `${currentUser.id}/${randomPart}-${safeName}`;
        const { error: uploadError } = await supabase.storage
          .from('payment-proofs')
          .upload(paymentProofPath, paymentProofFile, { contentType: paymentProofFile.type, upsert: false });
        if (uploadError) throw uploadError;
      }

      const response = await orderService.checkout({
        projectId: project.id,
        paymentMethod,
        accountMobileOrCard: null,
        paymentProofPath,
        paymentProofName: paymentProofFile?.name || null
      });

      setOrderReceipt(response.data.receipt);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(typeof err === 'string' ? err : err.message || 'Payment processing failed.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 my-8">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
        >

        </button>

        {!user ? (
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ivory text-navy text-[11px] font-semibold border border-gold-soft">

              <span>Sign in required to purchase</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900">Browse freely, sign in to buy</h3>
            <p className="text-sm text-slate-600">
              You can explore this project without an account. Sign in or register when you are ready to purchase it.
            </p>
            <Link
              to="/login"
              state={{ from: `/project/${project.slug}` }}
              className="inline-flex w-full"
            >
              <Button variant="primary" className="w-full">Sign in to continue</Button>
            </Link>
            <Link
              to="/register"
              state={{ from: `/project/${project.slug}` }}
              className="block text-xs font-semibold text-gold underline"
            >
              Create an account
            </Link>
          </div>
        ) : !orderReceipt ? (
          /* STEP 1: Payment Checkout Form */
          <div className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-ivory text-navy text-[11px] font-semibold mb-1 border border-gold-soft">

                <span>Encrypted 256-Bit SSL Checkout</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                Purchase Project Package
              </h3>
            </div>

            {/* Order Item Summary Box */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{project.title}</h4>
                  <div className="text-slate-500 mt-0.5 font-medium">
                    {project.degree} &bull; Semester {project.semester} &bull; {project.subject}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-extrabold text-slate-900">
                    Rs. {Number(project.price_pkr || project.pricePKR).toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-400">PKR</div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-between text-slate-600">
                <span>Platform Security & Signed URL Vault:</span>
                <span className="font-semibold text-navy-mid">Included (Free)</span>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">

                <span>{error}</span>
              </div>
            )}

            {/* Payment Method Selector */}
            <form onSubmit={handleProcessPayment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-900 mb-2">
                  Select admin payment method
                </label>

                <div className="grid grid-cols-2 gap-2">
                  {/* EasyPaisa */}
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('easypaisa_simulated');
                      setAccountNumber(paymentMethods.easypaisa);
                    }}
                    className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                      paymentMethod === 'easypaisa_simulated'
                        ? 'border-gold bg-ivory/70 text-navy font-semibold ring-2 ring-gold-soft/30'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >

                    <div className="text-xs">
                      <div className="font-bold">EasyPaisa</div>
                      <div className="text-[10px] text-slate-500">Mobile Wallet</div>
                    </div>
                  </button>

                  {/* JazzCash */}
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('jazzcash_simulated');
                      setAccountNumber(paymentMethods.jazzcash);
                    }}
                    className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                      paymentMethod === 'jazzcash_simulated'
                        ? 'border-gold bg-ivory/70 text-navy font-semibold ring-2 ring-gold-soft/30'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >

                    <div className="text-xs">
                      <div className="font-bold">JazzCash</div>
                      <div className="text-[10px] text-slate-500">Mobile Account</div>
                    </div>
                  </button>

                  {/* 1Bill */}
                  <button
                    type="button"
                    onClick={() => {
                      setPaymentMethod('bank_transfer');
                      setAccountNumber(paymentMethods.bank);
                    }}
                    className={`p-3 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                      paymentMethod === 'bank_transfer'
                        ? 'border-gold bg-ivory/70 text-navy font-semibold ring-2 ring-gold-soft/30'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >

                    <div className="text-xs">
                      <div className="font-bold">1Bill</div>
                      <div className="text-[10px] text-slate-500">Admin 1Bill ID</div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#E8DBC5] bg-[#F5EFE6] px-3 py-3 text-xs text-[#6B531E]">
                <span className="font-semibold">Send payment to admin {paymentMethod === 'easypaisa_simulated' ? 'EasyPaisa' : paymentMethod === 'jazzcash_simulated' ? 'JazzCash' : '1Bill'}:</span>
                <span className="block mt-1 font-mono font-bold text-sm">{accountNumber}</span>
                <span className="block mt-1 text-[11px]">This destination is provided by the administrator and cannot be changed here.</span>
              </div>

              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3">
                  <label className="block text-xs font-semibold text-slate-800 mb-1">
                    Payment screenshot <span className="text-red-600">*</span>
                  </label>
                  <p className="text-[11px] text-slate-500 mb-2">
                    Send the amount to the admin destination above, then upload your payment receipt screenshot. Downloads unlock after admin verification.
                  </p>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      if (file && (!file.type.startsWith('image/') || file.size > 5 * 1024 * 1024)) {
                        setError('Choose a PNG, JPG, or WebP screenshot smaller than 5 MB.');
                        e.target.value = '';
                        setPaymentProofFile(null);
                        return;
                      }
                      setError('');
                      setPaymentProofFile(file);
                    }}
                    className="w-full text-xs text-slate-700"
                  />
                  {paymentProofFile && <p className="mt-1 truncate text-xs font-medium text-emerald-700">Attached: {paymentProofFile.name}</p>}
                </div>

              <div className="text-[11px] text-slate-400 text-center">
                Manual payment review: your screenshot is checked by an administrator before the project files are released.
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                isLoading={loading}
                className="w-full shadow-md text-base"
              >
                Submit payment proof
              </Button>
            </form>
          </div>
        ) : (
          /* STEP 2: Payment Proof Receipt */
          <div className="text-center space-y-5 animate-in fade-in">
            <div className="w-14 h-14 rounded-full bg-gold-soft/30 text-navy-mid flex items-center justify-center mx-auto shadow-md">

            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-navy-mid bg-ivory px-2.5 py-0.5 rounded-full border border-gold-soft">
                Payment proof submitted &bull; Pending review
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 pt-1">
                Proof received — thank you!
              </h3>
              <p className="text-xs text-slate-500">
                An administrator will verify your screenshot. Your ZIP and PPT downloads will appear in My Downloads after approval.
              </p>
            </div>

            {/* Receipt Summary Box */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-left text-xs space-y-2 max-w-sm mx-auto">
              <div className="flex justify-between">
                <span className="text-slate-500">Order Number:</span>
                <span className="font-mono font-bold text-slate-900">{orderReceipt.orderNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Transaction ID:</span>
                <span className="font-mono text-navy-mid font-semibold">{orderReceipt.transactionReference}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Amount submitted:</span>
                <span className="font-bold text-slate-900">Rs. {orderReceipt.totalAmountPKR.toLocaleString()} PKR</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Payment Channel:</span>
                <span className="font-medium text-slate-700 capitalize">{orderReceipt.paymentMethod.replace('_', ' ')}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  onClose();
                  navigate('/my-downloads');
                }}
                className="w-full shadow-md"
              >
                View My Downloads after approval
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="w-full text-slate-500"
              >
                Close & Continue Browsing
              </Button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CheckoutModal;
