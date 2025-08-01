import React from 'react';
import * as Icons from 'lucide-react';

interface CategoryCardProps {
  name: string;
  icon: string;
  color: string;
  onClick: () => void;
}

export default function CategoryCard({ name, icon, color, onClick }: CategoryCardProps) {
  const IconComponent = Icons[icon as keyof typeof Icons] as React.ComponentType<any>;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1 active:scale-95"
    >
      <div className={`${color} rounded-full p-4 mb-4 w-16 h-16 flex items-center justify-center mx-auto`}>
        <IconComponent className="w-8 h-8 text-white" />
      </div>
      <h3 className="text-gray-800 font-semibold text-center text-lg">{name}</h3>
    </div>
  );
}