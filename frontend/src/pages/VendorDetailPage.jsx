import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { serviceAPI, bookingAPI, eventAPI, userAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';
import Card from '../components/Card';
import Button from '../components/Button';
import Rating from '../components/Rating';
import { Skeleton } from '../components/Skeleton';
import { Star, MapPin, Phone, Calendar, Users } from 'lucide-react';
import Modal from '../components/Modal';
import { Input, Textarea, Select } from '../components/FormComponents';

export const VendorDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { addNotification } = useNotification();
  const [service, setService] = useState(null);
  const [vendor, setVendor] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookingModal, setBookingModal] = useState(false);
  const [events, setEvents] = useState([]);
  const [bookingData, setBookingData] = useState({
    eventId: '',
    totalPrice: '',
    bookingDate: '',
    notes: ''
  });

  useEffect(() => {
    fetchServiceDetails();
  }, [id]);

  const fetchServiceDetails = async () => {
    try {
      const [serviceRes, userRes, reviewRes, eventsRes] = await Promise.all([
        serviceAPI.getServiceById(id),
        userAPI.getProfile(id),
        userAPI.getProfile(id).then(res => ({
          data: { reviews: [] }
        })),
        eventAPI.getMyEvents().catch(() => ({ data: { events: [] } }))
      ]);

      setService(serviceRes.data.service);
      setVendor(serviceRes.data.service.vendor);
      setEvents(eventsRes.data?.events || []);
    } catch (error) {
      console.error('Error fetching details', error);
      addNotification('Error loading service details', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!bookingData.eventId || !bookingData.totalPrice || !bookingData.bookingDate) {
      addNotification('Please fill all required fields', 'warning');
      return;
    }

    try {
      await bookingAPI.createBooking({
        eventId: bookingData.eventId,
        serviceId: id,
        totalPrice: parseFloat(bookingData.totalPrice),
        bookingDate: bookingData.bookingDate,
        notes: bookingData.notes
      });
      addNotification('Booking request sent successfully!', 'success');
      setBookingModal(false);
      navigate('/bookings');
    } catch (error) {
      addNotification(error.response?.data?.message || 'Booking failed', 'error');
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Skeleton height="h-96" className="mb-4" />
          <Skeleton height="h-10" width="w-2/3" className="mb-4" />
          <Skeleton height="h-20" />
        </div>
        <div>
          <Skeleton height="h-64" />
        </div>
      </div>
    );
  }

  if (!service) {
    return (
      <Card>
        <div className="text-center py-12">
          <p className="text-gray-600">Service not found</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        {/* Images */}
        {service.images?.[0] && (
          <img
            src={service.images[0]}
            alt={service.title}
            className="w-full h-96 object-cover rounded-2xl mb-6"
          />
        )}

        {/* Service Details */}
        <Card className="mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold">{service.title}</h1>
              <p className="text-gray-600 mt-2">{service.category}</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">${service.price}</div>
              <p className="text-gray-600 text-sm">{service.pricePerUnit}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-1">
              <Star className="text-yellow-400 fill-yellow-400" size={20} />
              <span className="font-bold text-lg">{service.rating || 0}</span>
              <span className="text-gray-600">({service.reviewCount || 0} reviews)</span>
            </div>
          </div>

          <p className="text-gray-700 text-lg mb-6">{service.description}</p>

          {service.highlights?.length > 0 && (
            <div className="mb-6">
              <h3 className="font-bold text-lg mb-3">Highlights</h3>
              <ul className="space-y-2">
                {service.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-primary">✓</span> {highlight}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Card>

        {/* Vendor Info */}
        <Card>
          <h2 className="text-2xl font-bold mb-4">About Vendor</h2>
          <div className="flex items-start gap-4 mb-4">
            {vendor?.profileImage && (
              <img
                src={vendor.profileImage}
                alt={vendor.firstName}
                className="w-16 h-16 rounded-full object-cover"
              />
            )}
            <div>
              <h3 className="font-bold text-lg">{vendor?.firstName} {vendor?.lastName}</h3>
              <p className="text-gray-600">{vendor?.bio}</p>
            </div>
          </div>

          <div className="space-y-2 text-gray-700">
            {vendor?.phone && <p><Phone size={16} className="inline mr-2" />{vendor.phone}</p>}
            {vendor?.city && <p><MapPin size={16} className="inline mr-2" />{vendor.city}</p>}
          </div>
        </Card>
      </div>

      {/* Booking Sidebar */}
      <div>
        <Card className="sticky top-20">
          <h3 className="text-2xl font-bold mb-4">Book Now</h3>

          {isAuthenticated ? (
            <Button fullWidth onClick={() => setBookingModal(true)}>
              Send Booking Request
            </Button>
          ) : (
            <Button fullWidth onClick={() => navigate('/login')}>
              Login to Book
            </Button>
          )}

          <div className="mt-6 space-y-3 text-sm text-gray-600">
            <p>✓ Quick response</p>
            <p>✓ Verified vendor</p>
            <p>✓ Secure booking</p>
          </div>
        </Card>
      </div>

      {/* Booking Modal */}
      <Modal
        isOpen={bookingModal}
        onClose={() => setBookingModal(false)}
        title="Request Booking"
        size="lg"
      >
        <form onSubmit={handleBooking} className="space-y-4">
          <Select
            label="Select Event"
            name="eventId"
            value={bookingData.eventId}
            onChange={(e) => setBookingData(prev => ({ ...prev, eventId: e.target.value }))}
            options={events.map(e => ({ label: e.title, value: e._id }))}
          />

          <Input
            label="Booking Date"
            type="date"
            value={bookingData.bookingDate}
            onChange={(e) => setBookingData(prev => ({ ...prev, bookingDate: e.target.value }))}
          />

          <Input
            label="Total Price"
            type="number"
            value={bookingData.totalPrice}
            onChange={(e) => setBookingData(prev => ({ ...prev, totalPrice: e.target.value }))}
            placeholder="$0.00"
          />

          <Textarea
            label="Special Requirements"
            value={bookingData.notes}
            onChange={(e) => setBookingData(prev => ({ ...prev, notes: e.target.value }))}
            placeholder="Any special requests for the vendor..."
          />

          <Button type="submit" fullWidth>
            Send Request
          </Button>
        </form>
      </Modal>
    </div>
  );
};

export default VendorDetailPage;
