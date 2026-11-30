import React, { useState } from 'react';
import { Link } from 'react-router-dom';

import { useCart } from '../../context/CartContext';
import CheckoutModal from '../../components/modals/CheckoutModal';
import Button from '../../components/common/Button';
import { CartIcon, TrashIcon } from '../../components/common/Icons';

export const Cart = () => {
  const { cart, cartTotalPKR, removeFromCart } = useCart();
  const [checkoutProject, setCheckoutProject] = useState(null);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-gold">StudentBazaar Cart</span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900">Your selected projects</h1>
          <p className="mt-1 text-sm text-slate-500">Review your projects and continue with the existing payment-proof checkout.</p>
        </div>
        <Link to="/browse" className="text-sm font-semibold text-navy-mid hover:underline">Continue browsing</Link>
      </header>

      {cart.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">
          <CartIcon className="mx-auto h-10 w-10 text-slate-400" />
          <h2 className="mt-4 text-lg font-bold text-slate-900">Your cart is empty</h2>
          <p className="mt-1 text-sm text-slate-500">Add a ready-made project from Home or Browse Projects.</p>
          <Link to="/browse" className="mt-5 inline-flex">
            <Button variant="primary">Browse projects</Button>
          </Link>
        </section>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <section className="lg:col-span-2 space-y-3">
            {cart.map((project) => (
              <article key={project.id} className="flex flex-col sm:flex-row gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="h-28 w-full sm:h-24 sm:w-36 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  {project.screenshots?.[0] ? (
                    <img src={project.screenshots[0]} alt={project.title} className="h-full w-full object-cover" />
                  ) : <div className="flex h-full items-center justify-center text-xs text-slate-400">No preview</div>}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link to={`/project/${project.slug}`} className="font-bold text-slate-900 hover:text-navy-mid">{project.title}</Link>
                      <p className="mt-1 text-xs text-slate-500">{project.degree} · Semester {project.semester} · {project.subject}</p>
                    </div>
                    <span className="shrink-0 text-sm font-bold text-slate-900">Rs. {Number(project.pricePKR || project.price_pkr || 0).toLocaleString()}</span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Button type="button" size="sm" variant="primary" onClick={() => setCheckoutProject(project)}>Buy &amp; submit payment</Button>
                    <button type="button" onClick={() => removeFromCart(project.id)} className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 hover:bg-red-50" aria-label={`Remove ${project.title} from cart`}>
                      <TrashIcon className="h-4 w-4" /> Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-base font-bold text-slate-900">Cart summary</h2>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between text-slate-600"><span>Projects</span><span>{cart.length}</span></div>
              <div className="flex justify-between border-t border-slate-100 pt-3 font-bold text-slate-900"><span>Total</span><span>Rs. {Number(cartTotalPKR).toLocaleString()} PKR</span></div>
            </div>
            <p className="mt-4 rounded-lg bg-ivory p-3 text-xs leading-relaxed text-navy">Select a project above to submit its payment screenshot. Admin approval unlocks that project’s ZIP and PPT downloads.</p>
          </aside>
        </div>
      )}

      <CheckoutModal project={checkoutProject} isOpen={Boolean(checkoutProject)} onClose={() => setCheckoutProject(null)} />
    </main>
  );
};

export default Cart;
