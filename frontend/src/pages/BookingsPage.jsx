import { useState, useEffect } from 'react';
import { bookingAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { SkeletonCard } from '../components/Skeleton';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export const BookingsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, [user?.role]);

  const fetchBookings = async () => {
    try {
      const api = user?.role === 'creator' ? bookingAPI.getCreatorBookings() : bookingAPI.getVendorBookings();
      const response = await api;
      setBookings(response.data.bookings);
    } catch (error) {
      console.error('Error fetching bookings', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (bookingId) => {
    try {
      await bookingAPI.acceptBooking(bookingId);
      fetchBookings();
    } catch (error) {
      console.error('Error accepting booking', error);
    }
  };

  const handleReject = async (bookingId) => {
    try {
      await bookingAPI.rejectBooking(bookingId, { rejectionReason: 'Not available' });
      fetchBookings();
    } catch (error) {
      console.error('Error rejecting booking', error);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        {user?.role === 'creator' ? 'My Bookings' : 'Booking Requests'}
      </h1>

      {bookings.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              {user?.role === 'creator' ? 'No bookings yet' : 'No booking requests yet'}
            </p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookings.map(booking => (
            <Card key={booking._id}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold">{booking.event?.title}</h3>
                  <p className="text-gray-600">{booking.service?.title}</p>
                </div>
                <Badge variant={booking.status}>{booking.status}</Badge>
              </div>

              <div className="space-y-2 text-sm text-gray-700 mb-4">
                <p><strong>Price:</strong> ${booking.totalPrice}</p>
                <p><strong>Date:</strong> {new Date(booking.bookingDate).toLocaleDateString()}</p>
                {booking.vendor && <p><strong>Vendor:</strong> {booking.vendor.firstName}</p>}
                {booking.creator && <p><strong>Creator:</strong> {booking.creator.firstName}</p>}
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button
                  size="sm"
                  variant="outline"
                  fullWidth
                  onClick={() => navigate(`/messages?id=${user?.role === 'creator' ? booking.vendor?._id : booking.creator?._id}`)}
                >
                  Message
                </Button>
                {user?.role === 'vendor' && booking.status === 'pending' && (
                  <>
                    <Button size="sm" fullWidth onClick={() => handleAccept(booking._id)}>
                      Accept
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleReject(booking._id)}>
                      Reject
                    </Button>
                  </>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookingsPage;
