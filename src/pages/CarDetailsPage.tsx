import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaHeart, FaShoppingCart, FaStar, FaCalendarAlt, FaPhone,
  FaGasPump, FaCogs, FaTachometerAlt, FaUsers, FaPalette,
  FaChevronLeft, FaChevronRight,
} from 'react-icons/fa';
import { carService } from '../services/car.service';
import { reviewService } from '../services/review.service';
import { bookingService } from '../services/booking.service';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { localCars } from '../data/localCars';
import { toast } from 'react-toastify';

export function CarDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();
  const { isAuthenticated } = useAuth();

  const [car, setCar] = useState<any>(null);
  const [reviews, setReviews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [imgIndex, setImgIndex] = useState(0);
  const [showBooking, setShowBooking] = useState(false);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [bookingForm, setBookingForm] = useState({ booking_date: '', booking_time: '10:00', notes: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!id) return;
    setIsLoading(true);

    // First try to find in local data for instant image display
    const localCar = localCars.find((c) => c.id === Number(id));

    Promise.all([
      carService.getCarById(Number(id)),
      reviewService.getCarReviews(Number(id)),
    ]).then(([carRes, reviewRes]) => {
      const apiCar = carRes.data;
      // If API car has no images, inject local image as fallback
      const hasImages = apiCar.images && apiCar.images.length > 0;
      if (!hasImages && localCar?.primary_image) {
        apiCar.images = [{ image: localCar.primary_image, is_primary: true, order: 0 }];
        apiCar.primary_image = localCar.primary_image;
      }
      setCar(apiCar);
      setReviews(reviewRes.data);
    }).catch(() => {
      // API failed — use local car data directly
      if (localCar) {
        setCar({
          ...localCar,
          images: [{ image: localCar.primary_image, is_primary: true, order: 0 }],
          category: { name: localCar.category_name, slug: localCar.category_name.toLowerCase() },
        });
      } else {
        toast.error('Failed to load car details.');
      }
    }).finally(() => setIsLoading(false));
  }, [id]);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.info('Please login to leave a review.'); return; }
    setSubmitting(true);
    try {
      const { data } = await reviewService.createReview(Number(id), reviewForm);
      setReviews((prev) => [data, ...prev]);
      setReviewForm({ rating: 5, comment: '' });
      toast.success('Review submitted!');
    } catch (err: any) {
      toast.error(err.response?.data?.non_field_errors?.[0] || 'Failed to submit review.');
    } finally { setSubmitting(false); }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.info('Please login to book a test drive.'); return; }
    setSubmitting(true);
    try {
      await bookingService.createBooking({ car_id: Number(id), ...bookingForm });
      setShowBooking(false);
      toast.success('Test drive booked successfully!');
    } catch (err: any) {
      const msg = Object.values(err.response?.data || {}).flat().join(' ') || 'Booking failed.';
      toast.error(msg);
    } finally { setSubmitting(false); }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (!car) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
        <p className="text-2xl font-bold">Car not found</p>
        <Link to="/cars" className="mt-4 text-blue-400 hover:underline">Back to Inventory</Link>
      </div>
    );
  }

  // Use car images, or fall back to local asset image
  const localMatch = localCars.find((l) => l.name === car.name || l.id === car.id);
  const fallbackImage = localMatch?.primary_image || null;
  const images = car.images?.length
    ? car.images
    : [{ image: fallbackImage }];
  const fav = isFavorite(car.id);

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <Link to="/cars" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white">
          <FaChevronLeft size={12} /> Back to Inventory
        </Link>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Gallery */}
          <div>
            <div className="relative overflow-hidden rounded-2xl bg-slate-900">
              {images[imgIndex]?.image ? (
                <img src={images[imgIndex].image} alt={car.name}
                  className="h-80 w-full object-cover lg:h-96" />
              ) : (
                <div className="flex h-80 items-center justify-center text-8xl lg:h-96">🚗</div>
              )}
              {images.length > 1 && (
                <>
                  <button onClick={() => setImgIndex((i) => (i - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm hover:bg-black/80">
                    <FaChevronLeft size={14} />
                  </button>
                  <button onClick={() => setImgIndex((i) => (i + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white backdrop-blur-sm hover:bg-black/80">
                    <FaChevronRight size={14} />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto">
                {images.map((img: any, i: number) => (
                  <button key={i} onClick={() => setImgIndex(i)}
                    className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                      i === imgIndex ? 'border-blue-500' : 'border-transparent'
                    }`}>
                    {img.image ? <img src={img.image} alt="" className="h-full w-full object-cover" /> : <div className="h-full bg-slate-800" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-400">
                {car.category?.name}
              </span>
              {car.is_featured && (
                <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-400">Featured</span>
              )}
            </div>
            <h1 className="text-3xl font-extrabold text-white">{car.brand} {car.name}</h1>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex">
                {[1,2,3,4,5].map((s) => (
                  <FaStar key={s} size={14} className={s <= Math.round(car.average_rating) ? 'text-amber-400' : 'text-slate-600'} />
                ))}
              </div>
              <span className="text-sm text-slate-400">{car.average_rating} ({car.review_count} reviews)</span>
            </div>

            <div className="mt-4">
              <p className="text-3xl font-extrabold text-white">${Number(car.price).toLocaleString()}</p>
              <p className="text-sm text-slate-400">{car.year} · {car.condition}</p>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">{car.description}</p>

            {/* Specs Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { icon: FaGasPump, label: 'Fuel', value: car.fuel_type },
                { icon: FaCogs, label: 'Transmission', value: car.transmission },
                { icon: FaTachometerAlt, label: 'Mileage', value: car.mileage },
                { icon: FaUsers, label: 'Seats', value: `${car.seats} seats` },
                { icon: FaPalette, label: 'Color', value: car.color || 'N/A' },
                { icon: FaCalendarAlt, label: 'Year', value: car.year },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-xl border border-white/5 bg-white/5 px-3 py-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon size={12} className="text-blue-400" />
                    <span className="text-xs text-slate-500">{label}</span>
                  </div>
                  <p className="text-sm font-semibold capitalize text-white">{value}</p>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => addToCart(car.id, 1, car)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25">
                <FaShoppingCart size={14} /> Add to Cart
              </button>
              <button onClick={() => toggleFavorite(car.id, car)}
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-colors ${
                  fav ? 'border-rose-500 bg-rose-500/10 text-rose-400' : 'border-white/10 text-slate-300 hover:border-rose-500/50'
                }`}>
                <FaHeart size={14} /> {fav ? 'Saved' : 'Save'}
              </button>
              <button onClick={() => setShowBooking(true)}
                className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-slate-300 transition-colors hover:bg-white/5">
                <FaCalendarAlt size={14} /> Test Drive
              </button>
              <Link to="/contact"
                className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-bold text-slate-300 transition-colors hover:bg-white/5">
                <FaPhone size={14} /> Contact
              </Link>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        {showBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-slate-900 p-6">
              <h3 className="mb-4 text-xl font-bold text-white">Book Test Drive</h3>
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-xs text-slate-400">Date</label>
                  <input type="date" required value={bookingForm.booking_date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setBookingForm((f) => ({ ...f, booking_date: e.target.value }))}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">Time (9:00 AM – 6:00 PM)</label>
                  <input type="time" required value={bookingForm.booking_time} min="09:00" max="18:00"
                    onChange={(e) => setBookingForm((f) => ({ ...f, booking_time: e.target.value }))}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-slate-400">Notes (optional)</label>
                  <textarea value={bookingForm.notes}
                    onChange={(e) => setBookingForm((f) => ({ ...f, notes: e.target.value }))}
                    rows={3} className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none resize-none" />
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowBooking(false)}
                    className="flex-1 rounded-xl border border-white/10 py-2 text-sm text-slate-300">Cancel</button>
                  <button type="submit" disabled={submitting}
                    className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-2 text-sm font-bold text-white disabled:opacity-60">
                    {submitting ? 'Booking...' : 'Confirm Booking'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {/* Reviews */}
        <div className="mt-12">
          <h2 className="mb-6 text-2xl font-bold text-white">Reviews & Ratings</h2>
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Review Form */}
            {isAuthenticated && (
              <div className="rounded-2xl border border-white/10 bg-slate-900 p-6">
                <h3 className="mb-4 font-semibold text-white">Write a Review</h3>
                <form onSubmit={handleReviewSubmit} className="space-y-4">
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">Rating</label>
                    <div className="flex gap-2">
                      {[1,2,3,4,5].map((s) => (
                        <button key={s} type="button" onClick={() => setReviewForm((f) => ({ ...f, rating: s }))}>
                          <FaStar size={24} className={s <= reviewForm.rating ? 'text-amber-400' : 'text-slate-600'} />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-slate-400">Comment</label>
                    <textarea required value={reviewForm.comment}
                      onChange={(e) => setReviewForm((f) => ({ ...f, comment: e.target.value }))}
                      rows={4} placeholder="Share your experience..."
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-slate-500 outline-none resize-none" />
                  </div>
                  <button type="submit" disabled={submitting}
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-2 text-sm font-bold text-white disabled:opacity-60">
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              </div>
            )}

            {/* Reviews List */}
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-8 text-center text-slate-400">
                  No reviews yet. Be the first!
                </div>
              ) : reviews.map((r) => (
                <div key={r.id} className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-white">{r.user_name}</p>
                      <div className="mt-1 flex">
                        {[1,2,3,4,5].map((s) => (
                          <FaStar key={s} size={12} className={s <= r.rating ? 'text-amber-400' : 'text-slate-600'} />
                        ))}
                      </div>
                    </div>
                    <span className="text-xs text-slate-500">{new Date(r.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-300">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
