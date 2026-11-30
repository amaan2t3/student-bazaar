import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';

import { useCart } from '../../context/CartContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import CheckoutModal from '../../components/modals/CheckoutModal';
import projectService from '../../services/projectService';
import { useAuth } from '../../context/AuthContext';

export const ProjectDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, isInCart, toggleWishlist, isInWishlist } = useCart();
  const [project, setProject] = useState(null);
  const [projectLoading, setProjectLoading] = useState(true);
  const [projectError, setProjectError] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'package' | 'installation' | 'reviews'
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [reviewError, setReviewError] = useState('');
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    setProjectLoading(true);
    setProjectError('');
    projectService.getProjectBySlug(slug)
      .then((response) => {
        if (active) {
          setProject(response.data);
          setActiveImageIndex(0);
        }
      })
      .catch((error) => {
        if (active) {
          setProject(null);
          setProjectError(typeof error === 'string' ? error : 'Failed to load project details.');
        }
      })
      .finally(() => {
        if (active) setProjectLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!project?.id || activeTab !== 'reviews') return undefined;
    let active = true;
    setReviewsLoading(true);
    setReviewError('');
    projectService.getProjectReviews(project.id)
      .then((response) => {
        if (active) setReviews(response.data || []);
      })
      .catch((error) => {
        if (active) setReviewError(typeof error === 'string' ? error : 'Failed to load reviews.');
      })
      .finally(() => {
        if (active) setReviewsLoading(false);
      });
    return () => { active = false; };
  }, [activeTab, project?.id]);

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    setReviewSubmitting(true);
    setReviewError('');
    setReviewMessage('');
    try {
      const response = await projectService.createProjectReview(project.id, {
        rating: reviewRating,
        reviewText
      });
      const nextReviews = [response.data, ...reviews];
      const average = nextReviews.reduce((sum, item) => sum + Number(item.rating), 0) / nextReviews.length;
      setReviews(nextReviews);
      setProject((current) => ({ ...current, rating: average, reviewsCount: nextReviews.length }));
      setReviewText('');
      setReviewMessage('Thanks — your review is now visible to other students.');
    } catch (error) {
      setReviewError(typeof error === 'string' ? error : 'Failed to submit review.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (projectLoading) {
    return <p className="py-16 text-center text-sm text-slate-500">Loading project details...</p>;
  }

  if (projectError || !project) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold text-slate-900">Project unavailable</h1>
        <p role="alert" className="mt-2 text-sm text-slate-600">
          {projectError || 'This project could not be found.'}
        </p>
        <Link to="/browse" className="mt-5 inline-block text-sm font-semibold text-navy-mid hover:underline">
          Browse available projects
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(project.id);
  const inCart = isInCart(project.id);

  // Simulated instant purchase & download handler launches CheckoutModal
  const handleInstantBuy = () => {
    setCheckoutModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-gold transition-colors">Home</Link>
        <span>/</span>
        <Link to={`/browse?degree=${project.degree}`} className="hover:text-gold transition-colors">{project.degree}</Link>
        <span>/</span>
        <Link to={`/browse?degree=${project.degree}&semester=${project.semester}`} className="hover:text-gold transition-colors">Semester {project.semester}</Link>
        <span>/</span>
        <span className="text-slate-800 font-medium truncate max-w-[200px]">{project.title}</span>
      </nav>

      {/* Main Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* LEFT COLUMN: 7 to 8 Columns (Project Media & Detailed Tabs) */}
        <div className="lg:col-span-8 space-y-6">

          {/* Header Title & Academic Metadata */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-ivory text-navy font-bold text-xs px-2.5 py-1 rounded-full border border-gold-soft">
                {project.degree} &bull; Semester {project.semester}
              </span>
              <span className="bg-slate-100 text-slate-700 font-medium text-xs px-2.5 py-1 rounded-full border border-slate-200">
                {project.subject}
              </span>
              <span className="bg-gold text-white font-medium text-xs px-2 py-0.5 rounded-full">
                {project.difficulty}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
              {project.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1">
              <div className="flex items-center gap-1 text-amber-600 font-bold">

                <span>{project.rating.toFixed(1)}</span>
                <span className="text-slate-400 font-normal">({project.reviewsCount} ratings)</span>
              </div>
              <span>&bull;</span>
              <span>Total Sales: <strong>{project.seller.salesCount} packages</strong></span>
            </div>
          </div>

          {/* Screenshots Gallery */}
          <div className="space-y-3">
            {project.screenshots.length > 0 ? (
              <>
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-sm relative group">
                  <img
                    src={project.screenshots[activeImageIndex]}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all"
                  />
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md text-white text-[11px] px-2.5 py-1 rounded-md font-medium">
                    Screenshot {activeImageIndex + 1} of {project.screenshots.length}
                  </div>
                </div>
                {project.screenshots.length > 1 && (
                  <div className="flex items-center gap-3 overflow-x-auto pb-1">
                    {project.screenshots.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        className={`w-20 sm:w-24 aspect-video rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                          activeImageIndex === idx
                            ? 'border-gold shadow-sm ring-2 ring-gold-soft/30 scale-105'
                            : 'border-slate-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt={`${project.title} screenshot ${idx + 1}`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="aspect-video w-full rounded-2xl border border-slate-200 bg-slate-100 flex items-center justify-center text-sm text-slate-500">
                No project image provided.
              </div>
            )}
          </div>

          {/* Tabbed Content Navigation */}
          <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="flex border-b border-slate-200 overflow-x-auto text-xs sm:text-sm font-medium">
              <button
                onClick={() => setActiveTab('overview')}
                className={`px-4 sm:px-6 py-3 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'overview'
                    ? 'border-gold text-navy-mid font-semibold bg-ivory/50'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Project Overview & Features
              </button>
              <button
                onClick={() => setActiveTab('package')}
                className={`px-4 sm:px-6 py-3 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'package'
                    ? 'border-gold text-navy-mid font-semibold bg-ivory/50'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Package Contents Checklist ({project.packageIncludes.length})
              </button>
              <button
                onClick={() => setActiveTab('installation')}
                className={`px-4 sm:px-6 py-3 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'installation'
                    ? 'border-gold text-navy-mid font-semibold bg-ivory/50'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Prerequisites & Setup Guide
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-4 sm:px-6 py-3 border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === 'reviews'
                    ? 'border-gold text-navy-mid font-semibold bg-ivory/50'
                    : 'border-transparent text-slate-600 hover:text-slate-900'
                }`}
              >
                Student Reviews ({project.reviewsCount})
              </button>
            </div>

            {/* TAB PANELS */}
            <div className="p-6 text-sm text-slate-700 leading-relaxed">

              {/* Tab 1: Overview */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">Detailed Scope</h3>
                    <p className="whitespace-pre-line text-slate-600 leading-relaxed text-xs sm:text-sm">
                      {project.detailedDescription}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">Technologies & Architecture</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-800 font-medium px-3 py-1 rounded-lg text-xs border border-slate-200">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-ivory rounded-xl p-4 border border-gold-soft text-xs text-emerald-900 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-navy">

                      Academic Defense Ready
                    </div>
                    <p className="text-navy/90 leading-relaxed">
                      This project package has been verified by the studentBazaar moderation board to compile cleanly and adhere to university grading standards.
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 2: Package Contents Checklist */}
              {activeTab === 'package' && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-500">
                    When you purchase this package, you receive instant, perpetual access to the complete digital archive:
                  </p>
                  <div className="space-y-2.5">
                    {project.packageIncludes.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 border border-slate-200">

                        <span className="text-xs sm:text-sm font-medium text-slate-800">{item.name}</span>
                        <span className="ml-auto text-[10px] bg-gold-soft/30 text-navy px-2 py-0.5 rounded font-semibold">
                          VERIFIED
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Installation & Prerequisites */}
              {activeTab === 'installation' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">System Prerequisites</h3>
                    <ul className="space-y-2 text-xs sm:text-sm">
                      {project.systemRequirements.map((req, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-slate-600">

                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 mb-2">Quick Run Summary</h3>
                    <div className="bg-slate-900 text-gold-soft p-4 rounded-xl font-mono text-xs overflow-x-auto">
                      <code>{project.installationSummary}</code>
                    </div>
                    <p className="text-xs text-slate-500 mt-2">
                      * Full illustrated step-by-step setup walkthrough PDF is included inside the root of the downloadable zip package.
                    </p>
                  </div>
                </div>
              )}

              {/* Tab 4: Student Reviews */}
              {activeTab === 'reviews' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <span className="text-xl font-bold text-slate-900">{project.rating.toFixed(1)}</span>
                      <span className="text-xs text-slate-500 ml-1">out of 5 stars</span>
                    </div>
                    <span className="text-xs text-slate-500">{project.reviewsCount} student review{project.reviewsCount === 1 ? '' : 's'}</span>
                  </div>

                  {reviewMessage && <p className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-700">{reviewMessage}</p>}
                  {reviewError && <p role="alert" className="rounded-lg bg-red-50 border border-red-200 p-3 text-xs text-red-700">{reviewError}</p>}

                  {user ? (
                    <form onSubmit={handleReviewSubmit} className="rounded-xl border border-gold-soft bg-ivory/40 p-4 space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <label htmlFor="review-rating" className="text-xs font-bold text-slate-800">Rate this project</label>
                        <select id="review-rating" value={reviewRating} onChange={(event) => setReviewRating(Number(event.target.value))} className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs">
                          {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{'★'.repeat(rating)} ({rating}/5)</option>)}
                        </select>
                      </div>
                      <textarea value={reviewText} onChange={(event) => setReviewText(event.target.value)} minLength={3} maxLength={2000} required rows={3} placeholder="Share your experience with this project..." className="w-full rounded-lg border border-slate-200 bg-white p-3 text-xs outline-none focus:border-gold" />
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] text-slate-500">Only students with an approved purchase can submit a review.</span>
                        <Button type="submit" size="sm" variant="primary" disabled={reviewSubmitting}>{reviewSubmitting ? 'Submitting…' : 'Submit review'}</Button>
                      </div>
                    </form>
                  ) : (
                    <p className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600">Purchased this project? <Link to="/login" className="font-semibold text-navy-mid hover:underline">Sign in</Link> to leave a review.</p>
                  )}

                  {reviewsLoading ? <p className="text-sm text-slate-500">Loading student reviews…</p> : reviews.length === 0 ? (
                    <p className="text-sm text-slate-500">No reviews yet. Be the first student to share your experience.</p>
                  ) : (
                    <div className="space-y-3">
                      {reviews.map((review) => (
                        <article key={review.id} className="rounded-xl border border-slate-200 p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-amber-500 tracking-wide" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(Number(review.rating))}{'☆'.repeat(5 - Number(review.rating))}</p>
                              <p className="mt-1 text-xs font-semibold text-slate-800">{review.reviewer?.full_name || 'Student buyer'}</p>
                            </div>
                            <time className="text-[11px] text-slate-400" dateTime={review.created_at}>{new Date(review.created_at).toLocaleDateString()}</time>
                          </div>
                          <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-slate-600">{review.review_text}</p>
                        </article>
                      ))}
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 4 to 5 Columns (Sticky Purchase & Seller Card) */}
        <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-20">

          {/* Purchase Card */}
          <div className="bg-white rounded-lg border border-slate-200/90 p-5 shadow-subtle space-y-4">
            <div>
              <span className="text-[10px] text-slate-400 block font-mono uppercase tracking-wider">Fixed Price (PKR)</span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-2xl font-bold text-slate-900 font-mono tracking-tight">
                  Rs. {project.pricePKR.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400">PKR</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                variant="primary"
                size="md"
                onClick={handleInstantBuy}
                className="w-full text-xs font-semibold shadow-xs"
              >
                Buy Now &bull; Instant Download
              </Button>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => addToCart(project)}
                  className="w-full text-xs"
                >
                  {inCart ? 'In Cart ✓' : 'Add to Cart'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleWishlist(project.id)}
                  className={`w-full text-xs ${wishlisted ? 'text-rose-600' : ''}`}
                >

                  {wishlisted ? 'Saved' : 'Wishlist'}
                </Button>
              </div>
            </div>

            {project.demo_video_url && (
              <a
                href={project.demo_video_url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-navy-mid hover:border-gold hover:bg-ivory"
              >
                View project demo / preview ↗
              </a>
            )}

            {/* Guarantees List */}
            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">

                <span>Instant signed secure download link</span>
              </div>
              <div className="flex items-center gap-2">

                <span>Zero broken dependencies guarantee</span>
              </div>
              <div className="flex items-center gap-2">

                <span>Editable SRS Word / PDF document</span>
              </div>
            </div>
          </div>

          {/* Seller Profile Card */}
          <div className="bg-white rounded-lg border border-slate-200/90 p-4 shadow-subtle space-y-3">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
              Verified Student Creator
            </h4>

            <div className="flex items-center gap-3">
              <img
                src={project.seller.avatar}
                alt={project.seller.name}
                className="w-10 h-10 rounded-full object-cover border border-slate-200 shadow-xs"
              />
              <div>
                <h5 className="font-semibold text-slate-900 text-xs">{project.seller.name}</h5>
                <p className="text-[11px] text-slate-500 font-medium">{project.seller.university}</p>
                <div className="flex items-center gap-1 text-[11px] text-amber-700 font-medium mt-0.5">

                  <span>{project.seller.rating.toFixed(2)}</span>
                  <span className="text-slate-400 font-normal">({project.seller.salesCount} sold)</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Approved senior developer verified with student ID and GitHub portfolio.
            </p>

            <Button
              variant="outline"
              size="sm"
              className="w-full text-xs"
              onClick={() => alert(`Pre-order inquiry chat modal with ${project.seller.name} will open here.`)}
            >
              Message Creator
            </Button>
          </div>

        </div>

      </div>

      {/* Checkout Payment Modal */}
      <CheckoutModal
        project={project}
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
      />

    </div>
  );
};

export default ProjectDetails;
