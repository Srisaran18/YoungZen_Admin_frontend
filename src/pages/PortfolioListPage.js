import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { listPortfolio, deletePortfolio } from '../api/portfolio';
import { FiPlus, FiEye, FiEdit2, FiTrash2 } from 'react-icons/fi';

const PortfolioListPage = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await listPortfolio();
      setItems(res.data.items || []);
    } catch (e) {
      console.error('Failed to load portfolio', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this portfolio item?')) return;
    try {
      await deletePortfolio(id);
      await fetchItems();
    } catch (e) {
      console.error('Delete failed', e);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold">Portfolio</h1>
        <Link to="/portfolio/create" className="inline-flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          <FiPlus className="mr-2" /> Add Project
        </Link>
      </div>

      {items.length === 0 ? (
        <div className="text-gray-600">No projects yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <div key={item._id} className="border rounded p-4 bg-white shadow-sm">
              <div className="font-medium text-lg mb-1">{item.name}</div>
              <a href={item.url} target="_blank" rel="noreferrer" className="text-blue-600 text-sm break-all">{item.url}</a>
              <p className="text-sm text-gray-600 mt-2 line-clamp-3">{item.description}</p>

              {item.images && item.images[0] && (
                <img src={item.images[0].url} alt={item.name} className="w-full h-40 object-cover rounded mt-3" />
              )}

              <div className="flex justify-end space-x-3 mt-4">
                <button onClick={() => navigate(`/portfolio/${item._id}`)} className="text-gray-700 hover:text-gray-900 inline-flex items-center"><FiEye className="mr-1" /> View</button>
                <button onClick={() => navigate(`/portfolio/edit/${item._id}`)} className="text-blue-600 hover:text-blue-800 inline-flex items-center"><FiEdit2 className="mr-1" /> Edit</button>
                <button onClick={() => handleDelete(item._id)} className="text-red-600 hover:text-red-800 inline-flex items-center"><FiTrash2 className="mr-1" /> Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PortfolioListPage;
