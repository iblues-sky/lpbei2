import { useState, useEffect } from 'react';
import { serviceAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import { SkeletonCard } from '../components/Skeleton';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await serviceAPI.getMyServices();
      setServices(response.data.services);
    } catch (error) {
      console.error('Error fetching services', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteService = async (id) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      try {
        await serviceAPI.deleteService(id);
        setServices(services.filter(s => s._id !== id));
      } catch (error) {
        console.error('Error deleting service', error);
      }
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Services</h1>
        <Button onClick={() => navigate('/services/create')}>
          <Plus size={20} /> Add Service
        </Button>
      </div>

      {services.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-4">No services added yet</p>
            <Button onClick={() => navigate('/services/create')}>
              Add Your First Service
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => (
            <Card key={service._id} hoverable>
              <div className="mb-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>
                <p className="text-gray-600 text-sm">{service.description}</p>
              </div>

              <div className="space-y-2 text-sm text-gray-700 mb-4">
                <p><strong>Price:</strong> ${service.price}</p>
                <p><strong>Rating:</strong> ⭐ {service.rating || 0} ({service.reviewCount || 0})</p>
                <p><strong>Status:</strong> {service.isActive ? '✓ Active' : '✗ Inactive'}</p>
              </div>

              <div className="flex gap-2 pt-4 border-t border-gray-200">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(`/services/${service._id}`)}
                  fullWidth
                >
                  <Edit size={16} /> Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => deleteService(service._id)}
                  className="text-red-600"
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ServicesPage;
