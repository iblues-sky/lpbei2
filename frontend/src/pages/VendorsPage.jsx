import { useState, useEffect } from 'react';
import { serviceAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import { Select } from '../components/FormComponents';
import { SkeletonCard } from '../components/Skeleton';
import { Star, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const VendorsPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async (params = {}) => {
    try {
      const response = await serviceAPI.getServices(params);
      setServices(response.data.services);
    } catch (error) {
      console.error('Error fetching services', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilters = () => {
    fetchServices(filters);
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  const categories = [
    { label: 'Catering', value: 'catering' },
    { label: 'Decoration', value: 'decoration' },
    { label: 'Photography', value: 'photography' },
    { label: 'DJ', value: 'dj' },
    { label: 'Venue', value: 'venue' },
    { label: 'Flowers', value: 'flowers' },
    { label: 'Makeup', value: 'makeup' }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Find Vendors</h1>

      {/* Filters */}
      <Card className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select
            label="Category"
            name="category"
            value={filters.category}
            onChange={handleFilterChange}
            options={categories}
          />
          <Select
            label="Min Price"
            name="minPrice"
            value={filters.minPrice}
            onChange={handleFilterChange}
            options={[
              { label: '$0', value: '0' },
              { label: '$500', value: '500' },
              { label: '$1000', value: '1000' },
              { label: '$2000', value: '2000' }
            ]}
          />
          <Select
            label="Max Price"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleFilterChange}
            options={[
              { label: '$5000', value: '5000' },
              { label: '$10000', value: '10000' },
              { label: '$50000', value: '50000' },
              { label: '$100000', value: '100000' }
            ]}
          />
          <div className="flex items-end">
            <Button onClick={handleApplyFilters} fullWidth>
              Apply Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Services Grid */}
      {services.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No vendors found</p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map(service => (
            <Card key={service._id} hoverable>
              {service.images?.[0] && (
                <img
                  src={service.images[0]}
                  alt={service.title}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              )}
              <div className="mb-4">
                <h3 className="text-lg font-bold">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.vendor?.firstName} {service.vendor?.lastName}</p>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-yellow-400 fill-yellow-400" />
                  <span className="font-semibold">{service.rating || 0}</span>
                  <span className="text-gray-600">({service.reviewCount || 0})</span>
                </div>
                <p className="text-lg font-bold text-primary">${service.price}</p>
                <p className="text-gray-600">{service.category}</p>
              </div>

              <Button
                onClick={() => navigate(`/vendors/${service._id}`)}
                fullWidth
                variant="outline"
              >
                View Details
              </Button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default VendorsPage;
