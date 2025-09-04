import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPortfolioById } from '../api/portfolio';

const PortfolioViewPage = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await getPortfolioById(id);
        setItem(res.data.item);
      } catch (e) {
        console.error('Failed to fetch item', e);
      }
    };
    load();
  }, [id]);

  if (!item) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-start mb-4">
        <h1 className="text-2xl font-semibold">{item.name}</h1>
        <Link to={`/portfolio/edit/${item._id}`} className="text-blue-600">Edit</Link>
      </div>
      <a href={item.url} target="_blank" rel="noreferrer" className="text-blue-600 break-all">{item.url}</a>
      <p className="mt-3 text-gray-700 whitespace-pre-line">{item.description}</p>

      {item.images && item.images.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
          {item.images.map((img, idx) => (
            <img key={idx} src={img.url} alt={item.name} className="w-full h-48 object-cover rounded" />
          ))}
        </div>
      )}
    </div>
  );
};

export default PortfolioViewPage;
