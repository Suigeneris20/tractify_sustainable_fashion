
import React from 'react';
import { Brand } from '../types';

interface BrandCardProps {
  brand: Brand;
}

const ArrowRightIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-1" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const BrandCard: React.FC<BrandCardProps> = ({ brand }) => {
  return (
    <div className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <div className="aspect-w-4 aspect-h-3 overflow-hidden">
        <img
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          src={brand.imageUrl}
          alt={`Promotional image for ${brand.name}`}
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-slate-800">{brand.name}</h3>
        </div>
        <div className="mt-6 flex items-center">
            <a
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            >
                Visit Site
                <ArrowRightIcon />
            </a>
        </div>
      </div>
    </div>
  );
};

export default BrandCard;
