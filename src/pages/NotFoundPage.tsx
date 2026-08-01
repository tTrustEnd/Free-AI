import React from 'react';
import { useParams } from 'react-router-dom';

const NotFoundPage = () => {
  const { params } = useParams();
  return (
    <div className="max-w-2xl mx-auto p-6 text-center">
      <h2 className="text-2xl font-semibold title-font mb-5">Page Not Found</h2>
      <p className="text-gray-600">Oops! The page you’re looking for doesn’t exist.</p>
    </div>
  );
};

export default NotFoundPage;