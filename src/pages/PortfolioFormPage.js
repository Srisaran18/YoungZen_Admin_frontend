import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createPortfolio, getPortfolioById, updatePortfolio } from '../api/portfolio';

const PortfolioFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [images, setImages] = useState([]);
  const [preview, setPreview] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      if (!isEdit) return;
      try {
        setLoading(true);
        const res = await getPortfolioById(id);
        const item = res.data.item;
        setName(item.name || '');
        setUrl(item.url || '');
        setDescription(item.description || '');
        setPreview((item.images || []).map(i => i.url));
      } catch (e) {
        console.error('Failed to fetch item', e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, isEdit]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 4) {
      alert('Maximum 4 images allowed');
      return;
    }
    setImages(files);
    setPreview(files.map(f => URL.createObjectURL(f)));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const fd = new FormData();
      fd.append('name', name);
      fd.append('url', url);
      fd.append('description', description);
      images.forEach((file) => fd.append('images', file));

      if (isEdit) {
        await updatePortfolio(id, fd);
      } else {
        await createPortfolio(fd);
      }
      navigate('/portfolio');
    } catch (e) {
      console.error('Save failed', e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">{isEdit ? 'Edit Project' : 'Add Project'}</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input value={name} onChange={e => setName(e.target.value)} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">URL</label>
          <input value={url} onChange={e => setUrl(e.target.value)} required className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} rows={5} className="w-full border rounded px-3 py-2" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Images (max 4)</label>
          <input type="file" multiple accept="image/*" onChange={handleFileChange} />
          {preview.length > 0 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-3">
              {preview.map((src, idx) => (
                <img key={idx} src={src} alt="preview" className="w-full h-24 object-cover rounded" />
              ))}
            </div>
          )}
        </div>

        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          {loading ? 'Saving...' : 'Save'}
        </button>
      </form>
    </div>
  );
};

export default PortfolioFormPage;
